import { useEffect, useRef, useState } from 'react';
import { Binary, Command, Copy, ExternalLink, Rocket, Terminal, X } from 'lucide-react';

export function HoloCard({ children, className = '', style = {}, tiltStrength = 7 }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    const px = (x / rect.width - 0.5) * 2;
    const py = (y / rect.height - 0.5) * 2;
    el.style.transform = `perspective(1000px) rotateX(${(-py * tiltStrength).toFixed(2)}deg) rotateY(${(px * tiltStrength).toFixed(2)}deg) translateZ(4px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`holo-card ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="magnetic-wrap"
    >
      {children}
    </div>
  );
}

export function ClickSparks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const sparks = [];
    const colors = ['#22d3ee', '#a855f7', '#34d399', '#fbbf24', '#ffffff'];

    const onClick = (e) => {
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
        const speed = 2.2 + Math.random() * 3.8;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[i % colors.length],
          size: 1.8 + Math.random() * 2,
        });
      }
    };
    window.addEventListener('click', onClick, { passive: true });

    let frameId;
    const tick = () => {
      frameId = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.036;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="click-sparks-canvas" aria-hidden="true" />;
}

export function MatrixRain({ active = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const fontSize = 15;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);
    const glyphs = '01C++LSTMXGBOOSTNITPATNA∑∇λ⚡';

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(4, 6, 14, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#22d3ee';
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 48);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="matrix-rain-canvas" aria-hidden="true" />;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-';

export function ScrambleText({ phrases, intervalMs = 3200 }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(phrases[0] || '');

  useEffect(() => {
    const target = phrases[index] || '';
    let frame = 0;
    const totalFrames = Math.max(18, target.length);

    const anim = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * target.length);

      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < resolvedCount) return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(target);
        clearInterval(anim);
      }
    }, 28);

    const cycle = setTimeout(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);

    return () => {
      clearInterval(anim);
      clearTimeout(cycle);
    };
  }, [index, phrases, intervalMs]);

  return <span>{display}</span>;
}

export function CountUp({ target, suffix = '', duration = 1200 }) {
  const [val, setVal] = useState(typeof target === 'number' ? 0 : target);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (typeof target !== 'number') {
      setVal(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(eased * target));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const total = 850;
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / total) * 100));
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onDone?.();
        }, 160);
      }
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [onDone]);

  return (
    <div className={`preloader ${done ? 'done' : ''}`} aria-hidden={done}>
      <div className="preloader-core">
        <div className="preloader-ring" />
        <div className="preloader-ring-inner" />
        <span className="preloader-initials">MR</span>
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          color: 'var(--cyan)',
          letterSpacing: '0.16em',
        }}
      >
        INITIALIZING NEURAL &amp; SYSTEMS KERNEL // {progress}%
      </div>
    </div>
  );
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onCopy,
  warp,
  onToggleWarp,
  matrix,
  onToggleMatrix,
  contact,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const actions = [
    { id: 'hero', label: 'Jump to Overview', hint: '#hero', run: () => onNavigate('hero') },
    { id: 'dna', label: 'Jump to Engineering DNA Holo-Deck', hint: '#dna', run: () => onNavigate('dna') },
    { id: 'experience', label: 'Jump to Experience & Education', hint: '#experience', run: () => onNavigate('experience') },
    { id: 'projects', label: 'Jump to Interactive Projects & Simulators', hint: '#projects', run: () => onNavigate('projects') },
    { id: 'skills', label: 'Jump to Physics Skill Constellation', hint: '#skills', run: () => onNavigate('skills') },
    { id: 'achievements', label: 'Jump to Certifications & Achievements', hint: '#achievements', run: () => onNavigate('achievements') },
    { id: 'contact', label: 'Jump to Contact Terminal', hint: '#contact', run: () => onNavigate('contact') },
    {
      id: 'warp',
      label: warp ? 'Disengage 3D Hyperspace Warp Drive' : 'Engage 3D Hyperspace Warp Drive',
      hint: 'WARP FX',
      icon: Rocket,
      run: () => onToggleWarp(),
    },
    {
      id: 'rain',
      label: matrix ? 'Disable Matrix Neural Code Rain' : 'Activate Matrix Neural Code Rain',
      hint: 'RAIN FX',
      icon: Binary,
      run: () => onToggleMatrix(),
    },
    {
      id: 'email',
      label: `Copy Email (${contact.email})`,
      hint: 'Clipboard',
      icon: Copy,
      run: () => onCopy(contact.email, 'Email copied to clipboard'),
    },
    {
      id: 'phone',
      label: `Copy Phone (${contact.phone})`,
      hint: 'Clipboard',
      icon: Copy,
      run: () => onCopy(contact.phone, 'Phone number copied'),
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      hint: contact.githubDisplay,
      icon: ExternalLink,
      run: () => window.open(contact.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      hint: contact.linkedinDisplay,
      icon: ExternalLink,
      run: () => window.open(contact.linkedin, '_blank', 'noopener,noreferrer'),
    },
  ];

  const filtered = actions.filter((a) =>
    `${a.label} ${a.hint}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 18px',
            borderBottom: '1px solid rgba(148,163,184,0.16)',
          }}
        >
          <Command size={18} color="#22d3ee" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or section (e.g. warp, rain, skills, email)..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f8fafc',
              fontSize: '0.95rem',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '8px' }}>
          {filtered.map((item) => {
            const Icon = item.icon || Terminal;
            return (
              <button
                key={item.id}
                onClick={() => {
                  item.run();
                  onClose();
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'transparent',
                  color: '#e2e8f0',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(34,211,238,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={15} color="#22d3ee" />
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    color: '#64748b',
                  }}
                >
                  {item.hint}
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>
              No matching commands.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
