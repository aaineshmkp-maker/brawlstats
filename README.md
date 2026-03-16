# BrawlStats - Brawl Stars Profile Tracker

A full-stack Brawl Stars profile tracker with live in-game data sync.

## Features
- Player profile (trophies, level, wins)
- All brawlers with rarity, power, trophies
- Battle log with results and trophy changes
- Club info and member list
- Global leaderboard (Top 200)

## How to Deploy FREE on Render.com (5 minutes)

### Step 1 - Upload to GitHub
1. Go to github.com → New Repository → name it `brawlstats`
2. Upload all these files (drag & drop)
3. Click "Commit changes"

### Step 2 - Deploy on Render
1. Go to render.com → Sign up free
2. Click "New +" → "Web Service"
3. Connect your GitHub → Select `brawlstats` repo
4. Fill in:
   - **Name**: brawlstats
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Click "Create Web Service"
6. Wait 2 minutes → Your site is LIVE!

### Step 3 - Use it!
Visit your Render URL (e.g. `https://brawlstats.onrender.com`)
Enter any player tag like `#PP92R8CO2` and hit Search!

## Local Development
```bash
npm install
npm start
# Open http://localhost:3000
```

## Files
- `server.js` — Node.js backend proxy (bypasses CORS)
- `public/index.html` — Full frontend UI
- `package.json` — Dependencies
