# Krishna Mohanty — Portfolio

My personal developer portfolio: a responsive, single-page site built with React, Vite and plain CSS.

## Tech stack

| Tool | Why |
| --- | --- |
| React | Splits the page into reusable components |
| Vite | Development server and production build |
| CSS | Plain CSS with variables, no UI library |

React is the only runtime dependency. Scroll effects, the counter, the menu and the project slider are written by hand.

## Run it locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production files in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code for common mistakes |

## Folder structure

```
public/             Files served as they are: fonts, favicon, resume
src/
  components/       One file per piece of the page, with its CSS beside it
  data/             portfolioData.js: all the text on the site
  hooks/            Scroll logic shared by components
  styles/           variables.css, base.css and shared.css
  App.jsx           Puts the sections in order
  main.jsx          Starts React
```

## Updating content

Edit `src/data/portfolioData.js`:

- **Add a project:** add an object to `projects`.
- **Show project buttons:** fill in `githubUrl` and `liveUrl`.
- **Add a photo:** put it in `public/` and set `profile.photo` to its path, such as `'/krishna.jpg'`.

## Deployment

Import the GitHub repository in Vercel. It detects Vite and runs `npm run build`. After that, every push to `main` updates the live site.

## Fonts

Oswald and JetBrains Mono, both under the SIL Open Font License.
