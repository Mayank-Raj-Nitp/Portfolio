import { Activity, Award, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/resumeData';
import { HoloCard, Reveal } from './Effects';

const ACCENTS = {
  cyan: '#22d3ee',
  violet: '#c084fc',
  emerald: '#34d399',
  amber: '#fbbf24',
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-kicker">
              <Trophy size={13} />
              <span>Milestones &amp; Honors</span>
            </div>
            <h2 className="section-title">
              Achievements &amp; <span className="gradient-text">Certifications</span>
            </h2>
            <p className="section-subtitle">
              Competitive programming rankings, national hackathon qualification, and top-percentile certifications from IIT Ropar, NPTEL, and Stanford / DeepLearning.AI.
            </p>
          </div>
        </Reveal>

        {/* Competitive Coding Live Telemetry Banner */}
        <Reveal delay={40}>
          <HoloCard
            style={{
              padding: '22px 26px',
              marginBottom: '24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '22px',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#c084fc',
                  marginBottom: '8px',
                }}
              >
                <Activity size={14} />
                <span>COMPETITIVE PROGRAMMING HUD</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.42rem',
                  fontWeight: 700,
                }}
              >
                LeetCode <span style={{ color: '#22d3ee' }}>1758</span> · Top{' '}
                <span style={{ color: '#34d399' }}>10.3%</span> Globally
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>
                Backed by 450+ DSA problems solved across LeetCode &amp; GeeksforGeeks and 50+ SQL problems on LeetCode.
              </p>
            </div>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: '14px',
                background: 'rgba(4, 7, 16, 0.85)',
                border: '1px solid rgba(148,163,184,0.16)',
              }}
            >
              <svg viewBox="0 0 320 74" style={{ width: '100%', height: '72px', overflow: 'visible' }}>
                <defs>
                  <linearGradient id="lcGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                  <linearGradient id="lcFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,68 28,60 65,55 102,44 140,47 182,32 222,28 265,16 310,10 310,68"
                  fill="url(#lcFill)"
                />
                <polyline
                  fill="none"
                  stroke="url(#lcGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="0,68 28,60 65,55 102,44 140,47 182,32 222,28 265,16 310,10"
                />
                <circle cx="310" cy="10" r="4.5" fill="#34d399" />
              </svg>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: '#64748b',
                }}
              >
                <span>DSA: 450+ SOLVED</span>
                <span style={{ color: '#34d399' }}>PEAK RATING: 1758</span>
              </div>
            </div>
          </HoloCard>
        </Reveal>

        {/* Achievements Bento */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '22px',
            marginBottom: '28px',
          }}
        >
          {ACHIEVEMENTS.map((ach, idx) => {
            const color = ACCENTS[ach.accent] || '#22d3ee';
            return (
              <Reveal key={ach.title} delay={idx * 90}>
                <HoloCard style={{ padding: '26px', height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '14px',
                    }}
                  >
                    <span className={`tech-pill ${ach.accent === 'cyan' ? '' : ach.accent}`}>
                      {ach.tag}
                    </span>
                    <Trophy size={18} color={color} />
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.35rem',
                      fontWeight: 700,
                      color,
                      lineHeight: 1.05,
                    }}
                  >
                    {ach.metric}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      marginTop: '8px',
                      color: '#f8fafc',
                    }}
                  >
                    {ach.title}
                  </h3>
                  <p style={{ marginTop: '8px', color: '#cbd5e1', fontSize: '0.92rem' }}>
                    {ach.description}
                  </p>
                </HoloCard>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications Vault */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {CERTIFICATIONS.map((cert, idx) => {
            const color = ACCENTS[cert.accent] || '#22d3ee';
            return (
              <Reveal key={cert.title} delay={120 + idx * 80}>
                <HoloCard style={{ padding: '24px', height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '12px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                        color,
                      }}
                    >
                      <Award size={15} />
                      {cert.highlight}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: '#64748b',
                      }}
                    >
                      {cert.year}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: '#f8fafc',
                    }}
                  >
                    {cert.title}
                  </h4>
                  <p
                    style={{
                      marginTop: '8px',
                      color: '#94a3b8',
                      fontSize: '0.9rem',
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <ShieldCheck
                      size={16}
                      color={color}
                      style={{ flexShrink: 0, marginTop: '3px' }}
                    />
                    <span>{cert.detail}</span>
                  </p>
                </HoloCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
