import { formatPsuName } from '@/utilities/psuNameFormatter';

describe('formatPsuName', () => {
  it('formats a raw PSU name', () => {
    expect(formatPsuName('Shelf_PSU1_0')).toBe('PSU1 0');
  });

  it('accepts spaces and dashes between the numbers', () => {
    expect(formatPsuName('psu 2 - 3')).toBe('PSU2 3');
  });

  it('falls back to the last two words when there is no PSU pattern', () => {
    expect(formatPsuName('Power_Supply_Unit_A')).toBe('Unit A');
  });

  it('returns an empty string for empty input', () => {
    expect(formatPsuName(undefined)).toBe('');
    expect(formatPsuName(null)).toBe('');
  });
});
