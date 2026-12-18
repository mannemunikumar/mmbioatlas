export type PublicationType =
  | 'article'
  | 'review'
  | 'chapter'
  | 'book'
  | 'conference'
  | 'preprint';

export interface PublicationEntry {
  id: string;
  title: string;
  authors: string;
  journal_or_book: string;
  year: number | string | null;
  volume: string;
  issue?: string;
  pages: string;
  publisher?: string;
  doi: string;
  url: string;
  type: PublicationType | string;
  research_area: string;
  citations: number | null;
  featured: boolean;
  summary?: string;
  mm_bioatlas?: boolean;
}

export interface PublicationsJsonShape {
  _readme?: string;
  scholar_profile_url: string;
  scholar_metrics: {
    total_publications: number | null;
    total_citations: number | null;
    h_index: number | null;
    i10_index: number | null;
  };
  author_highlight_names?: string[];
  publications: PublicationEntry[];
}

export const RESEARCH_AREAS = [
  "Neuroscience & Alzheimer's disease",
  'Computational drug discovery (CADD, QSAR, docking, DFT)',
  'Vaccinology & immunoinformatics',
  'Cancer bioinformatics',
  'Nutrition & food science',
  'Microbiology & antimicrobial resistance',
  'AI/ML & networking',
  'Other',
] as const;

export const TYPE_LABELS: Record<string, string> = {
  article: 'Original Research Article',
  review: 'Review Article',
  chapter: 'Book Chapter',
  book: 'Book / Edited Volume',
  conference: 'Conference Abstract',
  preprint: 'Preprint',
};

export function resolvePublicationUrl(pub: PublicationEntry): string {
  const rawUrl = (pub.url || '').trim();
  const rawDoi = (pub.doi || '').trim();
  if (rawUrl) {
    return rawUrl;
  }
  if (rawDoi) {
    if (/^https?:\/\//i.test(rawDoi)) return rawDoi;
    return `https://doi.org/${rawDoi.replace(/^doi:\s*/i, '')}`;
  }
  return '';
}

export function buildScholarLookupUrl(pub: PublicationEntry): string {
  const title = (pub.title || '').trim();
  if (!title) return 'https://scholar.google.com/citations?hl=en&user=_Fejj7YAAAAJ';
  return `https://scholar.google.com/scholar?hl=en&q=${encodeURIComponent(`"${title}"`)}`;
}

export function formatVolIssuePages(pub: PublicationEntry): string {
  const vol = pub.volume?.trim() || '';
  const issue = pub.issue?.trim() || '';
  const pages = pub.pages?.trim() || '';

  const volIssue = vol
    ? `Vol. ${vol}${issue ? ` (${issue})` : ''}`
    : issue
      ? `Issue ${issue}`
      : '';

  return [volIssue, pages ? `pp. ${pages}` : ''].filter(Boolean).join(', ');
}

export function formatCitationText(pub: PublicationEntry): string {
  const parts: string[] = [];
  if (pub.authors) parts.push(`${pub.authors.trim().replace(/;\s*$/, '')}.`);
  if (pub.year) parts.push(`(${pub.year}).`);
  if (pub.title) parts.push(`${pub.title.trim().replace(/\.$/, '')}.`);
  if (pub.journal_or_book) {
    let venue = pub.journal_or_book.trim();
    const volIssue = pub.volume?.trim()
      ? `${pub.volume.trim()}${pub.issue?.trim() ? `(${pub.issue.trim()})` : ''}`
      : pub.issue?.trim() || '';
    const volPages = [volIssue, pub.pages?.trim()].filter(Boolean).join(': ');
    if (volPages) venue += `, ${volPages}`;
    parts.push(`${venue}.`);
  }
  const resolved = resolvePublicationUrl(pub);
  if (resolved) parts.push(resolved);
  return parts.join(' ');
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F\u2033]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}

export function filterAndSortPublications(
  publications: PublicationEntry[],
  options: {
    searchQuery?: string;
    selectedYear?: string;
    selectedType?: string;
    selectedArea?: string;
    sortBy?: 'year-desc' | 'year-asc' | 'citations-desc';
  }
): PublicationEntry[] {
  const {
    searchQuery = '',
    selectedYear = 'all',
    selectedType = 'all',
    selectedArea = 'all',
    sortBy = 'year-desc',
  } = options;

  const normalizedQuery = normalizeSearchText(searchQuery);
  const queryTokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];

  const filtered = publications.filter((pub) => {
    let matchesQuery = true;
    if (queryTokens.length > 0) {
      const haystack = normalizeSearchText(
        [
          pub.title,
          pub.authors,
          pub.journal_or_book,
          pub.publisher,
          pub.year !== null && pub.year !== undefined ? String(pub.year) : '',
          pub.research_area,
          pub.type,
          TYPE_LABELS[pub.type] || '',
          pub.volume,
          pub.issue,
          pub.pages,
          pub.doi,
          pub.summary,
          pub.mm_bioatlas ? 'M&M BioATLAS' : '',
        ]
          .filter(Boolean)
          .join(' ')
      );
      matchesQuery = queryTokens.every((token) => haystack.includes(token));
    }

    const matchesYear =
      selectedYear === 'all' || String(pub.year || '').trim() === selectedYear;

    const matchesType =
      selectedType === 'all' || (pub.type || '').toLowerCase() === selectedType;

    const matchesArea =
      selectedArea === 'all' || (pub.research_area || 'Other') === selectedArea;

    return matchesQuery && matchesYear && matchesType && matchesArea;
  });

  return [...filtered].sort((a, b) => {
    const yearA = Number(a.year) || 0;
    const yearB = Number(b.year) || 0;
    const citA = Number(a.citations) || 0;
    const citB = Number(b.citations) || 0;

    if (sortBy === 'citations-desc') {
      if (citB !== citA) return citB - citA;
      return yearB - yearA;
    }
    if (sortBy === 'year-asc') {
      if (yearA !== yearB) return yearA - yearB;
      return citB - citA;
    }
    if (yearB !== yearA) return yearB - yearA;
    return citB - citA;
  });
}
