import {render, screen} from '@testing-library/react';
import App from './App';

test('portfolio identifies the author and shows only contact links in the header', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', {name: 'Contact'});
  expect([...nav.querySelectorAll('a')].map(link => link.textContent)).toEqual(['GitHub', 'Email', 'LinkedIn']);
  expect(screen.getByRole('heading',{level:1})).toHaveTextContent('Khyle Dhanani');
  expect(screen.getAllByRole('heading', {level: 2}).map(h => h.textContent)).toEqual(['Journey']);
});
