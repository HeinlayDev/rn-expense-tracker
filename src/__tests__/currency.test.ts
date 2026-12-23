import { convert, formatMoney } from '../lib/currency';

const rates = { JPY: 150, THB: 30, MMK: 2100 };

describe('convert', () => {
  it('returns the same amount for the same currency', () => {
    expect(convert(500, 'JPY', 'JPY', rates)).toBe(500);
  });

  it('converts through USD', () => {
    // 1500 JPY = 10 USD = 300 THB
    expect(convert(1500, 'JPY', 'THB', rates)).toBeCloseTo(300);
    // 300 THB = 10 USD = 21000 MMK
    expect(convert(300, 'THB', 'MMK', rates)).toBeCloseTo(21000);
  });
});

describe('formatMoney', () => {
  it('formats each currency', () => {
    expect(formatMoney(1234567, 'JPY')).toBe('¥1,234,567');
    expect(formatMoney(99.5, 'THB')).toBe('฿99.50');
    expect(formatMoney(4500.4, 'MMK')).toBe('K4,500');
  });
});
