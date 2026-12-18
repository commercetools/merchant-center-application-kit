// Currencies that are valid ISO 4217 codes (and are accepted by the commercetools
// API) but are missing from the "active currencies" list that the generation
// script fetches, which is an external and not always up to date source.
// The label comes from CLDR, the symbol and fraction digits are defined here.
const ADDITIONAL_CURRENCIES = {
  // Mauritanian ouguiya (replaced MRO in 2018). The symbol is the native
  // (Arabic) one, like MRO, as defined by CLDR for the `ar` locale.
  MRU: { symbol: 'أ.م.', fractionDigits: 2 },
  // Venezuelan bolívar soberano (replaced VEF in 2018)
  VES: { symbol: 'Bs.S', fractionDigits: 2 },
};

/**
 * Adds the additional currencies that are missing from `baseCurrencies`.
 * A currency is only added when CLDR (`currencyInfo`) provides a name for it,
 * and an entry coming from the external list is never overridden.
 */
const addAdditionalCurrencies = (baseCurrencies, currencyInfo) =>
  Object.keys(ADDITIONAL_CURRENCIES).reduce(
    (acc, key) =>
      !acc[key] && currencyInfo[key]
        ? {
            ...acc,
            [key]: {
              label: currencyInfo[key].displayName,
              ...ADDITIONAL_CURRENCIES[key],
            },
          }
        : acc,
    baseCurrencies
  );

module.exports = { ADDITIONAL_CURRENCIES, addAdditionalCurrencies };
