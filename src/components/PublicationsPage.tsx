import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  ExternalLink,
  Copy,
  Check,
  Award,
  Layers,
  Calendar,
  ArrowUpDown,
  RotateCcw,
  GraduationCap,
  FileText,
  Sparkles,
} from 'lucide-react';
import publicationsRaw from '../data/publications.json';
import publicationsHeroImg from '../assets/images/publications_editorial_banner_1797572076159.jpg';
import { AtlasView } from '../types';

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

interface PublicationsJsonShape {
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

const TYPE_LABELS: Record<string, string> = {
  article: 'Original Research Article',
  review: 'Review Article',
  chapter: 'Book Chapter',
  book: 'Book / Edited Volume',
  conference: 'Conference Abstract',
  preprint: 'Preprint',
};

const DEFAULT_HIGHLIGHT_NAMES = [
  'Munikumar, Manne',
  'Manne, Munikumar',
  'Kumar, Manne Muni',
  'Munikumar Manne',
  'Manne Munikumar',
  'MUNIKUMAR, Manne',
  'M. Munikumar',
  'Munikumar, M',
  'Manne, M',
];

function resolvePublicationUrl(pub: PublicationEntry): string {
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

function buildScholarLookupUrl(pub: PublicationEntry): string {
  const title = (pub.title || '').trim();
  if (!title) return 'https://scholar.google.com/citations?hl=en&user=_Fejj7YAAAAJ';
  return `https://scholar.google.com/scholar?hl=en&q=${encodeURIComponent(`"${title}"`)}`;
}

function formatVolIssuePages(pub: PublicationEntry): string {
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

function formatCitationText(pub: PublicationEntry): string {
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

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeSearchText(value: string): string {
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

function renderHighlightedAuthors(authors: string, highlightNames: string[]): React.ReactNode {
  const cleanedAuthors = (authors || '').trim().replace(/;\s*$/, '');
  if (!cleanedAuthors) return <span className="italic text-slate-400">Author list not specified</span>;
  const cleanedPatterns = highlightNames.map((n) => n.trim()).filter(Boolean);
  if (cleanedPatterns.length === 0) return cleanedAuthors;

  const sorted = [...cleanedPatterns].sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${sorted.map(escapeRegExp).join('|')})(?!\\w)`, 'gi');
  const parts = cleanedAuthors.split(regex);

  return parts.map((part, idx) => {
    const isMatch = sorted.some((target) => target.toLowerCase() === part.toLowerCase());
    if (isMatch) {
      return (
        <strong key={idx} className="font-bold text-[#0b3b70]">
          {part}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface PublicationsPageProps {
  onSelectView?: (view: AtlasView) => void;
  onOpenConsultation?: (serviceCategory?: string) => void;
}

export const PublicationsPage: React.FC<PublicationsPageProps> = ({
  onSelectView,
  onOpenConsultation,
}) => {
  const data = publicationsRaw as PublicationsJsonShape;
  const publications: PublicationEntry[] = Array.isArray(data.publications) ? data.publications : [];
  const scholarProfileUrl =
    data.scholar_profile_url || 'https://scholar.google.com/citations?hl=en&user=_Fejj7YAAAAJ';
  const highlightNames =
    Array.isArray(data.author_highlight_names) && data.author_highlight_names.length > 0
      ? data.author_highlight_names
      : DEFAULT_HIGHLIGHT_NAMES;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'year-desc' | 'year-asc' | 'citations-desc'>('year-desc');
  const [groupBy, setGroupBy] = useState<'year' | 'area'>('year');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const featuredPublications = useMemo(
    () => publications.filter((p) => Boolean(p.featured)).slice(0, 8),
    [publications]
  );

  const availableYears = useMemo(() => {
    const yearsSet = new Set<string>();
    publications.forEach((p) => {
      if (p.year !== null && p.year !== undefined && String(p.year).trim() !== '') {
        yearsSet.add(String(p.year).trim());
      }
    });
    return Array.from(yearsSet).sort((a, b) => Number(b) - Number(a));
  }, [publications]);

  const availableTypes = useMemo(() => {
    const order = ['article', 'review', 'chapter', 'book', 'conference', 'preprint'];
    const present = new Set(publications.map((p) => (p.type || '').toLowerCase()).filter(Boolean));
    return order.filter((t) => present.has(t));
  }, [publications]);

  const filteredAndSorted = useMemo(() => {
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
      // year-desc
      if (yearB !== yearA) return yearB - yearA;
      return citB - citA;
    });
  }, [publications, searchQuery, selectedYear, selectedType, selectedArea, sortBy]);

  const groupedSections = useMemo(() => {
    const groups = new Map<string, PublicationEntry[]>();

    if (groupBy === 'year') {
      filteredAndSorted.forEach((pub) => {
        const key =
          pub.year !== null && pub.year !== undefined && String(pub.year).trim() !== ''
            ? String(pub.year).trim()
            : 'Year Unspecified';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(pub);
      });

      const entries = Array.from(groups.entries());
      entries.sort(([keyA], [keyB]) => {
        if (keyA === 'Year Unspecified') return 1;
        if (keyB === 'Year Unspecified') return -1;
        return sortBy === 'year-asc' ? Number(keyA) - Number(keyB) : Number(keyB) - Number(keyA);
      });
      return entries;
    }

    // Group by Research Area
    filteredAndSorted.forEach((pub) => {
      const area = (pub.research_area || '').trim() || 'Other';
      if (!groups.has(area)) groups.set(area, []);
      groups.get(area)!.push(pub);
    });

    const entries = Array.from(groups.entries());
    entries.sort(([a], [b]) => {
      const idxA = RESEARCH_AREAS.indexOf(a as (typeof RESEARCH_AREAS)[number]);
      const idxB = RESEARCH_AREAS.indexOf(b as (typeof RESEARCH_AREAS)[number]);
      const rankA = idxA === -1 ? RESEARCH_AREAS.length : idxA;
      const rankB = idxB === -1 ? RESEARCH_AREAS.length : idxB;
      if (rankA !== rankB) return rankA - rankB;
      return a.localeCompare(b);
    });
    return entries;
  }, [filteredAndSorted, groupBy, sortBy]);

  const handleCopyCitation = async (pub: PublicationEntry) => {
    const text = formatCitationText(pub);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(pub.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === pub.id ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedYear('all');
    setSelectedType('all');
    setSelectedArea('all');
    setSortBy('year-desc');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedYear !== 'all' ||
    selectedType !== 'all' ||
    selectedArea !== 'all';

  return (
    <div id="publications-directory-page" className="space-y-10 animate-fadeIn">
      {/* 1. HEADER */}
      <section className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-[#06182c] via-[#0a2a4d] to-[#071c33] border border-sky-400/20 text-white shadow-xl relative overflow-hidden">
        {/* Subtle Scientific Coordinate Grid Backdrop */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="pub-biblio-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(125,211,252,0.7)" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pub-biblio-grid)" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-semibold">
                <BookOpen className="w-4 h-4 text-teal-300" />
                <span>Scholarly Record · Indexed Peer-Reviewed Literature</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
                Academic{' '}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                  Publications
                </span>
              </h1>
            </div>

            {onSelectView && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onSelectView('research')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/20 transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Research Domains &amp; Grants</span>
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-sky-300/25 bg-[#06182c]/70 shadow-lg aspect-video">
              <img
                src={publicationsHeroImg}
                alt="Scientific peer-reviewed manuscripts alongside computational DNA double-helix and protein structure networks"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-radial from-teal-400 to-transparent pointer-events-none" />
      </section>

      {/* 2. SELECTED PUBLICATIONS (featured = true) */}
      {featuredPublications.length > 0 && (
        <section aria-labelledby="selected-publications-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b3b70] uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-teal-600" />
                <span>Featured Research</span>
              </div>
              <h2
                id="selected-publications-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1"
              >
                Selected Publications
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Showing {featuredPublications.length} highlighted works
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredPublications.map((pub) => {
              const directUrl = resolvePublicationUrl(pub);
              const targetUrl = directUrl || buildScholarLookupUrl(pub);
              return (
                <article
                  key={`featured-${pub.id}`}
                  className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#0b3b70]/40 hover:shadow-md transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-block px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/80 text-[#0b3b70] text-xs font-semibold max-w-[75%] truncate"
                        title={pub.journal_or_book || TYPE_LABELS[pub.type] || 'Publication'}
                      >
                        {pub.journal_or_book || TYPE_LABELS[pub.type] || 'Publication'}
                      </span>
                      {pub.year && (
                        <span className="font-mono tabular-nums text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200/80 px-2 py-0.5 rounded-md">
                          {pub.year}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#0b3b70] transition-colors inline-flex items-start gap-1.5 group"
                      >
                        <span>{pub.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1 text-slate-400 group-hover:text-[#0b3b70]" />
                      </a>
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {renderHighlightedAuthors(pub.authors, highlightNames)}
                    </p>

                    {pub.summary && (
                      <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                        {pub.summary}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {pub.mm_bioatlas && (
                        <span className="px-2 py-0.5 rounded bg-[#0b3b70] text-white text-[11px] font-semibold whitespace-nowrap">
                          M&amp;M BioATLAS
                        </span>
                      )}
                      {pub.citations !== null && pub.citations !== undefined && (
                        <span className="font-mono tabular-nums text-slate-600 whitespace-nowrap">
                          Citations: <strong className="text-slate-900">{pub.citations}</strong>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b3b70] hover:text-blue-900 whitespace-nowrap shrink-0"
                      aria-label={`Copy citation for ${pub.title}`}
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy citation</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. CONTROLS & FULL BIBLIOGRAPHY */}
      <section aria-labelledby="all-publications-heading" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-semibold text-[#0b3b70] uppercase tracking-wider">
              Complete Scholarly Index
            </div>
            <h2
              id="all-publications-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1"
            >
              All Publications ({filteredAndSorted.length})
            </h2>
          </div>

          {/* Grouping Toggle */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start md:self-auto"
            role="group"
            aria-label="Group publications by"
          >
            <button
              type="button"
              onClick={() => setGroupBy('year')}
              aria-pressed={groupBy === 'year'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                groupBy === 'year'
                  ? 'bg-[#0b3b70] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Group by Year</span>
            </button>
            <button
              type="button"
              onClick={() => setGroupBy('area')}
              aria-pressed={groupBy === 'area'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                groupBy === 'area'
                  ? 'bg-[#0b3b70] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Group by Research Area</span>
            </button>
          </div>
        </div>

        {/* Search, Filter & Sort Controls */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const listEl = document.getElementById('publications-results-list');
            if (listEl) {
              listEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Box */}
            <div className="md:col-span-5 flex items-center gap-2">
              <div className="relative flex-1">
                <label htmlFor="pub-search-input" className="sr-only">
                  Search publications by title, author, journal, keyword, or year
                </label>
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="pub-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onInput={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
                  placeholder="Search title, author, journal, year, or keyword..."
                  className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0b3b70]/30 focus:border-[#0b3b70]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 flex items-center justify-center text-xs font-bold"
                  >
                    ×
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Year Filter */}
            <div className="md:col-span-2">
              <label htmlFor="pub-year-filter" className="sr-only">
                Filter by publication year
              </label>
              <select
                id="pub-year-filter"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0b3b70]/30 focus:border-[#0b3b70]"
              >
                <option value="all">All Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="md:col-span-2">
              <label htmlFor="pub-type-filter" className="sr-only">
                Filter by publication type
              </label>
              <select
                id="pub-type-filter"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0b3b70]/30 focus:border-[#0b3b70]"
              >
                <option value="all">All Types</option>
                {(availableTypes.length > 0
                  ? availableTypes
                  : Object.keys(TYPE_LABELS)
                ).map((t) => (
                  <option key={t} value={t}>
                    {TYPE_LABELS[t] || t}
                  </option>
                ))}
              </select>
            </div>

            {/* Research Area Filter */}
            <div className="md:col-span-3">
              <label htmlFor="pub-area-filter" className="sr-only">
                Filter by research area
              </label>
              <select
                id="pub-area-filter"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0b3b70]/30 focus:border-[#0b3b70]"
              >
                <option value="all">All Research Areas</option>
                {RESEARCH_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                <label htmlFor="pub-sort-select" className="text-slate-600 font-medium">
                  Sort by:
                </label>
                <select
                  id="pub-sort-select"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'year-desc' | 'year-asc' | 'citations-desc')
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0b3b70]/30"
                >
                  <option value="year-desc">Year (Newest First)</option>
                  <option value="year-asc">Year (Oldest First)</option>
                  <option value="citations-desc">Citations (Highest First)</option>
                </select>
              </div>

              <span className="text-slate-500 font-medium">
                Showing <strong className="font-mono tabular-nums text-slate-800">{filteredAndSorted.length}</strong> of{' '}
                <span className="font-mono tabular-nums">{publications.length}</span> publications
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b3b70] hover:text-blue-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </form>

        {/* Empty State or Grouped Bibliography */}
        {publications.length === 0 ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0b3b70] flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <div className="max-w-xl mx-auto space-y-2">
              <h3 className="text-xl font-bold text-slate-900">
                Google Scholar Source Linked — Publication Export Pending
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                This bibliography reads strictly from verified entries in <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-xs">publications.json</code> without any fabricated records. Browse all indexed articles, citations, and metrics directly on the original Google Scholar profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={scholarProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white font-semibold text-xs sm:text-sm transition shadow-sm"
              >
                <GraduationCap className="w-4 h-4 text-teal-300" />
                <span>Open Original Google Scholar Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              {onOpenConsultation && (
                <button
                  type="button"
                  onClick={() => onOpenConsultation('writing')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm transition"
                >
                  <Sparkles className="w-4 h-4 text-teal-700" />
                  <span>Collaborate on Research</span>
                </button>
              )}
            </div>
          </div>
        ) : filteredAndSorted.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-800">
              No publications matched your current search or filter criteria.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b3b70] text-white text-xs font-semibold hover:bg-[#082e59] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          <div id="publications-results-list" className="space-y-8">
            {groupedSections.map(([groupLabel, items]) => (
              <div key={groupLabel} className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#0b3b70] flex items-center gap-2">
                    <span className="font-mono tabular-nums">{groupLabel}</span>
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-slate-500 font-semibold">
                    {items.length} {items.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                <div className="space-y-3.5">
                  {items.map((pub) => {
                    const directUrl = resolvePublicationUrl(pub);
                    const sourceRedirectUrl = directUrl || buildScholarLookupUrl(pub);
                    const volPages = formatVolIssuePages(pub);

                    return (
                      <article
                        key={pub.id}
                        className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 flex-1">
                            {/* Unboxed metadata header */}
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                              <span className="font-semibold text-teal-700">
                                {TYPE_LABELS[pub.type] || pub.type || 'Publication'}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{pub.research_area || 'Other'}</span>
                              {pub.mm_bioatlas && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="px-2 py-0.5 rounded bg-[#0b3b70] text-white text-[11px] font-semibold">
                                    M&amp;M BioATLAS
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                              <a
                                href={sourceRedirectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#0b3b70] transition-colors inline-flex items-start gap-1.5 group"
                              >
                                <span>{pub.title}</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1 text-slate-400 group-hover:text-[#0b3b70]" />
                              </a>
                            </h4>

                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {renderHighlightedAuthors(pub.authors, highlightNames)}
                            </p>
                          </div>

                          {/* Citation Badge Column */}
                          {pub.citations !== null && pub.citations !== undefined && (
                            <div className="sm:text-right shrink-0 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 self-start">
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                                Citations
                              </div>
                              <div className="text-lg font-mono font-bold tabular-nums text-[#0b3b70]">
                                {pub.citations}
                              </div>
                            </div>
                          )}
                        </div>

                        {pub.summary && (
                          <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 px-3.5 py-2 rounded-lg border border-slate-200/70">
                            {pub.summary}
                          </p>
                        )}

                        <div className="pt-2.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                            {pub.journal_or_book ? (
                              <span className="font-semibold italic text-slate-800">
                                {pub.journal_or_book}
                              </span>
                            ) : (
                              <span className="italic text-slate-400">Venue not specified</span>
                            )}
                            {pub.year && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums font-semibold text-slate-800">
                                  {pub.year}
                                </span>
                              </>
                            )}
                            {volPages && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums text-slate-500">
                                  {volPages}
                                </span>
                              </>
                            )}
                            {pub.publisher && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-slate-500">{pub.publisher}</span>
                              </>
                            )}
                            {pub.doi && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono text-slate-500">DOI: {pub.doi}</span>
                              </>
                            )}
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <a
                              href={sourceRedirectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap"
                            >
                              <span>{directUrl ? 'Original Source' : 'View on Scholar'}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <span className="text-slate-300" aria-hidden="true">
                              |
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyCitation(pub)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b3b70] hover:text-blue-900 whitespace-nowrap"
                              aria-label={`Copy citation for ${pub.title}`}
                            >
                              {copiedId === pub.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy citation</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default PublicationsPage;
