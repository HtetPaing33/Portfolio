# Phone Htet Paing — Personal Portfolio

A single-page personal portfolio with a minimal editorial design, built around a monochrome zinc palette with warm orange accents, Light/Dark mode support, and a floating 3D character avatar in the hero section.

**Live Site:** [https://phonehtetpaing.vercel.app](https://phonehtetpaing.vercel.app)

## Features

- **Editorial Design:** Responsive monochrome zinc palette paired with warm orange accents (`#EA580C` / `#F97316`), subtle paper-grain texture, and `Plus Jakarta Sans`, `Instrument Serif`, and `JetBrains Mono` typography.
- **Light & Dark Mode:** Zero-flash dark/light mode toggle persisted in `localStorage` (defaults to Light mode).
- **Hero & Resume Preview:** Intro section featuring a floating 3D character avatar (`assets/3D_Character.png`) and a **Resume** button that opens the CV PDF in a new browser tab.
- **Portfolio Sections:** Dedicated sections for **Projects**, **About**, **Journey**, **Community**, and **Contact**.
- **Interactive Navigation & Motion:** Sticky navigation bar with animated underline links, active section tracking, and scroll-reveal animations (respecting `prefers-reduced-motion`).
- **Contact Form:** Working contact form powered by FormSubmit for direct email submissions without a custom backend.
- **Analytics:** Google Analytics (`G-H592F8CFMQ`) integration.

## Tech Stack

- **HTML5**
- **Tailwind CSS CDN**
- **Vanilla JavaScript**
- **FormSubmit**
- **Vercel**

## Project Structure

```text
.
├── index.html                                           # Page structure & content
├── styles.css                                           # Custom styles & animations
├── script.js                                            # Interactive logic (theme toggle, scroll-reveal, active nav)
├── README.md                                            # Project documentation
└── assets/
    ├── 3D_Character.png                                 # Hero floating 3D character avatar
    ├── favicon.png                                      # Site favicon and Apple touch icon
    └── Phone Htet Paing - Software Engineering CV.pdf   # Resume PDF opened in a new tab
```

## Run Locally

Serve the project root with Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.
