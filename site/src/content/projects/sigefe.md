---
title: SIGEFE — management system for a government education agency
start: 2024-08-01
end: 2025-01-31
summary: Microservices platform for CONAFE (Mexico's community education agency) with REST APIs, CI/CD, SQL and NoSQL storage, and ML-backed services for classification and route optimisation.
tags: [Python, Django, Go, React, microservices, CI/CD, PostgreSQL, MongoDB]
links:
  - label: Backend
    url: https://github.com/Bruno-Reyes/SIGEFE-backend
  - label: Frontend
    url: https://github.com/Bruno-Reyes/SIGEFE-frontend
  - label: Notifications service (Go)
    url: https://github.com/Bruno-Reyes/notifications_microservice
order: 2
---

SIGEFE is an internal system for CONAFE, the Mexican federal agency that runs community
education programmes. It manages the full cycle of its community education leaders:
recruitment, assignment, training, financial support, school records and logistics, for
seven kinds of users.

## What I built

- **Architecture.** A microservices system where each business domain (recruitment,
  assignment, training, financial support, school control, logistics, ML engine) is its own
  service behind REST APIs.
- **Backend services** in Python (Django) and Go, with a React frontend consuming the APIs.
- **Data.** Integration with SQL and NoSQL databases to cover both transactional and
  analytical workloads.
- **ML services.** Classifiers and optimisation algorithms (including route optimisation
  for field logistics) exposed as a dedicated microservice, so the rest of the system
  consumes them like any other API.
- **Email notifications.** A Go microservice connected to an SMTP provider on a custom
  domain, taking advantage of goroutines to handle bursts of notifications.
- **Delivery.** CI/CD pipelines for continuous deployment and automated tests.
