import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  BookOpen, 
  BarChart3, 
  GraduationCap, 
  Menu, 
  X, 
  ChevronDown, 
  Compass, 
  Layers, 
  Radio, 
  Database,
  Send,
  Building2,
  FlaskConical,
  Briefcase,
  Boxes,
  PhoneCall,
  LayoutGrid,
  Linkedin,
  Github,
  Globe,
  Phone,
  Mail,
  Award,
  UserPlus
} from 'lucide-react';
import { AtlasView } from '../types';
import { LEADERSHIP_CONTACT } from '../data/organizationData';
import { getViewPath, handleViewLinkClick } from '../utils/navigation';

interface NavbarProps {
  currentView: AtlasView;
  onSelectView: (view: AtlasView) => void;
  onOpenSearch: () => void;
  onOpenBrandKit: () => void;
  onOpenConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onOpenSearch,
  onOpenBrandKit,
  onOpenConsultation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [dataDropdownOpen, setDataDropdownOpen] = useState(false);

  const mainNavItems: { id: AtlasView; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Home', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'services', label: 'Services', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { id: 'publications', label: 'Publications', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'rd', label: 'R&D', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: 'achievements', label: 'Achievements', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'training', label: 'Training', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'careers', label: 'Careers', icon: <UserPlus className="w-3.5 h-3.5" /> },
    { id: 'contact', label: 'Contact', icon: <PhoneCall className="w-3.5 h-3.5" /> },
  ];

  const serviceSubItems: { id: AtlasView; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: 'services', label: 'All Services Directory', sub: 'Comprehensive directory of all 12 scientific services', icon: <LayoutGrid className="w-3.5 h-3.5 text-blue-600" /> },
    { id: 'cro-services', label: 'CRO & Simulations', sub: 'Docking, GROMACS MD, QSAR, ADMET, DFT & NGS', icon: <Cpu className="w-3.5 h-3.5 text-cyan-600" /> },
    { id: 'academic-writing', label: 'Academic Writing', sub: 'Peer-reviewed manuscripts, dissertations, & PRISMA reviews', icon: <BookOpen className="w-3.5 h-3.5 text-sky-600" /> },
    { id: 'statistics', label: 'Biostatistics', sub: 'G*Power sample size, ANOVA, & survival analysis', icon: <BarChart3 className="w-3.5 h-3.5 text-amber-600" /> },
  ];

  const atlasSubItems: { id: AtlasView; label: string; icon: React.ReactNode }[] = [
    { id: 'about', label: 'Mission & Activities', icon: <Building2 className="w-3.5 h-3.5 text-blue-500" /> },
  ];

  const isServicesActive = ['services', 'cro-services', 'academic-writing', 'statistics'].includes(currentView);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs transition-all">
      {/* Top bar with International Research & Social Media Links */}
      <div className="hidden md:block bg-gradient-to-r from-[#071d33] via-[#0b2b4f] to-[#071d33] text-slate-200 text-[11px] py-1.5 px-4 border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-sans">
          {/* Left: Institutional Research Overview */}
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-cyan-400 font-semibold">M &amp; M BioATLAS Innovation Hub</span>
          </div>

          {/* Right: Academic Social Media Links */}
          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-1.5">
              <a
                href="https://www.linkedin.com/company/mmbioatlas/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded hover:bg-white/15 text-slate-300 hover:text-sky-300 transition"
                title="LinkedIn – Official Institutional & Research Updates"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://scholar.google.com/citations?user=_Fejj7YAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded hover:bg-white/15 text-slate-300 hover:text-sky-300 transition"
                title="Google Scholar – Dr. Manne Munikumar Citations & Publications"
                aria-label="Google Scholar"
              >
                <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Manne-Munikumar?ev=hdr_xprf&_tp=eyJjb250ZXh0Ijp7ImZpcnN0UGFnZSI6ImhvbWUiLCJwYWdlIjoiaG9tZSIsInBvc2l0aW9uIjoiZ2xvYmFsSGVhZGVyIn19"
                target="_blank"
                rel="noopener noreferrer"
                className="px-1.5 py-0.5 rounded hover:bg-white/15 text-emerald-400 hover:text-emerald-300 transition font-bold text-[10px] font-mono tracking-tight"
                title="ResearchGate – Dr. Manne Munikumar Scientific Profile & Preprints"
                aria-label="ResearchGate"
              >
                RG
              </a>
              <a
                href="https://github.com/mannemunikumar"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded hover:bg-white/15 text-slate-300 hover:text-sky-300 transition"
                title="GitHub – Dr. Manne Munikumar Open-Source Pipelines & Code"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Brand Logo */}
          <a
            href={getViewPath('overview')}
            onClick={(e) => handleViewLinkClick(e, 'overview', onSelectView)}
            aria-label="M & M BioATLAS Home"
            className="cursor-pointer group py-1 shrink-0 flex items-center bg-transparent border-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b3b70] rounded-lg"
            id="brand-logo-button"
          >
            <img
              src="/assets/aistudio/MMBioATLAS_gmail_profile_512_5b96c27f.jpg"
              alt="M & M BioATLAS"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-[68px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-end gap-1 xl:gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80 shadow-xs ml-auto">
            {mainNavItems.map((item) => {
              if (item.id === 'services') {
                return (
                  <div key={item.id} className="relative" onMouseLeave={() => setServicesDropdownOpen(false)}>
                    <a
                      id={`nav-${item.id}`}
                      href={getViewPath('services')}
                      onClick={(e) =>
                        handleViewLinkClick(e, 'services', onSelectView, () =>
                          setServicesDropdownOpen(false)
                        )
                      }
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                        isServicesActive
                          ? 'bg-[#0b3b70] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#0b3b70] hover:bg-white/80 border border-transparent'
                      }`}
                    >
                      <span className={isServicesActive ? 'text-sky-200' : 'text-slate-500'}>
                        {item.icon}
                      </span>
                      <span>Services</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                    </a>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 mt-1.5 w-72 rounded-xl bg-white border border-slate-200 shadow-xl p-2 space-y-1 z-50 animate-fadeIn text-slate-700">
                        {serviceSubItems.map((sub) => (
                          <a
                            key={sub.id}
                            href={getViewPath(sub.id)}
                            onClick={(e) =>
                              handleViewLinkClick(e, sub.id, onSelectView, () =>
                                setServicesDropdownOpen(false)
                              )
                            }
                            className={`w-full flex items-start gap-2.5 p-2.5 rounded-lg text-left transition ${
                              currentView === sub.id
                                ? 'bg-sky-50 text-[#0b3b70]'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span className="p-1.5 rounded bg-slate-100 mt-0.5 shrink-0">{sub.icon}</span>
                            <div>
                              <div className="text-sm font-bold leading-tight">{sub.label}</div>
                              <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">{sub.sub}</div>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = currentView === item.id;
              return (
                <a
                  key={item.id}
                  id={`nav-${item.id}`}
                  href={getViewPath(item.id)}
                  onClick={(e) => handleViewLinkClick(e, item.id, onSelectView)}
                  className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0b3b70] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0b3b70] hover:bg-white/80 border border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-sky-200' : 'text-slate-500'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Mobile menu hamburger */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white/98 backdrop-blur-xl px-4 py-4 space-y-2 shadow-lg max-h-[85vh] overflow-y-auto">
          {mainNavItems.map((item) => (
            <a
              key={item.id}
              href={getViewPath(item.id)}
              onClick={(e) =>
                handleViewLinkClick(e, item.id, onSelectView, () =>
                  setMobileMenuOpen(false)
                )
              }
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                currentView === item.id || (item.id === 'services' && isServicesActive)
                  ? 'bg-[#0b3b70] text-white'
                  : 'text-slate-700 hover:text-[#0b3b70] hover:bg-slate-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}

          <div className="pt-2 border-t border-slate-200">
            <div className="text-[11px] font-mono text-slate-400 px-4 mb-2 uppercase font-semibold">
              About
            </div>
            {atlasSubItems.map((sub) => (
              <a
                key={sub.id}
                href={getViewPath(sub.id)}
                onClick={(e) =>
                  handleViewLinkClick(e, sub.id, onSelectView, () =>
                    setMobileMenuOpen(false)
                  )
                }
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium transition ${
                  currentView === sub.id
                    ? 'bg-sky-50 text-[#0b3b70] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sub.icon}
                <span>{sub.label}</span>
              </a>
            ))}
          </div>

          {/* Mobile Social Links & Global Desk */}
          <div className="pt-3 pb-1 border-t border-slate-200">
            <div className="text-[11px] font-mono text-slate-400 px-4 mb-2 uppercase font-semibold flex items-center justify-between">
              <span>Scientific Socials:</span>
              <span className="text-[10px] text-emerald-600 font-sans font-medium">Global Desks</span>
            </div>
            <div className="flex items-center justify-around px-3 py-2 bg-slate-50 rounded-xl mx-2 border border-slate-200/80 text-xs font-medium">
              <a
                href="https://www.linkedin.com/company/mmbioatlas/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-700 hover:text-blue-700"
              >
                <Linkedin className="w-4 h-4 text-[#0077b5]" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="https://scholar.google.com/citations?user=_Fejj7YAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-700 hover:text-sky-700"
              >
                <GraduationCap className="w-4 h-4 text-sky-600" />
                <span>Scholar</span>
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="https://www.researchgate.net/profile/Manne-Munikumar?ev=hdr_xprf&_tp=eyJjb250ZXh0Ijp7ImZpcnN0UGFnZSI6ImhvbWUiLCJwYWdlIjoiaG9tZSIsInBvc2l0aW9uIjoiZ2xvYmFsSGVhZGVyIn19"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-700 hover:text-emerald-700 font-bold"
              >
                <span className="w-4 h-4 rounded bg-emerald-600 text-white text-[9px] flex items-center justify-center font-mono">RG</span>
                <span>ResearchGate</span>
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="https://github.com/mannemunikumar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-700 hover:text-slate-950"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            <a
              href={`tel:${LEADERSHIP_CONTACT.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dr. Manne Munikumar: {LEADERSHIP_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${LEADERSHIP_CONTACT.mailtoRecipients}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0b3b70] text-xs font-bold font-mono border border-blue-200 transition"
            >
              <Mail className="w-4 h-4 text-blue-700" />
              <span>{LEADERSHIP_CONTACT.email}</span>
            </a>

            <a
              href={getViewPath('contact')}
              onClick={(e) =>
                handleViewLinkClick(e, 'contact', onSelectView, () =>
                  setMobileMenuOpen(false)
                )
              }
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0b3b70] text-white text-xs font-semibold shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Contact Desk &amp; Submit Scope</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

