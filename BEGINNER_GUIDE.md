# 🎯 Complete Beginner's Guide

Never made a Discord bot before? No problem! Follow these steps **exactly**.

## Step 1: Install Node.js

### Windows
1. Go to https://nodejs.org/
2. Download the "LTS" version (left button)
3. Run the installer → Click "Next" through everything
4. Open Command Prompt and type: `node --version`
   - You should see something like `v20.10.0`

### Mac
1. Open Terminal
2. Install Homebrew first (if you don't have it):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Then install Node.js:
   ```bash
   brew install node
   ```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install nodejs npm
node --version
```

## Step 2: Create Your Discord Bot

### 2.1 Go to Discord Developer Portal
1. Visit: https://discord.com/developers/applications
2. Log in with your Discord account
3. Click the blue **"New Application"** button (top right)
4. Give it a name (e.g., "Image Shortener")
5. Click **"Create"**

### 2.2 Make it a Bot
1. On the left sidebar, click **"Bot"**
2. Click **"Add Bot"** → Confirm **"Yes, do it!"**
3. You now have a bot! 🎉

### 2.3 Get Your Bot Token
1. Under the bot's username, click **"Reset Token"**
2. Click **"Copy"** to copy your token
3. **⚠️ IMPORTANT**: Never share this token! It's like a password

### 2.4 Enable Required Settings
Scroll down to **"Privileged Gateway Intents"**:
- ✅ Turn ON **"Message Content Intent"**
- Click **"Save Changes"**

### 2.5 Invite Bot to Your Server
1. On the left sidebar, click **"OAuth2"** → **"URL Generator"**
2. Under **"Scopes"**, check:
   - ✅ `bot`
3. Under **"Bot Permissions"**, check:
   - ✅ Send Messages
   - ✅ Embed Links
   - ✅ Read Message History
   - ✅ View Channels
4. Scroll down and **copy the Generated URL**
5. Paste that URL in your browser
6. Select your server → Click **"Authorize"**
7. Your bot is now in your server! (It'll be offline until we run the code)

## Step 3: Download & Setup the Bot Code

### 3.1 Download the Files
1. Download all the bot files to a folder (e.g., `C:\discord-bot` or `~/discord-bot`)
2. Make sure you have these files:
   - `bot.js`
   - `package.json`
   - `.env.example`
   - `README.md`

### 3.2 Open Terminal/Command Prompt in the Folder

**Windows:**
1. Open the folder in File Explorer
2. Click in the address bar, type `cmd`, press Enter

**Mac/Linux:**
1. Open Terminal
2. Type `cd ` (with a space), then drag the folder into Terminal
3. Press Enter

### 3.3 Install Dependencies
In the terminal, type:
```bash
npm install
```

Wait for it to finish (might take 1-2 minutes). You'll see a bunch of text scrolling.

### 3.4 Create Your .env File
1. In the bot folder, find `.env.example`
2. Make a copy and rename it to `.env` (remove the .example)
3. Open `.env` in Notepad (Windows) or TextEdit (Mac)
4. Replace `your_bot_token_here` with the token you copied earlier
5. It should look like:
   ```
   DISCORD_BOT_TOKEN=MTIzNDU2Nzg5MDEyMzQ1Njc4OQ.GhIjKl.MnOpQrStUvWxYz123456789
   PORT=3000
   BASE_URL=http://localhost:3000
   ```
6. **Save the file**

## Step 4: Run Your Bot!

In the terminal, type:
```bash
npm start
```

You should see:
```
✅ Bot logged in as YourBot#1234
✅ Web server running on port 3000
✅ Serving short links at: http://localhost:3000
```

**🎉 Your bot is now ONLINE!**

## Step 5: Test It

1. Go to your Discord server
2. Upload an image in any channel
3. The bot should reply with a short link!
4. Click the link to verify it works

## Step 6: Keep It Running

### Option A: Run on Your Computer
Your bot only runs while your computer is on and the terminal is open.

**To keep it running 24/7 on your computer:**
```bash
npm install -g pm2
pm2 start bot.js
pm2 save
```

### Option B: Free Cloud Hosting (Recommended)

#### Using Render.com (Free Forever)

1. Create account at https://render.com
2. Click **"New +"** → **"Web Service"**
3. Choose **"Build and deploy from a Git repository"**
4. Connect your GitHub account
5. Upload your bot code to GitHub first:
   - Go to https://github.com/new
   - Create a new repository
   - Upload all your bot files (except `.env`!)
6. Back in Render, select your repository
7. Fill in:
   - **Name**: `my-discord-bot`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
8. Click **"Advanced"** → Add environment variable:
   - **Key**: `DISCORD_BOT_TOKEN`
   - **Value**: [paste your bot token]
9. Add another variable:
   - **Key**: `BASE_URL`
   - **Value**: `https://my-discord-bot.onrender.com` (use your actual Render app name)
10. Click **"Create Web Service"**

Wait 2-3 minutes for deployment. Your bot is now running 24/7 for FREE!

## Common Issues

### "Cannot find module 'discord.js'"
**Fix**: Run `npm install` in the bot folder

### Bot doesn't respond
**Fix**: Make sure "Message Content Intent" is enabled in Discord Developer Portal

### "Invalid token"
**Fix**: Double-check your token in `.env` file. Get a new one from Discord Developer Portal if needed.

### Short links don't work
**Fix**: 
- If running locally: Make sure bot is running and go to `http://localhost:3000/abc123`
- If on Render: Use your Render URL like `https://yourapp.onrender.com/abc123`

## Need More Help?

1. Read the full README.md
2. Check Discord Developer Docs: https://discord.com/developers/docs
3. Google your exact error message
4. Ask in Discord bot development communities

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Start bot
npm start

# Stop bot (press Ctrl+C in terminal)

# View bot logs with PM2
pm2 logs

# Restart bot with PM2
pm2 restart bot.js
```

---

**You did it! 🎉** Your bot is now shortening Discord image links!
