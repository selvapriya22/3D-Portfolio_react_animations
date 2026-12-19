# Selvapriya V — 3D Interactive Developer Portfolio

A 3D-enhanced full-stack developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **React Three Fiber**, **Drei**, and **Motion**.

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output locally:

```bash
npm run build
npm run preview
```

---

## Pre-Launch Checklist

### 1. Environment Variables
- Copy `.env.example` to `.env`:
  ```env
  VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
  ```
- Get a free key at [web3forms.com](https://web3forms.com/) and add `VITE_WEB3FORMS_ACCESS_KEY` to your hosting provider's environment variables (Vercel / Netlify) before deploying.

### 2. Replace All `TODO` Placeholders in `src/data/`
- `src/data/personalData.js`: `shortIntro`, `location`, `availability`, `email`, `socialLinks.linkedin`, and `socialLinks.github`.
- `src/data/skillsData.js`: honest one-line description for each skill.
- `src/data/experienceData.js`: Luminar Technolab `location`, internship `highlights`, and optional B.Tech `highlights`.
- `src/data/projectsData.js`: `overview`, `problem`, `features[]`, `techStack[]` (for Canteen Automation System and Hospital Management System), `screenshots[]`, `githubUrl`, and `liveUrl` for each project.

### 3. Add Static Assets (`public/`)
- **Resume PDF:** `public/resume/Selvapriya_V_Resume.pdf` (linked by Hero and Contact download buttons).
- **Profile Photo:** `public/images/profile.jpg` (optional; `ProfileCard` falls back to `SV` initials if omitted).
- **Project Screenshots:** place images under `public/images/projects/<slug>/` and reference them in `src/data/projectsData.js`.
- **Social Preview & Favicon:** replace `public/og-image.svg` with a `1200x630` PNG (`public/og-image.png`) and update `og:image` / `twitter:image` in `index.html`, plus `public/favicon.svg` if desired.

### 4. SEO & Domain Metadata
- Update `<link rel="canonical">`, `og:url`, and `og:image` in `index.html` with your live domain.
- Uncomment and update the `Sitemap:` URL in `public/robots.txt` if you add a sitemap.

### 5. Link & Accessibility Verification
- Verify every GitHub, LinkedIn, `mailto:`, Live Demo, and Resume download link works.
- Confirm `/projects/:slug` refreshes cleanly in production (handled by `vercel.json` for Vercel and `public/_redirects` for Netlify).
- Test at `360px`, `768px`, and `1280px+`, with keyboard navigation (`Tab` / `Escape`), and with `prefers-reduced-motion` enabled.

### 6. 3D Assets & License / Attribution Notes
- All 3D scene geometry (`HeroObjects`, `SkillOrbit`, `MilestoneAccent`, and the procedural `ContactAccent` paper plane) is built procedurally with Three.js primitives and custom `BufferGeometry`—no external `.glb`/`.gltf` models are used.
- Lighting reflections and 3D skill labels use `@react-three/drei` (`<Environment preset="city" />` and `<Text>`), licensed under MIT.
