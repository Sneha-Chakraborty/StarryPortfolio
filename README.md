# Sneha Chakraborty — Portfolio

A sleek, minimalist developer portfolio built with React and TypeScript. The site features a black canvas, slim white typography, scroll-driven motion, and animated background art (stars, ribbons, and sparkles).

## Live preview

Run locally with the commands below, then open the URL shown in the terminal (typically `http://localhost:5173`).

## Features

- **Hero** — Introduction with profile photo, name, and role
- **About** — Bio and focus areas with scroll animations
- **Skills** — Infinite marquee plus readable skills grid
- **Projects** — Selected work with links to GitHub repositories
- **Contact** — Email, location, and social links (LinkedIn, GitHub, X, Instagram) as icons
- **Motion** — Framer Motion reveals, hover effects, and Lenis smooth scrolling
- **Background art** — Minimalist SVG decorations across the viewport
- **Responsive** — Mobile navigation and layouts for all screen sizes

## Tech stack

| Category        | Technology        |
|-----------------|-------------------|
| Framework       | React 19          |
| Language        | TypeScript        |
| Build tool      | Vite 8            |
| Animations      | Framer Motion     |
| Smooth scroll   | Lenis             |
| Styling         | CSS (custom)      |

## Project structure

```
SnehaPortfolio/
├── public/
│   └── images/
│       └── profile.png      # Profile photo
├── src/
│   ├── components/          # UI sections (Hero, About, Skills, etc.)
│   ├── data/
│   │   └── portfolio.ts     # Content: bio, skills, projects, contact
│   ├── hooks/
│   │   └── useLenis.ts      # Smooth scroll setup
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

Output is written to the `dist/` folder.

### Preview production build

```bash
npm run preview
```

## Customizing content

Edit `src/data/portfolio.ts` to update:

- Profile name, role, and bio
- Skills list
- Projects (title, description, GitHub URL, tag)
- Contact email, location, and social links

Replace `public/images/profile.png` to change the hero profile photo.


## Scripts

| Command           | Description                    |
|-------------------|--------------------------------|
| `npm run dev`     | Start local dev server         |
| `npm run build`   | Type-check and build for prod  |
| `npm run preview` | Serve the production build     |

## Contact

- **Email:** sneha.chakraborty237@gmail.com
- **Location:** U.P., India
- **LinkedIn:** [snc-07](https://www.linkedin.com/in/snc-07/)
- **GitHub:** [Sneha-Chakraborty](https://github.com/Sneha-Chakraborty)

---

© Sneha Chakraborty
