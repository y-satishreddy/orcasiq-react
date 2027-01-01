# ORCAS IQ â€” EdTech React Platform

Responsive multi-page training institute platform for **ORCAS IQ**, featuring dedicated course tracks (Data Science, Data Analytics, Digital Marketing, DevOps, Java Fullstack), interactive carousels, pricing, salary analysis, FAQs, and enrollment forms built with **React 19**, **Vite 7**, and **Tailwind CSS v4**.


**Live Demo:** https://y-satishreddy.github.io/orcasiq-react/

## Screenshots

| Desktop Hero | Desktop Overview | Mobile View |
| --- | --- | --- |
| ![Desktop Hero](screenshots/desktop-hero.png) | ![Desktop Overview](screenshots/desktop-overview.png) | ![Mobile View](screenshots/mobile-view.png) |

## Routes & Pages

- `/` & `/home` â€” Home (`Home.jsx`): Hero banner carousels, courses, events, FAQs
- `/data-science`, `/data-analytics`, `/digital-marketing`, `/devops`, `/fullstack` â€” Dedicated course pages with tools, curriculum, salary analysis, pricing, certificates, and FAQs
- `/contact-course-form` & `/module-contact-form` â€” Course & module inquiry forms

## Tech Stack

- **Core:** React `19.1.0`, React Router DOM `7.7.1`, Vite `7.0.0`, Axios `1.11.0`
- **Styling & UI:** Tailwind CSS `4.1.11` (`@tailwindcss/vite`), Lucide React, React Icons, `react-responsive`
- **Motion & Carousels:** Framer Motion `12.23.9`, AOS `2.3.4`, React Slick, Slick Carousel

## Project Structure & Versions

- Root (`main`) â€” Finalized latest version from `Github/ORCASIQ-Latest` (`2025-11-03`)
- `versions/` â€” Archived earlier source code (heavy duplicated `src/assets/` excluded via `.gitignore`):
  - `OrcasIQ-WeekOne-Changes/` (`2025-11-03`)
  - `OrcasIQ-V1/` (`2025-08-24`)

## Local Setup

```bash
npm install
npm run dev
npm run build
npm run preview
```
