import React from 'react';
import { render, screen } from '@testing-library/react';
import TerraGenV5 from '../TerraGenV5';

test('renders brand heading', () => {
  render(<TerraGenV5 />);
  const heading = screen.getByText(/TERRA-GEN v5/i);
  expect(heading).toBeInTheDocument();
});
