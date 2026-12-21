import { describe, it, expect, vi, afterEach } from 'vitest';
import { eligible } from './analytics';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  delete window.dataLayer;
  document
    .querySelectorAll("script[src*='googletagmanager']")
    .forEach((el) => el.remove());
});

describe('public website analytics', () => {
  it('excludes preview, admin, unknown routes and invalid configuration', () => {
    for (const url of [
      'https://mullirico-cafe-web.web.app/',
      'https://admin.mullirico.com/',
      'http://mullirico.com/',
      'https://mullirico.com/order/',
    ]) {
      expect(eligible('G-TEST000000', new URL(url))).toBe(false);
    }
    const home = new URL('https://www.mullirico.com/');
    expect(eligible('', home)).toBe(false);
    expect(eligible('G-TEST000000', home)).toBe(true);
    vi.stubGlobal('navigator', { globalPrivacyControl: true });
    expect(eligible('G-TEST000000', home)).toBe(false);
  });
  it('sends only opted-in views once and respects withdrawal', async () => {
    vi.resetModules();
    const storage = new Map();
    vi.stubGlobal('localStorage', {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    });
    vi.stubEnv('VITE_GA4_MEASUREMENT_ID', 'G-TEST000000');
    vi.stubGlobal(
      'location',
      new URL('https://www.mullirico.com/menu/?token=private#x'),
    );
    const { applyChoice, preference, productOpened } =
      await import('./analytics');
    const item = { name: 'Latte', group: 'coffee' };
    productOpened(item);
    applyChoice(false);
    expect(window.dataLayer).toBeUndefined();
    applyChoice(true);
    applyChoice(true);
    expect(preference()).toBe('yes');
    productOpened(item);
    expect(
      document.querySelectorAll("script[src*='googletagmanager']"),
    ).toHaveLength(1);
    const configs = window.dataLayer.filter((x) => x[0] === 'config');
    expect(configs).toHaveLength(1);
    expect(configs[0][2]).not.toHaveProperty('send_page_view');
    expect(configs[0][2].page_location).toBe('https://www.mullirico.com/menu/');
    expect(
      window.dataLayer.filter((x) => x[0] === 'event').map((x) => x[1]),
    ).toEqual(['view_item']);
    expect(JSON.stringify(window.dataLayer)).not.toContain('private');
    applyChoice(false);
    expect(preference()).toBe('no');
    productOpened(item);
    expect(window.dataLayer.filter((x) => x[0] === 'event')).toHaveLength(1);
    expect(window['ga-disable-G-TEST000000']).toBe(true);
  });

  it('respects a refusal when browser storage is unavailable', async () => {
    vi.resetModules();
    vi.stubEnv('VITE_GA4_MEASUREMENT_ID', 'G-TEST000000');
    vi.stubGlobal('location', new URL('https://www.mullirico.com/'));
    vi.stubGlobal('localStorage', undefined);
    const { applyChoice, preference } = await import('./analytics');
    expect(preference()).toBeNull();
    applyChoice(false);
    expect(preference()).toBe('no');
    expect(window.dataLayer).toBeUndefined();
  });
});
