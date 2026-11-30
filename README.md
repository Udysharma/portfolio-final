<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=240&color=gradient&customColorList=6,11,20&text=Uday%20Sharma&fontSize=60&fontColor=ffffff&animation=twinkling"/>

<h1>Uday Sharma — 3D Interactive Developer Portfolio</h1>

<p>
Full Stack &amp; AI Engineer • Interactive Three.js Supercar Experience • Live GitHub Activity Telemetry
</p>

<a href="https://udaysharma.me">
<img src="https://img.shields.io/badge/Live%20Site-udaysharma.me-2563EB?style=for-the-badge"/>
</a>

<a href="https://www.linkedin.com/in/udayxharma/">
<img src="https://img.shields.io/badge/LinkedIn-Uday%20Sharma-0077B5?style=for-the-badge&logo=linkedin"/>
</a>

<a href="https://github.com/Udysharma">
<img src="https://img.shields.io/badge/GitHub-Udysharma-181717?style=for-the-badge&logo=github"/>
</a>

</div>

---

## Portfolio Preview

<p align="center">
  <img src="./preview.gif" width="100%" alt="Portfolio Preview"/>
</p>

---

## Features

- **Playable 3D Night-Highway Scene (`Three.js`):** Interactive `ParticleNetwork.jsx` canvas with toggleable Game Mode (`WASD` + `Space` driving controls, speedometer HUD, smooth camera transitions, and `prefers-reduced-motion` support).
- **Live GitHub Activity Heatmap:** Serverless `/api/github-contributions` endpoint (`api/github-contributions.js` + `lib/githubContributions.js` + Vite dev middleware) aligning contributions with the visitor's local date.
- **Projects Showcase (`Projects.jsx`):** Category filtering (`All`, `AI & ML`, `Full-Stack`, `Mobile`), carousel & grid views, and case-study modal.
- **Certifications & Experience (`Certifications.jsx`, `Experience.jsx`):** 4x AWS Certifications, NASSCOM Cloud Engineering credential, and engineering milestones.
- **Interactive Resume Modal & Contact Form:** Built-in PDF preview/download/print (`Resume.jsx`) and EmailJS contact form with `mailto:` fallback (`Contact.jsx`).

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Three.js, Framer Motion, Tailwind CSS, Lucide React
- **API & Tooling:** Vercel Serverless Functions, EmailJS, ESLint, PostCSS

---

## Project Structure

```text
portfolio-final/
├── api/
│   └── github-contributions.js   # Vercel serverless endpoint (60s edge cache)
├── lib/
│   └── githubContributions.js    # Direct GitHub calendar scraper & parser
├── public/                       # Project previews, favicons, robots.txt, sitemap.xml
├── src/
│   ├── components/               # Navbar, Footer, ParticleNetwork (3D), GitHubContributions, Resume, Earth
│   ├── constants/                # Resume PDF reference
│   ├── sections/                 # Home, About, Experience, Projects, Certifications, TechStack, Contact
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
└── vite.config.js                # Includes local /api/github-contributions dev middleware
```

---

## Getting Started

```bash
git clone https://github.com/Udysharma/portfolio-final.git
cd portfolio-final
npm install
npm run dev
```

### Optional Environment Variables

Copy `.env.example` to `.env` if you want Contact Form submissions sent directly via EmailJS (otherwise submissions fall back to opening the visitor's default email client):

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

### Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

---

<div align="center">

**Live at [https://udaysharma.me](https://udaysharma.me)** · Reach out at `udysharma@outlook.com`

If you like this project, consider giving it a **Star**!

</div>
