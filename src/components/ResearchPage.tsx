import React, { useState } from 'react';
import {
  BookOpen,
  Dna,
  Layers,
  Cpu,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Send,
} from 'lucide-react';
import { RESEARCH_THEMES } from '../data/researchData';
import { AtlasView } from '../types';
import { ScientificVisual, ScientificVisualVariant } from './ScientificVisuals';
import publicationsImpactImg from '../assets/images/academic_publications_impact_1796742211336.jpg';
import singleCellSpatialImg from '../assets/images/single_cell_spatial_omics_1796742210620.jpg';
import pathogenAmrImg from '../assets/images/pathogen_amr_genomics_1796742212636.jpg';
import grantCollaborationImg from '../assets/images/grant_mou_collaboration_1796742212732.jpg';

interface ResearchPageProps {
  onSelectView: (view: AtlasView) => void;
  onOpenConsultation: (serviceCategory?: string) => void;
}

const THEME_VISUALS: Record<
  string,
  {
    src?: string;
    visualVariant?: ScientificVisualVariant;
    alt: string;
    caption: string;
    badge: string;
    objectPosition?: string;
  }
> = {
  'theme-structural-biophysics': {
    visualVariant: 'research-biophysics',
    alt: 'Free energy landscape and allosteric conformational ensemble diagram for molecular dynamics trajectories',
    caption: 'Atomistic Molecular Dynamics & Allosteric Conformational Ensembles',
    badge: 'GROMACS · CHARMM36m',
  },
  'theme-single-cell-transcriptomics': {
    src: singleCellSpatialImg,
    alt: 'Single-cell RNA-seq UMAP cluster manifold alongside fluorescence spatial transcriptomics tissue mapping',
    caption: 'Single-Cell UMAP Manifold & Spatial Transcriptomics Deconvolution',
    badge: 'Seurat · Scanpy',
    objectPosition: 'object-top',
  },
  'theme-antimicrobial-genomics': {
    src: pathogenAmrImg,
    alt: 'Circular bacterial plasmid DNA rings, resistance gene tracks, and phylogenetic metagenomics arcs',
    caption: 'Circular Pathogen Genomes, Plasmid Mobilomes & AMR Surveillance',
    badge: 'CARD · Kraken2 · HUMAnN 3',
  },
  'theme-biostatistics-epidemiology': {
    visualVariant: 'research-biostatistics',
    alt: 'Statistical power curve and multivariable ROC clinical epidemiology validation plot',
    caption: 'Survival Hazard Modeling, Multivariate Inference & Power Validation',
    badge: 'R stats · G*Power 3.1',
  },
};

export const ResearchPage: React.FC<ResearchPageProps> = ({
  onSelectView,
  onOpenConsultation,
}) => {
  const [activeThemeId, setActiveThemeId] = useState<string>(RESEARCH_THEMES[0].id);

  const activeTheme = RESEARCH_THEMES.find((t) => t.id === activeThemeId) || RESEARCH_THEMES[0];
  const activeVisual = THEME_VISUALS[activeTheme.id] || THEME_VISUALS['theme-structural-biophysics'];

  return (
    <div id="publications-page" className="space-y-10 animate-fadeIn">
      {/* Hero Banner */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#071d33] via-[#0b2b4f] to-[#071d33] border border-blue-900/40 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              <span>Peer-Reviewed Journals · Grant Consortia</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
              Academic Publications &amp;{' '}
              <span className="bg-gradient-to-r from-sky-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
                Scientific Impact
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              At M &amp; M BioATLAS, scholarly dissemination bridges high-performance bio-computing with peer-reviewed biological validation. Our indexed publications span atomistic biophysics, multi-omics biomarker mapping, antimicrobial resistance surveillance, and rigorous biostatistical modeling in international peer-reviewed journals.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <button
                onClick={() => onOpenConsultation('writing')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition shadow-sm whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Propose Collaborative Publication</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full min-h-[240px] rounded-2xl overflow-hidden border border-sky-400/25 bg-slate-950 shadow-xl flex flex-col">
              <div className="flex-1 overflow-hidden bg-slate-950">
                <img
                  src={publicationsImpactImg}
                  alt="Indian biomedical researchers reviewing peer-reviewed manuscript figures and bioinformatics results at a research workstation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span className="font-medium text-white">Peer-Reviewed Scholarly Dissemination</span>
                <span className="text-sky-300 font-mono">ICMJE · Reproducible</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Ambient Decorative Accents */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-radial from-teal-400 to-transparent pointer-events-none" />
      </section>

      {/* Interactive Research Themes Explorer */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-semibold text-[#0b3b70] uppercase tracking-wider">
            Investigative Domains
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Core Research Domains &amp; Frontiers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Explore active theoretical, atomistic, and genomic research tracks underway at M &amp; M BioATLAS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Navigation list */}
          <div className="lg:col-span-4 space-y-2.5">
            {RESEARCH_THEMES.map((theme) => {
              const isSelected = activeTheme.id === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setActiveThemeId(theme.id)}
                  className={`w-full text-left p-4 rounded-2xl transition border flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-[#0b3b70] text-white border-[#0b3b70] shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                      isSelected ? 'bg-white/10 text-sky-300' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {theme.iconName === 'Cpu' && <Cpu className="w-5 h-5" />}
                    {theme.iconName === 'Layers' && <Layers className="w-5 h-5" />}
                    {theme.iconName === 'Dna' && <Dna className="w-5 h-5" />}
                    {theme.iconName === 'BarChart3' && <BarChart3 className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-sm font-bold leading-tight">{theme.title}</div>
                    <div
                      className={`text-[11px] mt-1 line-clamp-1 ${
                        isSelected ? 'text-sky-200' : 'text-slate-500'
                      }`}
                    >
                      {theme.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active theme details with dynamic domain visual */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            <figure className="w-full bg-slate-950 border-b border-slate-200">
              <div className="aspect-[16/9] max-h-[300px] w-full overflow-hidden bg-slate-950">
                {activeVisual.src ? (
                  <img
                    src={activeVisual.src}
                    alt={activeVisual.alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${activeVisual.objectPosition || 'object-center'}`}
                  />
                ) : activeVisual.visualVariant ? (
                  <ScientificVisual variant={activeVisual.visualVariant} className="w-full h-full" />
                ) : null}
              </div>
              <figcaption className="px-6 py-2.5 bg-slate-950 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-white">{activeVisual.caption}</span>
                <span className="font-mono text-sky-300">{activeVisual.badge}</span>
              </figcaption>
            </figure>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#0b3b70]">
                  Active Research Focus
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {activeTheme.title}
                </h3>
                <p className="text-xs font-medium text-blue-700">
                  {activeTheme.tagline}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed pt-1">
                  {activeTheme.description}
                </p>
              </div>

              {/* Key Topics List */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Key Methodological Priorities:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTheme.keyTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benchmarks & Tools */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-slate-800">Computational Standards: </span>
                  <span className="text-slate-600">{activeTheme.benchmarks}</span>
                </div>
                <button
                  onClick={() => onSelectView('cro-services')}
                  className="text-xs font-semibold text-[#0b3b70] hover:text-blue-900 flex items-center gap-1 shrink-0 whitespace-nowrap"
                >
                  <span>Interactive Tool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grant & Institutional Consortia Support */}
      <section className="p-8 sm:p-10 rounded-3xl bg-slate-100/80 border border-slate-200 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
            <div className="text-xs font-semibold text-[#0b3b70] uppercase tracking-wider">
              Grant Formulation &amp; Consortia
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Research Grant Partnership &amp; MoUs
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              M &amp; M BioATLAS co-applies as computational biology industry partners on national and international research grants (DBT, ICMR, DST, NIH, and Horizon Europe), supplying in silico modeling sections, G*Power statistical justification, and cloud data architecture.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenConsultation('cro')}
                className="max-w-full px-5 py-2.5 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white text-xs font-semibold text-left transition shadow-xs inline-flex items-center gap-2 sm:whitespace-nowrap"
              >
                <span>Inquire About Institutional MoUs &amp; Grant Partnerships</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full min-h-[210px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs flex flex-col">
              <div className="flex-1 overflow-hidden bg-slate-900">
                <img
                  src={grantCollaborationImg}
                  alt="Indian university faculty and computational biology scientists collaborating on a research grant proposal and structural biology diagrams"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2 bg-white border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900">Academic &amp; Institutional MoUs</span>
                <span className="font-mono text-[#0b3b70]">DBT · ICMR · DST · NIH</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Pre-Grant Preliminary Data</div>
            <p className="text-[11px] text-slate-500">
              Generating pilot docking scores, RMSD stability graphs, and sample size calculations for grant applications.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Institutional MoUs</div>
            <p className="text-[11px] text-slate-500">
              Formal memorandums of understanding with universities to support postgraduate dissertation research.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
            <div className="text-xs font-bold text-slate-900">Dedicated Project Teams</div>
            <p className="text-[11px] text-slate-500">
              Assigned Ph.D.-level bioinformaticians embedded with laboratory PIs to analyze data in real time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
