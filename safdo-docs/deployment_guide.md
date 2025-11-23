# Safdo Crypto Shield - Deployment Guide

**Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.**

## 🎯 Overview

This guide covers deploying Safdo Crypto Shield to production with both frontend and backend services.

---

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Vercel    │ ───> │   Railway   │ ───> │ PostgreSQL  │
│  (Frontend) │      │  (Backend)  │      │  (Database) │
└─────────────┘      └─────────────┘      └─────────────┘
       │                    │                     
       │                    ▼                     
       ▼             ┌─────────────┐             
┌─────────────┐      │   IPFS      │             
│ Polkadot.js │      │(Web3Storage)│             
│  Extension  │      └─────────────┘             
└─────────────┘                                  
```

---

## 📋 Prerequisites

### Required Accounts
- [ ] GitHub account
- [ ] Vercel account (free tier)
- [ ] Railway account (free tier) OR Fly.io
- [ ] Web3.Storage account (free API token)

### Required Tools
- Node.js 20+
- npm 9+
- Git
- PostgreSQL (local development)

---

## 🚀 Local Development Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/safdo-crypto-shield.git
cd safdo-crypto-shield
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install
```

### 3. Set Up Database

```bash
# Install PostgreSQL (Mac)
brew install postgresql@16
brew services start postgresql@16

# Create database
createdb safdo_db

# Set database URL
cd apps/api
cp .env.example .env
# Edit .env and set DATABASE_URL
```

### 4. Run Database Migrations

```bash
cd apps/api
npx prisma migrate dev
npx prisma generate
```

### 5. Configure Environment Variables

**Frontend (.env.local):**
```bash
cd apps/web
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:4000/graphql
EOF
```

**Backend (.env):**
```bash
cd apps/api
cat > .env << EOF
DATABASE_URL="postgresql://user:password@localhost:5432/safdo_db"
JWT_SECRET="your-super-secret-jwt-key-$(openssl rand -hex 32)"
FRONTEND_URL="http://localhost:3000"
WEB3_STORAGE_TOKEN="your-web3-storage-token"
PORT=4000
EOF
```

### 6. Start Development Servers

```bash
# From root directory
npm run dev
```

**Services:**
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- GraphQL Playground: http://localhost:4000/graphql

---

## 🌐 Production Deployment

### Part 1: Deploy Backend to Railway

#### 1. Create Railway Project

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
cd apps/api
railway init
```

#### 2. Add PostgreSQL Database

```bash
# Add PostgreSQL plugin
railway add --plugin postgresql
```

#### 3. Set Environment Variables

In Railway dashboard:
```
NODE_ENV=production
JWT_SECRET=<generate-strong-secret>
FRONTEND_URL=https://your-app.vercel.app
WEB3_STORAGE_TOKEN=<your-token>
```

#### 4. Deploy

```bash
# Railway will auto-detect package.json and deploy
railway up
```

#### 5. Run Migrations

```bash
railway run npx prisma migrate deploy
```

**Your Backend URL:** `https://safdo-api.up.railway.app`

---

### Part 2: Deploy Frontend to Vercel

#### 1. Connect GitHub Repository

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Select `apps/web` as root directory

#### 2. Configure Build Settings

```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

#### 3. Set Environment Variables

```
NEXT_PUBLIC_API_URL=https://safdo-api.up.railway.app/graphql
```

#### 4. Deploy

Click "Deploy" - Vercel will build and deploy automatically.

**Your Frontend URL:** `https://safdo-crypto-shield.vercel.app`

---

## 🔧 Alternative: Deploy Backend to Fly.io

### 1. Install Fly CLI

```bash
curl -L https://fly.io/install.sh | sh
```

### 2. Login and Initialize

```bash
cd apps/api
fly auth login
fly launch
```

### 3. Create Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npx prisma generate

EXPOSE 4000

CMD ["npm", "start"]
```

### 4. Deploy

```bash
fly deploy
```

---

## 🗄️ Database Migrations

### Create New Migration

```bash
cd apps/api
npx prisma migrate dev --name add_new_feature
```

### Deploy Migrations to Production

```bash
# Railway
railway run npx prisma migrate deploy

# Fly.io
fly ssh console -C "npx prisma migrate deploy"
```

### Reset Database (Development Only!)

```bash
npx prisma migrate reset
```

---

## 🔐 Security Checklist

### Environment Variables

- [ ] Strong JWT_SECRET (256-bit)
- [ ] DATABASE_URL not in version control
- [ ] WEB3_STORAGE_TOKEN secured
- [ ] FRONTEND_URL matches production domain

### API Security

- [ ] CORS configured for production URL only
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (via Prisma)

### Frontend Security

- [ ] API calls over HTTPS
- [ ] No sensitive data in localStorage
- [ ] Private keys never sent to server
- [ ] Content Security Policy configured

---

## 📊 Monitoring & Logging

### Set Up Sentry (Error Tracking)

```bash
npm install @sentry/node @sentry/nextjs
```

**Backend (apps/api/src/main.ts):**
```typescript
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

**Frontend (next.config.mjs):**
```javascript
import { withSentryConfig } from '@sentry/nextjs';

export default withSentryConfig(nextConfig, {
  silent: true,
});
```

### Database Monitoring

```bash
# Railway provides built-in metrics
railway logs --service postgresql

# Custom monitoring
npx prisma studio
```

---

## 🧪 Pre-Deployment Checklist

### Code Quality

- [ ] All tests passing
- [ ] No console.errors in production
- [ ] Code linted (`npm run lint`)
- [ ] Build succeeds (`npm run build`)

### Database

- [ ] Migrations applied
- [ ] Backup strategy configured
- [ ] Connection pooling enabled

### Performance

- [ ] Images optimized
- [ ] Bundle size < 500KB
- [ ] API response time < 200ms
- [ ] Database queries optimized

---

## 🔄 CI/CD Pipeline

GitHub Actions automatically:
1. Runs tests on PR
2. Builds application
3. Deploys to Vercel (frontend) on merge to main
4. Deploys to Railway (backend) on merge to main

**Workflow File:** `.github/workflows/ci.yml`

---

## 🐛 Troubleshooting

### Frontend Won't Build

```bash
# Clear Next.js cache
rm -rf apps/web/.next

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Backend Database Connection Fails

```bash
# Check DATABASE_URL format
echo $DATABASE_URL

# Test connection
cd apps/api
npx prisma db pull
```

### Migration Fails

```bash
# Reset migrations (dev only!)
npx prisma migrate reset

# Create baseline migration
npx prisma migrate dev --create-only
```

### CORS Errors

Check `apps/api/src/main.ts`:
```typescript
app.enableCors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
});
```

---

## 📈 Scaling Considerations

### Frontend (Vercel)

- Auto-scales automatically
- CDN caching enabled by default
- Edge functions for optimal performance

### Backend (Railway)

```bash
# Scale up resources
railway scale --service api --cpu 2 --memory 2GB

# Add more instances
railway scale --service api --replicas 3
```

### Database

```bash
# Enable connection pooling
DATABASE_URL="postgresql://user:pass@host:5432/db?connection_limit=10&pool_timeout=30"
```

---

## 💰 Cost Estimation

### Free Tier (Testing)

- **Vercel:** Unlimited deployments
- **Railway:** $5 credit/month
- **Web3.Storage:** 1GB free storage
- **Total:** ~$0-5/month

### Production (1000 users)

- **Vercel Pro:** $20/month
- **Railway:** ~$20-50/month
- **Database:** Included with Railway
- **Total:** ~$40-70/month

---

## 🎓 Post-Deployment

### 1. Domain Setup

```bash
# Vercel
vercel domains add safdo-shield.com

# Railway
railway domain add safdo-api.com
```

### 2. SSL Certificates

Both Vercel and Railway provide automatic SSL certificates.

### 3. Analytics

Add Google Analytics or Plausible:

```typescript
// apps/web/app/layout.tsx
import Analytics from '@vercel/analytics';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Railway/Fly.io
- [ ] Domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Monitoring/logging enabled
- [ ] Backup strategy implemented
- [ ] Documentation updated

---

## 📞 Support

**Deployment Issues:**  
Contact: Deepak Raghunath Raut  
**Documentation:** This deployment guide

**Platform Support:**
- Vercel: https://vercel.com/support
- Railway: https://railway.app/help
- Fly.io: https://fly.io/docs

---

**Guide Version:** 1.0.0  
**Last Updated:** November 23, 2025  
**Copyright:** © 2025 Deepak Raghunath Raut. All Rights Reserved.
