import { Binary, Command, Rocket } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'dna', label: 'DNA' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

const ACCENTS = [
  { id: 'cyan', color: '#22d3ee', label: 'Cyber Cyan' },
  { id: 'violet', color: '#c084fc', label: 'Hyper Violet' },
  { id: 'emerald', color: '#34d399', label: 'Matrix Emerald' },
  { id: 'amber', color: '#fbbf24', label: 'Solar Gold' },
];

export default function Navbar({
  activeSection,
  onOpenCmd,
  accent,
  onChangeAccent,
  warp,
  onToggleWarp,
  matrix,
  onToggleMatrix,
}) {
  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Primary Navigation">
        <a href="#hero" className="nav-brand">
          <span className="nav-brand-badge">MR</span>
          <span>
            Mayank <span style={{ color: 'var(--cyan)' }}>Raj</span>
          </span>
        </a>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 9px',
              borderRadius: '999px',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
            }}
            title="Live Accent Theme Morph"
          >
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-label={`Switch theme to ${a.label}`}
                title={a.label}
                onClick={() => onChangeAccent(a.id)}
                className={`accent-dot-btn ${accent === a.id ? 'active' : ''}`}
                style={{
                  background: a.color,
                  boxShadow: accent === a.id ? `0 0 12px ${a.color}` : 'none',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleWarp}
            className={`icon-pill-btn ${warp ? 'fx-on' : ''}`}
            title="Engage 3D Hyperspace Starfield Warp"
          >
            <Rocket size={13} />
            <span>WARP</span>
          </button>

          <button
            type="button"
            onClick={onToggleMatrix}
            className={`icon-pill-btn ${matrix ? 'fx-on' : ''}`}
            title="Toggle Matrix Neural Code Rain"
          >
            <Binary size={13} />
            <span>RAIN</span>
          </button>

          <button
            type="button"
            onClick={onOpenCmd}
            className="icon-pill-btn"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command size={13} />
            <span>K</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
