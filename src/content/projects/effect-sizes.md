---
title: Effect sizes for multilevel models
order: 1
url: https://doi.org/10.32614/CRAN.package.MLMES
note: With Yijun Cheng, Elizabeth Sanders, Timothy Konold, and Zixie Zheng.
---

In a multilevel model, outcomes vary both within and between clusters, so the size of an effect depends on which variance it is compared with <img class="spark" src="/sparks/effect-sizes.svg" alt="one effect shown as a share of two different variances">. We develop model-based effect sizes for fixed effects that make this choice explicit, as standardized mean differences and as unique variance explained. The MLMES package computes them for linear and logistic models fitted with lme4 or brms.
