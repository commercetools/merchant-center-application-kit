---
'@commercetools-frontend/l10n': patch
---

Add the `MRU` (Mauritanian ouguiya) and `VES` (Venezuelan bolívar soberano) currencies to the currency data. Both are valid ISO 4217 codes accepted by the commercetools API but were missing from the generated data, so they could not be selected in the project currencies settings.

The generation script now has an `ADDITIONAL_CURRENCIES` list for valid currencies that the external active-currencies list does not include.
