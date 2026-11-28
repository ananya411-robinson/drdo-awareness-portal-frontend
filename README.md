# DRDO Awareness Portal (Frontend)

Live site: https://drdo-frontend-gold.vercel.app

An animated website about DRDO's divisions, major innovations and past leaders, built with React 19 and Vite. It is the standalone frontend of my [DRDO internship project](https://github.com/ananya411-robinson/drdo-awareness-portal).

This is an educational project and not an official DRDO website. Images and logos belong to their owners.

## Pages

* Home with scroll based text animations
* About, covering DRDO and past leaders including Dr. A.P.J. Abdul Kalam
* Divisions, covering land, air and naval work
* Innovations, covering systems such as Agni, Akash, Arjun, Astra, Nag, Netra, Swathi, Tapas, Tejas and Varunastra
* Intel Assistant, a chat assistant that uses the Gemini API

## Tech stack

| Purpose | Technology |
|---|---|
| Framework | React 19, Vite |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, Lenis |
| 3D | three.js with React Three Fiber and drei |
| Icons | lucide-react, react-icons |
| AI | Gemini API |
| Hosting | Vercel |

## Running locally

```bash
git clone https://github.com/ananya411-robinson/drdo-awareness-portal-frontend.git
cd drdo-awareness-portal-frontend
npm install
npm run dev
```

Open http://localhost:5173

The assistant needs a Gemini API key in `src/utils/gemini.js`. Do not commit a real key. In production the request should go through a small backend so the key is never sent to the browser.

Production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── animations/    RevealOnScroll
├── components/    IntelAssistant, ScrollTextReveal
├── data/          site content
├── pages/         Home, About, Divisions, Innovations
├── utils/         Gemini API client
├── App.jsx
└── main.jsx
public/            images
```
