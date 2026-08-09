# Nithya R T — Portfolio

A personal portfolio site built with React, TypeScript, Vite, and Tailwind CSS, styled around a code-editor aesthetic (tabs, file names, syntax-color accents) to fit a CS/software-development theme.

## Folder structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── resume.pdf          # placeholder — replace with your real resume
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── portfolio.ts    # all your content lives here (name, skills, projects, etc.)
    ├── hooks/
    │   └── useReveal.ts    # scroll-reveal animation hook
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Skills.tsx
        ├── Projects.tsx
        ├── Education.tsx
        ├── Resume.tsx
        ├── Contact.tsx
        └── Footer.tsx
```

## 1. Run it locally (in VS Code)

1. Unzip the project and open the `portfolio` folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` ``) and install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal (usually **http://localhost:5173**) in your browser.

## 2. Replace the resume PDF

- Put your real resume file in `public/resume.pdf` (keep the exact file name), replacing the placeholder that's there now.
- Both "Download Resume" buttons already point to `/resume.pdf`, so they'll work automatically once you swap the file.

## 3. Add your GitHub link later

Open `src/data/portfolio.ts` and update:
```ts
githubUrl: '#', // → 'https://github.com/your-username'
```
This updates the footer link. To link a *specific repo* to a project card, open the same file and edit each project's `githubUrl`.

## 4. Add your LinkedIn link later

In the same `src/data/portfolio.ts` file:
```ts
linkedinUrl: '#', // → 'https://linkedin.com/in/your-profile'
```

## 5. Add live demo links for your projects

Still in `src/data/portfolio.ts`, each project has a `liveUrl` field — update it once you deploy each project.

## 6. Deploy the portfolio

The easiest free options:

**Vercel**
```bash
npm run build
```
Then push the project to a GitHub repo and import it at vercel.com — it auto-detects Vite and deploys on every push.

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`
- Drag-and-drop the generated `dist` folder at app.netlify.com, or connect your GitHub repo for auto-deploys.

**GitHub Pages**
- Run `npm run build`, then deploy the `dist` folder using the `gh-pages` package or GitHub Actions.

## Notes

- All personal details (skills, projects, education, contact) live in one place: `src/data/portfolio.ts`. Edit that file for any content changes — the components read from it automatically.
- The contact form has no backend yet — submitting it opens the visitor's email app pre-filled with their message, addressed to your email. Connect a service like Formspree or EmailJS later if you want in-page delivery without opening an email client.
