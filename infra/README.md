# infra

CloudFormation for the static site. One template, deployed once per environment:

| Stack | URL | Parameters |
|---|---|---|
| `portfolio-site-dev` | https://dev.bruno-rg.dev | `params/dev.json` |
| `portfolio-site-prod` | https://bruno-rg.dev | `params/prod.json` |

Each stack creates a private S3 bucket, a CloudFront distribution with Origin Access Control,
a clean-URL function, a security headers policy (plus `X-Robots-Tag: noindex` in dev), the
Route53 alias records and the deploy permissions of that environment's CI role.

Shared inputs (domain, hosted zone, ACM certificate, CI role) come from the `lab-base` stack
through SSM parameters under `/lab/base/*`. Nothing account-specific is hard-coded.

## Validate

```bash
cfn-lint infra/site.yaml
cfn-guard validate -d infra/site.yaml -r infra/rules/site.guard --show-summary all
```

## Deploy (always through a reviewed change set)

```bash
ENV=dev   # or prod
aws cloudformation create-change-set --profile brunorg-developer --region us-east-1 \
  --stack-name portfolio-site-$ENV --change-set-name <name> \
  --change-set-type CREATE \
  --template-body file://infra/site.yaml --parameters file://infra/params/$ENV.json \
  --capabilities CAPABILITY_IAM \
  --tags Key=Project,Value=portfolio Key=Env,Value=$ENV Key=ManagedBy,Value=cloudformation Key=Owner,Value=bruno
```

Use `--change-set-type UPDATE` (and drop `--tags` unless they change) for later updates.
Review with `describe-change-set`, then `execute-change-set`. Both stacks have termination
protection enabled.
