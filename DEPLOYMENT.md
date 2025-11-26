# Deployment Guide

This guide covers deploying your Todo List application to various hosting platforms.

## 📦 Build the Application

Before deploying, create a production build:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🌐 Deployment Options

### 1. Vercel (Recommended)

**Easiest deployment with automatic CI/CD**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your app will be live!

**Or use Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel auto-detects Vite and deploys

### 2. Netlify

**Great for static sites with form handling**

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

**Or use Netlify Dashboard:**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder
3. Or connect your Git repository

### 3. GitHub Pages

**Free hosting for public repositories**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/redux-toolkit-todo",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/redux-toolkit-todo/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

### 4. Render

**Free tier with automatic deploys**

1. Go to [render.com](https://render.com)
2. Create a new Static Site
3. Connect your repository
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Deploy!

### 5. Firebase Hosting

**Google's hosting with CDN**

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login and initialize:
```bash
firebase login
firebase init hosting
```

3. Configure:
   - Public directory: `dist`
   - Single-page app: Yes
   - GitHub deploys: Optional

4. Deploy:
```bash
npm run build
firebase deploy
```

## 🔧 Environment Configuration

### Base URL Configuration

If deploying to a subdirectory, update `vite.config.js`:

```javascript
export default defineConfig({
  base: '/your-subdirectory/',
  plugins: [react()],
})
```

### Custom Domain

Most platforms support custom domains:

1. **Vercel/Netlify**: Add domain in dashboard
2. **GitHub Pages**: Add CNAME file to `public/` folder
3. **Firebase**: Configure in Firebase console

## ✅ Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm run preview`
- [ ] Update README with live demo link
- [ ] Verify all features work in production build
- [ ] Check responsive design on mobile
- [ ] Test localStorage persistence
- [ ] Verify all filters work correctly
- [ ] Check browser console for errors

## 🐛 Common Issues

### Blank Page After Deploy

**Problem**: App shows blank page in production

**Solutions**:
1. Check browser console for errors
2. Verify `base` URL in `vite.config.js`
3. Ensure all imports use correct paths
4. Check if assets are loading (Network tab)

### localStorage Not Working

**Problem**: Data doesn't persist

**Solutions**:
1. Check browser privacy settings
2. Verify localStorage is enabled
3. Check for quota exceeded errors
4. Test in incognito mode

### 404 on Refresh

**Problem**: Page not found when refreshing

**Solutions**:
1. Configure server for SPA routing
2. Add `_redirects` file for Netlify:
   ```
   /*    /index.html   200
   ```
3. Add `vercel.json` for Vercel:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/" }]
   }
   ```

## 📊 Performance Optimization

### Before Deploying

1. **Optimize Images**: Compress any images
2. **Code Splitting**: Already handled by Vite
3. **Lazy Loading**: Consider for future features
4. **Bundle Analysis**: Run `npm run build -- --mode analyze`

### After Deploying

1. Test with Lighthouse
2. Check Core Web Vitals
3. Monitor bundle size
4. Set up analytics (optional)

## 🔒 Security Considerations

- ✅ No sensitive data in localStorage
- ✅ No API keys in frontend code
- ✅ HTTPS enabled by default on all platforms
- ✅ Content Security Policy (optional)

## 📈 Monitoring

Consider adding:
- Google Analytics
- Sentry for error tracking
- Vercel Analytics
- Netlify Analytics

## 🚀 Continuous Deployment

All recommended platforms support automatic deployments:

1. Connect your Git repository
2. Every push to main branch triggers deployment
3. Preview deployments for pull requests
4. Automatic rollback on errors

---

**Need Help?** Check the platform-specific documentation or open an issue in the repository.
