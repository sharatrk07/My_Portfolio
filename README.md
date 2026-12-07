# Sharatkumar Kulkarni · Portfolio

Personal portfolio of a Software Development Engineer building React, TypeScript and SharePoint (SPFx) solutions.

**Live:** [sharatkumar.vercel.app](https://sharatkumar.vercel.app)

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS v4
- Web3Forms (contact form)
- Deployed on Vercel

## Features

- Clean, responsive layout with light and dark themes
- Sections: About, Experience, Projects, Skills, Education, Contact
- Working contact form that delivers messages by email
- Downloadable resume
- SEO and social-sharing meta tags
- Accessible: semantic HTML, keyboard navigation, reduced-motion support

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
```

## Updating content

All text (profile, experience, projects, skills, education) lives in [`src/data.ts`](src/data.ts).
The resume file is [`public/Sharatkumar_Kulkarni_Resume.pdf`](public/Sharatkumar_Kulkarni_Resume.pdf).

## Project structure

```
public/            favicon and resume
src/
  data.ts          all site content
  components/      Navbar, Hero, About, Experience, Projects, Skills, Education, Contact, Footer
  App.tsx          page layout
  index.css        Tailwind setup and animations
```
