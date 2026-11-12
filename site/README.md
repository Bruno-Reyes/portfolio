# site

The portfolio site, built with [Astro](https://astro.build). Static output, no client-side
JavaScript.

## Content

Everything a recruiter reads lives outside the components:

| Path | What |
|---|---|
| `src/data/profile.json` | Name, title, summary, contact, education, languages |
| `src/data/skills.json` | Skill groups, in display order |
| `src/content/experience/*.md` | One file per position; the body holds the bullet points |
| `src/content/projects/*.md` | One file per project; the body is the project page |

Schemas are in `src/content.config.ts`; the build fails on a file that does not match.

## Commands

```bash
npm install
npm run dev          # local server
npm run build        # production build (bruno-rg.dev) into dist/
npm run build:dev    # build for dev.bruno-rg.dev (robots.txt disallows everything)
npm run preview      # serve dist/
```

## Deploying

The pipeline (plan block 1f) is not written yet. Until then, a manual deploy to dev from a
laptop with the `brunorg-developer` profile:

```bash
npm run build:dev
aws s3 sync dist/ s3://portfolio-dev-site-373823025164/ --delete --profile brunorg-developer \
  --exclude '*' --include '_astro/*' --cache-control 'public, max-age=31536000, immutable'
aws s3 sync dist/ s3://portfolio-dev-site-373823025164/ --delete --profile brunorg-developer \
  --exclude '_astro/*' --cache-control 'public, max-age=300'
aws cloudfront create-invalidation --distribution-id E3THVFJH203P2V --paths '/*' --profile brunorg-developer
```

Hashed assets under `_astro/` are immutable; everything else is cached briefly.
