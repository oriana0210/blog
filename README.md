# Yongjia Wang — Portfolio Site

Personal portfolio of Yongjia Wang (Data & AI Engineer, Tokyo). One page:
Hero, About, Projects, Experience, Contact. Every project card links to its
real source repository; results stated on the site are the results the code
actually produced.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4, Framer Motion, next-themes (dark/light)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, "Add New → Project" and import the repo.
3. No environment variables are needed. Deploy.

## Content & links — single source of truth

All identity data and external links live in **`lib/site.ts`**; the project
list lives in **`lib/projects.ts`** (consumed by the Projects component).

To publish a live demo (e.g. after deploying Job Hunter or the Pharmacy
Assistant to Streamlit Community Cloud), paste the URL into the matching
field in `lib/site.ts`:

```ts
links: {
  jobHunterDemo: "https://…",   // empty = the Demo button stays hidden
  pharmacyDemo: "https://…",
  …
}
```

Project cards automatically show a "Live Demo" button when the URL is set
and hide it while it is empty — never ship a link that does not open.
