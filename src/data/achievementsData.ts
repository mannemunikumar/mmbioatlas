export type AchievementCategory =
  | 'all'
  | 'research'
  | 'academic'
  | 'training'
  | 'institutional';

export interface AchievementItem {
  id: string;
  title: string;
  category: Exclude<AchievementCategory, 'all'>;
  categoryLabel: string;
  domain: string;
  summary: string;
  highlights: string[];
  outcomeLabel: string;
  featured?: boolean;
}

export interface InstitutionalMilestone {
  id: string;
  phase: string;
  title: string;
  category: string;
  description: string;
}

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'ach-structural-biophysics',
    title: 'Reproducible In Silico Drug Discovery & Atomistic MD Workflows',
    category: 'research',
    categoryLabel: 'Research & Computation',
    domain: 'Molecular Docking & GROMACS MD',
    summary:
      'Established validated end-to-end structural biology workflows integrating virtual screening, ensemble docking, explicit-solvent molecular dynamics simulations, and MM-PBSA binding free-energy calculations.',
    highlights: [
      'High-throughput screening across synthetic and phytochemical libraries',
      'Standardized RMSD, RMSF, radius of gyration, and H-bond persistence reporting',
      'Full input topologies, parameter files, and publication-grade trajectory figures',
    ],
    outcomeLabel: 'End-to-End Structural CRO',
    featured: true,
  },
  {
    id: 'ach-ngs-multiomics',
    title: 'Standardized NGS Transcriptomics & Metagenomics Pipelines',
    category: 'research',
    categoryLabel: 'Research & Computation',
    domain: 'RNA-Seq & Microbiome Analytics',
    summary:
      'Built reproducible genomic analysis pipelines spanning raw FASTQ quality control, reference genome alignment, differential gene expression, pathway enrichment, and antimicrobial resistance profiling.',
    highlights: [
      'Bulk RNA-Seq and single-cell clustering workflows (DESeq2, Seurat, Bioconductor)',
      'Functional GO/KEGG enrichment and network interaction visualization',
      'Taxonomic and resistome profiling for clinical and environmental cohorts',
    ],
    outcomeLabel: 'FAIR-Compliant Omics',
    featured: true,
  },
  {
    id: 'ach-manuscript-editorial',
    title: 'International Peer-Reviewed Manuscript & Editorial Mentorship',
    category: 'academic',
    categoryLabel: 'Academic & Publishing',
    domain: 'Scientific Writing & Peer Review',
    summary:
      'Guided biomedical researchers, clinicians, and life science scholars from raw computational or experimental outputs to structured, submission-ready scientific manuscripts.',
    highlights: [
      'Alignment with Elsevier, Springer Nature, Wiley, and IEEE author guidelines',
      'High-resolution multi-panel figure design and ICMJE reporting compliance',
      'Structured point-by-point reviewer rebuttal letters and revision support',
    ],
    outcomeLabel: 'Peer-Review Readiness',
    featured: true,
  },
  {
    id: 'ach-thesis-dissertation',
    title: 'Postgraduate Thesis, Dissertation & Defense Guidance',
    category: 'academic',
    categoryLabel: 'Academic & Publishing',
    domain: 'M.Sc. & Ph.D. Research Support',
    summary:
      'Supported Master’s and doctoral scholars across comprehensive chapter architecture, PRISMA-compliant systematic literature reviews, data interpretation, and viva-voce defense readiness.',
    highlights: [
      'Systematic database queries across PubMed, Scopus, and Web of Science',
      'Integrated wet-lab and computational results discussion synthesis',
      'Defense presentation decks and technical mock viva preparation',
    ],
    outcomeLabel: 'Postgraduate Mentorship',
    featured: false,
  },
  {
    id: 'ach-biostatistics-survey',
    title: 'Applied Biostatistical Inference & Clinical Survey Analytics',
    category: 'research',
    categoryLabel: 'Research & Computation',
    domain: 'Biostatistics & Psychometrics',
    summary:
      'Delivered mathematically rigorous survey processing, psychometric scale validation, sample size power modeling, and multivariable clinical analytics for academic and institutional studies.',
    highlights: [
      'MICE imputation, Cronbach’s alpha reliability, and factor analysis (EFA/CFA)',
      'ANOVA, ANCOVA, logistic regression, and Kaplan-Meier survival modeling',
      'G*Power a priori sample size justification for IRB and ethics reviews',
    ],
    outcomeLabel: 'Methodological Rigor',
    featured: false,
  },
  {
    id: 'ach-training-cohorts',
    title: 'Hands-On Bioinformatics Training & Project Fellowships',
    category: 'training',
    categoryLabel: 'Training & Capacity Building',
    domain: '1-, 3- & 6-Month Cohorts',
    summary:
      'Designed tiered practical training cohorts equipping undergraduate, postgraduate, and doctoral learners with real Linux workstation proficiency and independent research deliverables.',
    highlights: [
      'Practical mastery of AutoDock Vina, GROMACS, R/Bioconductor, and Python',
      'Guided research modules culminating in structured reports and manuscripts',
      'Direct mentorship from practicing computational biology scientists',
    ],
    outcomeLabel: 'Applied Skill Building',
    featured: true,
  },
  {
    id: 'ach-founding-leadership',
    title: 'Scholarly Research Footprint & Institutional Leadership',
    category: 'institutional',
    categoryLabel: 'Institutional Milestones',
    domain: 'Founding Directorate & Open Science',
    summary:
      'Anchored by Founder & Director Dr. Manne Munikumar (MSc., PhD) and Co-Founder Mrs. Munidivya (MSc.), combining active peer-reviewed scientific authorship with dedicated research operations.',
    highlights: [
      'Verified scholarly record across Google Scholar and ResearchGate',
      'Open-source computational scripts and bioinformatics utilities on GitHub',
      'Coordinated scholar onboarding, client engagement, and quality oversight',
    ],
    outcomeLabel: 'Academic Credibility',
    featured: false,
  },
  {
    id: 'ach-nda-governance',
    title: 'Confidentiality, Full IP Transfer & Reproducible Governance',
    category: 'institutional',
    categoryLabel: 'Institutional Milestones',
    domain: 'GLP Computing & NDA Standards',
    summary:
      'Established strict non-disclosure onboarding and transparent script-based execution standards so academic laboratories and biotechnology partners retain complete intellectual property ownership.',
    highlights: [
      'Mutual NDA executed prior to sensitive sequence or compound data exchange',
      '100% client intellectual property transfer on every project handover',
      'Documented software versions, seeds, and reproducible execution audit trails',
    ],
    outcomeLabel: 'Zero IP Disputes',
    featured: false,
  },
];

export const INSTITUTIONAL_MILESTONES: InstitutionalMilestone[] = [
  {
    id: 'ms-01',
    phase: 'Phase 01',
    title: 'Founding of M & M BioATLAS Innovation Hub',
    category: 'Institutional Foundation',
    description:
      'Established by Dr. Manne Munikumar, MSc., PhD (Founder & Director) and Mrs. Munidivya, MSc. (Co-Founder & Head of Operations) to bridge computational biology with accessible, publication-grade life science discovery.',
  },
  {
    id: 'ms-02',
    phase: 'Phase 02',
    title: 'Launch of Structural Biology, MD & NGS Contract Research Division',
    category: 'Computational Infrastructure',
    description:
      'Standardized reproducible workflows for molecular docking, explicit-solvent GROMACS molecular dynamics, MM-PBSA thermodynamics, and bulk/single-cell RNA-Seq analysis under strict NDA governance.',
  },
  {
    id: 'ms-03',
    phase: 'Phase 03',
    title: 'Expansion into Academic Publishing, Thesis & Survey Biostatistics',
    category: 'Scholarly Dissemination',
    description:
      'Introduced dedicated manuscript editorial support, PRISMA systematic review structuring, postgraduate dissertation guidance, clinical survey psychometric validation, and G*Power modeling.',
  },
  {
    id: 'ms-04',
    phase: 'Phase 04',
    title: 'Tiered Research Fellowships & Open-Access Multi-Omic Portal',
    category: 'Capacity Building',
    description:
      'Rolled out 1-month, 3-month, and 6-month project-based bioinformatics training cohorts alongside interactive single-cell UMAP, spatial transcriptomics, organ census, and microbiome exploration tools.',
  },
];
