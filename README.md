# portfolio

Personal CV and project portfolio, hosted on AWS.

**Live:** _pending — phase 1_

## Architecture

Static site built with [Astro](https://astro.build), stored in a private S3 bucket and
served through CloudFront with Origin Access Control. DNS on Route53, TLS certificate from
ACM. Deployed by GitHub Actions, which authenticates to AWS via OIDC — no long-lived
credentials are stored anywhere.

Infrastructure is defined as code: CloudFormation for the shared base and this site,
Terraform for the application demos that come later.

```
Browser → Route53 → CloudFront (TLS, security headers) → S3 (private, OAC)
                          ▲
                    GitHub Actions (OIDC)
```

## Layout

| Path | Contents |
|---|---|
| `site/` | Astro source. CV and project write-ups live in Markdown |
| `infra/` | CloudFormation templates |
| `.github/workflows/` | Build and deploy pipeline |

## Local development

```bash
cd site
npm install
npm run dev
```

## Deployment

Every push to `main` builds the site, syncs it to S3 and invalidates the CloudFront
distribution. There is no manual deploy path.

## Documentation

Architecture decisions, conventions and the phased plan live outside this repo, in the lab
notebook at `~/Developer/lab/`.
