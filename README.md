# ⚡ Ilham Haizi — IT, EdTech & Cloud Portfolio

Personal portfolio of **Ilham Haizi** — Technology & AI enthusiast and aspiring cloud & software developer, currently pursuing a Bachelor of Education in Teaching Arabic as a Second Language (Honours) at the Kulliyyah of Education, **IIUM**. The site bridges Education & Arabic language with software development, game dev, AI-assisted development, and cloud computing. Hosted free on **GitHub Pages**, with a documented roadmap for future migration to AWS (S3, CloudFront, Lambda).

## 🏗️ Architecture

```text
Visitor ──HTTPS──► GitHub Pages (static hosting)
                   ├── index.html   (semantic HTML, SEO + Open Graph, SVG favicon)
                   ├── style.css    (Glassmorphism dark theme, responsive + accessible)
                   └── script.js    (mobile nav, active-section highlight,
                                     back-to-top, mailto contact form)

Future roadmap: GitHub Pages ──► AWS S3 (static hosting)
                                └─ CloudFront (CDN + HTTPS)
                                └─ Lambda + API Gateway (serverless contact form)
```

## 📁 Structure

```text
├── index.html      # Single-page portfolio (hero, academic background,
│                   #  skills ecosystem, 2022–2026 learning timeline,
│                   #  7 projects, contact)
├── style.css       # Glassmorphism theme + responsive/accessibility styles
└── script.js       # Nav toggle, IntersectionObserver highlighting,
                    # back-to-top, mailto contact handler
```

## 🚀 Local Testing

```bash
python -m http.server 8000
# open http://localhost:8000
```

## 📦 Deploy (GitHub Pages)

1. Push this repo to GitHub.
2. **Settings → Pages → Source:** `main` branch, `/ (root)`.
3. Site goes live at `https://peonyandberry.github.io/Projek-AWS-Cloud/`.

No CI/CD workflow is needed — GitHub Pages builds directly from the branch.

## 🔄 Maintaining the Portfolio

- **Add a project:** copy an `<article class="card project-card">` block in `index.html`, update title, description, tech tags, and links.
- **Add a certification:** append an `<li>` inside `<ul class="cert-list">`.
- **Add a timeline milestone:** copy a `.timeline-item` block; use class `done` (✅) or `ongoing` (🎯).
- **Fill in real links:** search `index.html` and `script.js` for `TBD` (GitHub/LinkedIn URLs, contact email, resume button, project repos/demos/screenshots).

## 🔗 Verified Links

- **GitHub Profile:** https://github.com/peonyandberry
- **Portfolio Repository:** https://github.com/peonyandberry/Projek-AWS-Cloud
- **Live Portfolio (GitHub Pages):** https://peonyandberry.github.io/Projek-AWS-Cloud/
- **LinkedIn:** https://www.linkedin.com/in/muhammad-ilham-hakimi-bin-mohd-haizi-4b2459450/
- **Public Contact Email:** ilhamhaizi16@gmail.com (used by the mailto contact form)
- **Ceper Master Repository:** https://github.com/peonyandberry/Ceper-Master
- Other project repos / live demos: *Coming Soon* (displayed as plain text on the site — no fake links)

## ✅ Status Checklist

- [x] Glassmorphism design + responsive mobile navigation
- [x] SEO metadata, Open Graph tags, SVG favicon
- [x] Accessibility: skip link, focus-visible states, keyboard nav, ARIA
- [x] Active-section nav highlighting + back-to-top button
- [x] 7 project cards with honest "coming soon" placeholders
- [x] Skills with honest levels (Practical Use / Basic / Exploring — no percentage bars)
- [x] Verified 2022–2026 learning journey timeline
- [x] Honest mailto contact form (no fake submission)
- [x] Verified social links (GitHub, LinkedIn) + Ceper Master repo link
- [x] Flagship card with verified repo + GitHub Pages live demo links
- [x] Working mailto contact form with public email (ilhamhaizi16@gmail.com)
- [ ] Resume PDF
- [ ] Remaining project repo/demo links and screenshots
- [ ] AWS S3 + CloudFront + Lambda migration
