# Translation and technical terminology

Translate against the English field at its current revision. Preserve the subject, method, data split, metric, denominator, direction of change and qualifications. A simulated result, historical proxy, counterfactual or held-out test has a narrower meaning than a production result. Keep its qualification in the corresponding finding and limitation. Official project names, API names and code symbols retain their spelling. Count comparison uses the value after normalizing local digit shapes and separators.

| Concept in the source | Persian | Danish | Simplified Mandarin | Scope to retain |
| --- | --- | --- | --- | --- |
| Forecast | پیش‌بینی | prognose | 预测 | A prediction for a future time. |
| Baseline | مبنای مقایسه | sammenligningsgrundlag | 比较基线 | The specific method or reference compared with the experiment. |
| Held-out test set | مجموعهٔ آزمون کنارگذاشته‌شده | separat testdatasæt | 留出的测试集 | Observations excluded from training and tuning. |
| Calibration | کالیبراسیون | kalibrering | 校准 | Agreement between stated probabilities and observed frequencies. |
| Simulated | شبیه‌سازی‌شده | simuleret | 模拟的 | Results obtained within the simulation. |
| Historical data | داده‌های تاریخی | historiske data | 历史数据 | Observations from a stated past period. |
| Open-ended employment | ادامه دارد | nuværende | 至今 | An ongoing role with an unknown end date. |

For a translation package, keep namespace keys unprefixed inside `ui.json`, `profile.json` or `project.json`; put the fully qualified key in `sources.json`. Use the source hash from `npm run i18n:queue -- <locale>`. Each receipt includes `hash` and an accurate `review` description. For an identical technical term, add `invariant: true` and a field-specific `reason`, or supply the reason as the `invariant` string. Keep placeholders intact. Reusing English prose as a translation leaves the field incomplete.

```sh
npm run i18n:import -- zh-Hant /path/to/pack
npm run i18n:import -- zh-Hant /path/to/pack --apply
npm run i18n:status
npm run i18n:validate
```

Staging checks all supplied fields, including Unicode text, the source revision, review description and placeholders. Apply merges only reviewed fields. Verify numeric claims and language variety before recording the batch. The status manifest distinguishes current fields and fallback, and technical validation alone does not establish native-speaker review. Incomplete pages stay discoverable through the language picker with English fallback, and stay out of the multilingual sitemap until complete.
