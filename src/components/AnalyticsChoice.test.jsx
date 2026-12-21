import { expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import AnalyticsChoice from './AnalyticsChoice';
import { applyChoice } from '../analytics';

vi.mock('../analytics', () => ({
  eligible: () => true,
  preference: () => 'no',
  applyChoice: vi.fn(),
}));

it('keeps preferences open across initial page load and rechecks on history restore', () => {
  render(<AnalyticsChoice />);
  fireEvent.click(screen.getByText('Analytics preferences'));
  fireEvent(window, new PageTransitionEvent('pageshow', { persisted: false }));
  fireEvent(window, new StorageEvent('storage', { key: 'other' }));
  expect(screen.getByText('Allow analytics')).toBeVisible();
  expect(applyChoice).toHaveBeenCalledTimes(1);
  fireEvent(window, new PageTransitionEvent('pageshow', { persisted: true }));
  expect(applyChoice).toHaveBeenCalledTimes(2);
  expect(applyChoice).toHaveBeenLastCalledWith(false, false);
  expect(screen.queryByText('Allow analytics')).toBeNull();
});
