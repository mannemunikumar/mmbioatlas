import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { PublicationsPage } from '../components/PublicationsPage';
import { SearchModal } from '../components/SearchModal';
import { ConsultationModal } from '../components/ConsultationModal';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Overview } from '../components/Overview';
import { PageErrorBoundary } from '../components/PageErrorBoundary';
import App, { parseViewFromHash } from '../App';
import {
  SEO_METADATA,
  SITEMAP_EXCLUDED_VIEWS,
  SITEMAP_VIEWS,
  VALID_VIEWS,
  getViewPath,
} from '../data/seo';
import { parseViewFromPathname, resolveInitialView } from '../utils/navigation';

describe('SEO metadata & sitemap configuration', () => {
  it('defines unique, length-bounded metadata and full social tags for every valid view', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const canonicals = new Set<string>();

    for (const view of VALID_VIEWS) {
      const seo = SEO_METADATA[view];
      expect(seo, `Missing SEO entry for ${view}`).toBeDefined();
      expect(seo.title.length, `Title too long for ${view}: ${seo.title}`).toBeLessThan(60);
      expect(seo.description.length, `Description too long for ${view}: ${seo.description}`).toBeLessThan(155);
      expect(seo.canonical).toBe(`https://www.mmbioatlas.com${getViewPath(view)}`);
      expect(seo.ogTitle).toBe(seo.title);
      expect(seo.ogDescription).toBe(seo.description);
      expect(seo.ogUrl).toBe(seo.canonical);
      expect(seo.ogImage).toMatch(/^https:\/\/www\.mmbioatlas\.com\//);
      expect(seo.twitterCard).toBe('summary_large_image');
      expect(seo.twitterTitle).toBe(seo.title);
      expect(seo.twitterDescription).toBe(seo.description);
      expect(seo.twitterImage).toMatch(/^https:\/\/www\.mmbioatlas\.com\//);

      expect(titles.has(seo.title), `Duplicate title: ${seo.title}`).toBe(false);
      expect(descriptions.has(seo.description), `Duplicate description: ${seo.description}`).toBe(false);
      expect(canonicals.has(seo.canonical), `Duplicate canonical: ${seo.canonical}`).toBe(false);
      titles.add(seo.title);
      descriptions.add(seo.description);
      canonicals.add(seo.canonical);
    }
  });

  it('removes umap, spatial, organs, microbiome, and datasets and includes all remaining views in sitemap', () => {
    expect(SITEMAP_VIEWS).toContain('overview');
    expect(SITEMAP_EXCLUDED_VIEWS.size).toBe(0);
    for (const removed of ['umap', 'spatial', 'organs', 'microbiome', 'datasets']) {
      expect(VALID_VIEWS as readonly string[]).not.toContain(removed);
      expect(SITEMAP_VIEWS as readonly string[]).not.toContain(removed);
    }
    expect(SITEMAP_VIEWS.length).toBe(VALID_VIEWS.length);
  });
});

describe('History API routing helpers', () => {
  it('parses valid views from pathnames and legacy hashes', () => {
    expect(parseViewFromPathname('/')).toBe('overview');
    expect(parseViewFromPathname('/training')).toBe('training');
    expect(parseViewFromPathname('/cro-services/')).toBe('cro-services');
    expect(parseViewFromPathname('/unknown-route')).toBeNull();

    expect(parseViewFromHash('#publications')).toBe('publications');
    expect(parseViewFromHash('#/services')).toBe('services');
    expect(parseViewFromHash('#RD')).toBe('rd');
    expect(parseViewFromHash('#unknown-route')).toBe('overview');
    expect(parseViewFromHash('')).toBe('overview');

    expect(resolveInitialView('/', '#training')).toEqual({
      view: 'training',
      fromLegacyHash: true,
    });
    expect(resolveInitialView('/cro-services', '')).toEqual({
      view: 'cro-services',
      fromLegacyHash: false,
    });
    expect(resolveInitialView('/missing-page', '')).toEqual({
      view: 'overview',
      fromLegacyHash: false,
    });
    for (const removed of ['umap', 'spatial', 'organs', 'microbiome', 'datasets']) {
      expect(parseViewFromPathname(`/${removed}`)).toBeNull();
      expect(parseViewFromHash(`#${removed}`)).toBe('overview');
      expect(resolveInitialView('/', `#${removed}`)).toEqual({
        view: 'overview',
        fromLegacyHash: false,
      });
    }
  });
});

describe('App History API navigation & analytics ordering', () => {
  const originalScrollTo = window.scrollTo;

  beforeEach(() => {
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    window.scrollTo = originalScrollTo;
    vi.restoreAllMocks();
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  it('redirects legacy /#training to /training via replaceState and sets title beforehand', async () => {
    const titleAtReplace: string[] = [];
    const replaceSpy = vi.spyOn(window.history, 'replaceState').mockImplementation(function (
      this: History,
      data,
      unused,
      url
    ) {
      titleAtReplace.push(document.title);
      return History.prototype.replaceState.call(this, data, unused, url);
    });

    window.history.replaceState(null, '', '/#training');
    replaceSpy.mockClear();
    titleAtReplace.length = 0;

    render(<App />);

    await waitFor(() => {
      expect(replaceSpy).toHaveBeenCalledWith(null, '', '/training');
    });
    expect(titleAtReplace[0]).toBe(SEO_METADATA.training.title);
    expect(window.location.pathname).toBe('/training');
    expect(window.location.hash).toBe('');
  });

  it('opens the home page for removed legacy hash links such as /#datasets', () => {
    window.history.replaceState(null, '', '/#datasets');
    render(<App />);

    expect(screen.getByRole('link', { name: /Explore Services/i })).toHaveAttribute('href', '/services');
    expect(document.title).toBe(SEO_METADATA.overview.title);
  });

  it('sets document.title before pushState, handles Back/Forward popstate, and emits no manual page_view', async () => {
    const gtagSpy = vi.fn();
    (window as unknown as { gtag: typeof gtagSpy }).gtag = gtagSpy;

    const titleAtPush: string[] = [];
    const pushSpy = vi.spyOn(window.history, 'pushState').mockImplementation(function (
      this: History,
      data,
      unused,
      url
    ) {
      titleAtPush.push(document.title);
      return History.prototype.pushState.call(this, data, unused, url);
    });

    render(<App />);

    const trainingLink = screen.getByRole('link', { name: /^Training$/i });
    expect(trainingLink).toHaveAttribute('href', '/training');
    fireEvent.click(trainingLink);

    expect(pushSpy).toHaveBeenCalledWith(null, '', '/training');
    expect(titleAtPush[0]).toBe(SEO_METADATA.training.title);
    expect(document.title).toBe(SEO_METADATA.training.title);

    // Simulate browser Back to Home
    act(() => {
      History.prototype.replaceState.call(window.history, null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    await waitFor(() => {
      expect(document.title).toBe(SEO_METADATA.overview.title);
    });

    // No manual page_view event sent
    expect(gtagSpy).not.toHaveBeenCalledWith('event', 'page_view', expect.anything());
  });
});

describe('Real anchor links across Navbar, Footer, and Overview', () => {
  it('uses a real link for the Navbar brand logo, highlights active view, and leaves Ctrl+click to the browser', () => {
    const onSelectView = vi.fn();
    render(
      <Navbar
        currentView="publications"
        onSelectView={onSelectView}
        onOpenSearch={vi.fn()}
        onOpenBrandKit={vi.fn()}
      />
    );

    const logoLink = screen.getByRole('link', { name: /M & M BioATLAS Home/i });
    expect(logoLink).toHaveAttribute('href', '/');

    // Ctrl+click should NOT invoke onSelectView or preventDefault
    const ctrlEvent = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    const notPrevented = logoLink.dispatchEvent(ctrlEvent);
    expect(notPrevented).toBe(true);
    expect(onSelectView).not.toHaveBeenCalled();

    // Normal click navigates via SPA handler
    fireEvent.click(logoLink);
    expect(onSelectView).toHaveBeenCalledWith('overview');
  });

  it('renders real <a href> links in Footer and Overview hero', () => {
    const onSelectView = vi.fn();
    const { unmount } = render(
      <Footer onSelectView={onSelectView} onOpenBrandKit={vi.fn()} />
    );

    expect(screen.getByRole('link', { name: /Home & Overview/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Services Directory/i })).toHaveAttribute('href', '/services');
    expect(screen.queryByRole('link', { name: /Single-Cell UMAP Atlas/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contact Research Desk/i })).toHaveAttribute('href', '/contact');
    unmount();

    const { unmount: unmountNavbar } = render(
      <Navbar
        currentView="overview"
        onSelectView={onSelectView}
        onOpenSearch={vi.fn()}
        onOpenBrandKit={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /Toggle navigation menu/i }));
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Mission & Activities/i })).toHaveAttribute('href', '/about');
    for (const removedLabel of [
      /Single-Cell UMAP/i,
      /Spatial Biology/i,
      /Organ Systems Census/i,
      /Microbiome Metagenomics/i,
      /Open Access Datasets/i,
    ]) {
      expect(screen.queryByRole('link', { name: removedLabel })).not.toBeInTheDocument();
    }
    unmountNavbar();

    render(
      <Overview
        onSelectView={onSelectView}
        onOpenSearch={vi.fn()}
        onOpenBrandKit={vi.fn()}
      />
    );

    expect(screen.getByRole('link', { name: /Explore Services/i })).toHaveAttribute('href', '/services');
    const mqAtlas = screen.getByRole('link', { name: /Open MQ-ATLAS/i });
    expect(mqAtlas).toHaveAttribute('href', 'https://mq-atlas.mmbioatlas.com');
    expect(mqAtlas).toHaveAttribute('target', '_blank');
    expect(mqAtlas).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

describe('PublicationsPage UI & search interaction', () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  it('renders the publications banner image, all 77 entries, and filters accurately via search', () => {
    render(<PublicationsPage />);

    const heroImg = screen.getByAltText(/Scientific peer-reviewed manuscripts/i);
    expect(heroImg).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /All Publications \(77\)/i })).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search publications/i);
    fireEvent.change(searchInput, { target: { value: 'Alzheimer' } });

    const updatedHeading = screen.getByRole('heading', { name: /All Publications \(\d+\)/i });
    expect(updatedHeading.textContent).not.toBe('All Publications (77)');

    const resetBtn = screen.getByRole('button', { name: /Reset Filters/i });
    fireEvent.click(resetBtn);
    expect(screen.getByRole('heading', { name: /All Publications \(77\)/i })).toBeInTheDocument();
  });

  it('copies formatted citation text to clipboard when clicking Copy citation', async () => {
    render(<PublicationsPage />);
    const copyButtons = screen.getAllByRole('button', { name: /Copy citation for/i });
    expect(copyButtons.length).toBeGreaterThan(0);

    fireEvent.click(copyButtons[0]);
    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledTimes(1);
    });
  });
});

describe('SearchModal integration', () => {
  it('renders as an accessible dialog and searches peer-reviewed publications', () => {
    const onNavigate = vi.fn();
    const onClose = vi.fn();

    render(
      <SearchModal
        isOpen={true}
        onClose={onClose}
        onNavigate={onNavigate}
      />
    );

    expect(screen.getByRole('dialog', { name: /Global BioATLAS Search/i })).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Search CRO services/i);
    fireEvent.change(input, { target: { value: 'Alzheimer' } });

    const openDirBtn = screen.getByRole('button', { name: /Open Full Directory/i });
    fireEvent.click(openDirBtn);
    expect(onNavigate).toHaveBeenCalledWith('publications');
    expect(onClose).toHaveBeenCalled();
  });
});

describe('ConsultationModal accessibility & validation', () => {
  it('renders with dialog role, closes on Escape, and rejects files larger than 10MB', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <ConsultationModal isOpen={true} onClose={onClose} />
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const oversizedFile = new File([new ArrayBuffer(11 * 1024 * 1024)], 'huge_trajectory.pdb', {
      type: 'chemical/x-pdb',
    });
    fireEvent.change(fileInput, { target: { files: [oversizedFile] } });

    await waitFor(() => {
      expect(screen.getByText(/exceeds the 10MB Google Apps Script upload limit/i)).toBeInTheDocument();
    });

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});

describe('PageErrorBoundary', () => {
  it('shows the fallback message and Reload page button while keeping header and footer, and clears on page change', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onReload = vi.fn();

    function MaybeBrokenPage({ broken }: { broken: boolean }) {
      if (broken) {
        throw new Error('ChunkLoadError: failed to fetch dynamic module');
      }
      return <div>Loaded page content</div>;
    }

    const { rerender } = render(
      <div>
        <Navbar
          currentView="training"
          onSelectView={vi.fn()}
          onOpenSearch={vi.fn()}
          onOpenBrandKit={vi.fn()}
        />
        <main>
          <PageErrorBoundary resetKey="training" onReload={onReload}>
            <MaybeBrokenPage broken={true} />
          </PageErrorBoundary>
        </main>
        <Footer onSelectView={vi.fn()} onOpenBrandKit={vi.fn()} />
      </div>
    );

    expect(
      screen.getByText('This page could not load. Please check your connection and try again.')
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /M & M BioATLAS Home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contact Research Desk/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reload page/i }));
    expect(onReload).toHaveBeenCalledTimes(1);

    // Navigating to a different page (changing resetKey) clears the error
    rerender(
      <div>
        <Navbar
          currentView="services"
          onSelectView={vi.fn()}
          onOpenSearch={vi.fn()}
          onOpenBrandKit={vi.fn()}
        />
        <main>
          <PageErrorBoundary resetKey="services" onReload={onReload}>
            <MaybeBrokenPage broken={false} />
          </PageErrorBoundary>
        </main>
        <Footer onSelectView={vi.fn()} onOpenBrandKit={vi.fn()} />
      </div>
    );

    expect(screen.getByText('Loaded page content')).toBeInTheDocument();
    expect(
      screen.queryByText('This page could not load. Please check your connection and try again.')
    ).not.toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });
});
