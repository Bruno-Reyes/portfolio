---
title: Topic segmentation of presidential press conferences
start: 2023-09-01
end: 2023-12-31
summary: Web-scraped transcripts of Mexico's daily presidential press conferences, processed with NLP and classified by topic, ideology, gender and profession with supervised and unsupervised models.
tags: [Python, Selenium, NLP, scikit-learn, topic modelling, ETL]
links:
  - label: Repository
    url: https://github.com/Bruno-Reyes/Politics
order: 4
---

The Mexican president's daily press conferences ("mañaneras") are long, unstructured and
numerous. This project turned their transcripts into a dataset and used it to study what
they talk about and how.

## Pipeline

- **Collection.** Large-scale web scraping of the official transcripts with Python and
  Selenium.
- **ETL.** Text processing pipelines: cleaning, preprocessing, train/test split and class
  balancing, kept as separate, reproducible stages.
- **Modelling.** Unsupervised topic modelling to segment the conferences by subject, and
  supervised classifiers over the same text for gender, profession and ideology (binary and
  multi-class).
- **Evaluation.** Metrics defined and analysed for both the supervised and the unsupervised
  models, where "good" is not obvious and has to be argued.
