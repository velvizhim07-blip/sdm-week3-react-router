# FocusFlow — SDM Technology Week 3

A responsive three-page React application demonstrating React Router, `useState`, and `useEffect`.

## Features
- Three routes: Home (`/`), About (`/about`), and Tasks (`/tasks`)
- React Router navigation without full page reloads
- Add, complete, and delete tasks
- `useState` manages the interactive task list
- `useEffect` saves task changes to browser `localStorage`
- Responsive layout for desktop and mobile

## Run locally
1. Install [Node.js](https://nodejs.org/).
2. Extract this project ZIP.
3. Open the extracted project folder in VS Code.
4. Open the terminal in that folder and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build check
Run `npm run build` to create the production build in the `dist` folder.

## GitHub submission
Create a new public GitHub repository, for example `sdm-week3-react-router`.
Extract this ZIP and upload the **contents** of the `sdm-week3-react-router` folder (not the ZIP itself) to the repository.

## Deploy with GitHub Pages
For the simplest deployment, use Vercel or Netlify and import the GitHub repository. Build command: `npm run build`; output directory: `dist`.

## Concepts demonstrated
- `BrowserRouter`, `Routes`, `Route`, `NavLink`, and `Link`
- `useState` for task state
- `useEffect` for localStorage persistence
- Reusable `Navbar` and `Footer` components
