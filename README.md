# Redwood Capital
![App Preview](https://imgix.cosmicjs.com/5c3b4f00-968a-11f1-b4d5-af0d12faac5e-autopilot-photo-1500648767791-00dcc994a43e-1786565642046.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A refined, editorial marketing website for Redwood Capital — a venture capital firm investing in climate, AI infrastructure, health, fintech, agriculture, and consumer startups. Built with Next.js and powered entirely by Cosmic.

## Features

- 🌲 Editorial home page with hero, thesis, featured portfolio, services, case studies, and testimonials
- 🏢 Portfolio index with Active/Exited and industry filtering, plus detailed company pages
- 🌱 Services index and detail pages with rich-text details, icon emoji, and accent color
- 📈 Case study index and detail pages with rich-text story, related company, service badge, and a key-results stat row
- 🌳 Team page with headshots, bios, roles, locations, and LinkedIn/email links
- 💬 Rotating testimonial grids on Home and related company pages
- 📱 Fully responsive, accessible, and fast

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6a7cd39abdabb64f454a6401&clone_repository=6a7cd652bdabb64f454a6445)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: A venture capital company website with services, team members, case studies, companies, and testimonials
>
> The user is rebuilding an existing website and provided these design notes: Lush green, trees, California theme.. Factor these preferences into the content structure."

### Code Generation Prompt

> Build a Next.js application for a company website called "Redwood Capital". The content is managed in Cosmic CMS with the following object types: companies, services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> A polished marketing website for Redwood Capital, a venture capital firm investing in climate, AI infrastructure, health, fintech, agriculture, and consumer startups. Pages: a Home page with a strong hero, firm positioning, featured portfolio companies, services overview, case study highlights, and testimonials; a Portfolio index that lists Portfolio Companies with logo, one-liner, industry, stage, year invested, and an active/exited filter, plus individual company detail pages; a Services index and detail pages rendering the rich-text details with accent color and icon emoji; a Case Studies index and detail pages rendering the story rich text, featured image, related company, service provided, and the key_results JSON stats as a stat row; a Team page showing headshots, roles, bios, locations, and LinkedIn links; and a Contact page. Testimonials should appear as a rotating or grid section on Home and on related company pages. Design: refined, editorial, and trustworthy with a redwood green and warm neutral palette, generous whitespace, elegant serif headings paired with a clean sans body, subtle motion, and fully responsive layouts. Pull all content from the existing Cosmic content types: companies, services, team-members, case-studies, testimonials.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) with `@tailwindcss/typography`
- [Cosmic](https://www.cosmicjs.com) via `@cosmicjs/sdk`

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/) installed
- A Cosmic account with a bucket containing `companies`, `services`, `team-members`, `case-studies`, and `testimonials` object types

### Installation

```bash
bun install
bun run dev
```

Set the following environment variables (Cosmic variables are provided automatically in the Cosmic dashboard deployment flow):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
// Fetch all portfolio companies with related data
const { objects: companies } = await cosmic.objects
  .find({ type: 'companies' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch testimonials related to a specific company
const { objects: testimonials } = await cosmic.objects
  .find({ type: 'testimonials', 'metadata.related_company': companyId })
  .depth(1)
```

## Cosmic CMS Integration

This app reads content from five Cosmic object types — `companies`, `services`, `team-members`, `case-studies`, and `testimonials` — using the [Cosmic SDK](https://www.cosmicjs.com/docs). Related objects (like a case study's related company, or a testimonial's related company) are resolved automatically using the `depth` parameter, so no extra queries are required on the frontend.

## Deployment Options

### Vercel
1. Push this repository to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify
1. Push this repository to GitHub
2. Import the project into [Netlify](https://netlify.com)
3. Set the build command to `bun run build` and publish directory to `.next`
4. Add the same environment variables
5. Deploy

<!-- README_END -->