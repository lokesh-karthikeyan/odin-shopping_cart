import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ShopProvider, useShop } from '../../../src/contexts/ShopContext';
import Cart from '../../../src/pages/Cart/Cart';
import React from 'react';

const mockProducts = [
  { id: '1', title: 'T-shirt', price: 499 },
  { id: '2', title: 'Shoes', price: 1299 },
];

const mockData = {
  error: false,
  message: '',
  products: mockProducts,
};

const CartTestWrapper = () => {
  const { addToCart } = useShop();

  React.useEffect(() => {
    addToCart('1', 2);
    addToCart('2', 1);
  }, [addToCart]);

  return <Cart />;
};

describe('Cart', () => {
  it('clears cart and resets total price', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <CartTestWrapper />
      </ShopProvider>
    );

    expect(await screen.findByText(/Total Price:/)).toHaveTextContent('2297.00');

    await userEvent.click(screen.getByText('Clear cart'));

    expect(screen.queryByText(/Total Price:/)).not.toBeInTheDocument();
    expect(screen.getByText(/Your Shopping cart is empty!/)).toBeInTheDocument();
  });
});

