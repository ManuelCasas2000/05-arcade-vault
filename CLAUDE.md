# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Arcade Vault** is a Next.js 16 web platform for online gaming and competitive point scoring. The project is built with strict TypeScript, Tailwind CSS v4 for styling, and follows **Spec Driven Design** methodology (based on `/spec` and `/spec-impl` patterns from [fernando-skills](https://github.com/Klerith/fernando-skills)).

## Important: Next.js Version Breaking Changes

This project uses **Next.js 16.2.10**, which has significant breaking changes from earlier versions. Before writing code:
- Check the official docs in `node_modules/next/dist/docs/` for any APIs you're unsure about
- Pay attention to deprecation notices in the Next.js documentation
- The App Router (app directory) is the primary routing method; pages directory is not used

## Development Commands

```bash
# Start development server (runs at http://localhost:3000)
npm run dev

# Build for production
npm build

# Start production server
npm start
# Run ESLint
npm lint
```

## Skills
Usa siempre /frontend-design Cuando quieras hacer diseños HTML o para hacer interfaces de usuario


## Code Architecture & Structure

### Key Technologies
- **Next.js 16.2.10** with App Router (app/ directory)
- **React 19.2.4** (latest version with significant changes)
- **TypeScript 5** with strict mode enabled
- **Tailwind CSS v4** with PostCSS integration
- **ESLint 9** with Next.js core web vitals configuration

### Directory Structure
- **app/** - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist fonts and global styles
  - `page.tsx` - Home page (entry point)
  - `globals.css` - Global Tailwind styles
  - `favicon.ico` - Site favicon
- **public/** - Static assets (SVGs, images)
- **postcss.config.mjs** - Tailwind CSS PostCSS configuration
- **eslint.config.mjs** - ESLint v9 flat config format

### TypeScript Configuration
- Target: ES2017
- JSX: react-jsx
- Module resolution: bundler
- Path alias: `@/*` maps to project root for clean imports
- Strict mode enabled with `skipLibCheck: true`

### Tailwind CSS v4
Uses `@tailwindcss/postcss` package with modern v4 features. All styling is utility-based via className attributes.

## Methodology: Spec Driven Design

This project follows **Spec Driven Design** principles, meaning features should be driven by specifications before implementation. When adding features:
1. Prepare a spec document (in /spec)
2. Implement based on that spec (in /spec-impl or main code)
3. Reference the specification when developing

## Important Constraints & Guidelines

- **Strict TypeScript**: All code must pass strict type checking. No `any` without explicit justification.
- **Modern React 19**: Uses React 19 conventions. React fundamentals may have changed—consult Next.js docs when uncertain.
- **ESLint Configuration**: Uses ESLint v9 flat config format (not the old .eslintrc.json). Ensure all linting passes before committing.
- **Fonts**: Project uses Geist and Geist Mono fonts loaded from next/font/google. These are already configured in `app/layout.tsx`.
- **Dark Mode**: Tailwind classes include dark mode support. Use `dark:` prefixed classes for dark theme variants.

## Building & Deploying

- Build output goes to the `/build` directory
- Next.js generates type definitions in `.next/types/` during build
- Production builds use `npm build` followed by `npm start`
- The project is ready for Vercel deployment

## Environment Files

Environment variables can be defined in `.env.local` (not committed). Reference them via `process.env` in server-side code or `process.env.NEXT_PUBLIC_*` for client-side exposure.

## Additional Resources

- **Skills**: Install additional skills with `npx skills@latest add Klerith/fernando-skills`
- **AGENTS.md** - Contains technical details about Next.js version considerations
