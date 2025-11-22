# 🚀 Vercel Deployment Guide - Public Website

Complete guide to deploy the Grampanchayat public website to Vercel.

## ✅ Pre-Deployment Checklist

- [ ] Backend deployed on Render and working
- [ ] Backend URL available (e.g., `https://grampanchayat-backend.onrender.com`)
- [ ] Code is working locally without errors
- [ ] All dependencies in package.json
- [ ] Environment variables documented
- [ ] Images loading from Supabase

## 📦 Required Information

### Backend API URL

You need your deployed backend URL from Render:

```
https://your-backend.onrender.com/api
```

Get this from:

- Render Dashboard → Your Service → URL at top

## 🌐 Vercel Deployment Steps

### Step 1: Push to GitHub (if not done)

```bash
cd "G:\gp New"
git add static_basic/
git commit -m "Prepare website for Vercel deployment"
git push origin main
```

### Step 2: Sign Up / Login to Vercel

1. Go to: https://vercel.com
2. Click: **"Sign Up"** (or Login if you have account)
3. Choose: **"Continue with GitHub"**
4. Authorize Vercel to access your repositories

### Step 3: Import Project

1. From Vercel Dashboard, click: **"Add New..."** → **"Project"**
2. Click: **"Import Git Repository"**
3. Find and select: Your `grampanchayat-website` repository
4. Click: **"Import"**

### Step 4: Configure Project

You'll see the "Configure Project" screen:

**Framework Preset:**

```
Next.js (auto-detected)
```

**Root Directory:**

```
static_basic
```

Click: **"Edit"** → Select `static_basic` folder → Click **"Continue"**

**Build and Output Settings:**

```
Build Command: npm run build (auto-filled)
Output Directory: .next (auto-filled)
Install Command: npm install (auto-filled)
```

Leave these as default ✅

### Step 5: Add Environment Variables

Click: **"Environment Variables"** section

Add this variable:

**Key:**

```
NEXT_PUBLIC_API_URL
```

**Value:**

```
https://your-backend.onrender.com/api
```

(Replace with your actual Render backend URL)

**Environment:**

- ✅ Production
- ✅ Preview
- ✅ Development

Click: **"Add"**

### Step 6: Deploy

1. Review all settings
2. Click: **"Deploy"**
3. Wait for deployment (2-5 minutes)
4. Watch the build logs

### Step 7: Get Your Website URL

After successful deployment:

```
https://grampanchayat-website.vercel.app
```

Or your custom domain:

```
https://your-project-name.vercel.app
```

### Step 8: Verify Deployment

Test your website:

1. **Home Page:**

   ```
   https://your-website.vercel.app
   ```

   Should load with all content

2. **Check Officials Section:**

   - Should show 3 key officials
   - Images should load from Supabase

3. **Check Gallery:**

   - Should show 4 images on home page
   - Images should load properly

4. **Check Announcements:**

   - Should load from backend API
   - Documents should be accessible

5. **Test All Pages:**
   - About → Introduction
   - About → Administration
   - Services
   - Gallery
   - Announcements
   - Contact

### Step 9: Update Backend CORS

Now update your backend to allow requests from Vercel:

1. Go to: Render Dashboard
2. Open: Your backend service
3. Click: **"Environment"** tab
4. Find: `CORS_ORIGINS`
5. Update to include your website URL:
   ```
   https://your-admin.vercel.app,https://your-website.vercel.app
   ```
6. Click: **"Save Changes"**
7. Wait for auto-redeploy (~2 min)

## 🔧 Vercel Configuration Files

### package.json ✅

- `engines` field added for Node version
- Build scripts configured

### next.config.mjs ✅

- Image domains configured for Supabase
- Compression enabled
- Headers optimized

### vercel.json ✅

- Framework specified
- Region set to Singapore
- Environment variables configured

### .gitignore ✅

- Environment files excluded
- Build directories excluded
- Vercel directory excluded

## 📱 Features Enabled

✅ **Automatic HTTPS** - Free SSL certificate  
✅ **Global CDN** - Fast content delivery  
✅ **Automatic Deployments** - On git push  
✅ **Preview Deployments** - For pull requests  
✅ **Edge Network** - Low latency worldwide  
✅ **Analytics** - Built-in (optional to enable)  
✅ **Image Optimization** - Next.js Image component

## 🔄 Continuous Deployment

### Auto-Deploy on Push

Every time you push to `main` branch:

```bash
git push origin main
```

Vercel automatically:

1. Detects changes in `static_basic/` folder
2. Builds the project
3. Deploys to production
4. Updates your live URL

### Preview Deployments

For branches or pull requests:

- Vercel creates preview URLs
- Test changes before merging
- Separate from production

## 🌐 Custom Domain Setup (Optional)

### Add Your Domain

1. Go to: Project Settings → Domains
2. Click: **"Add Domain"**
3. Enter: `www.yourvillage.gov.in`
4. Click: **"Add"**

### Configure DNS

Vercel will show DNS instructions:

**For Root Domain (example.com):**

```
Type: A
Name: @
Value: 76.76.21.21
```

**For Subdomain (www.example.com):**

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### SSL Certificate

- Automatic and free
- Enabled within minutes
- Auto-renews

## 🐛 Troubleshooting

### Build Failed

**Error:** "Build failed with exit code 1"

**Check:**

- Build logs in Vercel dashboard
- No TypeScript errors locally
- All dependencies installed
- No missing imports

**Solution:**

```bash
# Test build locally
cd static_basic
npm install
npm run build
```

### Images Not Loading

**Error:** Images show broken icon

**Check:**

- Supabase hostname in next.config.mjs
- Image URLs are correct
- Supabase bucket is public

**Solution:**

- Verify `*.supabase.co` in next.config.mjs
- Check image URLs in browser console

### API Calls Failing

**Error:** "Failed to fetch" or CORS errors

**Check:**

- NEXT_PUBLIC_API_URL is set correctly
- Backend is running on Render
- CORS_ORIGINS includes website URL

**Solution:**

1. Check environment variables in Vercel
2. Verify backend CORS configuration
3. Test backend endpoint directly

### Environment Variables Not Working

**Error:** API URL is undefined

**Check:**

- Variable name starts with `NEXT_PUBLIC_`
- Variable is set in Vercel dashboard
- Redeployed after adding variable

**Solution:**

1. Go to: Project Settings → Environment Variables
2. Verify `NEXT_PUBLIC_API_URL` exists
3. Click: Deployments → Redeploy

### Pages Not Found (404)

**Error:** 404 on page routes

**Check:**

- File structure is correct
- All pages exported properly
- No dynamic routes missing

**Solution:**

- Check file names in `app/` folder
- Ensure `page.tsx` files exist
- Rebuild and redeploy

## 📊 Monitoring & Analytics

### Vercel Analytics (Optional)

1. Go to: Project → Analytics tab
2. Click: **"Enable Analytics"**
3. Free tier includes:
   - Page views
   - Visitors
   - Top pages
   - Referrers

### Performance Monitoring

1. Go to: Project → Speed Insights
2. Enable to track:
   - Core Web Vitals
   - Page load times
   - Performance scores

### Function Logs

View serverless function logs:

1. Go to: Project → Functions
2. Select function
3. View real-time logs

## 🔒 Security Best Practices

- ✅ HTTPS enabled by default
- ✅ Environment variables encrypted
- ✅ No sensitive data in code
- ✅ CORS properly configured
- ✅ Headers secured
- ✅ Dependencies updated

## 📈 Performance Optimization

### Already Configured

- ✅ Next.js Image optimization
- ✅ Compression enabled
- ✅ Static page generation
- ✅ Code splitting
- ✅ Asset optimization

### Recommendations

- Use Next.js Image component for all images
- Lazy load components where possible
- Minimize client-side JavaScript
- Use static generation for unchanging pages

## 💰 Pricing

### Hobby Plan (Free)

```
✅ Unlimited deployments
✅ 100 GB bandwidth/month
✅ Automatic HTTPS
✅ Preview deployments
✅ Analytics (basic)
Cost: $0/month
```

### Pro Plan

```
✅ Everything in Hobby
✅ 1 TB bandwidth/month
✅ Advanced analytics
✅ Password protection
✅ Priority support
Cost: $20/month
```

## ✅ Post-Deployment Checklist

- [ ] Website accessible at Vercel URL
- [ ] All pages load correctly
- [ ] Images display from Supabase
- [ ] API calls work (announcements, officials, etc.)
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Backend CORS updated
- [ ] Navigation works
- [ ] Links are functional
- [ ] Forms work (if any)

## 🔄 Making Updates

### Update Content

1. Admin uploads new content
2. Website automatically fetches from API
3. No redeployment needed

### Update Code

```bash
# Make changes locally
cd static_basic
# Test changes
npm run dev
# Commit and push
git add .
git commit -m "Update website"
git push origin main
# Vercel auto-deploys
```

### Rollback Deployment

1. Go to: Deployments
2. Find: Previous working deployment
3. Click: **"..."** → **"Promote to Production"**

## 📝 Environment Variables Reference

### Production (.env.production)

```bash
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
```

### Development (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🎯 Success Indicators

### Website is Successfully Deployed When:

✅ Home page loads with all sections  
✅ Officials section shows 3 people  
✅ Gallery shows 4 images  
✅ All images load from Supabase  
✅ Announcements load from API  
✅ All navigation links work  
✅ Mobile responsive  
✅ No console errors  
✅ Page load time < 3 seconds

## 🆘 Getting Help

### Vercel Resources

- **Docs:** https://vercel.com/docs
- **Support:** https://vercel.com/support
- **Community:** https://github.com/vercel/vercel/discussions
- **Status:** https://vercel-status.com

### Common Issues Forum

- Search Vercel discussions
- Check Next.js documentation
- Review deployment logs

## 🎉 Congratulations!

Your public website is now live on Vercel!

**Website URL:**

```
https://your-website.vercel.app
```

**Next Steps:**

1. Share website URL with community
2. Test all features thoroughly
3. Monitor analytics
4. Gather user feedback
5. Deploy admin panel next

---

**Need to deploy admin panel?**
See: `admin/VERCEL_DEPLOYMENT.md`

**Need help?**
Check: `DEPLOYMENT_GUIDE.md` for complete system deployment
