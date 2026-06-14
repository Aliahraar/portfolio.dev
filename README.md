# 🚀 Portfolio — Next.js + Tailwind CSS

A dark-mode developer portfolio built with **Next.js 14** and **Tailwind CSS**.

## ✨ Features

- Dark theme with purple accent
- Typing animation in hero section
- Sticky navbar with blur effect
- Skills grouped by category (Backend / Frontend / Tools)
- Featured & other projects grid
- Timeline-style experience section
- Contact section with social links
- Fully responsive
- TypeScript throughout

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── SkillsSection.tsx
│   ├── ProjectsSection.tsx
│   ├── ExperienceSection.tsx
│   └── ContactSection.tsx
└── data/
    └── portfolio.ts     # ← All your content lives here
```

## 🛠️ Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✏️ Customization

**Edit your info:** Open `src/data/portfolio.ts` and update:
- `personalInfo` — your name, email, GitHub, LinkedIn, location
- `skills` — your tech stack grouped by category
- `projects` — your projects with title, description, tech, and links
- `experience` — your work history

That's it! The entire portfolio populates from that single file.

## 🚢 Deployment

Deploy to **Vercel** in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or any platform that supports Next.js (Netlify, Railway, etc.)
