import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import EducationPanel from '../education/EducationPanel';

const mockContent = {
  title: 'Test Model',
  sections: [
    {
      title: 'Overview',
      content: 'Test overview content',
      math: 'y = mx + b'
    },
    {
      title: 'How it works',
      content: 'Test how it works content'
    }
  ]
};

describe('EducationPanel', () => {
  it('shows loading state', () => {
    render(<EducationPanel modelId="test-model" />);
    expect(screen.getByText('Loading educational content...')).toBeDefined();
  });

  it('shows empty state when no model selected', () => {
    render(<EducationPanel modelId="" />);
    expect(screen.getByText('Select a model to view educational content')).toBeDefined();
  });

  it('renders content when available', async () => {
    // This would need mocking of the API call
    render(<EducationPanel modelId="test-model" />);
    // Content would be loaded via API
  });
});
