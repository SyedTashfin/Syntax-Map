import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Component/Home';

test('classroom home offers navigation to the grammar map and notepad', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /go to tense map/i })).toHaveAttribute('href', '/tensemap');
  expect(screen.getByRole('link', { name: /notepad/i })).toHaveAttribute('href', '/notepad');
});

test('classroom home offers question management and login navigation', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('link', { name: /go to add question/i })).toHaveAttribute('href', '/addquestion');
  expect(screen.getByRole('link', { name: /log in \/ register/i })).toHaveAttribute('href', '/login_register');
});
