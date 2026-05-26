# 1142 Labs — Tomorrow's Solutions Today

**Live URL:** https://1142labs.com  
**Platform:** Vercel (static deployment)  
**Built:** May 26, 2026

---

## 🚀 Deploy to Vercel

### Method 1: Vercel CLI (Recommended)
```bash
vercel deploy --prod
```

### Method 2: Vercel Dashboard
1. Go to vercel.com → your `1142labs` project
2. Drag and drop this folder into the deploy area, OR
3. Push contents to your connected GitHub repo

### Method 3: GitHub + Auto-Deploy
```bash
git clone <your-repo>
cp -r ./* <your-repo>/
cd <your-repo>
git add -A
git commit -m "feat: 1142 Labs website - Scientific Fate Decoded"
git push origin main
# Vercel auto-deploys on push
```

---

## 📁 Directory Structure

```
1142labs-website/
├── index.html                    # Homepage - Scientific Fate Decoded
├── research_breakthroughs.html   # Research Hub
├── 1142_chemicals.html           # Chemicals Database
├── calculators.html              # Combo Calculator + Withdrawal Timeline
├── 1142-toke-times.html          # Ritual Timeline (11:42 PM - 11:42 AM)
├── about.html                    # The Creator
├── creators.html                 # Creators
├── vision.html                   # Vision
├── archive.html                  # Archive
├── posters.html                  # Posters Gallery
├── socials.html                  # Network / Socials
├── resources.html                # Resources
├── chemlog.html                  # Chem Log
├── blog.html                     # Blog
├── crypto.html                   # $1142 Token
├── assets/
│   ├── global.css               # Global stylesheet
│   ├── fx.js                    # Global effects script
│   ├── fonts/                   # Self-hosted fonts
│   ├── images/                  # All images (posters, hero, etc.)
│   └── css/                     # Additional CSS files
├── posters/                     # Poster images directory
├── vercel.json                  # Vercel routing config
├── sitemap.xml                  # XML sitemap
├── robots.txt                   # Robots rules
└── README.md                    # This file
```

---

## ✨ Features

- **Homepage Hero:** "Scientific Fate Decoded" with crystal burst background
- **Event Line:** "A 12-HOUR SKILL ENHANCING EXPERIENCE ∞ EVERY 22ND · 11:42 PM → 11:42 AM ∞"
- **Five-Phase Architecture:** The Void, The Brain, The Engine, The Creator, The Archive
- **Research Hub:** Unified research breakthroughs and chemical database
- **Interactive Tools:** Substance combo calculator, withdrawal timeline
- **Ritual Timeline:** 7-node timeline with temporal grid clock
- **Poster Gallery:** 25+ curated posters and artwork
- **Responsive Design:** Mobile-first, optimized for all devices
- **SEO Optimized:** Meta tags, OG images, structured data, sitemap
- **Custom Fonts:** Streamster, Orbitron, Rajdhani, Share Tech Mono
- **Cyberpunk Aesthetic:** Neon cyan/magenta, glitch effects, scanlines

---

## 🎨 Design System

### Color Palette
- **Primary:** Cyan (#00F0FF)
- **Secondary:** Magenta (#EC4899), Purple (#8B5CF6)
- **Background:** Void Black (#0A0A0A)
- **Text:** Off-white (#F0F4FF)

### Typography
- **Hero/Display:** Streamster, Orbitron
- **Headers:** Bebas Neue, Orbitron
- **Body:** Rajdhani, IBM Plex Mono
- **Monospace:** Share Tech Mono

### Effects
- Custom cursor with cyan glow
- Scanlines overlay
- Grain texture
- Glitch animations on hover
- Rotating border glow boxes
- Animated HUD navigation

---

## 📊 Smoke Test Checklist (Post-Deploy)

- [ ] Homepage loads with "Scientific Fate Decoded" hero
- [ ] Event line displays: "A 12-HOUR SKILL ENHANCING EXPERIENCE ∞ EVERY 22ND · 11:42 PM → 11:42 AM ∞"
- [ ] `/research-breakthroughs` loads the unified research hub
- [ ] `/calculators` loads with both calculators + clock widget
- [ ] `/1142-toke-times` loads 7-node timeline + temporal grid clock
- [ ] Mobile nav drawer opens and all links work
- [ ] No 404s in browser console
- [ ] OG preview shows on social share (Facebook Debugger / Twitter Card Validator)
- [ ] All poster images load correctly
- [ ] Custom fonts render properly (Streamster, Orbitron)

---

## 🔗 Key Pages

| Page | URL | Description |
|------|-----|-------------|
| Homepage | `/` | Scientific Fate Decoded - Main entry point |
| Research | `/research-breakthroughs` | Unified research hub with breakthroughs |
| Chemicals | `/1142-chemicals` | Chemical database and profiles |
| Calculators | `/calculators` | Combo calculator + withdrawal timeline |
| Toke Times | `/1142-toke-times` | Ritual timeline (11:42 PM - 11:42 AM) |
| Creator | `/about` | Cole Everdark - The Creator |
| Vision | `/vision` | 1142 Vision and Philosophy |
| Archive | `/archive` | The Archive - Research logs |
| Posters | `/posters` | Poster gallery (25+ images) |
| Socials | `/socials` | Network and social media links |
| Resources | `/resources` | External resources and links |

---

## 🛠️ Technical Notes

- **No build step required** — Pure static HTML/CSS/JS
- **Vercel routing:** All URLs use `cleanUrls: true` (access `/page` not `/page.html`)
- **Redirects:** Old URLs redirect 301 to new equivalents
- **SEO:** All pages have title, meta description, OG tags, canonical URLs, JSON-LD
- **Mobile:** Touch targets ≥44px, responsive grids, keyboard navigation
- **Performance:** Optimized images, preloaded fonts, minimal JS

---

## 📝 Deployment Notes

1. **OG Image:** All pages reference `assets/images/og-1142labs.png` (1200×630)
2. **Fonts:** Self-hosted Streamster.ttf + Google Fonts (Orbitron, Rajdhani, Share Tech Mono)
3. **Posters:** 25 poster images in `/posters/` directory
4. **Custom Cursor:** Implemented via JavaScript in `assets/fx.js`
5. **Glitch Effects:** CSS animations + JS hover handlers

---

## 🎯 Brand Identity

**1142 Labs** is an independent neurodivergent research foundation dedicated to cognitive liberation through empirical research. The website reflects this with:

- **Scientific rigor** in information architecture and SEO
- **Countercultural aesthetics** in cyberpunk design and glitch effects
- **Inevitable emergence** in asymmetric layouts and forward momentum
- **12-hour cycles** in the ritual timeline and event line
- **Neurodivergent empowerment** as the core mission

---

## 📞 Support

For issues or questions, refer to:
- `DEPLOYMENT_SUMMARY.md` — Detailed deployment history
- `GRAPHICS_DEPLOYMENT_SUMMARY.md` — Graphics and asset notes
- `vercel.json` — Routing configuration
- `sitemap.xml` — SEO sitemap

---

**An EverDark Production · Est. Dec 22, 2019**  
In loving memory of Katrina Jade Mutch Hasler ♥
