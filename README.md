# Yatin's Portfolio

The portfolio site of Yatin, an Android developer. It covers work experience, projects, skills and education, with an interactive phone on the home screen that shows a small demo of each app.

**Live site:** https://portfolio-yatins-projects-68d58b77.vercel.app/

## Features

- **Interactive phone:** swipe, or pick an icon, to open demos of DramaFlicks, Radio FM, unMix and Screen Recorder. You can flip posters, tune the radio, change stem volumes and start a pretend recording.
- **Experience and projects:** cards coloured to match each app, with links to Google Play and GitHub.
- **Navigation:** the top bar highlights the section being read.
- **Responsive:** works from small phones to desktop.
- **Resume:** downloadable as a PDF.

## Built with

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 3
- Framer Motion, react-scroll and react-icons

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Raldhu/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Command             | What it does                 |
| ------------------- | ---------------------------- |
| `npm run dev`       | Starts the development server |
| `npm run build`     | Creates a production build   |
| `npm start`         | Serves the production build  |
| `npm run lint`      | Checks the code with ESLint  |
| `npm run typecheck` | Checks the TypeScript types  |

## Project structure

```
public/              Resume PDF
src/
├── app/             Layout, page, global styles and favicon
├── assets/          Photos and project images
├── components/      Page sections and the top bar
│   └── phone/       The interactive phone and its app screens
├── constants/       All site content
└── types.ts         Types for the site content
```

## Updating the content

| To change                                             | Edit                                                   |
| ----------------------------------------------------- | ------------------------------------------------------ |
| Intro, about, skills, experience, education, projects | `src/constants/index.ts`                               |
| Floating technology icons                             | `src/components/Technologies.tsx`                      |
| Social links                                          | `src/components/Navbar.tsx`                            |
| App colours                                           | The `--hue` values in `src/app/globals.css`            |
| Resume                                                | Replace `public/Resume_2027.pdf`, keeping the same name |

## Deployment

The site runs on [Vercel](https://vercel.com) with the **Next.js** framework preset. No environment variables are needed.

## Contact

[LinkedIn](https://www.linkedin.com/in/yatin-yadav-iitrpr/) · [GitHub](https://github.com/Raldhu) · [Email](mailto:yadavyatin4@gmail.com)
