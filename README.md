# Video Editor & Photographer Portfolio

A fast, dark cinematic portfolio website designed so clients can **look through and check your work effortlessly** — featuring:

- **Hero + Instant Showreel Theater** (`16:9` modal player)
- **Long-Form Video Editing** (filterable by Commercial, YouTube, Music Video, Documentary)
- **Short-Form Reels** (`9:16` vertical cards & vertical theater player for Reels, TikTok, Shorts)
- **Photography Gallery** (filterable grid + full-screen lightbox with camera/EXIF metadata & keyboard/swipe navigation)
- **Interactive Color Grading Showcase** (drag-to-compare Before/After LOG-vs-Graded slider)
- **About, Tools, Workflow & Contact** (one-click Copy Email + contact form)
- **Zero build step** — pure HTML, CSS, and JavaScript. Opens locally or deploys in minutes for **$0**.

---

## 1. How to Customize Your Portfolio (2 Minutes)

Everything on the site is controlled by **one file**: [`data/portfolio.js`](data/portfolio.js).

1. Open `data/portfolio.js` in any text editor (VS Code, Notepad, etc.).
2. Update `profile`: your name, role, location, bio, email, and social links.
3. Replace your images in `assets/images/` (use `.jpg` or `.webp` under ~500 KB each so the site loads super fast).
4. Paste your **YouTube** (Public or **Unlisted**), **YouTube Shorts**, **Vimeo**, or direct `.mp4` links into `videoUrl`.
   - **Pro Tip (Free Video Hosting):** Upload high-res client videos to **YouTube as Unlisted** (or Vimeo) and paste the link into `data/portfolio.js`. The portfolio automatically embeds them in a clean theater modal — keeping your site 100% free with unlimited streaming bandwidth!
5. *(Optional)* Want the Contact Form to send messages straight to your inbox without opening an email app? Create a free form at [formspree.io](https://formspree.io), copy your endpoint URL, and paste it into `formspreeEndpoint` in `data/portfolio.js`.

---

## 2. How to Publish Online with Free Hosting & a Free Domain ($0/month)

Both **Vercel** and **GitHub Pages** give you **free HTTPS hosting + a clean free subdomain** forever.

### Option A: Vercel (Fastest — Free `yourname.vercel.app` domain)

1. Create a free account at [github.com](https://github.com) and create a new repository (e.g. `portfolio`).
2. Upload all files from this folder (`index.html`, `css/`, `js/`, `data/`, `assets/`, `.nojekyll`) into that GitHub repository.
3. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
4. Click **Add New → Project**, select your `portfolio` repository, and click **Deploy** (leave Framework Preset as **Other**).
5. In ~20 seconds your site is live at:
   `https://yourname.vercel.app`
6. Any time you edit `data/portfolio.js` or add new photos on GitHub, Vercel updates your live portfolio automatically!

### Option B: GitHub Pages (Classic — Free `yourname.github.io` domain)

1. Create a free account at [github.com](https://github.com).
2. Create a new **Public** repository named **exactly** `YOUR-USERNAME.github.io` (replace `YOUR-USERNAME` with your GitHub username).
3. Upload all files from this folder into the repository root (`index.html` must be at the top level).
4. Go to **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait ~1 minute — your portfolio will be live at:
   `https://YOUR-USERNAME.github.io`

### Want a Custom Domain Later? (Optional)
- Both **Vercel** and **GitHub Pages** let you connect a custom `.com` / `.studio` domain for free whenever you're ready (you only pay the registrar ~\$10/year if you buy a custom domain; otherwise `.vercel.app` and `.github.io` are **100% free forever**).
- If you are a student, check the **GitHub Student Developer Pack** for a free `.me` / `.tech` domain for 1 year.

---

## Folder Structure

```text
creator-portfolio/
├── index.html          # Page layout
├── data/
│   └── portfolio.js    # EDIT THIS FILE to update all text, videos, photos & links
├── css/
│   └── styles.css      # Dark cinematic theme & responsive styling
├── js/
│   └── app.js          # Filters, theater video player, lightbox, before/after slider
├── assets/
│   └── images/         # Your thumbnails, photographs, and before/after grade stills
├── .nojekyll           # Ensures clean static serving on GitHub Pages
└── README.md           # Setup & free deployment guide
```
