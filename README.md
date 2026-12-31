# Praveen Alur — AI Engineer Portfolio

A personal portfolio for Praveen Alur, a computer science (AI) student and AI engineer. It highlights work in real-time computer vision, reinforcement learning, and backend development.

**Live site:** [praveen-portfolio-nine-blond.vercel.app](https://praveen-portfolio-nine-blond.vercel.app)

## Features

- Home page with profile, education, skills, and selected projects
- Work page with project summaries, technology stacks, and highlights
- Contact page with ways to get in touch
- Responsive dark interface with a local-time display
- Client-side routing with direct-link support for `/work` and `/contact`

## Built with

- React 18
- Vite 5
- React Router 6
- Tailwind CSS 3

## Run locally

Use Node.js 18 or newer.

```bash
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Deployment

The site is deployed on Vercel. To deploy updates from this project directory with the Vercel CLI:

```bash
npx vercel --prod
```

`vercel.json` includes a rewrite for client-side routes, so pages such as `/work` also load when opened directly.

## Project structure

```text
src/
  components/   Shared layout and UI components
  pages/        Home, work, and contact pages
  App.jsx       Route definitions
  data.js       Portfolio profile, skills, and project content
  index.css     Global styles and Tailwind entry point
```
