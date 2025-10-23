import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Shop from '../../../src/pages/Shop/Shop';
import * as ShopContext from '../../../src/contexts/ShopContext';

describe('Shop', () => {
  it('renders product list when data is available', () => {
    vi.spyOn(ShopContext, 'useShop').mockReturnValue({
      error: false,
      products: [
        { id: 1, title: 'Product A' },
        { id: 2, title: 'Product B' }
      ]
    });

    render(<Shop />);

    expect(screen.getByText('Product A')).toBeInTheDocument();
    expect(screen.getByText('Product B')).toBeInTheDocument();
  })

  it('renders ShopError when error is true', () => {
    vi.spyOn(ShopContext, 'useShop').mockReturnValue({
      error: true,
      message: 'Failed to fetch products',
      products: []
    });

    render(<Shop />);

    expect(screen.getByText('Oops! Something went wrong.')).toBeInTheDocument();
    expect(screen.getByText('Failed to fetch products')).toBeInTheDocument();
  })
})
