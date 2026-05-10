require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const express = require('express');
const Database = require('better-sqlite3');
const crypto = require('crypto');
const path = require('path');

// Configuration
const CONFIG = {
    BOT_TOKEN: process.env.DISCORD_BOT_TOKEN,
    PORT: process.env.PORT || 3000,
    BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
    HASH_LENGTH: 6 // Length of short codes
};

// Initialize SQLite Database
const db = new Database('links.db');
db.exec(`
    CREATE TABLE IF NOT EXISTS links (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        short_code TEXT UNIQUE NOT NULL,
        original_url TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        click_count INTEGER DEFAULT 0,
        channel_id TEXT,
        user_id TEXT,
        file_name TEXT
    )
`);

// Create index for faster lookups
db.exec(`CREATE INDEX IF NOT EXISTS idx_short_code ON links(short_code)`);

// Database helper functions
const dbHelpers = {
    insertLink: db.prepare(`
        INSERT INTO links (short_code, original_url, created_at, channel_id, user_id, file_name)
        VALUES (?, ?, ?, ?, ?, ?)
    `),
    
    getLink: db.prepare(`
        SELECT * FROM links WHERE short_code = ?
    `),
    
    incrementClick: db.prepare(`
        UPDATE links SET click_count = click_count + 1 WHERE short_code = ?
    `),
    
    getStats: db.prepare(`
        SELECT COUNT(*) as total_links, SUM(click_count) as total_clicks FROM links
    `)
};

// Generate short code from URL using hash
function generateShortCode(url) {
    const hash = crypto.createHash('md5').update(url).digest('hex');
    return hash.substring(0, CONFIG.HASH_LENGTH);
}

// Initialize Discord Bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`✅ Bot logged in as ${client.user.tag}`);
    console.log(`✅ Serving short links at: ${CONFIG.BASE_URL}`);
});

// Handle image uploads
client.on('messageCreate', async (message) => {
    // Ignore bot messages
    if (message.author.bot) return;

    // Check if message has image attachments
    const imageAttachments = message.attachments.filter(att => 
        att.contentType && att.contentType.startsWith('image/')
    );

    if (imageAttachments.size === 0) return;

    // Process each image
    for (const [, attachment] of imageAttachments) {
        try {
            const originalUrl = attachment.url;
            const shortCode = generateShortCode(originalUrl);
            const shortUrl = `${CONFIG.BASE_URL}/${shortCode}`;

            // Check if link already exists
            const existingLink = dbHelpers.getLink.get(shortCode);

            if (!existingLink) {
                // Save to database
                dbHelpers.insertLink.run(
                    shortCode,
                    originalUrl,
                    Date.now(),
                    message.channel.id,
                    message.author.id,
                    attachment.name
                );
            }

            // Create embed response
            const embed = new EmbedBuilder()
                .setColor('#5865F2')
                .setTitle('🔗 Short Link Generated')
                .setDescription(`Your image link has been shortened!`)
                .addFields(
                    { name: 'Short URL', value: `\`${shortUrl}\``, inline: false },
                    { name: 'Original File', value: attachment.name, inline: true },
                    { name: 'Size', value: `${(attachment.size / 1024).toFixed(2)} KB`, inline: true }
                )
                .setThumbnail(originalUrl)
                .setFooter({ text: 'Click the link above to access your image' })
                .setTimestamp();

            // Reply to user
            await message.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error processing image:', error);
            await message.reply('❌ Sorry, there was an error creating the short link.');
        }
    }
});

// Handle stats command
client.on('messageCreate', async (message) => {
    if (message.content === '!stats' && !message.author.bot) {
        try {
            const stats = dbHelpers.getStats.get();
            
            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('📊 Bot Statistics')
                .addFields(
                    { name: 'Total Links', value: `${stats.total_links || 0}`, inline: true },
                    { name: 'Total Clicks', value: `${stats.total_clicks || 0}`, inline: true }
                )
                .setTimestamp();

            await message.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error getting stats:', error);
        }
    }
});

// Initialize Express Server for redirects
const app = express();

// Home page
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Discord Image Shortener</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 800px;
                    margin: 50px auto;
                    padding: 20px;
                    background: #2c2f33;
                    color: #ffffff;
                }
                h1 { color: #5865F2; }
                .stats {
                    background: #23272a;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                }
                .stat-item {
                    display: inline-block;
                    margin: 10px 20px;
                }
                code {
                    background: #1e2124;
                    padding: 2px 6px;
                    border-radius: 3px;
                }
            </style>
        </head>
        <body>
            <h1>🔗 Discord Image Shortener Bot</h1>
            <p>This bot automatically shortens Discord image links!</p>
            
            <div class="stats">
                <h2>📊 Statistics</h2>
                <div class="stat-item">
                    <strong>Total Links:</strong> ${dbHelpers.getStats.get().total_links || 0}
                </div>
                <div class="stat-item">
                    <strong>Total Clicks:</strong> ${dbHelpers.getStats.get().total_clicks || 0}
                </div>
            </div>

            <h2>How to Use</h2>
            <ol>
                <li>Upload an image to any Discord channel where the bot is present</li>
                <li>The bot will automatically reply with a shortened link</li>
                <li>Share the short link anywhere!</li>
                <li>Use <code>!stats</code> to see bot statistics</li>
            </ol>

            <h2>Features</h2>
            <ul>
                <li>✅ Instant short link generation</li>
                <li>✅ Click tracking</li>
                <li>✅ Same image = same short code (deterministic hashing)</li>
                <li>✅ 100% Free & Open Source</li>
            </ul>
        </body>
        </html>
    `);
});

// Redirect endpoint
app.get('/:code', (req, res) => {
    const shortCode = req.params.code;
    
    try {
        const link = dbHelpers.getLink.get(shortCode);
        
        if (!link) {
            return res.status(404).send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Link Not Found</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            text-align: center;
                            padding: 50px;
                            background: #2c2f33;
                            color: #ffffff;
                        }
                        h1 { color: #ff5555; }
                    </style>
                </head>
                <body>
                    <h1>404 - Link Not Found</h1>
                    <p>This short link doesn't exist or has expired.</p>
                </body>
                </html>
            `);
        }

        // Increment click counter
        dbHelpers.incrementClick.run(shortCode);

        // Redirect to original Discord CDN URL
        res.redirect(link.original_url);
        
        console.log(`✅ Redirected: ${shortCode} -> ${link.original_url}`);
        
    } catch (error) {
        console.error('Error redirecting:', error);
        res.status(500).send('Internal server error');
    }
});

// Start Express server
app.listen(CONFIG.PORT, () => {
    console.log(`✅ Web server running on port ${CONFIG.PORT}`);
});

// Login to Discord
client.login(CONFIG.BOT_TOKEN);

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down...');
    db.close();
    client.destroy();
    process.exit(0);
});
