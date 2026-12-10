---
title: Correcting Level-2 coefficients for unreliability
order: 2
url: https://github.com/zzg021/mlmrelfix
note: TIMSS 2019, 264 schools, math achievement. With Timothy Konold, Elizabeth Sanders, and Claudia Flores.
---

A school’s average is an estimate, built from a sample of students answering imperfect items. Correcting both sources of error moves a standardized coefficient for attendance from .39 to .48 <img class="spark" src="/sparks/reliability.svg" alt="a point moving right from .39 to .48">. The mlmrelfix package does this for several predictors at once, with intervals that carry the uncertainty in the reliabilities.
