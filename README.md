# portfolio

Personal CV and project portfolio of Bruno Reyes, hosted on AWS.

**Live:** https://bruno-rg.dev

## Architecture

```
Browser ─▶ Route53 ─▶ CloudFront ─────────────▶ S3 (private)
                       · TLS 1.2+, HTTP/2 and HTTP/3     ▲
                       · security headers                │ Origin Access Control
                       · clean URLs, canonical host      │ (SigV4, this distribution only)
```

- **Static site** generated with [Astro](https://astro.build) from Markdown. No client-side
  JavaScript.
- **Private S3 bucket** read only by its own CloudFront distribution through Origin Access
  Control. The bucket is never reachable directly and is not an S3 website.
- **Two environments** from one CloudFormation template: production at `bruno-rg.dev` and
  `dev.bruno-rg.dev`, which sends `X-Robots-Tag: noindex` so it is never indexed.
- **Shared base layer** (ACM certificate, GitHub OIDC provider, CI roles, budgets) lives in a
  separate stack and is read through SSM Parameter Store, never hard-coded.
- **CI roles per environment**, assumable only through GitHub OIDC from the matching branch
  and environment, and allowed only to write to their own bucket and invalidate their own
  distribution.

Every template passes `cfn-lint` and a set of `cfn-guard` rules, and every change goes
through a reviewed CloudFormation change set.

## Layout

| Path | Contents |
|---|---|
| `site/` | Astro source. The CV and the project write-ups live in Markdown and JSON |
| `infra/` | CloudFormation template, per-environment parameters and `cfn-guard` rules |

## Local development

```bash
cd site
npm install
npm run dev
```

## Deployment

- **Infrastructure:** see [`infra/README.md`](infra/README.md).
- **Content:** deployed by hand for now (see [`site/README.md`](site/README.md)). A GitHub
  Actions pipeline, authenticating through OIDC with no stored credentials, is the next step.

## Branches

Gitflow: `main` is production, `develop` is the dev environment, work happens in
`feature/*` and reaches `develop` and `main` only through pull requests.
