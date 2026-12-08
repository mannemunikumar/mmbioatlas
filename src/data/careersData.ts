export type CareerCategory = 'all' | 'computational' | 'writing-stats' | 'fellowships';

export interface CareerRole {
  id: string;
  title: string;
  category: Exclude<CareerCategory, 'all'>;
  department: string;
  employmentType: string;
  locationMode: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-structural-bioinfo',
    title: 'Bioinformatics & Structural Biology Associate',
    category: 'computational',
    department: 'Computational Biology & CRO',
    employmentType: 'Full-Time / Project',
    locationMode: 'India · Hybrid / Remote',
    experience: 'M.Sc. / M.Tech / Ph.D.',
    summary:
      'Execute reproducible structure-based virtual screening, molecular docking, and explicit-solvent atomistic molecular dynamics simulations for academic and biotech research engagements.',
    responsibilities: [
      'Perform receptor preparation, ensemble docking (AutoDock Vina / Smina), and ADMET profiling',
      'Run and analyze GROMACS molecular dynamics trajectories (RMSD, RMSF, Rg, H-bonds, MM-PBSA)',
      'Compile structured technical reports and high-resolution structural figures in PyMOL or ChimeraX',
    ],
    requirements: [
      'Master’s or Ph.D. in Bioinformatics, Computational Biology, Biotechnology, or Pharmaceutical Sciences',
      'Hands-on proficiency with Linux Bash, AutoDock Vina, GROMACS, and molecular visualization suites',
      'Strong documentation discipline for reproducible scripts and parameter audit trails',
    ],
  },
  {
    id: 'role-ngs-multiomics',
    title: 'NGS & Multi-Omics Data Analyst',
    category: 'computational',
    department: 'Genomics & Transcriptomics',
    employmentType: 'Full-Time / Project',
    locationMode: 'India · Remote / Hybrid',
    experience: 'M.Sc. / Ph.D.',
    summary:
      'Build and operate standardized pipelines for bulk RNA-Seq, single-cell transcriptomics, and shotgun metagenomics datasets from raw FASTQ reads through biological pathway interpretation.',
    responsibilities: [
      'Run read quality control, alignment, quantification, and differential expression (DESeq2, EdgeR)',
      'Conduct single-cell clustering and annotation in Seurat or Scanpy with pathway enrichment (GO/KEGG)',
      'Deliver publication-ready volcano plots, clustered heatmaps, and reproducible R/Python notebooks',
    ],
    requirements: [
      'Proven experience analyzing Illumina bulk RNA-Seq, scRNA-seq, or metagenomic datasets',
      'Proficiency in R / Bioconductor, Python, and workflow scripting in Linux environments',
      'Ability to translate complex statistical outputs into clear biological narratives',
    ],
  },
  {
    id: 'role-scientific-writer',
    title: 'Scientific Manuscript & Medical Writer',
    category: 'writing-stats',
    department: 'Academic Publishing & Editorial',
    employmentType: 'Full-Time / Freelance',
    locationMode: 'Remote',
    experience: 'M.Sc. / M.Pharm / Ph.D.',
    summary:
      'Collaborate with researchers and clinicians to structure, draft, refine, and format original research manuscripts, systematic reviews, and doctoral thesis chapters.',
    responsibilities: [
      'Draft clear, submission-ready manuscripts adhering to ICMJE and target publisher guidelines',
      'Structure PRISMA-compliant systematic literature reviews across PubMed, Scopus, and Web of Science',
      'Prepare point-by-point peer-review rebuttal matrices and verify citation formatting',
    ],
    requirements: [
      'Postgraduate or doctoral degree in Life Sciences, Pharmacy, Medicine, or Bioinformatics',
      'Demonstrated track record of peer-reviewed scientific writing and rigorous plagiarism-free editing',
      'Familiarity with reference managers (Zotero, EndNote, Mendeley) and LaTeX or Word templates',
    ],
  },
  {
    id: 'role-biostatistician',
    title: 'Biostatistician & Survey Data Specialist',
    category: 'writing-stats',
    department: 'Biostatistics & Clinical Analytics',
    employmentType: 'Project / Part-Time',
    locationMode: 'Remote',
    experience: 'M.Sc. Statistics / MPH / Ph.D.',
    summary:
      'Design statistically rigorous study frameworks, perform clinical and academic survey analytics, and validate experimental hypotheses across biomedical projects.',
    responsibilities: [
      'Execute survey data cleaning, MICE imputation, Cronbach’s alpha, and factor analysis (EFA/CFA)',
      'Conduct ANOVA, ANCOVA, multivariable logistic regression, and Kaplan-Meier / Cox survival modeling',
      'Perform G*Power a priori sample size and power calculations for ethics and grant submissions',
    ],
    requirements: [
      'Advanced degree in Biostatistics, Statistics, Epidemiology, or Quantitative Life Sciences',
      'Strong command of R, SPSS, GraphPad Prism, and G*Power',
      'Clear written communication of statistical methodology and result tables for journal review',
    ],
  },
  {
    id: 'role-research-intern',
    title: 'Research Intern & Project Fellow (3–6 Months)',
    category: 'fellowships',
    department: 'Training & Research Mentorship',
    employmentType: 'Internship / Fellowship',
    locationMode: 'India · Hybrid / Remote',
    experience: 'B.Sc. / B.Tech / M.Sc. / Ph.D. Scholars',
    summary:
      'Join a mentored computational biology research track working on real molecular docking, molecular dynamics, NGS transcriptomics, or biostatistics deliverables.',
    responsibilities: [
      'Complete structured Linux, docking, simulation, or genomics laboratory assignments',
      'Contribute to guided research modules with weekly progress reviews and scientific reporting',
      'Prepare a structured dissertation chapter, project report, or manuscript draft upon completion',
    ],
    requirements: [
      'Current student or recent graduate in Bioinformatics, Biotechnology, Pharmacy, or Life Sciences',
      'Strong curiosity in computational life sciences and commitment to weekly research milestones',
      'Foundational familiarity with biological databases (NCBI, UniProt, PDB) is a plus',
    ],
  },
  {
    id: 'role-visiting-collaborator',
    title: 'Visiting Scientist & Academic Mentor',
    category: 'fellowships',
    department: 'Institutional Collaborations',
    employmentType: 'Advisory / Visiting',
    locationMode: 'Global · Remote',
    experience: 'Ph.D. / Faculty / Industry Scientist',
    summary:
      'Partner with M & M BioATLAS on joint research grants, specialized guest workshops, co-authored publications, and doctoral mentorship.',
    responsibilities: [
      'Co-design collaborative research proposals for DBT, ICMR, DST, NIH, or international consortia',
      'Lead specialized guest lectures or technical sessions for M & M BioATLAS training cohorts',
      'Review domain-specific computational methodologies across oncology, neuroscience, or AMR',
    ],
    requirements: [
      'Doctoral qualification or established industry leadership in computational biology or biomedical sciences',
      'Track record of peer-reviewed publications and interdisciplinary collaboration',
      'Commitment to open, reproducible science and mentoring emerging scholars',
    ],
  },
];
