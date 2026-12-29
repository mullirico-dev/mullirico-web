import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import App from './App';
import { site } from './content/site';
import { pageForPath } from './seo';
import { eligible } from './analytics';

it.each([
  ['/privacy/', 'privacy', 'Privacy policy', '/data-deletion/'],
  ['/data-deletion/', 'deletion', 'Delete your data', '/privacy/'],
])(
  'serves %s without JavaScript or analytics',
  (path, page, heading, other) => {
    expect(pageForPath(path)).toBe(page);
    expect(pageForPath(path.slice(0, -1))).toBe(page);
    expect(eligible('G-TEST000000', new URL(path, site.url))).toBe(false);
    const markup = renderToStaticMarkup(<App page={page} />);
    expect(markup).toContain('MulliRico Social Agent');
    expect(markup).toContain(heading);
    render(<App page={page} />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { name: heading })).toBeInTheDocument();
    const links = main
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    expect(links).toContain(other);
    expect(links).toContain(
      page === 'deletion'
        ? 'mailto:' + site.email + '?subject=Social%20data%20deletion'
        : 'mailto:' + site.email,
    );
    expect(screen.getByRole('link', { name: 'Plan a visit' })).toHaveAttribute(
      'href',
      '/#visit',
    );
    expect(screen.getByRole('link', { name: 'Menu' })).not.toHaveAttribute(
      'aria-current',
    );
  },
);
it.each(['home', 'menu'])(
  'links to social privacy and deletion from %s',
  (page) => {
    render(<App page={page} />);
    const footer = within(screen.getByRole('contentinfo'));
    expect(
      footer.getByRole('link', { name: 'Social media privacy' }),
    ).toHaveAttribute('href', '/privacy/');
    expect(footer.getByRole('link', { name: 'Data deletion' })).toHaveAttribute(
      'href',
      '/data-deletion/',
    );
  },
);
