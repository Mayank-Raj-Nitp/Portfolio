import { useRef } from 'react';
import {
  ArrowDownRight,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/resumeData';
import { CountUp, Magnetic, ScrambleText } from './Effects';

export default function Hero({ onCopy }) {
  const portraitRef = useRef(null);

  const handlePortraitMove = (e) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.transform = `perspective(1100px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
  };

  const handlePortraitLeave = () => {
    if (portraitRef.current) {
      portraitRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    }
  };

  const accentMap = {
    cyan: '#22d3ee',
    violet: '#c084fc',
    emerald: '#34d399',
    amber: '#fbbf24',
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column */}
          <div>
            <div className="status-pill">
              <span className="pulse-dot" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero-title">
              Building <span className="gradient-text">Intelligent ML</span> &amp;{' '}
              <span style={{ color: '#e2e8f0' }}>High-Speed Systems</span>
            </h1>

            <div className="hero-role-bar">
              <Terminal size={17} />
              <ScrambleText phrases={PROFILE.headlineRoles} />
            </div>

            <p className="hero-bio">{PROFILE.bio}</p>

            <div className="hero-cta-row">
              <Magnetic>
                <a href="#projects" className="btn-cyber-primary">
                  <Cpu size={17} />
                  <span>Explore Interactive Labs</span>
                  <ArrowDownRight size={17} />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-ghost"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-ghost"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.contact.email, 'Email copied to clipboard')}
                  className="btn-cyber-ghost"
                >
                  <Mail size={17} />
                  <span>Copy Email</span>
                </button>
              </Magnetic>
            </div>

            <div className="hero-metrics-grid">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="metric-chip">
                  <div className="metric-value" style={{ color: accentMap[m.accent] }}>
                    <CountUp target={m.value} suffix={m.suffix} />
                  </div>
                  <div className="metric-label">{m.label}</div>
                  <div className="metric-sub">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Holographic 3D Portrait Rig */}
          <div className="portrait-stage">
            <div className="orbit-ring orbit-ring-1" aria-hidden="true">
              <span className="orbit-node" />
            </div>
            <div className="orbit-ring orbit-ring-2" aria-hidden="true">
              <span
                className="orbit-node"
                style={{ background: '#a855f7', boxShadow: '0 0 16px #a855f7' }}
              />
            </div>

            <div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="portrait-card"
            >
              <div className="floating-badge floating-badge-top">
                <Sparkles size={14} color="#22d3ee" />
                <span>NIT Patna · B.Tech ’27</span>
              </div>

              <div className="floating-badge floating-badge-bottom">
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#a855f7',
                    boxShadow: '0 0 10px #a855f7',
                  }}
                />
                <span>XGBoost · LSTM · C++</span>
              </div>

              <div className="portrait-frame">
                <img
                  src={PROFILE.photo}
                  alt="Mayank Raj — AI/ML & Systems Portfolio Portrait"
                  className="portrait-img"
                />
                <div className="portrait-holo-sheen" />
                <div className="portrait-scanline" />
              </div>

              <div className="portrait-hud-footer">
                <div>
                  <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.88rem' }}>
                    MAYANK RAJ
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.7rem' }}>
                    {PROFILE.subtitle}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#34d399', fontWeight: 600 }}>CGPA 8.25</div>
                  <div style={{ color: '#22d3ee', fontSize: '0.7rem' }}>SIH ’25 QUALIFIER</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
