import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nProvider } from '@/lib/i18n';
import { RouterProvider } from '@/lib/router';
import { withBasePath } from '@/lib/router-context';
import { ThemeProvider } from '@/lib/theme';
import App from './App';
import { AppLayout } from './layout';
import { AppRouter } from './router';

const activeBase = import.meta.env.BASE_URL ?? '/';

describe('DevPortfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', withBasePath('/', activeBase));
    document.documentElement.dataset.theme = 'light';
    document.documentElement.lang = 'en';
    Object.defineProperty(window, 'scrollTo', {
      value: () => {},
      writable: true,
      configurable: true,
    });
  });

  it('defaults to Poster Light theme and renders the poster hero, marquee, work cards, about, and contact CTA', () => {
    render(<App />);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('link', { name: 'Thanh Quy' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Thanh Quy/i })).toBeInTheDocument();
    expect(screen.getByText(/Backend & Full-Stack Engineer/i)).toBeInTheDocument();

    expect(
      screen.getByRole('region', { name: /Core stack and verified system highlights/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: /Selected Work/i })).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { level: 3, name: 'RepairShop' }).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { level: 3, name: 'SAP' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'PPE.LandingPage' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: /About Me/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Verified Engineering Focus/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Build Something\?/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get in touch/i })).toHaveAttribute(
      'href',
      'mailto:quyht2908@gmail.com',
    );
  });

  it('renders the Polaroid portrait and falls back cleanly to an SVG monogram on load error', () => {
    render(<App />);

    const portraits = screen.getAllByRole('img', { name: /Thanh Quy portrait/i });
    const firstPortrait = portraits[0];
    expect(firstPortrait).toBeDefined();
    if (firstPortrait) {
      fireEvent.error(firstPortrait);
    }

    expect(screen.getAllByRole('img', { name: /Thanh Quy portrait/i }).length).toBeGreaterThan(0);
    expect(screen.getByText('TQ')).toBeInTheDocument();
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
    expect(within(topologyRegion).getByRole('heading', { level: 3, name: 'SAP' })).toBeVisible();
    expect(
      within(topologyRegion).getByRole('link', { name: /Read SAP case study/i }),
    ).toHaveAttribute('href', withBasePath('/projects/sap', activeBase));
  });

  it('supports direct deep linking to /projects/repairshop without fabricated metrics', () => {
    window.history.replaceState(null, '', withBasePath('/projects/repairshop', activeBase));
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'RepairShop' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: /Verified Scope & Configured Gates/i }),
    ).not.toBeInTheDocument();
  });

  it('supports direct deep linking to /projects/sap and /projects/ppe-landing-page', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', withBasePath('/projects/sap', activeBase));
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

    window.history.replaceState(null, '', withBasePath('/projects/ppe-landing-page', activeBase));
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

    expect(window.location.pathname).toBe(withBasePath('/projects/repairshop', activeBase));
    expect(screen.getByRole('heading', { level: 1, name: 'RepairShop' })).toBeInTheDocument();

    act(() => {
      window.history.replaceState(null, '', withBasePath('/', activeBase));
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(screen.getByRole('heading', { level: 1, name: /Thanh Quy/i })).toBeInTheDocument();
  });

  it('resolves routes and link hrefs under /my-portfolio/ GitHub Pages subpath', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/my-portfolio/projects/sap');

    render(
      <ThemeProvider>
        <I18nProvider>
          <RouterProvider basePath="/my-portfolio/">
            <AppLayout>
              <AppRouter />
            </AppLayout>
          </RouterProvider>
        </I18nProvider>
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'SAP' })).toBeInTheDocument();
    const backLink = screen.getByRole('link', { name: /All case studies/i });
    expect(backLink).toHaveAttribute('href', '/my-portfolio/#systems');

    const nextLink = screen.getByRole('link', { name: /PPE\.LandingPage/i });
    expect(nextLink).toHaveAttribute('href', '/my-portfolio/projects/ppe-landing-page');

    await user.click(nextLink);
    expect(window.location.pathname).toBe('/my-portfolio/projects/ppe-landing-page');
    expect(screen.getByRole('heading', { level: 1, name: 'PPE.LandingPage' })).toBeInTheDocument();
  });

  it('renders Not Found page for unknown routes', () => {
    window.history.replaceState(null, '', withBasePath('/projects/non-existent', activeBase));
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\/projects\/repairshop/i })).toBeInTheDocument();
  });

  it('switches EN/VI language and Light/Dark theme via segmented controls', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('radio', { name: /Chuyển ngôn ngữ sang Tiếng Việt/i }));
    expect(document.documentElement.lang).toBe('vi');
    expect(screen.getByText(/Xin chào, mình là/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Dự án Tiêu biểu/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Về Mình/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Cùng Xây Dựng\?/i })).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: /Dùng giao diện tối/i }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
