# Landmine Soft — Company Website Redesign

Frontend Developer Internship Assignment (Landmine Soft)

## Overview
This project is a modern, responsive redesign of the Landmine Soft company website built with React + TypeScript + Tailwind CSS.

It focuses on:
- A professional, trustworthy IT/software brand feel
- Clear content structure with strong CTAs
- Reusable components and clean routing
- UI-only forms with validation feedback (no backend)

## Pages implemented
Required:
- Home (`/`)
- About Us (`/about`)
- Services (`/services`)
- Careers (`/careers`)
- Contact Us (`/contact`) — validation UI + optional Google Map embed
- Login (`/login`) — validation UI + “Forgot Password” link (UI only)
- Register (`/register`) — validation UI

Bonus:
- FAQ (`/faq`)
- Privacy Policy (`/privacy`)
- Terms & Conditions (`/terms`)
- Blog (`/blog`) (UI only)

## Tech stack
- React (Vite) + TypeScript
- Tailwind CSS
- React Router
- Framer Motion (subtle animations)
- React Hook Form + Zod (form validation UI)
- Lucide React (icons)

## Run locally
Requirements: Node.js 18+ (recommended)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
## Deployement Link:
https://landmine-soft-website-internship-hb.vercel.app/

## Notes
- All contact/auth/apply flows are **UI only** (simulated submit states).
- Dummy content is used for testimonials, jobs, team, and blog posts.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
