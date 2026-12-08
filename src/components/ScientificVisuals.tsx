import React from 'react';

export type ScientificVisualVariant =
  | 'manuscript-dissemination'
  | 'academic-alliances'
  | 'cro-docking'
  | 'cro-md'
  | 'cro-ngs'
  | 'writing-manuscript'
  | 'writing-thesis'
  | 'stats-survey'
  | 'stats-modeling'
  | 'research-biophysics'
  | 'research-biostatistics'
  | 'about-prism-P'
  | 'about-prism-R'
  | 'about-prism-I'
  | 'about-prism-S'
  | 'about-prism-M'
  | 'about-activity-cro'
  | 'about-activity-genomics'
  | 'about-activity-writing'
  | 'about-activity-statistics'
  | 'about-activity-training'
  | 'about-activity-alliances'
  | 'about-activity-csr'
  | 'about-activity-quality';

interface ScientificVisualProps {
  variant: ScientificVisualVariant;
  className?: string;
}

export const ScientificVisual: React.FC<ScientificVisualProps> = ({ variant, className = 'w-full h-full' }) => {
  switch (variant) {
    case 'manuscript-dissemination':
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Peer-reviewed manuscript structure and citation impact schematic">
          <defs>
            <linearGradient id="ms-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#07192f" />
              <stop offset="100%" stopColor="#0e2c52" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#ms-bg)" />
          <g stroke="#1e3a5f" strokeWidth="0.7" opacity="0.55">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          {/* Left Manuscript Sheet */}
          <rect x="34" y="34" width="160" height="218" rx="8" fill="#0f2544" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="48" y="50" width="90" height="8" rx="2" fill="#e2e8f0" />
          <rect x="48" y="64" width="128" height="4" rx="2" fill="#38bdf8" opacity="0.7" />
          {/* Two-column journal lines */}
          {[82, 92, 102, 112, 122, 132].map((y) => (
            <g key={y}>
              <rect x="48" y={y} width="58" height="4" rx="1.5" fill="#94a3b8" opacity="0.55" />
              <rect x="116" y={y} width="62" height="4" rx="1.5" fill="#94a3b8" opacity="0.45" />
            </g>
          ))}
          {/* Embedded figure box in manuscript */}
          <rect x="48" y="148" width="130" height="62" rx="4" fill="#071526" stroke="#0ea5e9" strokeOpacity="0.4" />
          <polyline points="58,196 76,184 94,188 114,168 134,172 156,158 170,162" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <polyline points="58,198 80,192 106,182 132,179 168,170" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="48" y="220" width="84" height="4" rx="1.5" fill="#64748b" />
          <rect x="48" y="230" width="112" height="4" rx="1.5" fill="#64748b" opacity="0.6" />

          {/* Right Peer-Review & Citation Impact Card */}
          <rect x="214" y="46" width="152" height="92" rx="8" fill="#0b1f3a" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.2" />
          <text x="228" y="68" fill="#94a3b8" fontSize="9" fontFamily="monospace">ICMJE PEER REVIEW</text>
          <text x="228" y="90" fill="#f8fafc" fontSize="14" fontWeight="700" fontFamily="sans-serif">PRISMA · COPE</text>
          <rect x="228" y="102" width="124" height="6" rx="3" fill="#1e293b" />
          <rect x="228" y="102" width="114" height="6" rx="3" fill="#34d399" />
          <text x="228" y="124" fill="#6ee7b7" fontSize="9" fontFamily="monospace">REBUTTAL READY · 300 DPI</text>

          {/* Bottom-Right Citation Trajectory */}
          <rect x="214" y="152" width="152" height="100" rx="8" fill="#0b1f3a" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1.2" />
          <text x="228" y="172" fill="#94a3b8" fontSize="9" fontFamily="monospace">INDEXED DISSEMINATION</text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const heights = [20, 28, 36, 44, 52, 60];
            return (
              <rect
                key={i}
                x={230 + i * 20}
                y={238 - heights[i]}
                width="12"
                height={heights[i]}
                rx="2"
                fill={i >= 4 ? '#38bdf8' : '#1d4ed8'}
                opacity={0.7 + i * 0.05}
              />
            );
          })}
        </svg>
      );

    case 'academic-alliances':
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Global academic alliances and institutional consortia network">
          <defs>
            <linearGradient id="all-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#071b2e" />
              <stop offset="100%" stopColor="#0b2d3c" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#all-bg)" />
          {/* Concentric orbital rings */}
          <circle cx="200" cy="148" r="108" fill="none" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="200" cy="148" r="68" fill="none" stroke="#0ea5e9" strokeOpacity="0.35" strokeWidth="1" />
          {/* Connection spokes */}
          {[
            [92, 92],
            [308, 86],
            [322, 186],
            [274, 236],
            [116, 232],
            [78, 168],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <line x1="200" y1="148" x2={x} y2={y} stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.4" />
              <circle cx={x} cy={y} r="15" fill="#0d253f" stroke={idx % 2 === 0 ? '#38bdf8' : '#2dd4bf'} strokeWidth="1.5" />
              <circle cx={x} cy={y} r="4.5" fill={idx % 2 === 0 ? '#38bdf8' : '#2dd4bf'} />
            </g>
          ))}
          {/* Secondary consortium bridges */}
          <path d="M92,92 Q200,40 308,86" fill="none" stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M116,232 Q200,264 274,236" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1.2" />
          {/* Central M&M BioATLAS Hub */}
          <circle cx="200" cy="148" r="30" fill="#0b3b70" stroke="#7dd3fc" strokeWidth="2" />
          <text x="200" y="145" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">MoU HUB</text>
          <text x="200" y="159" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">28+ INST.</text>
          {/* Bottom legend strip */}
          <rect x="28" y="264" width="344" height="22" rx="4" fill="#061424" stroke="#1e3a5f" />
          <text x="42" y="278" fill="#cbd5e1" fontSize="9" fontFamily="monospace">DBT · ICMR · NIH · JOINT R&amp;D CONSORTIA · FDP</text>
        </svg>
      );

    case 'cro-docking':
      return (
        <svg viewBox="0 0 480 300" className={className} role="img" aria-label="Molecular docking active site grid and binding affinity energy profile">
          <rect width="480" height="300" fill="#060d18" />
          <g stroke="#1e293b" strokeWidth="0.8">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[40, 80, 120, 160, 200, 240, 280].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          {/* Binding pocket contour */}
          <path d="M56,148 C56,74 128,46 196,62 C248,74 268,118 256,166 C244,218 192,248 134,238 C82,228 56,196 56,148 Z" fill="#0c2340" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 3" />
          {/* Grid box */}
          <rect x="92" y="88" width="136" height="120" fill="none" stroke="#22d3ee" strokeOpacity="0.65" strokeWidth="1.2" />
          {/* Ligand scaffold */}
          <polygon points="146,126 174,112 200,128 200,158 174,174 146,158" fill="none" stroke="#f8fafc" strokeWidth="2.4" />
          <line x1="146" y1="126" x2="120" y2="114" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="200" y1="128" x2="224" y2="116" stroke="#34d399" strokeWidth="2.2" />
          <line x1="174" y1="174" x2="174" y2="198" stroke="#f59e0b" strokeWidth="2.2" />
          {/* H-bond dashed vectors */}
          <line x1="120" y1="114" x2="88" y2="96" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="224" y1="116" x2="246" y2="104" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="120" cy="114" r="5" fill="#38bdf8" />
          <circle cx="224" cy="116" r="5" fill="#34d399" />
          <circle cx="174" cy="198" r="5" fill="#f59e0b" />
          <text x="98" y="82" fill="#7dd3fc" fontSize="9" fontFamily="monospace">GRID 24×24×24 Å</text>

          {/* Right Panel: Affinity Bar Chart */}
          <rect x="288" y="34" width="166" height="228" rx="8" fill="#0b1526" stroke="#1e3a5f" />
          <text x="304" y="58" fill="#94a3b8" fontSize="9" fontFamily="monospace">DOCKING SCORE (kcal/mol)</text>
          {[
            { label: 'Pose 01', val: '-10.4', w: 126, col: '#22d3ee' },
            { label: 'Pose 02', val: '-9.6', w: 112, col: '#38bdf8' },
            { label: 'Pose 03', val: '-8.9', w: 98, col: '#60a5fa' },
            { label: 'Pose 04', val: '-8.2', w: 86, col: '#818cf8' },
            { label: 'Ref Lig', val: '-7.8', w: 78, col: '#64748b' },
          ].map((row, idx) => (
            <g key={row.label} transform={`translate(304, ${78 + idx * 34})`}>
              <text x="0" y="10" fill="#cbd5e1" fontSize="9" fontFamily="monospace">{row.label}</text>
              <text x="134" y="10" textAnchor="end" fill={row.col} fontSize="9" fontFamily="monospace">{row.val}</text>
              <rect x="0" y="15" width="134" height="7" rx="2" fill="#1e293b" />
              <rect x="0" y="15" width={row.w} height="7" rx="2" fill={row.col} />
            </g>
          ))}
        </svg>
      );

    case 'cro-md':
      return (
        <svg viewBox="0 0 480 300" className={className} role="img" aria-label="GROMACS molecular dynamics RMSD and binding free energy trajectory">
          <rect width="480" height="300" fill="#070c17" />
          <g stroke="#1e293b" strokeWidth="0.75">
            {[48, 96, 144, 192, 240].map((y) => (
              <line key={y} x1="48" y1={y} x2="444" y2={y} />
            ))}
            {[48, 127, 206, 285, 364, 444].map((x) => (
              <line key={x} x1={x} y1="36" x2={x} y2="240" />
            ))}
          </g>
          <text x="48" y="24" fill="#a78bfa" fontSize="10" fontFamily="monospace">EXPLICIT SOLVENT MD TRAJECTORY · RMSD (nm) vs TIME (ns)</text>
          {/* Backbone RMSD Curve */}
          <polyline
            points="48,224 72,196 96,174 120,162 144,154 168,158 192,148 216,152 240,146 264,150 288,144 312,147 336,143 360,146 384,144 408,147 444,145"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2.4"
          />
          {/* Ligand RMSD Curve */}
          <polyline
            points="48,232 72,216 96,204 120,198 144,192 168,195 192,190 216,192 240,189 264,191 288,188 312,190 336,189 360,191 384,188 408,190 444,189"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          {/* Equilibration highlight band */}
          <rect x="168" y="36" width="276" height="204" fill="#a78bfa" opacity="0.06" />
          <line x1="168" y1="36" x2="168" y2="240" stroke="#34d399" strokeDasharray="4 3" strokeWidth="1.2" />
          <text x="176" y="54" fill="#6ee7b7" fontSize="9" fontFamily="monospace">EQUILIBRATED ENSEMBLE (ΔG = -44.8 kJ/mol)</text>
          {/* X-axis ticks */}
          <text x="48" y="258" fill="#94a3b8" fontSize="9" fontFamily="monospace">0 ns</text>
          <text x="206" y="258" fill="#94a3b8" fontSize="9" fontFamily="monospace">200 ns</text>
          <text x="364" y="258" fill="#94a3b8" fontSize="9" fontFamily="monospace">400 ns</text>
          <text x="424" y="258" fill="#94a3b8" fontSize="9" fontFamily="monospace">500 ns</text>
          {/* Legend */}
          <rect x="48" y="270" width="12" height="3" fill="#a78bfa" />
          <text x="66" y="275" fill="#cbd5e1" fontSize="9" fontFamily="monospace">Protein Backbone</text>
          <rect x="180" y="270" width="12" height="3" fill="#22d3ee" />
          <text x="198" y="275" fill="#cbd5e1" fontSize="9" fontFamily="monospace">Bound Ligand Complex</text>
        </svg>
      );

    case 'cro-ngs':
      return (
        <svg viewBox="0 0 480 300" className={className} role="img" aria-label="NGS differential expression volcano plot and read alignment schematic">
          <rect width="480" height="300" fill="#061217" />
          {/* Left Volcano Plot */}
          <rect x="26" y="28" width="218" height="236" rx="8" fill="#091b22" stroke="#134e4a" />
          <text x="40" y="48" fill="#5eead4" fontSize="9" fontFamily="monospace">DESeq2 VOLCANO (-log10 padj)</text>
          <line x1="135" y1="60" x2="135" y2="246" stroke="#334155" strokeDasharray="3 3" />
          <line x1="40" y1="196" x2="230" y2="196" stroke="#334155" strokeDasharray="3 3" />
          {/* Downregulated dots */}
          {[
            [62, 92], [74, 114], [86, 134], [68, 146], [96, 152], [82, 168], [58, 122], [92, 118],
          ].map(([cx, cy], i) => (
            <circle key={`d-${i}`} cx={cx} cy={cy} r="3.2" fill="#38bdf8" />
          ))}
          {/* Upregulated dots */}
          {[
            [208, 84], [192, 102], [216, 116], [182, 128], [202, 140], [176, 156], [196, 164], [214, 150],
          ].map(([cx, cy], i) => (
            <circle key={`u-${i}`} cx={cx} cy={cy} r="3.2" fill="#34d399" />
          ))}
          {/* Neutral cluster */}
          {[
            [122, 212], [134, 224], [146, 216], [128, 232], [142, 228], [116, 226], [154, 222], [136, 206],
          ].map(([cx, cy], i) => (
            <circle key={`n-${i}`} cx={cx} cy={cy} r="2.6" fill="#64748b" />
          ))}
          {/* Right Pipeline Stages */}
          <rect x="260" y="28" width="194" height="236" rx="8" fill="#091b22" stroke="#134e4a" />
          <text x="274" y="48" fill="#94a3b8" fontSize="9" fontFamily="monospace">PIPELINE STAGES</text>
          {[
            { step: '01. FastQC & Trimming', stat: 'Q30 > 96%', col: '#38bdf8' },
            { step: '02. STAR Alignment', stat: '94.8% Mapped', col: '#2dd4bf' },
            { step: '03. DESeq2 / edgeR', stat: '1,420 DEGs', col: '#34d399' },
            { step: '04. KEGG & GO Terms', stat: 'FDR < 0.01', col: '#a78bfa' },
          ].map((s, idx) => (
            <g key={s.step} transform={`translate(274, ${66 + idx * 46})`}>
              <rect width="166" height="36" rx="6" fill="#0f2933" stroke={s.col} strokeOpacity="0.45" />
              <text x="10" y="16" fill="#f8fafc" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">{s.step}</text>
              <text x="10" y="29" fill={s.col} fontSize="8.5" fontFamily="monospace">{s.stat}</text>
            </g>
          ))}
        </svg>
      );

    case 'writing-manuscript':
      return (
        <svg viewBox="0 0 480 270" className={className} role="img" aria-label="ICMJE manuscript blueprint and peer-review revision workflow">
          <rect width="480" height="270" fill="#081224" />
          <g stroke="#1e293b" strokeWidth="0.7" opacity="0.6">
            {[60, 120, 180, 240, 300, 360, 420].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="270" />)}
            {[54, 108, 162, 216].map((y) => <line key={y} x1="0" y1={y} x2="480" y2={y} />)}
          </g>
          {/* Manuscript columns */}
          <rect x="34" y="26" width="214" height="218" rx="8" fill="#0f1e38" stroke="#3b82f6" strokeOpacity="0.5" />
          <text x="50" y="48" fill="#60a5fa" fontSize="9" fontFamily="monospace">ORIGINAL RESEARCH MANUSCRIPT</text>
          <rect x="50" y="58" width="164" height="7" rx="2" fill="#e2e8f0" />
          <rect x="50" y="70" width="120" height="4" rx="2" fill="#38bdf8" opacity="0.7" />
          {[88, 98, 108, 118].map((y) => (
            <g key={y}>
              <rect x="50" y={y} width="84" height="4" rx="1.5" fill="#94a3b8" opacity="0.55" />
              <rect x="144" y={y} width="88" height="4" rx="1.5" fill="#94a3b8" opacity="0.45" />
            </g>
          ))}
          <rect x="50" y="134" width="182" height="58" rx="5" fill="#071222" stroke="#2563eb" strokeOpacity="0.45" />
          <polyline points="62,180 94,166 126,170 158,150 190,156 220,144" fill="none" stroke="#60a5fa" strokeWidth="2.2" />
          <text x="50" y="210" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">FIGURES: 300–600 DPI VECTOR</text>
          <text x="50" y="226" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">ICMJE · COPE · STROBE COMPLIANT</text>

          {/* Right Journal Checklist */}
          <rect x="268" y="26" width="178" height="218" rx="8" fill="#0f1e38" stroke="#38bdf8" strokeOpacity="0.4" />
          <text x="284" y="48" fill="#7dd3fc" fontSize="9" fontFamily="monospace">SUBMISSION PIPELINE</text>
          {[
            '01. Journal Scope Audit',
            '02. Statistical Verification',
            '03. High-Res Figure Plates',
            '04. Cover Letter & Highlights',
            '05. Reviewer Rebuttal Matrix',
          ].map((item, idx) => (
            <g key={item} transform={`translate(284, ${64 + idx * 34})`}>
              <rect width="146" height="24" rx="4" fill="#172a4a" />
              <circle cx="12" cy="12" r="4" fill="#34d399" />
              <text x="22" y="15" fill="#e2e8f0" fontSize="8.5" fontFamily="sans-serif">{item}</text>
            </g>
          ))}
        </svg>
      );

    case 'writing-thesis':
      return (
        <svg viewBox="0 0 480 270" className={className} role="img" aria-label="PRISMA 2020 systematic review flow and doctoral dissertation blueprint">
          <rect width="480" height="270" fill="#110b22" />
          {/* PRISMA Flow Diagram */}
          <text x="34" y="34" fill="#c084fc" fontSize="9.5" fontFamily="monospace">PRISMA 2020 SYSTEMATIC REVIEW FLOW</text>
          {[
            { y: 48, label: 'Identification: PubMed · Scopus · WoS (n = 2,480)', col: '#a855f7' },
            { y: 100, label: 'Screening: Title & Abstract Deduplicated (n = 1,620)', col: '#818cf8' },
            { y: 152, label: 'Eligibility: Full-Text Quality Appraisal (n = 184)', col: '#38bdf8' },
            { y: 204, label: 'Included: Quantitative Meta-Analysis (n = 46)', col: '#34d399' },
          ].map((box, idx) => (
            <g key={box.label}>
              <rect x="34" y={box.y} width="268" height="36" rx="6" fill="#1a1233" stroke={box.col} strokeWidth="1.3" />
              <text x="46" y={box.y + 22} fill="#f1f5f9" fontSize="9.5" fontFamily="sans-serif">{box.label}</text>
              {idx < 3 && (
                <line x1="168" y1={box.y + 36} x2="168" y2={box.y + 52} stroke="#94a3b8" strokeWidth="1.4" />
              )}
            </g>
          ))}
          {/* Right Dissertation Architecture */}
          <rect x="322" y="48" width="126" height="192" rx="8" fill="#1a1233" stroke="#7e22ce" strokeOpacity="0.6" />
          <text x="334" y="68" fill="#d8b4fe" fontSize="8.5" fontFamily="monospace">THESIS CHAPTERS</text>
          {['Ch 1 · Introduction', 'Ch 2 · Lit Review', 'Ch 3 · Methodology', 'Ch 4 · Results & Stats', 'Ch 5 · Discussion', 'Viva Defense Deck'].map(
            (ch, idx) => (
              <g key={ch} transform={`translate(334, ${80 + idx * 25})`}>
                <rect width="102" height="19" rx="3" fill="#271c47" />
                <text x="8" y="13" fill="#e2e8f0" fontSize="8.5" fontFamily="sans-serif">{ch}</text>
              </g>
            )
          )}
        </svg>
      );

    case 'stats-survey':
      return (
        <svg viewBox="0 0 480 270" className={className} role="img" aria-label="Survey psychometric Likert distribution and Cronbach alpha reliability chart">
          <rect width="480" height="270" fill="#141008" />
          <text x="32" y="34" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">PSYCHOMETRIC LIKERT SCALING · CRONBACH α = 0.89</text>
          {[
            { q: 'Q1 · Efficacy', segs: [24, 46, 98, 128] },
            { q: 'Q2 · Reliability', segs: [18, 38, 108, 132] },
            { q: 'Q3 · Adoption', segs: [30, 52, 92, 122] },
            { q: 'Q4 · Compliance', segs: [14, 34, 102, 146] },
            { q: 'Q5 · Outcome', segs: [22, 40, 104, 130] },
          ].map((row, idx) => {
            const colors = ['#ef4444', '#f59e0b', '#38bdf8', '#10b981'];
            let xOffset = 128;
            return (
              <g key={row.q} transform={`translate(0, ${54 + idx * 36})`}>
                <text x="32" y="16" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">{row.q}</text>
                {row.segs.map((w, sIdx) => {
                  const x = xOffset;
                  xOffset += w;
                  return <rect key={sIdx} x={x} y="4" width={w - 2} height="18" rx="3" fill={colors[sIdx]} opacity="0.88" />;
                })}
              </g>
            );
          })}
          <rect x="32" y="236" width="416" height="20" rx="4" fill="#1f190d" stroke="#78350f" />
          <text x="44" y="249" fill="#fde68a" fontSize="8.5" fontFamily="monospace">MICE IMPUTATION · EFA / CFA LOADINGS &gt; 0.72 · CHI-SQUARE VALIDATED</text>
        </svg>
      );

    case 'stats-modeling':
      return (
        <svg viewBox="0 0 480 270" className={className} role="img" aria-label="Kaplan-Meier survival analysis and multivariate regression curves">
          <rect width="480" height="270" fill="#071222" />
          <g stroke="#1e293b" strokeWidth="0.75">
            {[46, 92, 138, 184, 224].map((y) => <line key={y} x1="48" y1={y} x2="264" y2={y} />)}
          </g>
          <text x="48" y="30" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">KAPLAN-MEIER SURVIVAL (p &lt; 0.001)</text>
          {/* Step curves */}
          <polyline points="48,54 96,54 96,76 144,76 144,96 196,96 196,112 260,112" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
          <polyline points="48,54 84,54 84,96 128,96 128,142 178,142 178,176 260,176" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="48" y="244" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">0M        12M       24M       36M</text>

          {/* Right Forest / ANOVA Box Plot */}
          <rect x="286" y="34" width="166" height="206" rx="8" fill="#0d1b33" stroke="#1e3a5f" />
          <text x="300" y="54" fill="#94a3b8" fontSize="9" fontFamily="monospace">COX HAZARD RATIO (95% CI)</text>
          <line x1="368" y1="68" x2="368" y2="218" stroke="#475569" strokeDasharray="3 3" />
          {[
            { name: 'Cohort A', x1: 318, x2: 356, mid: 336, col: '#34d399' },
            { name: 'Cohort B', x1: 330, x2: 374, mid: 352, col: '#38bdf8' },
            { name: 'Biomarker', x1: 306, x2: 344, mid: 325, col: '#22d3ee' },
            { name: 'Control', x1: 358, x2: 410, mid: 384, col: '#f59e0b' },
          ].map((r, idx) => (
            <g key={r.name} transform={`translate(0, ${84 + idx * 34})`}>
              <text x="300" y="4" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">{r.name}</text>
              <line x1={r.x1} y1="14" x2={r.x2} y2="14" stroke={r.col} strokeWidth="2" />
              <rect x={r.mid - 4} y="10" width="8" height="8" rx="1.5" fill={r.col} />
            </g>
          ))}
        </svg>
      );

    case 'research-biophysics':
      return (
        <svg viewBox="0 0 480 280" className={className} role="img" aria-label="Free energy landscape and allosteric conformational ensemble schematic">
          <rect width="480" height="280" fill="#081122" />
          <g stroke="#1e293b" strokeWidth="0.7">
            {[40, 80, 120, 160, 200, 240].map((y) => <line key={y} x1="32" y1={y} x2="448" y2={y} />)}
          </g>
          <text x="36" y="28" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">FREE ENERGY LANDSCAPE (PCA PC1 vs PC2 · MM-PBSA)</text>
          {/* Free energy contour basins */}
          <ellipse cx="164" cy="144" rx="94" ry="70" fill="#0c284a" stroke="#38bdf8" strokeOpacity="0.4" />
          <ellipse cx="164" cy="144" rx="64" ry="46" fill="#0e3a66" stroke="#38bdf8" strokeOpacity="0.65" />
          <ellipse cx="164" cy="144" rx="34" ry="24" fill="#0284c7" stroke="#7dd3fc" />
          <ellipse cx="326" cy="136" rx="76" ry="56" fill="#122344" stroke="#818cf8" strokeOpacity="0.45" />
          <ellipse cx="326" cy="136" rx="44" ry="30" fill="#1e3a8a" stroke="#a78bfa" strokeOpacity="0.7" />
          <ellipse cx="326" cy="136" rx="18" ry="12" fill="#6366f1" stroke="#c4b5fd" />
          {/* Transition saddle path */}
          <path d="M164,144 Q244,96 326,136" fill="none" stroke="#34d399" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="164" cy="144" r="5" fill="#f8fafc" />
          <circle cx="326" cy="136" r="5" fill="#f8fafc" />
          <text x="114" y="238" fill="#7dd3fc" fontSize="9" fontFamily="monospace">NATIVE MINIMUM (-48.2 kcal/mol)</text>
          <text x="274" y="218" fill="#c4b5fd" fontSize="9" fontFamily="monospace">ALLOSTERIC STATE</text>
        </svg>
      );

    case 'research-biostatistics':
      return (
        <svg viewBox="0 0 480 280" className={className} role="img" aria-label="Statistical power curve and multivariable clinical hazard analysis">
          <rect width="480" height="280" fill="#0b1322" />
          <g stroke="#1e293b" strokeWidth="0.75">
            {[50, 96, 142, 188, 234].map((y) => <line key={y} x1="48" y1={y} x2="436" y2={y} />)}
            {[48, 145, 242, 339, 436].map((x) => <line key={x} x1={x} y1="42" x2={x} y2="234" />)}
          </g>
          <text x="48" y="28" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">G*POWER SAMPLE SIZE &amp; MULTIVARIABLE ROC VALIDATION</text>
          {/* Power curves */}
          <path d="M48,234 Q118,84 242,64 T436,54" fill="none" stroke="#34d399" strokeWidth="2.5" />
          <path d="M48,234 Q158,128 282,92 T436,70" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M48,234 Q202,164 328,126 T436,102" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="48" y1="88" x2="436" y2="88" stroke="#f43f5e" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x="298" y="82" fill="#fda4af" fontSize="8.5" fontFamily="monospace">POWER THRESHOLD (1 - β = 0.80)</text>
          <text x="48" y="256" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">AUC = 0.91 · α = 0.05 · BONFERRONI ADJUSTED</text>
        </svg>
      );

    case 'about-prism-P':
    case 'about-prism-R':
    case 'about-prism-I':
    case 'about-prism-S':
    case 'about-prism-M': {
      const config = {
        'about-prism-P': { accent: '#2563eb', soft: '#eff6ff', tag: '0.1 Å RESOLUTION', label: 'Atomistic Coordinate Grid' },
        'about-prism-R': { accent: '#0d9488', soft: '#f0fdfa', tag: 'SHA-256 PIPELINES', label: 'Versioned DAG Execution' },
        'about-prism-I': { accent: '#4338ca', soft: '#eef2ff', tag: '100% NDA & IP', label: 'Encrypted Audit Vault' },
        'about-prism-S': { accent: '#d97706', soft: '#fffbeb', tag: 'PEER BENCHMARK', label: 'Convergence Error Bounds' },
        'about-prism-M': { accent: '#0891b2', soft: '#ecfeff', tag: '1-ON-1 COHORTS', label: 'Scholar Mentorship Tree' },
      }[variant];
      return (
        <svg viewBox="0 0 280 140" className={className} role="img" aria-label={config.label}>
          <rect width="280" height="140" fill={config.soft} />
          <g stroke={config.accent} strokeOpacity="0.14" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="140" />)}
            {[35, 70, 105].map((y) => <line key={y} x1="0" y1={y} x2="280" y2={y} />)}
          </g>
          {variant === 'about-prism-P' && (
            <g stroke={config.accent} fill="none" strokeWidth="1.8">
              <polygon points="114,44 140,30 166,44 166,74 140,88 114,74" />
              <circle cx="140" cy="59" r="9" fill={config.accent} fillOpacity="0.18" />
              <line x1="90" y1="59" x2="114" y2="59" strokeDasharray="3 2" />
              <line x1="166" y1="59" x2="190" y2="59" strokeDasharray="3 2" />
            </g>
          )}
          {variant === 'about-prism-R' && (
            <g stroke={config.accent} fill="none" strokeWidth="1.8">
              <rect x="44" y="46" width="42" height="24" rx="5" fill="#fff" />
              <rect x="119" y="46" width="42" height="24" rx="5" fill="#fff" />
              <rect x="194" y="46" width="42" height="24" rx="5" fill={config.accent} fillOpacity="0.16" />
              <line x1="86" y1="58" x2="119" y2="58" />
              <line x1="161" y1="58" x2="194" y2="58" />
            </g>
          )}
          {variant === 'about-prism-I' && (
            <g stroke={config.accent} fill="none" strokeWidth="1.8">
              <path d="M140,26 L174,38 L174,64 C174,82 158,94 140,100 C122,94 106,82 106,64 L106,38 Z" fill="#fff" />
              <polyline points="128,62 137,71 154,52" strokeWidth="2.2" />
            </g>
          )}
          {variant === 'about-prism-S' && (
            <g stroke={config.accent} fill="none" strokeWidth="1.8">
              <polyline points="42,92 84,74 126,78 168,52 210,56 242,40" strokeWidth="2.2" />
              {[84, 126, 168, 210].map((x, idx) => {
                const ys = [74, 78, 52, 56];
                return (
                  <g key={x}>
                    <line x1={x} y1={ys[idx] - 12} x2={x} y2={ys[idx] + 12} strokeOpacity="0.55" />
                    <circle cx={x} cy={ys[idx]} r="3.5" fill={config.accent} />
                  </g>
                );
              })}
            </g>
          )}
          {variant === 'about-prism-M' && (
            <g stroke={config.accent} fill="none" strokeWidth="1.8">
              <circle cx="140" cy="40" r="11" fill="#fff" />
              <circle cx="88" cy="84" r="9" fill="#fff" />
              <circle cx="140" cy="88" r="9" fill="#fff" />
              <circle cx="192" cy="84" r="9" fill="#fff" />
              <line x1="132" y1="49" x2="94" y2="76" />
              <line x1="140" y1="51" x2="140" y2="79" />
              <line x1="148" y1="49" x2="186" y2="76" />
            </g>
          )}
          <text x="140" y="124" textAnchor="middle" fill={config.accent} fontSize="9" fontWeight="700" fontFamily="monospace">
            {config.tag}
          </text>
        </svg>
      );
    }

    default: {
      const activityMeta: Record<string, { bg: string; accent: string; badge: string; metric: string; nodes: number[] }> = {
        'about-activity-cro': { bg: '#081b33', accent: '#38bdf8', badge: 'IN SILICO CRO · VINA · GROMACS', metric: '150K+ LIGANDS', nodes: [72, 48, 86, 40, 62] },
        'about-activity-genomics': { bg: '#07222b', accent: '#2dd4bf', badge: 'MULTI-OMICS · RNA-SEQ · GATK', metric: '99.8% QC ALIGN', nodes: [56, 84, 44, 78, 66] },
        'about-activity-writing': { bg: '#101833', accent: '#818cf8', badge: 'ICMJE · PRISMA · PEER REVIEW', metric: 'IF 3.5 – 14.2', nodes: [68, 60, 74, 52, 82] },
        'about-activity-statistics': { bg: '#1e1608', accent: '#fbbf24', badge: 'G*POWER · ANOVA · COX MODELS', metric: '300+ STUDIES', nodes: [44, 66, 58, 84, 76] },
        'about-activity-training': { bg: '#07231b', accent: '#34d399', badge: 'CLOUD LINUX · 1M / 3M / 6M', metric: '1,200+ ALUMNI', nodes: [52, 64, 72, 80, 88] },
        'about-activity-alliances': { bg: '#092229', accent: '#22d3ee', badge: 'UNIVERSITY MoUs · GRANTS · FDP', metric: '28+ INSTITUTES', nodes: [76, 54, 68, 72, 58] },
        'about-activity-csr': { bg: '#230d19', accent: '#fb7185', badge: 'WOMEN IN STEM · OPEN SCIENCE', metric: '2,500+ SCHOLARS', nodes: [62, 74, 58, 78, 84] },
        'about-activity-quality': { bg: '#0b1c26', accent: '#67e8f9', badge: 'GLP BENCHMARKS · FAIR · NDA', metric: '100% IP TRANSFER', nodes: [80, 76, 82, 78, 86] },
      };
      const meta = activityMeta[variant] || activityMeta['about-activity-cro'];
      return (
        <svg viewBox="0 0 480 180" className={className} role="img" aria-label={meta.badge}>
          <rect width="480" height="180" fill={meta.bg} />
          <g stroke={meta.accent} strokeOpacity="0.14" strokeWidth="1">
            {[48, 96, 144, 192, 240, 288, 336, 384, 432].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="180" />)}
            {[45, 90, 135].map((y) => <line key={y} x1="0" y1={y} x2="480" y2={y} />)}
          </g>
          {/* Telemetry curve across banner */}
          <polyline
            points={meta.nodes.map((n, idx) => `${44 + idx * 96},${146 - n}`).join(' ')}
            fill="none"
            stroke={meta.accent}
            strokeWidth="2.4"
          />
          {meta.nodes.map((n, idx) => (
            <g key={idx}>
              <circle cx={44 + idx * 96} cy={146 - n} r="5.5" fill={meta.bg} stroke={meta.accent} strokeWidth="2" />
              <circle cx={44 + idx * 96} cy={146 - n} r="2" fill={meta.accent} />
            </g>
          ))}
          <text x="28" y="30" fill={meta.accent} fontSize="10" fontWeight="700" fontFamily="monospace">{meta.badge}</text>
          <text x="452" y="30" textAnchor="end" fill="#e2e8f0" fontSize="10" fontWeight="700" fontFamily="monospace">{meta.metric}</text>
        </svg>
      );
    }
  }
};
