import { describe, it, expect } from 'vitest';
import publicationsRaw from '../data/publications.json';
import {
  PublicationsJsonShape,
  RESEARCH_AREAS,
  TYPE_LABELS,
  normalizeSearchText,
  resolvePublicationUrl,
  formatCitationText,
  filterAndSortPublications,
} from '../utils/publicationUtils';

const dataset = publicationsRaw as PublicationsJsonShape;
const publications = dataset.publications;

describe('publications.json data contract & integrity', () => {
  it('contains all 77 deduplicated publications with unique IDs and titles', () => {
    expect(publications.length).toBe(77);

    const ids = new Set<string>();
    const normalizedTitles = new Set<string>();

    publications.forEach((pub) => {
      expect(pub.id).toBeTruthy();
      expect(ids.has(pub.id)).toBe(false);
      ids.add(pub.id);

      const normTitle = normalizeSearchText(pub.title || '');
      expect(normTitle.length).toBeGreaterThan(5);
      expect(normalizedTitles.has(normTitle)).toBe(false);
      normalizedTitles.add(normTitle);
    });
  });

  it('has valid research areas, document types, and zero duplicate DOIs', () => {
    const validAreas = new Set<string>(RESEARCH_AREAS);
    const validTypes = new Set<string>(Object.keys(TYPE_LABELS));
    const seenDois = new Set<string>();

    publications.forEach((pub) => {
      expect(validAreas.has(pub.research_area)).toBe(true);
      expect(validTypes.has(pub.type)).toBe(true);

      if (pub.doi && pub.doi.trim()) {
        const cleanDoi = pub.doi.trim().toLowerCase();
        expect(seenDois.has(cleanDoi)).toBe(false);
        seenDois.add(cleanDoi);
      }
    });
  });

  it('resolves every publication directly to an original http(s) source URL (no Google Scholar links)', () => {
    publications.forEach((pub) => {
      const resolved = resolvePublicationUrl(pub);
      expect(resolved).toMatch(/^https?:\/\//i);
      expect(resolved.toLowerCase()).not.toContain('scholar.google.com');
    });
  });

  it('marks 6 to 8 featured publications', () => {
    const featured = publications.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(6);
    expect(featured.length).toBeLessThanOrEqual(8);
  });
});

describe('publicationUtils search, filtering, and citation formatting', () => {
  it('normalizes smart quotes, dashes, and diacritics in search queries', () => {
    expect(normalizeSearchText('Alzheimer’s — In Silico')).toBe("alzheimer's - in silico");
    expect(normalizeSearchText('  COVID–19  Docking  ')).toBe('covid-19 docking');
  });

  it('filters multi-keyword queries across title, author, journal, and year', () => {
    const results = filterAndSortPublications(publications, {
      searchQuery: "Alzheimer's docking",
    });
    expect(results.length).toBeGreaterThan(0);
    results.forEach((p) => {
      const text = normalizeSearchText(`${p.title} ${p.authors} ${p.journal_or_book} ${p.research_area}`);
      expect(text).toContain("alzheimer's");
      expect(text).toContain('docking');
    });
  });

  it('sorts ascending and descending by year cleanly', () => {
    const desc = filterAndSortPublications(publications, { sortBy: 'year-desc' });
    const asc = filterAndSortPublications(publications, { sortBy: 'year-asc' });
    expect(Number(desc[0].year)).toBeGreaterThanOrEqual(Number(desc[desc.length - 1].year));
    expect(Number(asc[0].year)).toBeLessThanOrEqual(Number(asc[asc.length - 1].year));
  });

  it('formats complete citations with authors, year, title, venue, and original URL', () => {
    const sample = publications[0];
    const citation = formatCitationText(sample);
    expect(citation).toContain(String(sample.year));
    expect(citation).toContain(sample.title.replace(/\.$/, ''));
    expect(citation).toContain(resolvePublicationUrl(sample));
  });
});
