import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import App from './App';
import { samplers } from './content/site';
import catalog from './content/menu.json';
import { cafeJsonLd } from './seo';

describe('MulliRico site', () => {
  it('renders the shop name as the page heading', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(within(heading).getByAltText('MulliRico')).toBeInTheDocument();
  });

  it('states the opening status and address', () => {
    render(<App />);
    expect(screen.getByText(/Now open/)).toBeInTheDocument();
    expect(screen.getAllByText(/9522 Huffmeister Rd/).length).toBeGreaterThan(
      0,
    );
  });

  it('uses the camel band tagline exactly once', () => {
    render(<App />);
    expect(
      screen.getAllByText(
        'Crafted from scratch · Real ingredients · No shortcuts',
      ),
    ).toHaveLength(1);
  });

  it('shows the three craft chapters and the visit section', () => {
    render(<App />);
    for (const title of [
      /Specialty coffee/,
      /It all began/,
      /Homemade/,
      /Family-run/,
      /Come find us/,
    ]) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
  });

  it('shows sampler items from the content source', () => {
    render(<App />);
    for (const item of [
      ...samplers.coffee,
      ...samplers.sourdough,
      ...samplers.bakery,
    ]) {
      expect(screen.getAllByText(item).length).toBeGreaterThan(0);
    }
  });

  it('keeps the homepage editorial and links to the dedicated menu', () => {
    render(<App />);
    expect(
      screen.getByRole('link', { name: 'Explore the menu' }),
    ).toHaveAttribute('href', '/menu/');
    expect(
      screen.queryByRole('heading', { name: 'Our menu' }),
    ).not.toBeInTheDocument();
  });

  it('renders all published names in the dedicated menu and keeps the category links', () => {
    render(<App page="menu" />);
    expect(
      screen.getByRole('heading', { name: 'Our menu', level: 1 }),
    ).toBeInTheDocument();
    const menu = screen.getByRole('main');
    expect(within(menu).getAllByRole('listitem')).toHaveLength(catalog.length);
    for (const product of catalog) {
      expect(within(menu).getAllByText(product.name).length).toBeGreaterThan(0);
    }
    const focaccia = within(menu).getByRole('region', {
      name: 'Signature focaccia',
    });
    expect(
      within(focaccia).getByText('Focaccia Tuna', { selector: 'button' }),
    ).toBeInTheDocument();
    expect(focaccia.querySelector('img')).toHaveAttribute(
      'src',
      catalog.find(({ name }) => name === 'Focaccia Tuna').image,
    );
    expect(focaccia).not.toHaveTextContent('Tuna Cheese');
    const refreshments = within(menu).getByRole('region', {
      name: 'Refreshments',
    });
    expect(
      within(refreshments).getByText('Strawberry Cloud Milk', {
        selector: 'button',
      }),
    ).toBeInTheDocument();
    const fizz = 'Strawberry Lemon Honey Fizz';
    expect(within(refreshments).getByText('Limoncello')).toBeInTheDocument();
    expect(
      within(refreshments).getByText(fizz, { selector: 'button' }),
    ).toBeInTheDocument();
    expect(refreshments.querySelector('figcaption')).toHaveTextContent(fizz);
    expect(refreshments.querySelector('img')).toHaveAttribute(
      'src',
      catalog.find(({ name }) => name === fizz).image,
    );
    const categories = within(menu).getByRole('navigation', {
      name: 'Jump to a menu category',
    });
    expect(
      within(categories).getByRole('link', { name: 'Breadcraft' }),
    ).toHaveAttribute('href', '#breadcraft');
    expect(screen.getByRole('link', { name: 'Menu' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(menu.textContent).not.toMatch(/\$\d/);
  });

  it('never shows a price', () => {
    const { container } = render(<App />);
    expect(container.textContent).not.toMatch(/\$\d/);
  });

  it('shows an hours-coming-soon slot', () => {
    render(<App />);
    expect(screen.getAllByText('Hours coming soon').length).toBeGreaterThan(0);
  });

  it('links the floating header to the visit section, not to other pages', () => {
    render(<App />);
    // The floating header is aria-hidden until the user scrolls past the
    // hero, so include hidden elements in the query.
    const cta = screen.getByRole('link', {
      name: 'Plan a visit',
      hidden: true,
    });
    expect(cta).toHaveAttribute('href', '#visit');
  });
});

describe('structured data', () => {
  it('describes the cafe with its real address, phone, and public menu anchor', () => {
    const data = cafeJsonLd();
    expect(data['@type']).toBe('CafeOrCoffeeShop');
    expect(data.address.streetAddress).toBe('9522 Huffmeister Rd, Suite 700');
    expect(data.address.addressLocality).toBe('Houston');
    expect(data.address.postalCode).toBe('77095');
    expect(data.telephone).toBe('+1-346-563-8998');
    expect(data.hasMenu).toBe('https://mullirico.com/menu/');
  });
});
