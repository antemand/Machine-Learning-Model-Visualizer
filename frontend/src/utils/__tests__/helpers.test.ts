import { describe, it, expect } from 'vitest';
import { formatNumber, formatPercentage, classNames } from '../helpers';

describe('formatNumber', () => {
  it('formats number with default decimals', () => {
    expect(formatNumber(3.14159)).toBe('3.14');
  });
  it('formats number with custom decimals', () => {
    expect(formatNumber(3.14159, 3)).toBe('3.142');
  });
});

describe('formatPercentage', () => {
  it('formats decimal as percentage', () => {
    expect(formatPercentage(0.956)).toBe('95.6%');
  });
  it('formats small decimal as percentage', () => {
    expect(formatPercentage(0.05)).toBe('5.0%');
  });
});

describe('classNames', () => {
  it('joins class names and filters falsy values', () => {
    expect(classNames('a', 'b', false, null, undefined, 'c')).toBe('a b c');
  });
  it('returns empty string for no classes', () => {
    expect(classNames()).toBe('');
  });
  it('handles mixed valid and invalid classes', () => {
    expect(classNames('btn', 'btn-primary', null, 'active')).toBe('btn btn-primary active');
  });
});
