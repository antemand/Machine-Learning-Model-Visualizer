import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MetricCard from '../charts/MetricCard';

describe('MetricCard', () => {
  it('renders with label and value', () => {
    render(<MetricCard label="Accuracy" value={0.95} keyName="accuracy" />);
    expect(screen.getByText('Accuracy')).toBeDefined();
    expect(screen.getByText('95.0%')).toBeDefined();
  });
  it('renders mse as decimal', () => {
    render(<MetricCard label="MSE" value={0.1234} keyName="mse" />);
    expect(screen.getByText('0.1234')).toBeDefined();
  });
});
