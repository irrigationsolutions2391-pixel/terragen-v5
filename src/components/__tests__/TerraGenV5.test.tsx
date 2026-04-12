import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import TerraGenV5 from '../TerraGenV5';

test('renders brand heading', () => {
  render(<TerraGenV5 />);
  const heading = screen.getByRole('heading', { name: /TERRA-GEN v5/i });
  expect(heading).toBeInTheDocument();
});
