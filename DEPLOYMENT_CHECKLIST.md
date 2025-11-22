# ✅ Website Deployment Checklist - Vercel

Quick checklist for deploying the Grampanchayat public website to Vercel.

## 📋 Pre-Deployment

- [ ] Backend is deployed and running on Render
- [ ] Backend URL available and tested
- [ ] Code tested locally (`npm run dev`)
- [ ] No console errors in browser
- [ ] All pages load correctly
- [ ] Images display from Supabase
- [ ] API calls work

## 🔧 Preparation

- [ ] `.env.example` created
- [ ] `.env.production` has backend URL
- [ ] `package.json` has engines field
- [ ] `next.config.mjs` configured for Supabase
- [ ] `.gitignore` excludes .env files
- [ ] Code committed to GitHub

## 🚀 Vercel Setup

### Account & Import

- [ ] Signed up/logged in to Vercel
- [ ] Connected GitHub account
- [ ] Repository imported
- [ ] Project created

### Configuration

- [ ] Root directory set to `static_basic`
- [ ] Framework detected as Next.js
- [ ] Build command: `npm run build`
- [ ] Output directory: `.next`
- [ ] Install command: `npm install`

### Environment Variables

- [ ] Added `NEXT_PUBLIC_API_URL`
- [ ] Value is backend URL + `/api`
- [ ] Set for Production
- [ ] Set for Preview
- [ ] Set for Development

### Deploy

- [ ] Clicked "Deploy" button
- [ ] Deployment succeeded
- [ ] No build errors
- [ ] Website URL obtained

## 🧪 Post-Deployment Testing

### Basic Checks

- [ ] Website loads at Vercel URL
- [ ] Home page displays correctly
- [ ] No 404 errors
- [ ] No console errors

### Content Verification

- [ ] Hero section shows village name
- [ ] Officials section shows 3 people
- [ ] Gallery shows 4 images
- [ ] All images load from Supabase
- [ ] Announcements load from API

### Page Testing

- [ ] Home page (/)
- [ ] About → Introduction
- [ ] About → Administration
- [ ] Services page
- [ ] Gallery page (all images)
- [ ] Announcements page
- [ ] Contact page

### Functionality Testing

- [ ] Navigation menu works
- [ ] All links functional
- [ ] Language switching works
- [ ] Mobile responsive
- [ ] Image lightbox works (if applicable)
- [ ] Download buttons work

### API Integration

- [ ] Grampanchayat info loads
- [ ] Representatives display
- [ ] Announcements fetch correctly
- [ ] Certificates list loads
- [ ] Gallery images fetch
- [ ] No CORS errors

## 🔄 Backend CORS Update

- [ ] Opened Render dashboard
- [ ] Found backend service
- [ ] Went to Environment tab
- [ ] Updated CORS_ORIGINS with Vercel URL
- [ ] Format: `https://admin-url,https://website-url`
- [ ] No spaces, no trailing slashes
- [ ] Saved changes
- [ ] Backend redeployed
- [ ] Tested API calls again

## 📱 Device Testing

### Desktop

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile

- [ ] iPhone/iOS Safari
- [ ] Android Chrome
- [ ] Responsive design works
- [ ] Touch interactions work

### Tablet

- [ ] iPad
- [ ] Android tablet
- [ ] Layout adapts correctly

## ⚡ Performance Check

- [ ] Page load time < 3 seconds
- [ ] Images load quickly
- [ ] No layout shift
- [ ] Smooth scrolling
- [ ] No performance warnings

## 🔒 Security Check

- [ ] HTTPS enabled (automatic)
- [ ] SSL certificate active
- [ ] No mixed content warnings
- [ ] Environment variables not exposed
- [ ] API keys secure

## 📊 Final Verification

### URL Check

```
Website URL: https://_________________.vercel.app
Backend URL: https://_________________.onrender.com
```

### Test Endpoints

```bash
# From browser console
fetch('YOUR_WEBSITE_URL/api/test')
  .then(r => r.json())
  .then(console.log)
```

### Important URLs

- [ ] Saved website URL
- [ ] Saved Vercel dashboard URL
- [ ] Documented deployment date
- [ ] Noted any issues

## 🎯 Success Criteria

Website is successfully deployed when:

✅ All pages load without errors  
✅ Images display from Supabase  
✅ API data loads correctly  
✅ Navigation works perfectly  
✅ Mobile responsive  
✅ No console errors  
✅ CORS configured properly  
✅ Performance is good  
✅ Ready for public use

## 📝 Deployment Information

**Deployed By:** ********\_\_\_\_********

**Deployment Date:** ********\_\_\_\_********

**Website URL:** ********\_\_\_\_********

**Backend URL:** ********\_\_\_\_********

**Notes:**

---

---

---

## 🐛 Common Issues & Solutions

### Issue: Build Failed

**Solution:**

- Check build logs in Vercel
- Test `npm run build` locally
- Fix any TypeScript errors
- Verify all imports exist

### Issue: Images Not Loading

**Solution:**

- Check `next.config.mjs` has Supabase domain
- Verify image URLs in console
- Check Supabase bucket is public

### Issue: API Calls Fail

**Solution:**

- Verify `NEXT_PUBLIC_API_URL` is set
- Check backend is running
- Update CORS in backend
- Test backend endpoint directly

### Issue: Pages Not Found

**Solution:**

- Verify file structure in `app/` folder
- Check `page.tsx` files exist
- Ensure no naming conflicts
- Rebuild and redeploy

### Issue: Environment Variable Not Working

**Solution:**

- Check variable name has `NEXT_PUBLIC_` prefix
- Redeploy after adding variable
- Clear cache and rebuild
- Verify in Vercel settings

## 🔄 Next Steps

After successful deployment:

- [ ] Share website URL with stakeholders
- [ ] Update documentation with URL
- [ ] Deploy admin panel (see admin/VERCEL_DEPLOYMENT.md)
- [ ] Set up monitoring
- [ ] Enable analytics (optional)
- [ ] Configure custom domain (optional)
- [ ] Test with real users
- [ ] Gather feedback
- [ ] Plan improvements

## 🎉 Congratulations!

Your public website is live and accessible to citizens!

**Website:** https://your-website.vercel.app

**Next:** Deploy admin panel to manage content

---

For detailed instructions, see: [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)
