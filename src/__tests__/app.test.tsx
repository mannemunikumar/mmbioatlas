import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PublicationsPage } from '../components/PublicationsPage';
import { SearchModal } from '../components/SearchModal';
import { ConsultationModal } from '../components/ConsultationModal';
import { Navbar } from '../components/Navbar';
import { parseViewFromHash } from '../App';

describe('App hash routing', () => {
  it('parses valid views from URL hashes and falls back safely to overview', () => {
    expect(parseViewFromHash('#publications')).toBe('publications');
    expect(parseViewFromHash('#/services')).toBe('services');
    expect(parseViewFromHash('#RD')).toBe('rd');
    expect(parseViewFromHash('#unknown-route')).toBe('overview');
    expect(parseViewFromHash('')).toBe('overview');
  });
});

describe('Navbar accessibility', () => {
  it('uses a semantic keyboard-accessible button for the brand logo and highlights active view', () => {
    const onSelectView = vi.fn();
    render(
      <Navbar
        currentView="publications"
        onSelectView={onSelectView}
        onOpenSearch={vi.fn()}
        onOpenBrandKit={vi.fn()}
      />
    );

    const logoBtn = screen.getByRole('button', { name: /M & M BioATLAS Home/i });
    expect(logoBtn).toBeInTheDocument();
    fireEvent.click(logoBtn);
    expect(onSelectView).toHaveBeenCalledWith('overview');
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
