# SpecialistArchitect — portfolio

Personal portfolio site for **Vijay Kumar Neelasetty**, a **Senior Full Stack Developer** with **15+ years** of experience. Static site built with **React**, **TypeScript**, and **Vite**, deployed to **GitHub Pages** via **GitHub Actions** on every push to `main`.

**Live site:** [neelasettyv-byte.github.io/SpecialistArchitect](https://neelasettyv-byte.github.io/SpecialistArchitect/)

---

## Profile (summary)

| Area | Stack & focus |
|------|----------------|
| **Frontend** | React, Next.js, Angular, Vue.js, TypeScript |
| **Backend** | Node.js, Python, .NET |
| **Cloud** | AWS (Udemy-certified developer track), Azure — production experience |
| **Containers** | Docker, Kubernetes |
| **Enterprise** | Salesforce, Lightning Web Components |
| **AI-native** | LangChain, OpenAI, FastAPI |

---

## Local development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build   # production build → dist/
npm run preview # serve dist locally
```

---

## Content & branding

- Copy and sections live in **`src/data/profile.ts`** (hero, about, skills, projects, experience, links).
- Global theme and fonts: **`src/index.css`**.
- Deploy path for this repo is **`/SpecialistArchitect/`** (set automatically in CI via `VITE_BASE_PATH`).

---

## Deploy (automated)

The workflow **`.github/workflows/deploy.yml`** runs on **`push` to `main`**: `npm ci` → `npm run build` → GitHub Pages.

1. Repo **Settings → Pages → Source:** **GitHub Actions**.
2. Push to `main`; wait for the **Actions** tab to show a green run.
3. Hard-refresh the live site after deploy (**Cmd+Shift+R**) if you see a cached old version.

Manual alternative: `npm run deploy` (publishes `dist` to the `gh-pages` branch with the `gh-pages` package). Prefer **one** method (Actions **or** `gh-pages` branch) in Pages settings.

---

## Repository

**GitHub:** [github.com/neelasettyv-byte/SpecialistArchitect](https://github.com/neelasettyv-byte/SpecialistArchitect)

---

## Licence

Private / all rights reserved unless you add an explicit open licence.
