import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import CartItem from '../../../src/components/CartItem/CartItem';

const mockItem = {
  id: '1',
  title: 'T-shirt',
  price: 499,
  quantity: 2,
  image: 'https://example.com/tshirt.jpg',
};

let setCartQuantity;
let removeProductFromCart;

beforeEach(() => {
  setCartQuantity = vi.fn();
  removeProductFromCart = vi.fn();

  vi.mock('../../../src/contexts/ShopContext', async () => {
    const actual = await vi.importActual('../../../src/contexts/ShopContext');
    return {
      ...actual,
      useShop: () => ({
        setCartQuantity,
        removeProductFromCart,
      }),
    }
  })
})

afterEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
});

describe('CartItem', () => {
  it('renders item details', () => {
    render(<CartItem item={mockItem} />);
    expect(screen.getByText('T-shirt')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', mockItem.image);
    expect(screen.getByDisplayValue('2')).toBeInTheDocument();
  });


  it('calls setCartQuantity on input change', async () => {
    render(<CartItem item={mockItem} />);
    const input = screen.getByDisplayValue('2');
    await userEvent.clear(input);
    await userEvent.type(input, '3');
    expect(setCartQuantity).toHaveBeenCalled();
  });

  it('calls removeProductFromCart on button click', async () => {
    render(<CartItem item={mockItem} />);
    await userEvent.click(screen.getByText('Remove product'));
    expect(removeProductFromCart).toHaveBeenCalled();
  });
})
