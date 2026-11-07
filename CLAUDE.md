# portfolio

Sitio del CV y portafolio de Bruno Reyes, desplegado en AWS.

Hereda del `CLAUDE.md` de `~/Developer`. **El contexto completo está en `~/Developer/lab/`**:
el plan por fases en `lab/01-plan.md`, la arquitectura en `lab/02-arquitectura.md` y las
convenciones en `lab/03-convenciones.md`.

## Ramas y entornos

Gitflow ([ADR-0006](../lab/decisiones/0006-gitflow-y-mapa-rama-entorno.md)). `main` es
producción, `develop` es `dev.ranchohumilde.click`, el trabajo va en `feature/*`. **Nunca commit
directo a `main` ni a `develop`**: todo entra por pull request.

| Rama | Construye | Despliega |
|---|---|---|
| `main` | sí | prod |
| `develop`, `release/*`, `hotfix/*` | sí | dev |
| `feature/*` | no | no |
| PR hacia `develop` o `main` | sí, validación | no |

## Específico de este repo

- `site/` — Astro. El contenido del CV va en **Markdown**, nunca incrustado en componentes
- `site/src/content/blog/` — posts del blog. `draft: true` los deja fuera de producción pero
  visibles en dev; es para lo que existe el entorno de desarrollo
- `infra/` — CloudFormation. Este repo **no** contiene Terraform: eso vive en los repos de
  las apps ([ADR-0001](../lab/decisiones/0001-frontera-cloudformation-terraform.md))
- El sitio es público: nada de datos personales más allá de lo que ya figura en el CV
- Texto de cara al usuario en inglés; el repo lo leerán reclutadores
