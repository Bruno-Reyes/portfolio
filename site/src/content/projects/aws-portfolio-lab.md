---
title: This site — a personal AWS lab, built as infrastructure as code
start: 2026-09-01
end: null
summary: The site you are reading, deployed on AWS with CloudFormation, two isolated environments, keyless CI through GitHub OIDC and a reviewed change set for every change. Also my study ground for the Solutions Architect certification.
tags: [AWS, CloudFormation, CloudFront, S3, IAM, OIDC, GitHub Actions, Astro]
links:
  - label: Repository
    url: https://github.com/Bruno-Reyes/portfolio
order: 1
---

I wanted the portfolio itself to be something a recruiter could inspect, not only read. So
it runs on AWS, every resource is defined in code, and the design choices are written down
as architecture decision records.

## How it is built

- **Static site** generated with Astro from Markdown and served from a private S3 bucket
  through CloudFront with Origin Access Control. The bucket is never reachable directly.
- **Two environments**, `dev` and production, deployed from the same template with
  different parameters. The development environment serves a `noindex` header, so it never
  competes with production in search results.
- **A shared base layer** in its own CloudFormation stack: the ACM certificate, the
  Terraform state bucket, the GitHub OIDC provider and budget alerts. It publishes what the
  other stacks need through SSM Parameter Store, which keeps a single owner per resource
  even when Terraform joins later.
- **Keyless CI.** GitHub Actions assumes one IAM role per environment through OIDC, with no
  long-lived credentials anywhere. Each role's trust policy pins the repository, the GitHub
  environment and the branch, and its permissions are limited to the bucket and
  distribution of its own environment. The trust policies were tested by proving they deny
  what they should deny.
- **Guard rails.** Every template passes `cfn-lint` and a set of `cfn-guard` rules before a
  change set is created, and every change set is reviewed before it is executed. Stacks have
  termination protection and are checked for drift.
- **Cost.** About one dollar a month, almost all of it the hosted zone.

## Why it is interesting

It is small, but it exercises the things that matter in real accounts: least privilege,
environment isolation, immutable infrastructure, and the discipline of writing down why a
decision was made.
