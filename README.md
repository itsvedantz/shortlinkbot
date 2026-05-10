# 🔗 Discord Image Link Shortener Bot

A **100% free** Discord bot that automatically shortens long Discord image URLs into memorable short links!

## ✨ Features

- ✅ **Automatic Detection** - Detects images uploaded to any channel
- ✅ **Hash-Based Short Codes** - Generates consistent 6-character codes
- ✅ **Click Tracking** - Tracks how many times each link is clicked
- ✅ **Beautiful Embeds** - Professional Discord embed responses
- ✅ **Web Dashboard** - Simple stats page at your domain
- ✅ **Completely Free** - No paid APIs or services needed
- ✅ **Deterministic** - Same image = same short code every time

## 🚀 Quick Start

### 1. Create Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" → Give it a name
3. Go to "Bot" tab → Click "Add Bot"
4. **Important**: Enable these under "Privileged Gateway Intents":
   - ✅ Message Content Intent
   - ✅ Server Members Intent (optional)
5. Copy your bot token (you'll need this later)
6. Go to "OAuth2" → "URL Generator":
   - Select scopes: `bot`
   - Select permissions: `Send Messages`, `Embed Links`, `Read Message History`
   - Copy the generated URL and invite the bot to your server

### 2. Install & Setup

```bash
# Clone or download this project
cd discord-image-shortener

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your bot token
nano .env  # or use any text editor
```

**Your `.env` file should look like:**
```env
DISCORD_BOT_TOKEN=YOUR_ACTUAL_BOT_TOKEN_HERE
PORT=3000
BASE_URL=http://localhost:3000
```

### 3. Run the Bot

```bash
# Start the bot
npm start

# Or for development (auto-restart on changes)
npm run dev
```

You should see:
```
✅ Bot logged in as YourBot#1234
✅ Web server running on port 3000
✅ Serving short links at: http://localhost:3000
```

### 4. Test It!

1. Upload an image in any Discord channel where your bot is present
2. Bot will reply with a short link
3. Click the short link to verify it redirects to the image

## 📱 Usage

### For Users

Just upload an image to Discord! The bot automatically:
- Detects the image
- Creates a short link
- Replies with the link in a nice embed

### Bot Commands

- `!stats` - Shows total links created and clicks

## 🌐 Free Hosting Options

### Option 1: Render (Recommended - Always Free)

1. Create account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repo (or upload files)
4. Settings:
   - **Name**: `discord-image-bot`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `DISCORD_BOT_TOKEN` = your token
   - `BASE_URL` = `https://your-app-name.onrender.com`
6. Click "Create Web Service"

**Your short links will be:** `https://your-app-name.onrender.com/abc123`

### Option 2: Railway

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Add environment variables in settings
4. Railway gives you a URL like `your-app.up.railway.app`

### Option 3: Replit

1. Go to [replit.com](https://replit.com)
2. Create new Repl → Import from GitHub
3. Add secrets (environment variables) in the Secrets tab
4. Click Run

### Option 4: Your Own Computer (24/7)

```bash
# Install PM2 (process manager)
npm install -g pm2

# Start bot with PM2
pm2 start bot.js --name discord-shortener

# Make it auto-start on reboot
pm2 startup
pm2 save

# View logs
pm2 logs discord-shortener

# Stop bot
pm2 stop discord-shortener
```

## 🆓 Free Domain Options

Instead of long URLs like `yourbot.onrender.com/abc123`, get a free custom domain:

### Option 1: is-a.dev (Free Subdomain)

1. Go to [is-a.dev](https://www.is-a.dev/)
2. Register a subdomain like `yourbot.is-a.dev`
3. Point it to your Render/Railway app
4. Update `BASE_URL` in your .env

**Result**: `yourbot.is-a.dev/abc123` ✨

### Option 2: eu.org (Free Domain)

1. Visit [nic.eu.org](https://nic.eu.org/)
2. Register a domain like `yourbot.eu.org`
3. Setup DNS to point to your hosting

### Option 3: DuckDNS (Free Dynamic DNS)

Good if running on your own computer:
1. Go to [duckdns.org](https://www.duckdns.org/)
2. Get a subdomain like `yourbot.duckdns.org`

## 📊 How It Works

```
User uploads image.jpg
         ↓
Discord CDN URL: discord.com/attachments/12345.../image.jpg
         ↓
Bot generates hash: md5(url) → "a8f3k9"
         ↓
Stores in SQLite: a8f3k9 → original URL
         ↓
Replies: "yourbot.com/a8f3k9"
         ↓
User clicks → Web server redirects to Discord CDN
```

## 🗄️ Database

- Uses **SQLite** (file-based, no setup needed)
- Database file: `links.db` (created automatically)
- Stores:
  - Short code
  - Original URL
  - Click count
  - Timestamp
  - Channel & user info

## 🔧 Configuration

Edit `bot.js` to customize:

```javascript
const CONFIG = {
    HASH_LENGTH: 6  // Change to 8 for longer codes (more unique)
};
```

## 📈 Advanced Features

### View All Links in Database

```bash
# Install SQLite CLI
sudo apt install sqlite3  # Linux
brew install sqlite3      # Mac

# Query database
sqlite3 links.db "SELECT * FROM links ORDER BY created_at DESC LIMIT 10"
```

### Add Custom Commands

Add this to `bot.js`:

```javascript
client.on('messageCreate', async (message) => {
    if (message.content === '!help') {
        await message.reply('Upload an image and I\'ll create a short link!');
    }
});
```

## 🛡️ Security & Privacy

- ✅ No data is shared with third parties
- ✅ Original Discord URLs are private (only accessible via short code)
- ✅ SQLite database is local to your server
- ✅ No tracking or analytics except click counts

## 🐛 Troubleshooting

### Bot doesn't respond to images

**Solution**: Make sure "Message Content Intent" is enabled in Discord Developer Portal

### "Error: Cannot find module 'discord.js'"

**Solution**: Run `npm install`

### Short links don't work

**Solution**: Check that `BASE_URL` in `.env` matches your actual domain

### Database locked error

**Solution**: Only run one instance of the bot at a time

## 📝 License

MIT - Free to use, modify, and distribute!

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Star the repo if you find it useful!

## 💡 Future Ideas (Optional Upgrades)

- [ ] Add expiration dates for links
- [ ] Custom slug support (user chooses short code)
- [ ] QR code generation
- [ ] Admin dashboard with link management
- [ ] Multiple image formats (GIFs, videos)
- [ ] Link password protection

---

Made with ❤️ for Discord communities

**Need help?** Open an issue or reach out!
