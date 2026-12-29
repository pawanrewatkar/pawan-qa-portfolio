# Pawan Rewatkar: QA Portfolio

I'm a Senior QA Engineer in Nagpur, India, with 6+ years of experience in manual, automation, API and accessibility testing. This is the code for my portfolio website, which shows my work and the QA tools I've built.

## The page tests itself

As you scroll, the site runs 8 real checks on its own page and shows the results in a test report at the end. If something is broken, the check fails.

1. Headings are in order
2. Text contrast meets WCAG AA
3. Images load and have alt text
4. Links have valid addresses
5. Nothing overflows the screen
6. Links and buttons have names
7. PDF files open
8. Buttons are big enough to tap

The checks are in the `CHECKS` list in [src/App.jsx](src/App.jsx).

## Tools shown in the portfolio

| Tool | What it does | Status |
|---|---|---|
| QA Pilot AI | Runs Playwright tests and creates test cases and bug reports | In development |
| Website Health Analyzer | Checks page speed, UI, broken links and WCAG 2.2 accessibility | In active development |
| Website Change Monitor | Finds visible changes on websites by comparing them with a saved baseline | Runs locally |
| SnapShare | Chrome extension for screenshots and screen recording | In use at my organization |

This repository contains only the portfolio website, not the code for these tools.

## Built with

- React and JavaScript
- Vite
- Plain CSS, with animation turned off for visitors who prefer reduced motion

There is no backend or database. I planned the content, requirements and design direction, and built the site with AI-assisted development using Claude Code.

## Run it locally

You need [Node.js](https://nodejs.org/) 24 or a recent LTS version.

```
git clone https://github.com/pawanrewatkar/pawan-qa-portfolio.git
cd pawan-qa-portfolio
npm install
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173`.

To create the production version, run `npm run build`.

## Project structure

```
public/          Resume, certificate and images
src/
  content.js     All page text: edit this to update the site
  App.jsx        Page layout and self-test
  style.css      Design, colors and animation
  main.jsx       Starts the site
index.html       Browser tab title and link preview text
```

## Contact

- Email: [pawanrewatkar28@gmail.com](mailto:pawanrewatkar28@gmail.com)
- LinkedIn: [Pawan Rewatkar](https://www.linkedin.com/in/pawan-rewatkar-90a492208/)
- GitHub: [pawanrewatkar](https://github.com/pawanrewatkar)
