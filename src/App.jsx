import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import WebGLBackground from './components/WebGLBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EngineeringDNAShowcase from './components/EngineeringDNAShowcase';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import {
  ClickSparks,
  CommandPalette,
  MatrixRain,
  Preloader,
} from './components/Effects';
import { MARQUEE_ITEMS, PROFILE } from './data/resumeData';

export default function App() {
  const [accent, setAccent] = useState('cyan');
  const [warp, setWarp] = useState(false);
  const [matrix, setMatrix] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollPct(Math.min(100, Math.max(0, pct)));

      const sections = [
        'hero',
        'dna',
        'experience',
        'projects',
        'skills',
        'achievements',
        'contact',
      ];
      let current = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 240) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  }, []);

  const handleCopy = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label || 'Copied to clipboard');
      } catch {
        showToast(text);
      }
    },
    [showToast]
  );

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const toggleWarp = useCallback(() => {
    setWarp((prev) => {
      const next = !prev;
      showToast(next ? '3D Hyperspace Warp Drive Engaged' : 'Hyperspace Warp Disengaged');
      return next;
    });
  }, [showToast]);

  const toggleMatrix = useCallback(() => {
    setMatrix((prev) => {
      const next = !prev;
      showToast(next ? 'Matrix Neural Rain Activated' : 'Matrix Neural Rain OFF');
      return next;
    });
  }, [showToast]);

  return (
    <>
      <Preloader />
      <WebGLBackground warp={warp} accent={accent} />
      <MatrixRain active={matrix} />
      <ClickSparks />

      <div className="aurora-layer" aria-hidden="true">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>
      <div className="cyber-grid-overlay" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <CustomCursor enabled />

      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <Navbar
        activeSection={activeSection}
        accent={accent}
        warp={warp}
        matrix={matrix}
        onToggleWarp={toggleWarp}
        onToggleMatrix={toggleMatrix}
        onChangeAccent={(next) => {
          setAccent(next);
          showToast(`Theme accent switched to ${next.toUpperCase()}`);
        }}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main className="app-shell">
        <Hero onCopy={handleCopy} />

        {/* Single-Track Infinite Marquee */}
        <div className="marquee-band" aria-label="Highlights Ticker">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`fwd-${item}-${idx}`} className="marquee-item">
                <span className="marquee-dot" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Engineering DNA Harmonic Holo-Deck */}
        <EngineeringDNAShowcase />

        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection onCopy={handleCopy} />

        <footer
          style={{
            borderTop: '1px solid rgba(148,163,184,0.12)',
            padding: '30px 0 42px',
            background: 'rgba(4,6,14,0.85)',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#64748b',
            }}
          >
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · NIT Patna · Built with React + Three.js WebGL
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="icon-pill-btn"
            >
              <ArrowUp size={13} />
              <span>Back to Top</span>
            </button>
          </div>
        </footer>
      </main>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={handleNavigate}
        onCopy={handleCopy}
        warp={warp}
        onToggleWarp={toggleWarp}
        matrix={matrix}
        onToggleMatrix={toggleMatrix}
        contact={PROFILE.contact}
      />

      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: '26px',
            right: '26px',
            zIndex: 300,
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            padding: '11px 16px',
            borderRadius: '14px',
            background: 'rgba(8, 13, 27, 0.94)',
            border: '1px solid rgba(34, 211, 238, 0.45)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
          }}
        >
          <CheckCircle2 size={16} color="#34d399" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
