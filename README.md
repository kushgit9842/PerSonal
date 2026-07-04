# Modern Developer Portfolio

A stunning, dark-mode-first 3D portfolio built with Next.js 14, React Three Fiber, GSAP, and Tailwind CSS.

## Features
- **3D Hero Section:** Interactive particle field and floating geometries powered by `Three.js` and `@react-three/fiber`.
- **Scroll Animations:** Cinematic reveal effects powered by `GSAP ScrollTrigger`.
- **Glassmorphism Design:** Modern aesthetic using CSS backdrop-filters.
- **Content-Driven:** All content (projects, experience, skills, personal info) is populated via JSON files in `src/data/`, making it incredibly easy to customize without digging into React components.
- **Fully Responsive:** Beautiful layouts across mobile, tablet, and desktop devices.
- **SEO Optimized:** Built-in Open Graph tags, Twitter cards, and semantic HTML structure.

## Getting Started

### 1. Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd portfolio
npm install
```

### 2. Customizing Content

You can fully customize the portfolio by editing the JSON files in the `src/data/` directory:

- `personal.json` — Name, title, tagline, social links, etc.
- `projects.json` — Portfolio projects, descriptions, tech stacks, and links.
- `experience.json` — Work history, roles, and achievements.
- `skills.json` — Technical skills and proficiencies grouped by category.

*Note: Update the images in the `public/images/` directory to match the paths specified in your JSON files.*

### 3. Running Locally

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 4. Building for Production

This project is configured for static export (`output: "export"` in `next.config.ts`), meaning it can be hosted anywhere (GitHub Pages, Netlify, Vercel, AWS S3).

```bash
npm run build
```

This will generate an `out/` directory containing your optimized, static HTML/CSS/JS files ready for deployment.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Vanilla CSS (Glassmorphism + custom properties)
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **Animations:** GSAP (ScrollTrigger), Framer Motion, Vanilla-Tilt
- **Icons:** Lucide React
- **Types:** TypeScript

## License
MIT
