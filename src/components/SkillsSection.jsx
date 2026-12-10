import { useState } from 'react';
import { Atom, Brain, Database, Layers, LayoutGrid, Terminal, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resumeData';
import { HoloCard, Reveal } from './Effects';
import SkillOrbit from './SkillOrbit';

const ICON_MAP = {
  Terminal,
  Brain,
  Database,
  Wrench,
};

const COLOR_MAP = {
  cyan: '#22d3ee',
  violet: '#c084fc',
  emerald: '#34d399',
  amber: '#fbbf24',
};

export default function SkillsSection() {
  const [viewMode, setViewMode] = useState('orbit');
  const [filter, setFilter] = useState('all');

  const visibleGroups =
    filter === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === filter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-kicker">
              <Layers size={13} />
              <span>Technical Stack &amp; Physics Orbit</span>
            </div>
            <h2 className="section-title">
              Skills &amp; <span className="gradient-text">Core Capabilities</span>
            </h2>
            <p className="section-subtitle">
              Drag, fling, or click any orbiting skill node to inspect verified resume proof—or switch to the full proficiency matrix below.
            </p>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '22px',
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setViewMode('orbit')}
                className={`icon-pill-btn ${viewMode === 'orbit' ? 'fx-on' : ''}`}
                style={{ padding: '9px 15px', fontSize: '0.8rem' }}
              >
                <Atom size={14} />
                <span>Physics Constellation</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                className={`icon-pill-btn ${viewMode === 'matrix' ? 'fx-on' : ''}`}
                style={{ padding: '9px 15px', fontSize: '0.8rem' }}
              >
                <LayoutGrid size={14} />
                <span>Proficiency Matrix</span>
              </button>
            </div>

            {viewMode === 'matrix' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'languages', label: 'Languages' },
                  { id: 'aiml', label: 'AI & DL' },
                  { id: 'databases', label: 'Databases & CS' },
                  { id: 'tools', label: 'Tools' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`icon-pill-btn ${filter === tab.id ? 'fx-on' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {viewMode === 'orbit' ? (
          <Reveal delay={70}>
            <SkillOrbit />
          </Reveal>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '22px',
            }}
          >
            {visibleGroups.map((group, idx) => {
              const Icon = ICON_MAP[group.icon] || Terminal;
              const accent = COLOR_MAP[group.color] || '#22d3ee';
              return (
                <Reveal key={group.id} delay={idx * 80}>
                  <HoloCard style={{ padding: '24px', height: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '20px',
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          display: 'grid',
                          placeItems: 'center',
                          background: `${accent}1a`,
                          border: `1px solid ${accent}4d`,
                          color: accent,
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.12rem',
                          fontWeight: 700,
                        }}
                      >
                        {group.category}
                      </h3>
                    </div>

                    <div style={{ display: 'grid', gap: '16px' }}>
                      {group.items.map((item) => (
                        <div key={item.name}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'baseline',
                              marginBottom: '6px',
                            }}
                          >
                            <span style={{ fontWeight: 600, fontSize: '0.94rem', color: '#f8fafc' }}>
                              {item.name}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.75rem',
                                color: accent,
                              }}
                            >
                              {item.level}%
                            </span>
                          </div>
                          <div
                            style={{
                              height: '7px',
                              borderRadius: '999px',
                              background: 'rgba(148,163,184,0.12)',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                width: `${item.level}%`,
                                height: '100%',
                                borderRadius: '999px',
                                background: `linear-gradient(90deg, ${accent}, #a855f7)`,
                                boxShadow: `0 0 12px ${accent}80`,
                              }}
                            />
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.72rem',
                              color: '#64748b',
                              marginTop: '5px',
                            }}
                          >
                            {item.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </HoloCard>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
