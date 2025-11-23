# Safdo Shield - Presentation Guide

## 🚀 Quick Start for Presenters

This guide will help you deploy and present the Safdo Shield web application to clients.

---

## 📋 Prerequisites

- Node.js and npm installed
- Terminal access
- Internet connection

---

## 🎯 Deployment Steps

### 1. Start the Development Servers

Open a terminal and navigate to the project directory:

```bash
cd /Users/deepakraut/Documents/nftbox-nft-marketplace-script/safdo-shield
```

Start the web application:

```bash
cd apps/web
npm run dev
```

The web app will be running at `http://localhost:3000`

### 2. Create Public Tunnel

Open a **new terminal window** and run:

```bash
cd /Users/deepakraut/Documents/nftbox-nft-marketplace-script/safdo-shield
npx localtunnel --port 3000
```

You'll see output like:
```
your url is: https://[random-name].loca.lt
```

### 3. Get the Tunnel Password

The tunnel password is your **public IP address**. Get it by running:

```bash
curl https://loca.lt/mytunnelpassword
```

> **Note:** This password remains constant as long as your public IP doesn't change (typically stable for home/office networks).

---

## 📤 Sharing with Clients

### Information to Share:

**Live Demo URL:** [Get from tunnel output]  
**Access Password:** [Run: `curl https://loca.lt/mytunnelpassword`]

### Client Instructions:

1. Visit the tunnel URL (from step 2 above)
2. When prompted, enter the tunnel password (from step 3 above)
3. Click "Continue" to access the application

> **Important:** The password prompt only appears once per IP address every 7 days. After the first access, subsequent visits from the same network won't require the password.

---

## 🔄 Restarting the Tunnel

If you need to restart the tunnel (e.g., after closing the terminal):

1. **Stop the existing tunnel** (Ctrl+C in the tunnel terminal)
2. **Restart the tunnel:**
   ```bash
   npx localtunnel --port 3000
   ```
3. **Get the new URL** (it will be different each time)
4. **Get the password** (if your IP changed):
   ```bash
   curl https://loca.lt/mytunnelpassword
   ```

---

## 🎨 Application Features to Demonstrate

### 1. **Landing Page**
- Modern, responsive design
- Feature highlights
- News/Blog section with rich content

### 2. **Dashboard** (Demo Mode)
- Visit: `https://[your-url].loca.lt/dashboard?demo=true`
- Real-time blockchain data simulation
- Security alerts
- Transaction monitoring
- Network status

### 3. **News Section**
- Visit: `https://[your-url].loca.lt/news`
- Multiple article categories
- Individual article pages
- Rich content with images

### 4. **Wallet Connection**
- Polkadot.js extension integration
- Multiple wallet support (Polkadot.js, Talisman, SubWallet)
- Real-time balance updates

---

## 🛠️ Troubleshooting

### Tunnel Not Working?

**Check if the dev server is running:**
```bash
# In one terminal
cd /Users/deepakraut/Documents/nftbox-nft-marketplace-script/safdo-shield/apps/web
npm run dev
```

**Restart the tunnel:**
```bash
# In another terminal
npx localtunnel --port 3000
```

### Password Changed?

Your public IP may have changed. Get the new password:
```bash
curl https://loca.lt/mytunnelpassword
```

### Port Already in Use?

If port 3000 is busy, kill the existing process:
```bash
lsof -ti:3000 | xargs kill -9
```

Then restart the dev server.

---

## 📊 Quick Reference Commands

| Task | Command |
|------|---------|
| Start web app | `cd apps/web && npm run dev` |
| Create tunnel | `npx localtunnel --port 3000` |
| Get tunnel password | `curl https://loca.lt/mytunnelpassword` |
| Check what's on port 3000 | `lsof -i:3000` |
| Kill process on port 3000 | `lsof -ti:3000 \| xargs kill -9` |

---

## 🎬 Presentation Tips

1. **Test Before the Meeting**
   - Start the tunnel 5-10 minutes before the presentation
   - Test the URL yourself in an incognito window
   - Have the password ready to share

2. **Demo Flow Suggestion**
   - Start with the landing page (shows branding and features)
   - Navigate to News section (shows content management)
   - Open Dashboard in demo mode (shows real-time features)
   - Demonstrate wallet connection (if client has Polkadot extension)

3. **Backup Plan**
   - If tunnel fails, show the local version via screen share
   - Keep screenshots of key features ready

4. **After the Presentation**
   - The tunnel stays active as long as the terminal is running
   - You can safely close it after the meeting (Ctrl+C)

---

## 🔐 Security Notes

- The tunnel password is your public IP address
- Localtunnel is safe for demos but not recommended for production
- For production deployment, use Vercel, Netlify, or similar platforms
- Never share sensitive data through the tunnel

---

## 📞 Support

For technical issues during presentation:
- Keep this guide open in a browser tab
- Have the terminal windows visible for quick troubleshooting
- Note the current tunnel URL and password before starting

---

**Last Updated:** November 23, 2025
