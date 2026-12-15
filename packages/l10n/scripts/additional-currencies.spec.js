const fs = require('node:fs');
const path = require('node:path');
const supportedLocales = require('../supported-locales');
const {
  ADDITIONAL_CURRENCIES,
  addAdditionalCurrencies,
} = require('./additional-currencies');

describe('addAdditionalCurrencies', () => {
  const currencyInfo = {
    MRU: { displayName: 'Mauritanian Ouguiya' },
    VES: { displayName: 'Venezuelan Bolívar' },
  };

  it('should add MRU and VES when they are missing from the base currencies', () => {
    const result = addAdditionalCurrencies(
      { EUR: { label: 'Euro', symbol: '€', fractionDigits: 2 } },
      currencyInfo
    );

    expect(result).toEqual({
      EUR: { label: 'Euro', symbol: '€', fractionDigits: 2 },
      MRU: {
        label: 'Mauritanian Ouguiya',
        symbol: 'أ.م.',
        fractionDigits: 2,
      },
      VES: {
        label: 'Venezuelan Bolívar',
        symbol: 'Bs.S',
        fractionDigits: 2,
      },
    });
  });

  it('should not override a currency that is already in the base currencies', () => {
    const existing = { label: 'Custom', symbol: 'X', fractionDigits: 3 };

    expect(
      addAdditionalCurrencies({ MRU: existing }, currencyInfo).MRU
    ).toEqual(existing);
  });

  it('should not add a currency that CLDR has no name for', () => {
    expect(addAdditionalCurrencies({}, {})).toEqual({});
  });

  it('should not mutate the base currencies', () => {
    const base = {};
    addAdditionalCurrencies(base, currencyInfo);
    expect(base).toEqual({});
  });
});

describe('generated currency data', () => {
  it.each(supportedLocales)(
    'should contain every additional currency for the "%s" locale',
    (locale) => {
      const data = JSON.parse(
        fs.readFileSync(
          path.join(__dirname, '..', 'data', 'currencies', `${locale}.json`),
          'utf8'
        )
      );

      Object.keys(ADDITIONAL_CURRENCIES).forEach((code) => {
        expect(data[code]).toEqual({
          label: expect.any(String),
          symbol: ADDITIONAL_CURRENCIES[code].symbol,
          fractionDigits: ADDITIONAL_CURRENCIES[code].fractionDigits,
        });
      });
    }
  );
});
