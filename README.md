# Yongjia Wang — Portfolio Site

Personal portfolio of Yongjia Wang (Junior Engineer — Backend / Data / AI Applications, Tokyo). One page:
Hero, About, Projects, Experience, Skills, Contact. Every project card links to its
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

## Languages

The whole page switches between **English / 简体中文 / 日本語** from the
language switcher in the navbar. All copy lives in typed dictionaries under
**`lib/i18n/`** (`en.ts` is the source of truth; `zh.ts` and `ja.ts` are
checked against its type at build time, so the three versions carry the same
facts). English is the default; a visitor's choice is remembered locally.

## Content & links — single source of truth

All identity data and external links live in **`lib/site.ts`**; the project
cards' structure (tags, links, order) lives in **`lib/projects.ts`**, and
their text lives in the locale dictionaries above.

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
