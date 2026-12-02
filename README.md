# Personal Portfolio — Audrey Lee A. Saludaga

A responsive personal portfolio website showcasing my technical skills, academic projects, educational background, certifications, and achievements.

**Live Website:** https://audrey-saludaga-portfolio.vercel.app/

## Technologies & Tools Used

- **HTML5** — Semantic structure and accessible landmarks
- **CSS3** — Monochrome glassmorphism UI, CSS Grid & Flexbox layouts, responsive breakpoints, and keyframe/hover animations
- **JavaScript (Vanilla ES6+)** — Dynamic rendering, category filtering, IntersectionObserver scroll reveals, 3D card tilt, modal preview gallery, and form validation
- **EmailJS (`@emailjs/browser@4`)** — Client-side email delivery from the Contact form directly to Gmail
- **Lucide Icons** — Crisp vector iconography loaded via CDN
- **Google Fonts** — `Bricolage Grotesque` (headings) and `Figtree` (body)
- **Vercel** — Static production hosting (zero-build configuration)

## Website Features

- **Glassmorphism UI & Motion:** Frosted-glass cards with subtle backdrop blur, animated background shapes, scroll progress bar, custom desktop cursor, and `prefers-reduced-motion` support.
- **Responsive Navigation:** Sticky header with active-section tracking and a collapsible mobile navigation menu.
- **About & Education:** Overview of my background as a fourth-year BSIT student at Cebu Technological University and academic history.
- **Technical Skills:** Categorized skill cards covering **Frontend**, **Backend & databases**, **Mobile & AI**, and **Tools & practices**.
- **Filterable Project Systems:** Interactive filtering (`All`, `Web`, `AI & mobile`), tech-stack badges, GitHub source links, and a clickable modal screenshot gallery.
- **Achievements & Certifications:** Academic milestones including a downloadable Cisco Networking Academy certificate (`Certificate.pdf`).
- **Contact & EmailJS Integration:** Direct Email, GitHub, and Phone links alongside a validated glassmorphism contact form with loading state, honeypot + cooldown spam protection, and EmailJS delivery confirmation/error alerts.

## Installation & Running Locally

This project is a zero-dependency static website (no npm installation or build step is required; icons, fonts, and EmailJS SDK are loaded via CDN).

### 1. Clone the repository

```bash
git clone https://github.com/itsnotlee12/personal-portfolio.git
cd personal-portfolio
```

### 2. Run locally

Option A — Using Node.js (`serve`):

```bash
npx serve .
```

Option B — Using Python:

```bash
python -m http.server 8000
```

Option C — Using VS Code:
Open the folder in VS Code and start the **Live Server** extension on `index.html`.

Then open the local URL shown in your terminal (for example, `http://localhost:3000` or `http://localhost:8000`) in your browser.

## Project Structure

```text
.
├── .gitignore
├── .vercelignore
├── Certificate.pdf
├── README.md
├── index.html
├── script.js
├── style.css
└── images/
    ├── profile.png
    ├── biometric-senior/
    │   └── cover.jpg
    ├── dermai/
    │   └── cover.jpg
    ├── district-hospital/
    │   └── cover.jpg
    ├── iancris-electronics/
    │   └── cover.jpg
    ├── miralserve/
    │   └── cover.jpg
    └── printing-services/
        └── cover.jpg
```

## Project Screenshots

| DermAI | MiralServe |
| --- | --- |
| ![DermAI preview](images/dermai/cover.jpg) | ![MiralServe preview](images/miralserve/cover.jpg) |

| Lapu-Lapu City District Hospital | Iancris Electronics |
| --- | --- |
| ![District Hospital preview](images/district-hospital/cover.jpg) | ![Iancris Electronics preview](images/iancris-electronics/cover.jpg) |

| Printing Services | Biometric Senior Citizen |
| --- | --- |
| ![Printing Services preview](images/printing-services/cover.jpg) | ![Biometric Senior Citizen preview](images/biometric-senior/cover.jpg) |
