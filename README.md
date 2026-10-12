# Dastaan-e-Pakistan

A storytelling website for Pakistan's classic folk romances — the tales of love, loss and devotion that have been passed down across Punjab, Sindh, Balochistan and Khyber Pakhtunkhwa for centuries.

## Featured stories

Heer Ranjha · Sassi Punnu · Sohni Mahiwal · Laila Majnu · Mirza Sahiban · Yusuf Zulaikha · Shah Jo Risalo · Adam Durkhanai · Noori Jam Tamachi

## Features

- Story library with a dedicated page for each tale (`/stories/[id]`)
- Parallax hero and scroll-triggered animations
- Light and dark themes
- Fully responsive layout

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components built on Radix UI

## Getting started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  page.tsx              Home page
  stories/page.tsx      Story library
  stories/[id]/page.tsx Individual story pages
components/             Layout, navigation, animation and UI components
public/                 Logo and imagery
```
