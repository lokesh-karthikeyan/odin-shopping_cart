import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Navbar from '../../../src/components/Navbar/Navbar';

describe('Navbar', () => {
  it('navigates to correct routes when links are clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<div>Home Page</div>} />
            <Route path="/shop" element={<div>Shop Page</div>} />
            <Route path="/cart" element={<div>Cart Page</div>} />
          </Routes>
        </>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('link', { name: 'Home' }));
    expect(screen.getByText('Home Page')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Shop' }));
    expect(screen.getByText('Shop Page')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: '🛒' }));
    expect(screen.getByText('Cart Page')).toBeInTheDocument();
  });
});
