import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Github,
  Linkedin,
  Send,
  BookOpen,
  Cpu,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  INSTITUTIONAL_MILESTONES,
  AchievementCategory,
} from '../data/achievementsData';
import { LEADERSHIP_CONTACT, CO_FOUNDER_CONTACT } from '../data/organizationData';
import { AtlasView } from '../types';
import researchLabImg from '../assets/images/bioinformatics_research_lab_1796737899137.jpg';

interface AchievementsPageProps {
  onSelectView: (view: AtlasView) => void;
  onOpenConsultation: (serviceCategory?: string) => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  onSelectView,
  onOpenConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory>('all');

  const filterTabs: { id: AchievementCategory; label: string }[] = [
    { id: 'all', label: 'All Achievements' },
    { id: 'research', label: 'Research & Computation' },
    { id: 'academic', label: 'Academic & Publishing' },
    { id: 'training', label: 'Training & Mentorship' },
    { id: 'institutional', label: 'Institutional Milestones' },
  ];

  const filteredAchievements =
    selectedCategory === 'all'
      ? ACHIEVEMENTS_LIST
      : ACHIEVEMENTS_LIST.filter((item) => item.category === selectedCategory);

  const getCategoryIcon = (category: Exclude<AchievementCategory, 'all'>) => {
    switch (category) {
      case 'research':
        return <Cpu className="w-4 h-4 text-[#0b3b70]" />;
      case 'academic':
        return <BookOpen className="w-4 h-4 text-sky-700" />;
      case 'training':
        return <Users className="w-4 h-4 text-emerald-700" />;
      case 'institutional':
        return <ShieldCheck className="w-4 h-4 text-teal-700" />;
    }
  };

  return (
    <div id="achievements-page" className="space-y-12 animate-fadeIn">
      {/* 1. HERO SPLIT */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#071d33] via-[#0b2b4f] to-[#071d33] border border-blue-900/40 text-white shadow-sm relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="text-xs font-mono tracking-wide text-sky-300 font-semibold">
              Institutional Recognition · Computational Biology &amp; Mentorship
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              Achievements &amp;{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                Research Milestones
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              From reproducible atomistic simulations and NGS transcriptomics pipelines to peer-reviewed manuscript mentorship and hands-on research cohorts, every milestone at M &amp; M BioATLAS reflects scientific precision and academic integrity.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenConsultation('cro')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Collaborate With Our Team</span>
              </button>
              <button
                onClick={() => onSelectView('research')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/20 transition whitespace-nowrap"
              >
                <span>Explore Publications</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full min-h-[240px] rounded-2xl overflow-hidden border border-sky-400/25 bg-slate-950 flex flex-col">
              <div className="flex-1 overflow-hidden bg-slate-950">
                <img
                  src={researchLabImg}
                  alt="Indian computational biology scientists collaborating on structural biology and genomics analysis at M & M BioATLAS"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span className="font-medium text-white">M &amp; M BioATLAS Research Hub</span>
                <span className="text-sky-300 font-mono">Reproducible Science</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE ACHIEVEMENTS DIRECTORY */}
      <section className="space-y-6" id="achievements-directory">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#0b3b70] tracking-wide">
              Verified Capabilities &amp; Impact
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Core Scientific &amp; Institutional Achievements
            </h2>
            <p className="text-sm text-slate-600">
              Filter by research domain to review our computational, editorial, training, and governance accomplishments.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
            role="tablist"
            aria-label="Filter achievements by category"
          >
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0b3b70] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAchievements.map((item, idx) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                {/* Clean unboxed metadata row (zero pills) */}
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono tabular-nums text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0b3b70] truncate">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.domain}</span>
                  </div>
                  <span className="shrink-0">{getCategoryIcon(item.category)}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {item.highlights.map((point, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500">{item.outcomeLabel}</span>
                <button
                  onClick={() => onOpenConsultation(item.category === 'academic' ? 'writing' : item.category === 'training' ? 'training' : 'cro')}
                  className="text-[#0b3b70] hover:text-blue-900 font-semibold flex items-center gap-1 transition whitespace-nowrap"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. INSTITUTIONAL GROWTH & MILESTONES TIMELINE */}
      <section className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-200">
          <div className="text-xs font-semibold text-teal-700 tracking-wide">
            Institutional Progression
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Evolution of M &amp; M BioATLAS
          </h2>
          <p className="text-sm text-slate-600">
            Key phases establishing our scientific infrastructure, editorial rigor, and training ecosystem.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {INSTITUTIONAL_MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              className="py-5 first:pt-2 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
              <div className="md:col-span-3 space-y-0.5">
                <div className="font-mono tabular-nums text-xs font-bold text-[#0b3b70]">
                  {milestone.phase}
                </div>
                <div className="text-xs text-slate-500">{milestone.category}</div>
              </div>
              <div className="md:col-span-9 space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {milestone.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SCHOLARLY PROFILES & FOUNDING LEADERSHIP VERIFICATION */}
      <section className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-sky-300">
            <Award className="w-4 h-4 text-sky-400" />
            <span>Verified Scientific Profiles · Founding Directorate</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Explore Our Verified Scholarly &amp; Open-Source Record
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Directed by <strong className="text-white">{LEADERSHIP_CONTACT.name}, {LEADERSHIP_CONTACT.credentials}</strong> and Co-Founder <strong className="text-white">{CO_FOUNDER_CONTACT.name}, {CO_FOUNDER_CONTACT.credentials}</strong>. Review our indexed publications, preprints, open-source pipelines, and institutional updates directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={LEADERSHIP_CONTACT.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition whitespace-nowrap"
          >
            <GraduationCap className="w-4 h-4 text-sky-400" />
            <span>Google Scholar</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <a
            href={LEADERSHIP_CONTACT.researchGateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition whitespace-nowrap"
          >
            <span className="font-mono font-bold text-emerald-400">RG</span>
            <span>ResearchGate</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <a
            href={LEADERSHIP_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition whitespace-nowrap"
          >
            <Github className="w-4 h-4 text-slate-200" />
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <a
            href={LEADERSHIP_CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition whitespace-nowrap"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default AchievementsPage;
