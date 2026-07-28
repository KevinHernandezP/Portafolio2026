# Kevin Hernandez — Portfolio

Personal portfolio built with Next.js 15, MUI, and Framer Motion. Features a gaming/pixel aesthetic with a dark theme, animated backgrounds, and smooth page transitions.

**Live:** [kevinhernandez.dev](https://kevinhernandez.dev) · **Resume:** [`/CV.pdf`](./public/CV.pdf)

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | MUI v9 + TailwindCSS v4 |
| Animations | Framer Motion |
| Language | TypeScript (strict) |
| Package manager | pnpm |

---

## Project Structure

```
app/
├── components/
│   ├── home/          # Hero, SkillsScroller, FeaturedProjects, SocialLinks
│   ├── navbaar/       # Responsive navbar
│   ├── ThemeRegistry/ # MUI theme provider
│   └── ui/            # Shared: GlowBlob, SectionHeader
├── lib/               # Shared constants: animations, routes
├── about/
├── experience/
├── work/
│   └── data/          # projects.ts — project data
├── contact/
├── theme.ts
└── globals.css
```

---

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Contact

**Kevin Hernandez** — Full Stack Developer & Video Editor  
📧 kevinmusicmc@gmail.com · 📍 Mexico City, MX  
[GitHub](https://github.com/KevinHernandezP) · [LinkedIn](https://www.linkedin.com/in/kevinhernandezp/)
