import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('DevPortfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.lang = 'en';
    Object.defineProperty(window, 'scrollTo', {
      value: () => {},
      writable: true,
      configurable: true,
    });
  });

  it('renders the overview with Thanh Quy, verified role, and all three source systems', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Thanh Quy' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: /Systems built with explicit boundaries/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'RepairShop' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'SAP' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'PPE.LandingPage' })).toBeInTheDocument();
  });

  it('switches systems in the interactive hero topology stage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const topologyRegion = screen.getByRole('region', {
      name: /Interactive verified system topology/i,
    });
    const sapTab = within(topologyRegion).getByRole('tab', { name: 'SAP' });
    await user.click(sapTab);

    expect(sapTab).toHaveAttribute('aria-selected', 'true');
    expect(within(topologyRegion).getByRole('heading', { level: 2, name: 'SAP' })).toBeVisible();
    expect(
      within(topologyRegion).getByRole('link', { name: /Read SAP case study/i }),
    ).toHaveAttribute('href', '/projects/sap');
  });

  it('supports direct deep linking to /projects/repairshop without fabricated metrics', () => {
    window.history.replaceState(null, '', '/projects/repairshop');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'RepairShop' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: /Verified Scope & Configured Gates/i }),
    ).not.toBeInTheDocument();
  });

  it('supports direct deep linking to /projects/sap and /projects/ppe-landing-page', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/projects/sap');
    const { unmount } = render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'SAP' })).toBeInTheDocument();
    expect(screen.getByText('>= 95%')).toBeInTheDocument();
    expect(screen.getByText('~32.49 MB')).toBeInTheDocument();

    const diagramTab = screen.getByRole('tab', { name: 'Blind SQLite (.vault)' });
    await user.click(diagramTab);
    expect(
      screen.getByRole('heading', { level: 4, name: 'Blind SQLite (.vault)' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Zero plaintext columns for entry title/i)).toBeInTheDocument();

    unmount();

    window.history.replaceState(null, '', '/projects/ppe-landing-page');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'PPE.LandingPage' })).toBeInTheDocument();
    expect(screen.getByText('219')).toBeInTheDocument();
  });

  it('navigates between overview and case studies via History API and handles browser popstate', async () => {
    const user = userEvent.setup();
    render(<App />);

    const openRepairShopLinks = screen.getAllByRole('link', { name: /Open case study/i });
    const firstLink = openRepairShopLinks[0];
    expect(firstLink).toBeDefined();
    if (firstLink) {
      await user.click(firstLink);
    }

    expect(window.location.pathname).toBe('/projects/repairshop');
    expect(screen.getByRole('heading', { level: 1, name: 'RepairShop' })).toBeInTheDocument();

    act(() => {
      window.history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(
      screen.getByRole('heading', { level: 1, name: /Systems built with explicit boundaries/i }),
    ).toBeInTheDocument();
  });

  it('renders Not Found page for unknown routes', () => {
    window.history.replaceState(null, '', '/projects/non-existent');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\/projects\/repairshop/i })).toBeInTheDocument();
  });

  it('switches EN/VI language and Dark/Light theme via segmented controls', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('radio', { name: /Chuyển ngôn ngữ sang Tiếng Việt/i }));
    expect(document.documentElement.lang).toBe('vi');
    expect(
      screen.getByRole('heading', { level: 1, name: /Kiến trúc hệ thống với ranh giới rõ ràng/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: /Dùng giao diện sáng/i }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
