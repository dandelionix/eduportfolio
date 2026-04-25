# EduPortfolio – Deployment Guide
**Joel Peneyra Altura | BSIT 2A | WS101 | Holy Angel University**

---

## Project Structure
```
eduportfolio/
├── index.html          ← Single-page app (all pages inside)
├── .htaccess           ← Caching, compression, security headers
├── css/
│   └── styles.css      ← All styles (with CSS variables, responsive)
├── js/
│   └── script.js       ← All interactivity & DOM logic
├── images/             ← Place your photos here
└── assets/
    └── icons/          ← SVG icons or favicon
```

---

## Option A – XAMPP (localhost)
1. Copy the `eduportfolio/` folder to `C:\xampp\htdocs\`
2. Start Apache in XAMPP Control Panel
3. Open browser → `http://localhost/eduportfolio`

---

## Option B – Free Subdomain (Netlify)
1. Go to https://netlify.com → Sign up free
2. Drag and drop the `eduportfolio/` folder onto the Netlify dashboard
3. Your site goes live at: `https://your-name.netlify.app`

---

## Option C – GitHub Pages
1. Create a GitHub repo named `eduportfolio`
2. Push all files to the `main` branch
3. Go to Settings → Pages → Source: `main` branch
4. Access at: `https://yourusername.github.io/eduportfolio`

---

## Option D – Termux (Mobile Server)
```bash
pkg install php
cd /sdcard/eduportfolio
php -S 0.0.0.0:8080
```
Access at: `http://your-phone-ip:8080`

---

## Interactive Features Implemented
| Feature | Type | Location |
|---------|------|----------|
| Contact form validation | Form validation | Contact page |
| Project category filter | Button click + dynamic | Projects page |
| Dark / Light mode toggle | Button click + DOM update | Nav bar |
| Accordion show/hide | Show/hide sections | About page |
| Password strength meter | Dynamic content update | Register page |
| OTP verification flow | Authentication protocol | Register page |

## Performance Optimizations Applied
- Browser caching via `.htaccess` (ExpiresByType)
- Gzip compression via `mod_deflate`
- Google Fonts with `preconnect` hints
- CSS variables (reduces redundancy, smaller payload)
- Single-file SPA (no multiple HTTP page requests)
- Proper file organization

## Security Implemented
- Login form with input validation
- Password strength enforcement (min 8 chars, complexity)
- OTP 6-digit verification (simulated email, replace with real SMTP)
- Google OAuth button (replace with real Client ID)
- `.htaccess` denies access to `.env`, `.sql`, `.log` files
- X-Content-Type-Options, X-Frame-Options, XSS-Protection headers
- `novalidate` + JS validation (not browser-only)
