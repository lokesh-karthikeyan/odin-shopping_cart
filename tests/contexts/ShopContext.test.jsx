import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { ShopProvider, useShop } from '../../src/contexts/ShopContext';
import { useState } from 'react';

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
  const { products, cart, addToCart, removeFromCart, clearCart, getCartItems, removeProductFromCart, setCartQuantity } = useShop();
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <input
        type="number"
        min="1"
        max="10"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        data-testid="quantity-input"
      />
      <button onClick={() => addToCart('1', quantity)}>Add T-shirt</button>
      <button onClick={() => addToCart('2', quantity)}>Add Shoes</button>
      <button onClick={() => removeFromCart('1')}>Remove T-shirt</button>
      <button onClick={() => removeFromCart('1', quantity)}>Remove T-shirt by quantity</button>
      <button onClick={() => setCartQuantity('1', quantity)}>Set T-shirt Quantity</button>
      <button onClick={() => removeProductFromCart('2')}>Remove Shoes Entirely</button>
      <button onClick={() => clearCart()}>Clear Cart</button>
      <div data-testid="cart-size">{Object.keys(cart).length}</div>
      <div data-testid="cart-items">{JSON.stringify(getCartItems())}</div>
      <div data-testid="product-count">{products.length}</div>
    </div>
  );
};

describe('ShopContext', () => {
  it('provides initial products', () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );
    expect(screen.getByTestId('product-count').textContent).toBe('2');
  });

  it('adds items to cart with default quantity', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Add Shoes'));

    expect(screen.getByTestId('cart-size').textContent).toBe('2');

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);

    expect(items.find((i) => i.id === '1').quantity).toBe(1);
    expect(items.find((i) => i.id === '2').quantity).toBe(1);
  });

  it('adds correct quantity to cart from input', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '3');
    await userEvent.click(screen.getByText('Add T-shirt'));

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].title).toBe('T-shirt');
    expect(items[0].quantity).toBe(3);
  });

  it('accumulates quantity on repeated adds', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '2');
    await userEvent.click(screen.getByText('Add T-shirt'));

    await userEvent.clear(input);
    await userEvent.type(input, '4');
    await userEvent.click(screen.getByText('Add T-shirt'));

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].quantity).toBe(6);
  });

  it('removes item from cart', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Remove T-shirt'));

    expect(screen.getByTestId('cart-size').textContent).toBe('0');
  });

  it('clears cart', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Clear Cart'));

    expect(screen.getByTestId('cart-size').textContent).toBe('0');
  });

  it('returns product details from the cart items', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '2');
    await userEvent.click(screen.getByText('Add T-shirt'));

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].title).toBe('T-shirt');
    expect(items[0].quantity).toBe(2);
  });

  it('removes entire product entry from cart using removeProductFromCart', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '2');
    await userEvent.click(screen.getByText('Add T-shirt'));
    await userEvent.click(screen.getByText('Add Shoes'));

    expect(screen.getByTestId('cart-size').textContent).toBe('2');

    await userEvent.click(screen.getByText('Remove Shoes Entirely'));

    const items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items.length).toBe(1);
    expect(items[0].id).toBe('1');
  })

  it('removes specified quantity from cart and deletes if quantity reaches zero', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '5');
    await userEvent.click(screen.getByText('Add T-shirt'));

    let items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].quantity).toBe(5);

    await userEvent.clear(input);
    await userEvent.type(input, '2');
    await userEvent.click(screen.getByText('Remove T-shirt by quantity'));

    items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].quantity).toBe(3);

    await userEvent.clear(input);
    await userEvent.type(input, '3');
    await userEvent.click(screen.getByText('Remove T-shirt by quantity'));

    expect(screen.getByTestId('cart-size').textContent).toBe('0');
  })

  it('sets quantity directly using setCartQuantity', async () => {
    render(
      <ShopProvider initialData={mockData}>
        <TestComponent />
      </ShopProvider>
    );

    const input = screen.getByTestId('quantity-input');
    await userEvent.clear(input);
    await userEvent.type(input, '5');
    await userEvent.click(screen.getByText('Set T-shirt Quantity'));

    let items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].quantity).toBe(5);

    await userEvent.clear(input);
    await userEvent.type(input, '2');
    await userEvent.click(screen.getByText('Set T-shirt Quantity'));

    items = JSON.parse(screen.getByTestId('cart-items').textContent);
    expect(items[0].quantity).toBe(2);
  });
});
