# Phone Htet Paing — Personal Portfolio

A single-page personal portfolio with a minimal editorial design, built around a monochrome zinc palette with warm orange accents, Light/Dark mode support, and a floating 3D character avatar in the hero section.

**Live Site:** [https://phonehtetpaing.vercel.app](https://phonehtetpaing.vercel.app)

## Features

- **Editorial Design:** Monochrome zinc palette paired with orange accents (`#EA580C` / `#F97316`), subtle paper-grain texture, and `Plus Jakarta Sans`, `Instrument Serif`, and `JetBrains Mono` typography.
- **Light & Dark Mode:** Class-based theme toggle persisted in `localStorage` with zero-flash initialization (defaults to Light mode).
- **Hero & 3D Avatar:** Intro section featuring a floating 3D character avatar (`assets/3D_Character.png`).
- **Portfolio Sections:** Dedicated sections for **Projects**, **About**, **Journey**, **Community**, and **Contact**.
- **Interactive Navigation & Motion:** Sticky navigation bar with animated underline links, active section tracking, and scroll-reveal animations (respecting `prefers-reduced-motion`).
- **Contact Form:** Integrated with FormSubmit for direct email submissions without a custom backend.

## Tech Stack

- **HTML5**
- **Tailwind CSS CDN**
- **Vanilla JavaScript**
- **FormSubmit**
- **Vercel**

## Project Structure

```text
.
├── index.html               # Single-page portfolio markup, styles, and scripts
└── assets/
    ├── 3D_Character.png     # Hero floating 3D character avatar
    └── favicon.png          # Site favicon and Apple touch icon
```

## Run Locally

Serve the project root with Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.
