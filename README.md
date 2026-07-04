# 💻 Kushagra Kaushal - Modern 3D Developer Portfolio

A visually stunning, dark-mode-first 3D developer portfolio website built using **Next.js 14/16 (App Router)**, **React Three Fiber (Three.js)**, **GSAP**, and **Tailwind CSS**. 

This portfolio highlights my projects, skills, and experience as a Full Stack Developer graduated from **NIT Jaipur**. It is fully content-driven via JSON configuration files, making it extremely modular and easy to customize.

---

## 🔗 Quick Links & Connect
* **Email:** [kishukaushal2004@gmail.com](mailto:kishukaushal2004@gmail.com)
* **GitHub:** [@kushgit9842](https://github.com/kushgit9842)
* **LinkedIn:** [kushagra1212](https://www.linkedin.com/in/kushagra1212)
* **Twitter:** [@Ka52110Kaushal](https://x.com/Ka52110Kaushal)
* **Location:** Jaipur, India

---

## 🚀 Key Features

* **Interactive 3D Graphics:** Floating geometries, particle fields, and responsive 3D elements powered by `@react-three/fiber` and `@react-three/drei`.
* **Cinematic Animations:** Smooth scroll reveals, transitions, and text animations powered by **GSAP (ScrollTrigger)** and **Framer Motion**.
* **Glassmorphism Design:** Modern design system utilizing CSS backdrop filters, sleek dark color palettes, and interactive micro-animations.
* **Content-Driven Architecture:** All text, project cards, experience lists, and skills are stored in modular JSON data files under `src/data/`.
* **Fully Responsive:** Adaptive layouts optimized for mobile, tablet, and desktop viewports.
* **SEO Optimized:** Semantic HTML, meta tag configuration, and search-engine-friendly structure.

---

## 🛠️ The Tech Stack

### 1. Languages & Libraries
* **Languages:** C++, JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3, LaTeX
* **Frontend UI:** React 19, Next.js 16 (App Router), Tailwind CSS v4, Vite, Context API, Redux, Vue.js
* **Backend & API:** Node.js, Express.js, Socket.io, JWT, Langchain
* **Databases:** MongoDB, PostgreSQL, MySQL, Snowflake
* **DevOps & Hosting:** Vercel, Render, AWS, Google Cloud
* **Design & Tools:** Git, GitHub, VS Code, Postman, Jupyter Notebook, NumPy, Pandas, Matplotlib, Plotly, PyTorch, TensorFlow

### 2. Animation & 3D WebGL
* **Three.js** & **React Three Fiber (R3F)** - Canvas, lighting, interactive particle systems, and floating meshes.
* **GSAP (GreenSock)** - Smooth scroll-based timelines and animations.
* **Framer Motion** - Clean spring animations and page transitions.
* **Vanilla-Tilt** - Interactive 3D hover effects on project and experience cards.

---

## 📂 Project Showcase & Case Studies

### 1. Midway Place Finder
* **Summary:** Full-stack app that finds the fairest place to meet, using real-time traffic and transit data instead of simple geographic midpoints.
* **Tech Stack:** `React.js`, `Vite`, `Node.js`, `Google Maps API`, `Gemini API`
* **Impact:** Replaces guesswork midpoints with a fairness-optimized routing algorithm, Gemini-powered restaurant/venue recommendations, and automated ICS calendar generation.
* **Live Demo:** [midwaymeet.vercel.app](https://midwaymeet.vercel.app)

### 2. GreenCart
* **Summary:** Full-stack grocery delivery app with optimized Stripe payment flows.
* **Tech Stack:** `React.js`, `Node.js`, `Express.js`, `MongoDB`, `Stripe`, `Cloudinary`, `Context API`
* **Impact:** Reduced checkout time by 20% and media load times by 30-40% via Cloudinary optimizations, handling 100+ concurrent requests with 99.9% uptime.
* **Live Demo:** [greencart-seven-zeta.vercel.app](https://greencart-seven-zeta.vercel.app)

### 3. LeetCode → GitHub Sync
* **Summary:** Chrome extension that automatically syncs LeetCode submissions to GitHub, saving 3+ hours a week.
* **Tech Stack:** `JavaScript`, `Chrome Extension APIs`, `GraphQL`, `GitHub REST API`
* **Impact:** Adopted by 100+ active users. Automates submission detection using DOM MutationObservers, saving ~3 hours/week per user with a 99.9% sync success rate.
* **Source Code:** [Github Repository](https://github.com/kushgit9842/Leetcode-Sync-Engine)

### 4. LeetCode Thinking Coach
* **Summary:** AI-powered Chrome extension delivering guided LeetCode hints and debugging support in real time.
* **Tech Stack:** `JavaScript`, `Chrome Extension APIs`, `Manifest V3`, `Groq API (Llama 3)`, `Claude API`, `HTML`, `CSS`
* **Impact:** Delivers structured, real-time AI coaching without leaving the LeetCode editor, extracting code, problem text, and language context dynamically.
* **Source Code:** [Github Repository](https://github.com/kushgit9842/Leetcode-Thinking-Coach)

---

## 💼 Professional Experience

### **Proddtech Consulting Private Limited**
*Role: Software Developer Intern (Remote) | Bangalore, India | May 2025 – Jul 2025*
* **Core Tech:** React, React Router, JavaScript
* **Achievements:**
  * Refactored a legacy monolithic dashboard into **8+ reusable React modules**, significantly boosting load times and code maintainability.
  * Implemented interactive geospatial range sliders and map filters for real-time location queries.
  * Utilized the React Router history API to persist search state across navigation, eliminating user data loss during session context switches.

---

## 🛠️ Project Directory Structure

```text
perportfolio/
├── public/                 # Static assets (images, icons, svgs)
│   ├── LeetCodeSync.png    # Asset for LeetCode Sync project
│   ├── MidWay.png          # Asset for Midway Place Finder
│   ├── greencart.png       # Asset for GreenCart
│   └── leetcodehelpp.png   # Asset for LeetCode Thinking Coach
├── src/
│   ├── app/                # Next.js App Router (Layouts, pages, styles)
│   │   ├── globals.css     # Global styles and Tailwind configuration
│   │   ├── layout.tsx      # Main layout wrapper
│   │   └── page.tsx        # Homepage layout
│   ├── components/
│   │   ├── sections/       # UI sections (Hero, Projects, Experience, Skills, Contact)
│   │   ├── three/          # R3F 3D Scenes, Canvas, and Particle components
│   │   └── ui/             # Reusable UI elements (Cards, Navbar, Footer, Buttons)
│   ├── data/               # Content JSON files (Personal info, Projects, Experience, Skills)
│   │   ├── personal.json
│   │   ├── projects.json
│   │   ├── experience.json
│   │   └── skills.json
│   ├── hooks/              # Custom React Hooks (Scroll transitions, Card tilting)
│   ├── lib/                # Utility modules & helpers
│   └── types/              # TypeScript interfaces
├── package.json            # Node dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
└── next.config.ts          # Next.js configurations
```

---

## ⚙️ Local Development Guide

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18.x or above recommended) installed on your system.

### 2. Installation
Clone the repository and install all dependencies:
```bash
git clone https://github.com/kushgit9842/PerSonal.git
cd PerSonal
npm install
```

### 3. Running Locally
Start the Next.js development server:
```bash
npm run dev
```
By default, the server will launch on `http://localhost:3000`. If port 3000 is occupied, it will automatically select the next available port (e.g., `http://localhost:3003`).

### 4. Code Linting
Ensure code quality by running ESLint checks:
```bash
npm run lint
```

---

## 📦 Building & Production Deployment

### Static Export
This project is configured for **Static HTML Export** (contains `"output": "export"` inside `next.config.ts`). This allows it to run entirely as static pages on platforms like Vercel, GitHub Pages, Netlify, Cloudflare Pages, or AWS S3.

To compile and optimize the site for production:
```bash
npm run build
```
This generates a production-ready **`out/`** directory. You can host the contents of this folder on any web server.

---

## 🎨 Customizing Content

You do not need to change any React or Next.js code to update your portfolio text! Simply edit the following JSON files in `src/data/`:

1. **Personal Information:** Edit `src/data/personal.json` to change your name, title, contact information, social handles, and location.
2. **Projects:** Add or edit entries in `src/data/projects.json`. Ensure the corresponding image is placed in the `public/` folder and linked via the `"imageUrl"` key.
3. **Experience:** Modify roles, companies, and achievements in `src/data/experience.json`.
4. **Skills:** Group your proficiencies by adding categories in `src/data/skills.json`.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
