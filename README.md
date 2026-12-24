# Harikrishnan S. — Personal Developer Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Designed with a midnight black theme, electric blue and purple ambient lighting, liquid glassmorphism surfaces, and a toggleable light mode.

## Features

- **Liquid Glassmorphism UI**: Translucent frosted-glass cards, specular border highlights, and soft animated ambient glows.
- **Dark / Light Theme Toggle**: Defaults to midnight dark mode and persists preference in `localStorage`.
- **Responsive Navigation**: Sticky glass navbar with active section highlighting, smooth scrolling, and a mobile menu drawer.
- **Scroll & Cursor Micro-interactions**: Top scroll progress bar, desktop-only trailing custom cursor, subtle scroll reveals, and a floating back-to-top button.
- **Centralized Editable Data**: Update your profile, skills, projects, social links, resume URL, and contact form endpoint from a single file: `src/data/portfolio.ts`.
- **Honest Project Concepts**: Displays `ClassMind AI`, `ElderCare Connect AI`, `Novi AI`, and `Spotiz AI` clearly marked as concepts with interactive detail modals and disabled placeholders until real GitHub/demo URLs are configured.
- **Validated Contact Form**: Inline validation for name, email, and message with a transparent pending-backend notice and a working pre-filled `mailto:` fallback (plus one-click email copy).
- **SEO & Accessibility**: Semantic HTML, meta tags, Open Graph tags, SVG favicon, skip-to-content link, keyboard navigation (`Escape` closes modals/menus), and reduced-motion support.

## Folder Structure

```text
harikrishnan-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                 # Optimized hero & project concept illustrations
│   ├── components/             # Reusable section & UI components
│   │   ├── About.tsx
│   │   ├── AmbientBackground.tsx
│   │   ├── BackToTop.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── Skills.tsx
│   │   └── Strengths.tsx
│   ├── data/
│   │   └── portfolio.ts        # Edit all portfolio content here
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useTheme.ts
│   ├── App.tsx
│   ├── index.css               # Design tokens & glassmorphism styles
│   └── main.tsx
├── index.html
├── netlify.toml
├── vercel.json
└── package.json
```

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Your Content

Open `src/data/portfolio.ts`:

- **GitHub / LinkedIn**: Replace `githubUrl: null` and `linkedinUrl: null` with your real profile URLs. They will automatically appear in the Contact section and Footer.
- **Resume Download**: Place your PDF at `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`. The Resume button will automatically appear in the Hero section.
- **Project Links**: Set `githubUrl` and `demoUrl` on any project card when ready.
- **Skills**: Add or edit entries inside `SKILL_CATEGORIES`.
- **Contact Form Backend**: To enable direct email sending without opening the user's email app, integrate a service such as Formspree, EmailJS, or Resend and update `CONTACT_CONFIG.formEndpoint` and the submit handler in `src/components/Contact.tsx`.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit: personal developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy for Free

### Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New Project** and select your repository.
3. Vercel automatically detects Vite using `vercel.json` (`npm run build` → `dist`).
4. Click **Deploy**.

### Netlify
1. Go to [netlify.com](https://netlify.com) and sign in with GitHub.
2. Click **Add new site → Import an existing project**.
3. Choose your repository (`netlify.toml` pre-configures `npm run build` → `dist`).
4. Click **Deploy site**.

---

© 2026 Harikrishnan S. All Rights Reserved.
