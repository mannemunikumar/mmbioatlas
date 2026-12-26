import { AtlasView } from '../types';

export const SITE_ORIGIN = 'https://www.mmbioatlas.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-preview.jpg`;
export const DEFAULT_OG_IMAGE_WIDTH = '1200';
export const DEFAULT_OG_IMAGE_HEIGHT = '630';
export const DEFAULT_OG_IMAGE_ALT =
  'M & M BioATLAS – Precision Bioinformatics, CRO & Research Training';
export const SITEMAP_LASTMOD = '2026-12-26';

export const VALID_VIEWS: readonly AtlasView[] = [
  'overview',
  'about',
  'services',
  'publications',
  'research',
  'rd',
  'projects',
  'achievements',
  'cro-services',
  'academic-writing',
  'statistics',
  'training',
  'careers',
  'contact',
] as const;

export const SITEMAP_EXCLUDED_VIEWS: ReadonlySet<AtlasView> = new Set<AtlasView>();

export interface PageSeoMeta {
  view: AtlasView;
  path: string;
  canonical: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogImage: string;
  twitterCard: 'summary_large_image';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  includeInSitemap: boolean;
}

interface RawSeoDefinition {
  title: string;
  description: string;
}

const RAW_SEO_BY_VIEW: Record<AtlasView, RawSeoDefinition> = {
  overview: {
    title: 'M & M BioATLAS – Precision Bioinformatics & CRO',
    description:
      'Contract Research Organization (CRO) and training partner for molecular simulations, NGS pipelines, academic writing, and statistical solutions.',
  },
  about: {
    title: 'Mission & Vision – M & M BioATLAS',
    description:
      'Bridging computational biophysics, high-throughput multi-omics data science, and academic research excellence at M & M BioATLAS.',
  },
  services: {
    title: 'Scientific Services & CRO – M & M BioATLAS',
    description:
      'End-to-end computational biology solutions, molecular dynamics simulations, NGS pipelines, and academic publishing support.',
  },
  publications: {
    title: 'Academic Publications – M & M BioATLAS',
    description:
      'Scholarly record of indexed peer-reviewed literature with selected publications, search, filters by year, type, and research area, and citations.',
  },
  research: {
    title: 'Research & Scientific Impact – M & M BioATLAS',
    description:
      'Indexed research spanning atomistic biophysics, multi-omics biomarker mapping, antimicrobial resistance surveillance, and biostatistical modeling.',
  },
  rd: {
    title: 'R&D Division – M & M BioATLAS',
    description:
      'The R&D division engineers automated bioinformatic pipelines, machine-learning conformational filters, and scalable cloud execution clusters.',
  },
  projects: {
    title: 'Projects & Case Studies – M & M BioATLAS',
    description:
      'Real-world research deliverables across biotech, pharma, clinical trial centers, and universities with reproducible pipelines and clear timelines.',
  },
  achievements: {
    title: 'Achievements & Milestones – M & M BioATLAS',
    description:
      'Milestones across reproducible atomistic simulations, NGS transcriptomics pipelines, peer-reviewed manuscript mentorship, and research cohorts.',
  },
  'cro-services': {
    title: 'CRO & Bioinformatics Services – M & M BioATLAS',
    description:
      'In silico virtual screening, atomistic simulations, molecular docking, and raw sequencing reads processing for publication-grade biology insights.',
  },
  'academic-writing': {
    title: 'Academic & Scientific Writing – M & M BioATLAS',
    description:
      'Manuscript writing, thesis support, and journal formatting with scientific clarity and statistical integrity for researchers worldwide.',
  },
  statistics: {
    title: 'Statistical & Survey Analysis – M & M BioATLAS',
    description:
      'Statistical consulting to audit assumptions, clean observational data, run inferential modeling in R and SPSS, and produce APA-style reports.',
  },
  training: {
    title: 'Training & Research Projects – M & M BioATLAS',
    description:
      'Hands-on computational skills training with live mentorship, Linux cloud environments, and publication-oriented project execution.',
  },
  careers: {
    title: 'Careers in Computational Biology – M & M BioATLAS',
    description:
      'Recruitment updates across structural biology, molecular dynamics, NGS transcriptomics, scientific writing, and applied biostatistics.',
  },
  contact: {
    title: 'Contact & Project Scoping – M & M BioATLAS',
    description:
      'Connect with the scientific team to evaluate computational requirements, request budget proposals, institutional MoUs, or training enrollment.',
  },
};

export function getViewPath(view: AtlasView): string {
  return view === 'overview' ? '/' : `/${view}`;
}

export function getPageSeo(view: AtlasView): PageSeoMeta {
  const path = getViewPath(view);
  const fullUrl = `${SITE_ORIGIN}${path}`;
  const raw = RAW_SEO_BY_VIEW[view];

  return {
    view,
    path,
    canonical: fullUrl,
    title: raw.title,
    description: raw.description,
    ogTitle: raw.title,
    ogDescription: raw.description,
    ogUrl: fullUrl,
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: raw.title,
    twitterDescription: raw.description,
    twitterImage: DEFAULT_OG_IMAGE,
    includeInSitemap: !SITEMAP_EXCLUDED_VIEWS.has(view),
  };
}

export const SEO_METADATA: Record<AtlasView, PageSeoMeta> = VALID_VIEWS.reduce(
  (acc, view) => {
    acc[view] = getPageSeo(view);
    return acc;
  },
  {} as Record<AtlasView, PageSeoMeta>
);

export const SITEMAP_VIEWS: readonly AtlasView[] = VALID_VIEWS.filter(
  (view) => !SITEMAP_EXCLUDED_VIEWS.has(view)
);
