import { useMemo, useState } from 'react';
import { Activity, Cpu, ExternalLink, Play, RotateCcw, Sun } from 'lucide-react';
import { PROJECTS } from '../data/resumeData';
import { HoloCard, Reveal } from './Effects';

const SAMPLE_PROCS = [
  { id: 'P1', arrival: 0, burst: 6, priority: 2, color: '#22d3ee' },
  { id: 'P2', arrival: 1, burst: 4, priority: 1, color: '#a855f7' },
  { id: 'P3', arrival: 2, burst: 7, priority: 3, color: '#10b981' },
  { id: 'P4', arrival: 3, burst: 3, priority: 2, color: '#f59e0b' },
];

function simulateSchedule(algo, quantum = 2, ctxSwitch = 0) {
  const procs = SAMPLE_PROCS.map((p) => ({
    ...p,
    rem: p.burst,
    effPrio: p.priority,
    waitAge: 0,
    finish: 0,
  }));

  const segments = [];
  let t = 0;
  let completed = 0;
  let lastPid = null;
  let totalBusy = 0;

  if (algo === 'FCFS') {
    const ordered = [...procs].sort((a, b) => a.arrival - b.arrival);
    for (const p of ordered) {
      if (t < p.arrival) {
        segments.push({ id: 'IDLE', start: t, end: p.arrival, color: '#1e293b' });
        t = p.arrival;
      }
      if (lastPid && lastPid !== p.id && ctxSwitch > 0) {
        segments.push({ id: 'CS', start: t, end: t + ctxSwitch, color: '#475569' });
        t += ctxSwitch;
      }
      segments.push({ id: p.id, start: t, end: t + p.burst, color: p.color });
      t += p.burst;
      totalBusy += p.burst;
      p.finish = t;
      lastPid = p.id;
    }
  } else if (algo === 'SJF') {
    const done = new Set();
    while (done.size < procs.length) {
      const avail = procs.filter((p) => !done.has(p.id) && p.arrival <= t);
      if (avail.length === 0) {
        const nextArr = Math.min(...procs.filter((p) => !done.has(p.id)).map((p) => p.arrival));
        segments.push({ id: 'IDLE', start: t, end: nextArr, color: '#1e293b' });
        t = nextArr;
        continue;
      }
      avail.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
      const p = avail[0];
      if (lastPid && lastPid !== p.id && ctxSwitch > 0) {
        segments.push({ id: 'CS', start: t, end: t + ctxSwitch, color: '#475569' });
        t += ctxSwitch;
      }
      segments.push({ id: p.id, start: t, end: t + p.burst, color: p.color });
      t += p.burst;
      totalBusy += p.burst;
      p.finish = t;
      done.add(p.id);
      lastPid = p.id;
    }
  } else if (algo === 'RR') {
    const queue = [];
    const pushed = new Set();
    const pushArrivals = (time) => {
      procs
        .filter((p) => !pushed.has(p.id) && p.arrival <= time)
        .sort((a, b) => a.arrival - b.arrival)
        .forEach((p) => {
          queue.push(p);
          pushed.add(p.id);
        });
    };
    pushArrivals(0);
    while (completed < procs.length) {
      if (queue.length === 0) {
        const nextArr = Math.min(...procs.filter((p) => !pushed.has(p.id)).map((p) => p.arrival));
        segments.push({ id: 'IDLE', start: t, end: nextArr, color: '#1e293b' });
        t = nextArr;
        pushArrivals(t);
        continue;
      }
      const p = queue.shift();
      if (lastPid && lastPid !== p.id && ctxSwitch > 0) {
        segments.push({ id: 'CS', start: t, end: t + ctxSwitch, color: '#475569' });
        t += ctxSwitch;
      }
      const run = Math.min(quantum, p.rem);
      segments.push({ id: p.id, start: t, end: t + run, color: p.color });
      t += run;
      totalBusy += run;
      p.rem -= run;
      lastPid = p.id;
      pushArrivals(t);
      if (p.rem > 0) {
        queue.push(p);
      } else {
        p.finish = t;
        completed++;
      }
    }
  } else {
    // SRTF or PRIORITY (with dynamic aging)
    while (completed < procs.length) {
      const avail = procs.filter((p) => p.rem > 0 && p.arrival <= t);
      if (avail.length === 0) {
        segments.push({ id: 'IDLE', start: t, end: t + 1, color: '#1e293b' });
        t += 1;
        continue;
      }
      if (algo === 'SRTF') {
        avail.sort((a, b) => a.rem - b.rem || a.arrival - b.arrival);
      } else {
        avail.sort((a, b) => a.effPrio - b.effPrio || a.arrival - b.arrival);
      }
      const p = avail[0];
      if (lastPid && lastPid !== p.id && ctxSwitch > 0) {
        segments.push({ id: 'CS', start: t, end: t + ctxSwitch, color: '#475569' });
        t += ctxSwitch;
      }
      const prev = segments[segments.length - 1];
      if (prev && prev.id === p.id) {
        prev.end += 1;
      } else {
        segments.push({ id: p.id, start: t, end: t + 1, color: p.color });
      }
      t += 1;
      totalBusy += 1;
      p.rem -= 1;
      lastPid = p.id;

      // Dynamic aging for waiting processes
      avail.slice(1).forEach((w) => {
        w.waitAge += 1;
        if (w.waitAge >= 4 && w.effPrio > 0) {
          w.effPrio -= 1;
          w.waitAge = 0;
        }
      });

      if (p.rem === 0) {
        p.finish = t;
        completed++;
      }
    }
  }

  const totalTime = Math.max(t, 1);
  const avgTat =
    procs.reduce((acc, p) => acc + (p.finish - p.arrival), 0) / procs.length;
  const avgWt =
    procs.reduce((acc, p) => acc + (p.finish - p.arrival - p.burst), 0) / procs.length;
  const utilization = (totalBusy / totalTime) * 100;

  return {
    segments,
    totalTime,
    avgTat: avgTat.toFixed(1),
    avgWt: avgWt.toFixed(1),
    utilization: utilization.toFixed(1),
  };
}

function CPUSchedulerPlayground() {
  const [algo, setAlgo] = useState('SRTF');
  const [quantum, setQuantum] = useState(2);
  const [ctxSwitch, setCtxSwitch] = useState(0.5);
  const [runKey, setRunKey] = useState(0);

  const result = useMemo(
    () => simulateSchedule(algo, quantum, ctxSwitch),
    [algo, quantum, ctxSwitch, runKey]
  );

  const algos = ['FCFS', 'SJF', 'SRTF', 'RR', 'PRIORITY'];

  return (
    <div className="sim-box">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          marginBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#22d3ee' }}>
          <Cpu size={14} />
          <span>LIVE GANTT LAB</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {algos.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAlgo(a)}
              style={{
                padding: '4px 9px',
                borderRadius: '7px',
                border: algo === a ? '1px solid #22d3ee' : '1px solid rgba(148,163,184,0.2)',
                background: algo === a ? 'rgba(34,211,238,0.18)' : 'rgba(15,23,42,0.7)',
                color: algo === a ? '#fff' : '#94a3b8',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                cursor: 'pointer',
              }}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '12px',
          fontSize: '0.74rem',
          fontFamily: 'var(--font-mono)',
          color: '#94a3b8',
        }}
      >
        {algo === 'RR' && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Quantum: {quantum}ms</span>
            <input
              type="range"
              min="1"
              max="4"
              value={quantum}
              onChange={(e) => setQuantum(Number(e.target.value))}
              style={{ width: '68px', accentColor: '#22d3ee' }}
            />
          </label>
        )}
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>Ctx Switch: {ctxSwitch}ms</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.5"
            value={ctxSwitch}
            onChange={(e) => setCtxSwitch(Number(e.target.value))}
            style={{ width: '68px', accentColor: '#a855f7' }}
          />
        </label>
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          style={{
            marginLeft: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '4px 10px',
            borderRadius: '7px',
            border: '1px solid rgba(34,211,238,0.35)',
            background: 'rgba(34,211,238,0.12)',
            color: '#22d3ee',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={11} />
          <span>Re-Run</span>
        </button>
      </div>

      <div className="gantt-bar-track" title="Simulated Discrete-Event CPU Gantt Timeline">
        {result.segments.map((seg, i) => {
          const widthPct = ((seg.end - seg.start) / result.totalTime) * 100;
          return (
            <div
              key={`${seg.id}-${i}`}
              className="gantt-segment"
              style={{
                width: `${widthPct}%`,
                background: seg.color,
                color: seg.id === 'CS' || seg.id === 'IDLE' ? '#cbd5e1' : '#030712',
              }}
              title={`${seg.id}: ${seg.start.toFixed(1)}ms → ${seg.end.toFixed(1)}ms`}
            >
              {widthPct > 6 ? seg.id : ''}
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          marginTop: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
        }}
      >
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>Avg TAT</div>
          <div style={{ color: '#22d3ee', fontWeight: 700 }}>{result.avgTat} ms</div>
        </div>
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>Avg Wait</div>
          <div style={{ color: '#c084fc', fontWeight: 700 }}>{result.avgWt} ms</div>
        </div>
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>CPU Util</div>
          <div style={{ color: '#34d399', fontWeight: 700 }}>{result.utilization}%</div>
        </div>
      </div>
    </div>
  );
}

const HORIZONS = {
  '24H': {
    label: '24-Hour GHI Curve',
    actual: [40, 110, 290, 520, 740, 860, 820, 680, 440, 210, 70, 25],
    predicted: [48, 125, 305, 505, 760, 845, 835, 660, 455, 195, 80, 30],
    peak: '860 W/m²',
    yieldEst: '5.42 kWh/m²',
  },
  '72H': {
    label: '72-Hour Multi-Step',
    actual: [120, 640, 790, 220, 95, 610, 840, 310, 110, 690, 880, 260],
    predicted: [135, 620, 810, 240, 105, 595, 825, 330, 125, 675, 865, 275],
    peak: '880 W/m²',
    yieldEst: '15.8 kWh/m²',
  },
  '7D': {
    label: '7-Day Solar Trend',
    actual: [510, 680, 720, 430, 590, 780, 835, 760, 610, 705, 815, 790],
    predicted: [495, 665, 735, 455, 575, 760, 820, 748, 625, 695, 802, 775],
    peak: '835 W/m²',
    yieldEst: '37.1 kWh/m²',
  },
};

function SolarLSTMPlayground() {
  const [horizon, setHorizon] = useState('24H');
  const data = HORIZONS[horizon];

  const toPoints = (arr) =>
    arr
      .map((val, idx) => {
        const x = (idx / (arr.length - 1)) * 300;
        const y = 92 - (val / 950) * 78;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const actualPts = toPoints(data.actual);
  const predPts = toPoints(data.predicted);

  return (
    <div className="sim-box">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          marginBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#fbbf24' }}>
          <Sun size={14} />
          <span>LSTM GHI FORECASTER</span>
        </div>

        <div style={{ display: 'flex', gap: '5px' }}>
          {Object.keys(HORIZONS).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHorizon(h)}
              style={{
                padding: '4px 9px',
                borderRadius: '7px',
                border: horizon === h ? '1px solid #fbbf24' : '1px solid rgba(148,163,184,0.2)',
                background: horizon === h ? 'rgba(245,158,11,0.18)' : 'rgba(15,23,42,0.7)',
                color: horizon === h ? '#fde68a' : '#94a3b8',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                cursor: 'pointer',
              }}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          borderRadius: '12px',
          padding: '10px',
          background: 'rgba(11,16,30,0.85)',
          border: '1px solid rgba(148,163,184,0.14)',
        }}
      >
        <svg viewBox="0 0 300 100" style={{ width: '100%', height: '94px', overflow: 'visible' }}>
          <defs>
            <linearGradient id="solarArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="300"
              y2={y}
              stroke="rgba(148,163,184,0.12)"
              strokeDasharray="3 3"
            />
          ))}
          <polygon points={`0,95 ${actualPts} 300,95`} fill="url(#solarArea)" />
          <polyline
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={actualPts}
          />
          <polyline
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeDasharray="5 3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={predPts}
          />
        </svg>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: '#94a3b8',
            marginTop: '4px',
          }}
        >
          <span>
            <span style={{ color: '#fbbf24' }}>━</span> NASA POWER Actual
          </span>
          <span>
            <span style={{ color: '#22d3ee' }}>╍</span> LSTM Forecast
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          marginTop: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
        }}
      >
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>Dir. Acc</div>
          <div style={{ color: '#34d399', fontWeight: 700 }}>85.0%</div>
        </div>
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>Peak GHI</div>
          <div style={{ color: '#fbbf24', fontWeight: 700 }}>{data.peak}</div>
        </div>
        <div style={{ padding: '7px 10px', borderRadius: '9px', background: 'rgba(15,23,42,0.7)' }}>
          <div style={{ color: '#64748b' }}>Yield Est.</div>
          <div style={{ color: '#22d3ee', fontWeight: 700 }}>{data.yieldEst}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-kicker">
              <Play size={13} />
              <span>Interactive Engineering Labs</span>
            </div>
            <h2 className="section-title">
              Flagship <span className="gradient-text">Projects &amp; Simulators</span>
            </h2>
            <p className="section-subtitle">
              Real-world systems and deep learning pipelines — try the interactive CPU Scheduler Gantt Lab and LSTM Solar Forecast Visualizer directly below.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 120}>
              <div className="border-beam-wrap" style={{ height: '100%' }}>
                <HoloCard className="border-beam-inner" tiltStrength={4} style={{ padding: '28px', height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '14px',
                    }}
                  >
                    <span className={`tech-pill ${project.accent === 'amber' ? 'amber' : ''}`}>
                      {project.badge}
                    </span>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: '#94a3b8',
                        textDecoration: 'none',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <span>Source</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.38rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                      color: '#f8fafc',
                    }}
                  >
                    {project.title}
                  </h3>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.77rem',
                      color: project.accent === 'amber' ? '#fbbf24' : '#22d3ee',
                      marginTop: '6px',
                      marginBottom: '14px',
                    }}
                  >
                    {project.subtitle}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '16px' }}>
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(148,163,184,0.09)',
                          border: '1px solid rgba(148,163,184,0.16)',
                          color: '#cbd5e1',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <ul style={{ listStyle: 'none', display: 'grid', gap: '10px', color: '#cbd5e1', fontSize: '0.92rem' }}>
                    {project.bullets.map((b, bIdx) => (
                      <li key={bIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <Activity
                          size={15}
                          color={project.accent === 'amber' ? '#fbbf24' : '#22d3ee'}
                          style={{ flexShrink: 0, marginTop: '4px' }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {project.interactiveType === 'cpu' ? (
                    <CPUSchedulerPlayground />
                  ) : (
                    <SolarLSTMPlayground />
                  )}
                </HoloCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
