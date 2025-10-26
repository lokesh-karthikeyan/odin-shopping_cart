import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import ProductCard from '../../../src/components/ProductCard/ProductCard';
import { ShopProvider } from '../../../src/contexts/ShopContext';

const mockProduct = {
  id: '1',
  title: 'T-shirt',
  price: 499,
  image: 'https://example.com/tshirt.jpg'
};

const mockData = {
  error: false,
  message: '',
  products: [mockProduct]
};

const renderWithProvider = () => {
  render(
    <ShopProvider initialData={mockData}>
      <ProductCard item={mockProduct} />
    </ShopProvider>
  );
};

describe('ProductCard basic cart actions', () => {
  it('adds item to cart and shows remove button', async () => {
    renderWithProvider();

    expect(screen.getByText('Add to cart')).toBeInTheDocument();

    await userEvent.click(screen.getByText('Add to cart'));

    expect(screen.getByText('Remove from cart')).toBeInTheDocument();
    expect(screen.queryByText('Add to cart')).not.toBeInTheDocument();
  });

  it('removes item from cart and shows add button again', async () => {
    renderWithProvider();

    await userEvent.click(screen.getByText('Add to cart'));
    await userEvent.click(screen.getByText('Remove from cart'));

    expect(screen.getByText('Add to cart')).toBeInTheDocument();
    expect(screen.queryByText('Remove from cart')).not.toBeInTheDocument();
  });
});
