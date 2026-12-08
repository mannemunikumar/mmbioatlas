import React, { useState, useRef } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Send,
  Mail,
  MessageSquare,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { CO_FOUNDER_CONTACT } from '../data/organizationData';
import { getMailtoUrl, getGmailWebComposeUrl, getWhatsAppUrl, InquiryPayload } from '../utils/inquiryEmail';
import { AtlasView } from '../types';
import careersResearchTeamImg from '../assets/images/careers_research_team_1796750936526.jpg';

interface CareersPageProps {
  onSelectView: (view: AtlasView) => void;
}

const INTEREST_AREAS = [
  'General Expression of Interest / Future Opportunities',
  'Computational Biology & Molecular Simulations',
  'NGS & Multi-Omics Data Analysis',
  'Scientific Manuscript Writing & Editorial',
  'Biostatistics & Survey Data Analysis',
  'Research Internship / Visiting Collaboration',
];

export const CareersPage: React.FC<CareersPageProps> = ({ onSelectView }) => {
  const [selectedInterest, setSelectedInterest] = useState<string>(INTEREST_AREAS[0]);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [qualification, setQualification] = useState('M.Sc. / M.Tech / M.Pharm');
  const [profileLink, setProfileLink] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<InquiryPayload | null>(null);

  const formRef = useRef<HTMLElement | null>(null);

  const scrollToForm = () => {
    setSubmittedPayload(null);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Area of Interest : ${selectedInterest}`,
      `Qualification    : ${qualification}`,
      `Phone / WhatsApp : ${applicantPhone || 'Not provided'}`,
      `Profile / CV Link: ${profileLink || 'Will attach CV via email'}`,
      '',
      'Brief Cover Note & Core Skills:',
      coverNote,
      '',
      'Note: Please attach your updated CV/Resume before sending.',
    ].join('\n');

    setSubmittedPayload({
      fullName: applicantName,
      email: applicantEmail,
      institution: qualification,
      serviceCategory: `Career Inquiry — ${selectedInterest}`,
      source: 'Careers Page',
      message,
    });
  };

  const handleResetForm = () => {
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setProfileLink('');
    setCoverNote('');
    setSubmittedPayload(null);
  };

  return (
    <div id="careers-page" className="space-y-12 animate-fadeIn">
      {/* 1. HERO SPLIT */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#071d33] via-[#0b2b4f] to-[#071d33] border border-blue-900/40 text-white shadow-sm relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="text-xs font-mono tracking-wide text-sky-300 font-semibold">
              Careers &amp; Fellowships · M &amp; M BioATLAS Innovation Hub
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              Advance Your Career in{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                Computational Biology
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Explore recruitment updates across structural biology, molecular dynamics, NGS transcriptomics, scientific writing, and applied biostatistics at M &amp; M BioATLAS.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById('open-positions');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition whitespace-nowrap"
              >
                <Briefcase className="w-4 h-4" />
                <span>Current Openings</span>
              </button>
              <button
                onClick={scrollToForm}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/20 transition whitespace-nowrap"
              >
                <span>Submit CV for Future Roles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full min-h-[240px] rounded-2xl overflow-hidden border border-sky-400/25 bg-slate-950 flex flex-col">
              <div className="flex-1 overflow-hidden bg-slate-950">
                <img
                  src={careersResearchTeamImg}
                  alt="Computational biologists collaborating around a glass whiteboard sketched with genomic pathways and molecular docking energies"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span className="font-medium text-white">Research Team &amp; Mentorship Culture</span>
                <span className="text-sky-300 font-mono">M &amp; M BioATLAS Labs</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. CURRENT OPENINGS STATUS */}
      <section
        id="open-positions"
        className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 space-y-4"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#0b3b70] flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#0b3b70] tracking-wide">
              Recruitment Updates
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Current Openings
            </h2>
          </div>
        </div>

        <div className="space-y-3 pt-1 text-justify">
          <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed text-justify">
            Currently, there are no open positions at the M&amp;M BioATLAS labs.
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
            We appreciate your interest in being associated with our organisation. This page will be updated whenever new recruitment opportunities arise.
          </p>
        </div>
      </section>

      {/* 3. GENERAL CV / FUTURE OPPORTUNITIES DESK */}
      <section
        ref={formRef}
        id="career-application-form"
        className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-semibold text-[#0b3b70] tracking-wide">
            Future Opportunities Desk
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            Share Your Profile for Future Roles
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            You are welcome to submit your CV for our talent pool. Our operations desk retains qualified profiles for upcoming research, computational, and fellowship openings.
          </p>

          <div className="pt-4 border-t border-slate-200 space-y-3 text-xs text-slate-600">
            <div>
              <div className="font-semibold text-slate-900">Recruitment &amp; Operations Contact</div>
              <div className="mt-0.5">
                {CO_FOUNDER_CONTACT.name}, {CO_FOUNDER_CONTACT.credentials} · {CO_FOUNDER_CONTACT.designation}
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-900">Official Recruitment Email</div>
              <a
                href={`mailto:${CO_FOUNDER_CONTACT.mailtoRecipients}?subject=Career%20Inquiry%20-%20M%20%26%20M%20BioATLAS`}
                className="font-mono text-[#0b3b70] hover:underline inline-flex items-center gap-1.5 mt-0.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{CO_FOUNDER_CONTACT.email}</span>
              </a>
            </div>
            <div className="pt-2">
              <button
                onClick={() => onSelectView('training')}
                className="text-xs font-semibold text-[#0b3b70] hover:text-blue-900 inline-flex items-center gap-1"
              >
                <span>Explore our 1-, 3-, and 6-month training cohorts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submittedPayload ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Profile Ready to Send</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Choose your preferred channel below to send your expression of interest for <strong>{selectedInterest}</strong> directly to <span className="font-mono text-slate-800">{CO_FOUNDER_CONTACT.email}</span> (remember to attach your CV).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={getGmailWebComposeUrl(submittedPayload)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white text-xs font-semibold inline-flex items-center gap-2 transition whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open in Gmail Web</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={getMailtoUrl(submittedPayload)}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-300 inline-flex items-center gap-2 transition whitespace-nowrap"
                >
                  <Send className="w-4 h-4 text-[#0b3b70]" />
                  <span>Open Default Mail App</span>
                </a>

                <a
                  href={getWhatsAppUrl(submittedPayload)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-2 transition whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              <button
                onClick={handleResetForm}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 pt-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Edit or Submit Another Inquiry</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="career-name" className="block text-xs font-semibold text-slate-700">
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Dr. Ananya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-email" className="block text-xs font-semibold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="you@institution.edu"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="career-role" className="block text-xs font-semibold text-slate-700">
                    Area of Interest *
                  </label>
                  <select
                    id="career-role"
                    value={selectedInterest}
                    onChange={(e) => setSelectedInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  >
                    {INTEREST_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-qualification" className="block text-xs font-semibold text-slate-700">
                    Highest Qualification *
                  </label>
                  <select
                    id="career-qualification"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  >
                    <option value="B.Sc. / B.Tech / B.Pharm">B.Sc. / B.Tech / B.Pharm</option>
                    <option value="M.Sc. / M.Tech / M.Pharm">M.Sc. / M.Tech / M.Pharm</option>
                    <option value="Ph.D. Scholar / Doctoral Fellow">Ph.D. Scholar / Doctoral Fellow</option>
                    <option value="Ph.D. / Postdoctoral Researcher">Ph.D. / Postdoctoral Researcher</option>
                    <option value="Industry / Clinical Professional">Industry / Clinical Professional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="career-phone" className="block text-xs font-semibold text-slate-700">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="career-phone"
                    type="tel"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-profile" className="block text-xs font-semibold text-slate-700">
                    LinkedIn / Google Scholar / CV Link
                  </label>
                  <input
                    id="career-profile"
                    type="url"
                    value={profileLink}
                    onChange={(e) => setProfileLink(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="career-note" className="block text-xs font-semibold text-slate-700">
                  Core Technical Skills &amp; Brief Cover Note *
                </label>
                <textarea
                  id="career-note"
                  rows={4}
                  required
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Share your experience with docking, GROMACS, RNA-Seq, R/Python, scientific writing, or biostatistics..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0b3b70] focus:bg-white transition resize-y"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Direct dispatch to <span className="font-mono text-slate-700">{CO_FOUNDER_CONTACT.email}</span>
                </span>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#0b3b70] hover:bg-[#082e59] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition shadow-xs whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>Prepare &amp; Submit Profile</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
