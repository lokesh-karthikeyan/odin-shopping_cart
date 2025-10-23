import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../../../src/pages/Home/Home";

describe('Home page', () => {
  it('renders the home page correctly', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    const shopNowLink = screen.getByRole('link', { name: /shop now/i });
    expect(shopNowLink).toBeInTheDocument();
  })

  it('has correct link to the /shop', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    const shopNowLink = screen.getByRole('link', { name: /shop now/i });
    expect(shopNowLink.getAttribute('href')).toBe('/shop');
  })
})
