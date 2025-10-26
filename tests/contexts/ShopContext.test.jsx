import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ShopProvider, useShop } from '../../src/contexts/ShopContext';

const mockProducts = [
  { id: '1', title: 'T-shirt', price: 499 },
  { id: '2', title: 'Shoes', price: 1299 }
];

const mockData = {
  error: false,
  message: '',
  products: mockProducts
};

const TestComponent = () => {
  const { products, cart, addToCart, removeFromCart, clearCart, getCartItems } = useShop();

  return (
    <div>
      <button onClick={() => addToCart('1')}>Add T-shirt</button>
      <button onClick={() => addToCart('2')}>Add Shoes</button>
      <button onClick={() => removeFromCart('1')}>Remove T-shirt</button>
      <button onClick={() => clearCart()}>Clear Cart</button>
      <div data-testid="cart-size">{Object.keys(cart).length}</div>
      <div data-testid="cart-items">{JSON.stringify(getCartItems())}</div>
      <div data-testid="product-count">{products.length}</div>
    </div>
  );
};

describe('ShopContext', () => {
  it('provides initial products', () => {
    render (
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    )
    expect(screen.getByTestId('product-count').textContent).toBe('2');
  })

  it('add items to cart', async () => {
    render (
      <ShopProvider initialData={mockData}>
      <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Add Shoes'));

    expect(screen.getByTestId('cart-size').textContent).toBe('2');
  })

  it('remove items from the cart', async () => {
    render (
      <ShopProvider initialData={mockData}>
      <TestComponent />
      </ShopProvider>
    )

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Add Shoes'));
    await userEvent.click(screen.getByText('Remove T-shirt'));

    expect(screen.getByTestId('cart-size').textContent).toBe('1');
  })

  it('clears cart', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Clear Cart'));

    expect(screen.getByTestId('cart-size').textContent).toBe('0');
  })

  it('returns product details from the cart items', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Add T-shirt'));

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);

    expect(items[0].title).toBe('T-shirt');
    expect(items[0].quantity).toBe(2);
  })
})
