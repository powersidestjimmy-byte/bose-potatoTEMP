# 1142 Labs Website — Vercel Deployment Guide

**Package:** `1142labs-vercel-ready.zip`  
**Date:** May 26, 2026  
**Status:** Ready for Vercel Deployment  

---

## 📦 What's Included

The `1142labs-vercel-ready.zip` contains a complete, production-ready website with:

### Pages (19 HTML files)
- **index.html** — Homepage with "Scientific Fate Decoded" hero
- **research_breakthroughs.html** — Unified research hub
- **1142_chemicals.html** — Chemical database
- **calculators.html** — Combo calculator + withdrawal timeline
- **1142-toke-times.html** — Ritual timeline (11:42 PM - 11:42 AM)
- **about.html** — Cole Everdark - The Creator
- **creators.html** — Creators and personas
- **vision.html** — 1142 Vision and philosophy
- **archive.html** — Research archive
- **posters.html** — Poster gallery (25+ images)
- **socials.html** — Social media network
- **resources.html** — External resources
- **chemlog.html** — Chemical log
- **blog.html** — Blog
- **crypto.html** — $1142 Token info
- **graphics.html** — Graphics showcase
- **links.html** — Links directory
- **memorial.html** — Memorial page
- **research.html** / **breakthroughs.html** / **calculator.html** / **chemicals.html** — Legacy pages (redirected)

### Assets
- **assets/fonts/** — Self-hosted fonts (Streamster, Orbitron, etc.)
- **assets/images/** — All images (hero, posters, OG images, etc.)
- **assets/css/** — Global stylesheet (global.css)
- **assets/fx.js** — JavaScript effects (custom cursor, glitch, etc.)
- **assets/posters/** — 25 poster images

### Configuration Files
- **vercel.json** — Vercel routing configuration
- **sitemap.xml** — SEO sitemap
- **robots.txt** — Search engine rules
- **README.md** — Comprehensive documentation

---

## 🚀 Deployment Instructions

### Step 1: Extract the ZIP
```bash
unzip 1142labs-vercel-ready.zip
cd 1142-build/
```

### Step 2: Deploy to Vercel

#### Option A: Vercel CLI (Recommended)
```bash
# Install Vercel CLI if you haven't already
npm i -g vercel

# Deploy to production
vercel deploy --prod
```

#### Option B: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Drag and drop the `1142-build/` folder
4. Vercel auto-detects it as a static site
5. Click "Deploy"

#### Option C: GitHub + Auto-Deploy
```bash
# Create a new GitHub repo
git init
git add .
git commit -m "feat: 1142 Labs website - Scientific Fate Decoded"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/1142labs.git
git push -u origin main

# Connect to Vercel via GitHub
# Vercel auto-deploys on every push
```

---

## ✅ Post-Deployment Verification

### Smoke Tests
Run these checks after deployment:

1. **Homepage**
   - [ ] Navigate to `/`
   - [ ] Verify "Scientific Fate Decoded" headline appears
   - [ ] Verify event line: "A 12-HOUR SKILL ENHANCING EXPERIENCE ∞ EVERY 22ND · 11:42 PM → 11:42 AM ∞"
   - [ ] Verify crystal burst background image loads
   - [ ] Verify custom cursor works (cyan glow)

2. **Navigation**
   - [ ] Click all nav links
   - [ ] Verify no 404 errors
   - [ ] Verify page titles update correctly

3. **Key Pages**
   - [ ] `/research-breakthroughs` — Research hub loads
   - [ ] `/calculators` — Calculators page loads with clock widget
   - [ ] `/1142-toke-times` — Ritual timeline loads
   - [ ] `/posters` — Poster gallery loads with 25 images
   - [ ] `/about` — Creator page loads

4. **Mobile**
   - [ ] Test on mobile device/browser
   - [ ] Verify responsive layout
   - [ ] Verify touch targets are ≥44px
   - [ ] Verify nav drawer opens/closes

5. **SEO**
   - [ ] Check page source for meta tags
   - [ ] Verify OG image appears in social share preview
   - [ ] Test with [Facebook Debugger](https://developers.facebook.com/tools/debug/)
   - [ ] Test with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

6. **Performance**
   - [ ] Check Lighthouse score
   - [ ] Verify images load quickly
   - [ ] Verify fonts render properly (Streamster, Orbitron)
   - [ ] Check for console errors

7. **Browser Console**
   - [ ] Open DevTools (F12)
   - [ ] Check Console tab
   - [ ] Verify no red errors
   - [ ] Verify no 404 warnings for assets

---

## 🔧 Configuration Details

### Vercel Routing (vercel.json)
The `vercel.json` file configures:
- Clean URLs (access `/page` not `/page.html`)
- 301 redirects for old URLs
- Custom headers for caching
- Proper MIME types

### DNS/Domain
To use your custom domain:
1. Go to Vercel Project Settings → Domains
2. Add your domain (e.g., `1142labs.com`)
3. Update DNS records at your domain registrar
4. Vercel provides DNS instructions

### Environment Variables
No environment variables required — this is a static site.

---

## 📊 File Manifest

```
1142-build/
├── index.html                    (57 KB) — Homepage
├── research_breakthroughs.html   (71 KB) — Research hub
├── 1142_chemicals.html           (67 KB) — Chemicals DB
├── calculators.html              (53 KB) — Calculators
├── 1142-toke-times.html          (46 KB) — Ritual timeline
├── about.html                    (25 KB) — Creator
├── creators.html                 (23 KB) — Creators
├── vision.html                   (19 KB) — Vision
├── archive.html                  (37 KB) — Archive
├── posters.html                  (39 KB) — Posters
├── socials.html                  (53 KB) — Socials
├── resources.html                (20 KB) — Resources
├── chemlog.html                  (48 KB) — Chem log
├── blog.html                     (46 KB) — Blog
├── crypto.html                   (40 KB) — Crypto
├── graphics.html                 (19 KB) — Graphics
├── links.html                    (20 KB) — Links
├── memorial.html                 (15 KB) — Memorial
├── research.html                 (22 KB) — Legacy research
├── breakthroughs.html            (46 KB) — Legacy breakthroughs
├── calculator.html               (32 KB) — Legacy calculator
├── chemicals.html                (26 KB) — Legacy chemicals
├── assets/
│   ├── global.css                — Global stylesheet
│   ├── fx.js                     — JavaScript effects
│   ├── fonts/                    — Self-hosted fonts
│   ├── images/                   — All images (~30 MB)
│   └── css/                      — Additional CSS
├── posters/                      — 25 poster images (~50 MB)
├── vercel.json                   — Vercel config
├── sitemap.xml                   — SEO sitemap
├── robots.txt                    — Robots rules
└── README.md                     — Documentation

Total Size: ~119 MB (mostly images)
```

---

## 🎯 Key Features

✨ **Homepage**
- Crystal burst hero image
- "Scientific Fate Decoded" headline
- Event line with 12-hour cycle
- Five-phase architecture cards

🧠 **Research Hub**
- Unified research breakthroughs
- Chemical database
- Substance profiles

⚙️ **Interactive Tools**
- Substance combo calculator
- Withdrawal timeline
- Temporal grid clock

📂 **Archive & Content**
- Ritual timeline (7 nodes)
- Poster gallery (25+ images)
- Creator personas
- Vision and philosophy

🎨 **Design**
- Cyberpunk aesthetic
- Neon cyan/magenta accents
- Custom cursor with glow
- Scanlines overlay
- Glitch effects on hover

📱 **Responsive**
- Mobile-first design
- Touch-friendly (≥44px targets)
- Optimized for all devices

🔍 **SEO**
- Meta tags on all pages
- OG images for social sharing
- Structured data (JSON-LD)
- Sitemap and robots.txt

---

## 🆘 Troubleshooting

### Issue: Images not loading
**Solution:** Verify `assets/images/` folder is included in the ZIP. Check browser console for 404 errors.

### Issue: Custom fonts not rendering
**Solution:** Verify `assets/fonts/` folder is included. Check CSS `@font-face` declarations reference correct paths.

### Issue: Styles not applied
**Solution:** Verify `assets/global.css` exists and is referenced in HTML `<link>` tags. Check for CSS path errors.

### Issue: 404 on subpages
**Solution:** Verify `vercel.json` is present and configured correctly. Vercel should handle clean URLs automatically.

### Issue: Custom cursor not working
**Solution:** Verify `assets/fx.js` is loaded. Check browser console for JavaScript errors.

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **1142 Labs Live:** https://1142labs.com (reference)
- **README.md:** Included in the package
- **vercel.json:** Routing configuration reference

---

## ✅ Final Checklist

Before deploying to production:

- [ ] Extract ZIP file successfully
- [ ] Verify all 19 HTML files present
- [ ] Verify assets/ folder with fonts, images, CSS, JS
- [ ] Verify posters/ folder with 25 images
- [ ] Verify vercel.json, sitemap.xml, robots.txt present
- [ ] Test locally (if possible)
- [ ] Deploy to Vercel staging first
- [ ] Run smoke tests on staging
- [ ] Deploy to production
- [ ] Run smoke tests on production
- [ ] Verify custom domain (if applicable)
- [ ] Test on mobile device
- [ ] Share with team/stakeholders

---

**An EverDark Production · Est. Dec 22, 2019**  
In loving memory of Katrina Jade Mutch Hasler ♥

**Ready to deploy!** 🚀
