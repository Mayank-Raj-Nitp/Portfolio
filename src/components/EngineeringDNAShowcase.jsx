import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BrainCircuit, Cpu, Flame } from 'lucide-react';
import { HoloCard, Reveal } from './Effects';

const LENSES = [
  {
    id: 'ai',
    code: '01',
    tab: 'AI & Deep Learning',
    title: 'Production ML & Neural Time-Series',
    color: '#22d3ee',
    secondary: '#a855f7',
    freq: 3,
    amp: 34,
    target: 'projects',
    icon: BrainCircuit,
    summary:
      'Engineered an XGBoost content-based recommender prototype for cold-start ranking at Brevton Infotech (12,000+ interaction pairs) and an LSTM Solar GHI forecasting pipeline achieving 85% directional accuracy.',
    badges: [
      'XGBoost Cold-Start Ranking',
      'LSTM 85% Accuracy (Grade A+)',
      'NPTEL DL IIT Ropar Top 5%',
      'DeepLearning.AI & Stanford',
    ],
  },
  {
    id: 'systems',
    code: '02',
    tab: 'C++ & Systems',
    title: 'Discrete-Event Engines & Algorithms',
    color: '#a855f7',
    secondary: '#22d3ee',
    freq: 5,
    amp: 42,
    target: 'achievements',
    icon: Cpu,
    summary:
      'Built a modular C++ CPU scheduling simulator modeling hardware context-switch latency, race conditions, and dynamic aging across 5 OS policies—backed by 450+ DSA solutions and a 1758 LeetCode rating.',
    badges: [
      'LeetCode 1758 (Top 10.3%)',
      '450+ DSA · 50+ SQL Solved',
      'C++ Discrete-Event Engine',
      'FCFS / SJF / SRTF / RR / Aging',
    ],
  },
  {
    id: 'leadership',
    code: '03',
    tab: 'NIT Patna & Impact',
    title: 'Mechanical Engineering Meets Software',
    color: '#34d399',
    secondary: '#fbbf24',
    freq: 2,
    amp: 28,
    target: 'experience',
    icon: Flame,
    summary:
      'Pursuing B.Tech. in Mechanical Engineering at NIT Patna (8.25 CGPA) with an FTE offer as an Advanced Technology Engineer at Accenture and a paid internship offer at IISc Bangalore starting Jan 5, 2027; led a team to qualify for SIH 2025 and serves as PR Lead at ISIE NITP-SRA.',
    badges: [
      'Accenture FTE · Adv. Tech Engineer',
      'IISc Bangalore · Paid Intern (Jan 5, 2027)',
      'NIT Patna ’27 · 8.25 CGPA',
      'SIH 2025 Qualifier Team Lead',
      'PR Lead · ISIE NITP-SRA',
      'NPTEL Python 90% Elite+Gold',
    ],
  },
];

export default function EngineeringDNAShowcase() {
  const [activeId, setActiveId] = useState('ai');
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  const activeLens = LENSES.find((l) => l.id === activeId) || LENSES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.parentElement.clientWidth;
      const h = 210;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let phase = 0;
    let frameId;

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      phase += 0.032;

      ctx.clearRect(0, 0, w, h);

      // Draw 3 harmonic interfering neural waves
      const layers = [
        { mult: 1, alpha: 0.9, width: 2.6, color: activeLens.color },
        { mult: 1.45, alpha: 0.48, width: 1.8, color: activeLens.secondary },
        { mult: 0.65, alpha: 0.28, width: 1.2, color: '#f8fafc' },
      ];

      const mouseInfluence = (pointerRef.current.y - 0.5) * 28;
      const freqShift = 0.85 + pointerRef.current.x * 0.55;

      layers.forEach((layer, lIdx) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const y =
            h / 2 +
            Math.sin(norm * Math.PI * activeLens.freq * freqShift + phase * layer.mult + lIdx) *
              (activeLens.amp + mouseInfluence) *
              env +
            Math.cos(norm * Math.PI * 2.5 - phase * 0.8) * 10 * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer.color;
        ctx.globalAlpha = layer.alpha;
        ctx.lineWidth = layer.width;
        ctx.shadowColor = layer.color;
        ctx.shadowBlur = lIdx === 0 ? 16 : 0;
        ctx.stroke();
      });
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [activeLens]);

  return (
    <section id="dna" className="section" style={{ paddingTop: '44px', paddingBottom: '44px' }}>
      <div className="container">
        <Reveal>
          <div className="border-beam-wrap">
            <HoloCard className="border-beam-inner" tiltStrength={3} style={{ padding: '26px' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      color: activeLens.color,
                    }}
                  >
                    INTERACTIVE ENGINEERING DNA // HOLO-DECK
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)',
                      fontWeight: 700,
                      marginTop: '4px',
                    }}
                  >
                    {activeLens.title}
                  </h2>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {LENSES.map((lens) => {
                    const Icon = lens.icon;
                    const isActive = lens.id === activeId;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setActiveId(lens.id)}
                        className="icon-pill-btn"
                        style={{
                          padding: '8px 14px',
                          borderColor: isActive ? lens.color : 'rgba(148,163,184,0.2)',
                          background: isActive ? `${lens.color}1c` : 'rgba(15,23,42,0.72)',
                          color: isActive ? '#ffffff' : '#94a3b8',
                          boxShadow: isActive ? `0 0 20px ${lens.color}30` : 'none',
                        }}
                      >
                        <Icon size={14} color={isActive ? lens.color : '#94a3b8'} />
                        <span>
                          {lens.code} · {lens.tab}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '22px',
                  alignItems: 'center',
                }}
              >
                {/* Live Harmonic Wave Canvas */}
                <div
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    pointerRef.current = {
                      x: (e.clientX - rect.left) / rect.width,
                      y: (e.clientY - rect.top) / rect.height,
                    };
                  }}
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    background: 'rgba(4, 7, 16, 0.85)',
                    border: `1px solid ${activeLens.color}40`,
                    overflow: 'hidden',
                    padding: '6px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '14px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: '#64748b',
                      pointerEvents: 'none',
                    }}
                  >
                    MOVE POINTER TO MODULATE HARMONIC WAVEFORM
                  </div>
                  <canvas ref={canvasRef} style={{ display: 'block' }} />
                </div>

                {/* Lens Details */}
                <div>
                  <p style={{ color: '#cbd5e1', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    {activeLens.summary}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      margin: '16px 0 18px',
                    }}
                  >
                    {activeLens.badges.map((b) => (
                      <span
                        key={b}
                        style={{
                          padding: '5px 11px',
                          borderRadius: '9px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.73rem',
                          background: `${activeLens.color}14`,
                          border: `1px solid ${activeLens.color}3d`,
                          color: '#f8fafc',
                        }}
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`#${activeLens.target}`}
                    className="btn-cyber-ghost"
                    style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                  >
                    <span>Inspect Proof</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </HoloCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
