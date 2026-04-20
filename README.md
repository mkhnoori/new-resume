# mkhnoori.dev — Portfolio

Personal portfolio site for **Mohammad Khalid Noori** — DevOps Engineer & AWS Solution Architect.

🌐 **Live site:** https://mkhnoori.dev

## Pages

| Page | Path | What's inside |
| --- | --- | --- |
| Home | `index.html` | Hero · orbit photo · particle constellation · animated Jenkins pipeline · section preview cards |
| About | `about.html` | Bio · philosophy · education |
| Stack | `stack.html` | 9 toolchain categories · icon grid · proficiency bars |
| Experience | `experience.html` | Career timeline — Uber, Epsilon (2019 → now) |
| Projects | `projects.html` | 13 case studies · filterable by category |
| Certifications | `certifications.html` | 6 industry certs — AWS × 4, Terraform, RHCSA |
| Contact | `contact.html` | Email · phone · LinkedIn · GitHub · résumé download |

## Tech

- **Static HTML/CSS/JS** — zero build step, zero framework, zero dependencies
- **Tailwind CSS** via CDN (with a small custom config)
- **Fonts:** Inter + JetBrains Mono
- **Icons:** Devicon + inline SVGs
- **Interactive layer** (`app.js`):
  - Command palette (⌘K) with keyboard nav
  - Scroll progress bar & reveal-on-scroll
  - Particle constellation canvas (home hero)
  - Animated Jenkins-style CI/CD pipeline (auto-loops)
  - Magnetic buttons · 3D card tilt · cursor spotlight
  - Count-up stats · live NYC clock

## Structure

```
mkhnoori.dev/
├── index.html              # homepage
├── about.html stack.html experience.html
├── projects.html certifications.html contact.html
├── styles.css              # shared design system
├── app.js                  # shared interactive layer
├── photo.jpg               # headshot
├── Noori_DevOps_Engineer_Resume.pdf
├── Noori_DevOps_Engineer_Resume.docx
├── CNAME                   # → mkhnoori.dev (GitHub Pages)
├── robots.txt              # allow all + sitemap
└── sitemap.xml             # 7 URLs
```

## Deploy (GitHub Pages)

Repo: [`mkhnoori/new-resume`](https://github.com/mkhnoori/new-resume)

1. Push to GitHub:
   ```bash
   git remote add origin https://github.com/mkhnoori/new-resume.git
   git push -u origin main
   ```
2. Repo → **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
3. Custom domain `mkhnoori.dev` (auto-read from `CNAME`).
4. DNS at your registrar:
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `mkhnoori.github.io`
5. Enable **Enforce HTTPS** once the SSL cert provisions (usually 5–15 min).

## Local dev

Just open any HTML file in a browser. No build step.

```bash
# optional: serve with a local static server
python3 -m http.server 8080
# then open http://localhost:8080
```

## License

© Mohammad Khalid Noori — all rights reserved.
