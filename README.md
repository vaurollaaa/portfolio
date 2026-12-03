# Olla's Recipe Book

Interactive, baking-themed portfolio of **Vaurolla Azzahra**: an animated kitchen scene that opens into a recipe book of projects, skills and experience.

Built with Next.js (static export), TypeScript, hand-written CSS and SVG illustrations. No backend.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Where to edit
| What | File |
| --- | --- |
| Project cards (the visible cards) | `content/projects.html` |
| Project details popup + skill jars text | `src/data.js` |
| Hero, story, experience, contact text | `content/*.html` |
| Colors, layout, responsive rules | `app/globals.css` |
| Animations and interactions | `src/interactions.js` |
| Illustrations | `public/assets/*.svg` |

## Deploy
Push to GitHub and import the repo in Netlify. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).

## Interactions
Open-the-book intro, morning/sunset/night kitchen, flour burst cursor, dough progress, oven timer, clickable jars, bell, mascot and a hidden "bake" easter egg.
