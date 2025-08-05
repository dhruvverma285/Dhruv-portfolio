import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header', () => {
  render(<App />);
  const header = screen.getByText(/about/i); // or any actual text in the header
  expect(header).toBeInTheDocument();
});

