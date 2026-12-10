---
title: Correcting Level-2 coefficients for unreliability
order: 2
url: https://github.com/zzg021/mlmrelfix
note: With Timothy Konold, Elizabeth Sanders, and Claudia Flores.
---

A cluster mean used as a predictor carries two kinds of error: one from sampling the people within each cluster, and one from measuring them with imperfect items. Ignoring either can bias Level-2 coefficients <img class="spark" src="/sparks/reliability.svg" alt="an estimate before and after correction">. We develop a correction that handles both, for several predictors at once, with intervals that carry the uncertainty in the reliabilities. The mlmrelfix package implements it.
