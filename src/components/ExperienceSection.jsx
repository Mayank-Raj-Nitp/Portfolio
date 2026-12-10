import { useEffect, useRef, useState } from 'react';
import { Briefcase, GraduationCap, Sparkles, Users } from 'lucide-react';
import { EDUCATION, EXPERIENCE, LEADERSHIP } from '../data/resumeData';
import { HoloCard, Reveal } from './Effects';

export default function ExperienceSection() {
  const spineRef = useRef(null);
  const [laserPct, setLaserPct] = useState(18);

  useEffect(() => {
    const updateLaser = () => {
      const el = spineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.62;
      const raw = ((viewMid - rect.top) / Math.max(rect.height, 1)) * 100;
      setLaserPct(Math.max(10, Math.min(100, raw)));
    };
    window.addEventListener('scroll', updateLaser, { passive: true });
    updateLaser();
    return () => window.removeEventListener('scroll', updateLaser);
  }, []);

  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-kicker">
              <Briefcase size={13} />
              <span>Career &amp; Academic Trajectory</span>
            </div>
            <h2 className="section-title">
              Experience &amp; <span className="gradient-text">Education</span>
            </h2>
            <p className="section-subtitle">
              From production-grade XGBoost recommender prototyping at Brevton Infotech to Mechanical Engineering &amp; technical leadership at NIT Patna.
            </p>
          </div>
        </Reveal>

        <div className="timeline-grid">
          {/* Left: Experience & Leadership */}
          <div ref={spineRef} className="timeline-spine">
            <div
              className="timeline-laser-progress"
              style={{ height: `calc(${laserPct}% - 16px)` }}
              aria-hidden="true"
            />
            {EXPERIENCE.map((exp) => (
              <Reveal key={exp.id}>
                <div className="timeline-node">
                  <HoloCard style={{ padding: '26px' }}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '12px',
                      }}
                    >
                      <span className="tech-pill">{exp.badge}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                          color: '#94a3b8',
                        }}
                      >
                        {exp.period} · {exp.mode}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.35rem',
                        fontWeight: 700,
                      }}
                    >
                      {exp.role}{' '}
                      <span style={{ color: 'var(--cyan)' }}>@ {exp.organization}</span>
                    </h3>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                        margin: '14px 0',
                      }}
                    >
                      {exp.metrics.map((m) => (
                        <span key={m} className="tech-pill violet">
                          {m}
                        </span>
                      ))}
                    </div>

                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gap: '10px',
                        color: '#cbd5e1',
                        fontSize: '0.94rem',
                      }}
                    >
                      {exp.highlights.map((item, i) => (
                        <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                          <Sparkles
                            size={15}
                            color="#22d3ee"
                            style={{ flexShrink: 0, marginTop: '4px' }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </HoloCard>
                </div>
              </Reveal>
            ))}

            {LEADERSHIP.map((pos) => (
              <Reveal key={pos.organization} delay={120}>
                <div className="timeline-node">
                  <HoloCard style={{ padding: '24px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '10px',
                      }}
                    >
                      <span className="tech-pill emerald">Position of Responsibility</span>
                      <Users size={16} color="#34d399" />
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                      }}
                    >
                      {pos.role}{' '}
                      <span style={{ color: '#34d399' }}>· {pos.organization}</span>
                    </h3>
                    <p style={{ marginTop: '8px', color: '#cbd5e1', fontSize: '0.92rem' }}>
                      {pos.description}
                    </p>
                  </HoloCard>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right: Education Milestones */}
          <div style={{ display: 'grid', gap: '18px' }}>
            <Reveal delay={80}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  color: '#c084fc',
                  marginBottom: '4px',
                }}
              >
                <GraduationCap size={17} />
                <span>ACADEMIC CREDENTIALS</span>
              </div>
            </Reveal>

            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.degree} delay={100 + idx * 80}>
                <HoloCard style={{ padding: '22px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <span className="tech-pill violet">{edu.tag}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#94a3b8',
                      }}
                    >
                      {edu.year}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.12rem',
                      fontWeight: 700,
                      color: '#f8fafc',
                    }}
                  >
                    {edu.degree}
                  </h4>
                  <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '4px' }}>
                    {edu.institute}
                  </div>
                  <div
                    style={{
                      marginTop: '12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '5px 12px',
                      borderRadius: '9px',
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.28)',
                      color: '#6ee7b7',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    Score: {edu.score}
                  </div>
                </HoloCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
