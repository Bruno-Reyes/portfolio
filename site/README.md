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

The pipeline is not written yet. Until then, a manual deploy from a laptop. Production is
deployed only from `main`, dev from `develop`. The bucket and distribution come from the
stack outputs:

```bash
ENV=dev                      # or prod
export AWS_PROFILE=brunorg-developer AWS_REGION=us-east-1
out() { aws cloudformation describe-stacks --stack-name "portfolio-site-$ENV" \
  --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text; }
BUCKET=$(out BucketName); DIST=$(out DistributionId)

if [ "$ENV" = dev ]; then npm run build:dev; else npm run build; fi
aws s3 sync dist/ "s3://$BUCKET/" --delete \
  --exclude '*' --include '_astro/*' --cache-control 'public, max-age=31536000, immutable'
aws s3 sync dist/ "s3://$BUCKET/" --delete \
  --exclude '_astro/*' --cache-control 'public, max-age=300'
aws cloudfront create-invalidation --distribution-id "$DIST" --paths '/*'
```

Hashed assets under `_astro/` are immutable; everything else is cached briefly.
