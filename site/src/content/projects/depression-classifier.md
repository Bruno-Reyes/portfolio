---
title: Depression signals in Telegram messages with NLP
start: 2024-01-01
end: 2024-06-30
summary: End-to-end text classification pipeline — data extraction, normalisation, TF-IDF and word embeddings, and a comparison of six model families from Naive Bayes to neural networks.
tags: [Python, NLP, scikit-learn, TensorFlow, embeddings, classification]
links:
  - label: Repository
    url: https://github.com/Bruno-Reyes/Depression-Clasiffier
order: 3
---

A supervised learning project to detect signs of depression in Telegram messages, built as
a complete pipeline rather than a single notebook.

## Pipeline

1. **Data extraction** from Telegram and labelling.
2. **Normalisation** of unstructured text: cleaning, tokenisation, stop words, lemmatisation.
3. **Vectorisation** in two flavours, to compare them: TF-IDF, and word embeddings
   (spaCy and gensim).
4. **Models.** Decision tree, k-NN, Naive Bayes, logistic regression, SVM and an artificial
   neural network, each trained and evaluated on the same splits.
5. **Evaluation.** Metrics per model and per representation, with a reading of what the
   results say about the limits of the approach, not only which model scored highest.

## What I took from it

The representation mattered more than the model: the jump from TF-IDF to embeddings moved
the results more than switching classifiers did. Also, how much of the work is in the data
and the evaluation rather than in `fit()`.
