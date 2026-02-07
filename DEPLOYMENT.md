# Vercel Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free at vercel.com)
- Your Gmail credentials ready

## Step 1: Push to GitHub

1. **Initialize Git (if not already done):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AI Portfolio"
   ```

2. **Create GitHub repository:**
   - Go to github.com/new
   - Name: `karan-ai-portfolio`
   - Keep it public or private (your choice)
   - Don't initialize with README (you already have code)

3. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/karan-ai-portfolio.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

1. **Sign up/Login to Vercel:**
   - Go to https://vercel.com
   - Sign up with GitHub (easiest)

2. **Import Project:**
   - Click "New Project"
   - Select your `karan-ai-portfolio` repository
   - Click "Import"

3. **Configure Build Settings:**
   - Framework Preset: **Next.js** (auto-detected)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)
   - **Don't change these - they're correct!**

4. **Add Environment Variables:**
   Click "Environment Variables" and add:
   
   ```
   GMAIL_USER = gulatikaran99@gmail.com
   GMAIL_APP_PASSWORD = jnsyuepplqzjjuat
   CONTACT_EMAIL_TO = gulatikaran99@gmail.com
   ```
   
   **Important:** Make sure to add these for **Production** environment

5. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes for build
   - You'll get a URL like: `https://karan-ai-portfolio.vercel.app`

## Step 3: Custom Domain (Optional)

1. **Buy a domain** (Namecheap, GoDaddy, etc.) or use free subdomain
2. In Vercel dashboard → Settings → Domains
3. Add your domain: `karangulatiai.com` or similar
4. Follow DNS instructions (add A record or CNAME)
5. Wait for DNS propagation (5-60 minutes)

## Step 4: Test Your Site

Visit your URL and test:
- ✅ Light/Dark mode toggle works
- ✅ All sections visible
- ✅ Contact form sends emails
- ✅ All links work
- ✅ Responsive on mobile

## Auto-Deployment

Every time you push to `main` branch:
```bash
git add .
git commit -m "Update portfolio"
git push
```
Vercel will automatically rebuild and deploy! 🚀

## Troubleshooting

**Build fails?**
- Check build logs in Vercel dashboard
- Run `npm run build` locally first
- Make sure all dependencies are in package.json

**Contact form not working?**
- Verify environment variables in Vercel
- Check they match your .env.local exactly
- No spaces in GMAIL_APP_PASSWORD

**Site looks broken?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Check browser console for errors

## Your URLs

After deployment:
- **Vercel URL:** https://karan-ai-portfolio.vercel.app
- **GitHub Repo:** https://github.com/YOUR_USERNAME/karan-ai-portfolio
- **Custom Domain:** (add after setup)

## Security Notes

✅ `.env.local` is in `.gitignore` - credentials won't be committed
✅ Environment variables are encrypted in Vercel
✅ Never share your Gmail App Password publicly
✅ You can regenerate App Password anytime at myaccount.google.com/apppasswords
