import { useEffect, useRef, useState } from 'react';
import { Atom, Sparkles } from 'lucide-react';

const SKILL_NODES = [
  {
    id: 'cpp',
    label: 'C++ (DSA)',
    group: 'Systems',
    color: '#22d3ee',
    radius: 34,
    proof: 'Built modular discrete-event CPU Scheduling Simulator (FCFS, SJF, SRTF, RR, Priority + Dynamic Aging) & solved 450+ DSA problems.',
  },
  {
    id: 'python',
    label: 'Python',
    group: 'Language',
    color: '#38bdf8',
    radius: 33,
    proof: 'NPTEL Elite + Gold (90% score) — powers ML recommendation engines, Pandas data pipelines, and LSTM deep learning models.',
  },
  {
    id: 'xgboost',
    label: 'XGBoost',
    group: 'AI / ML',
    color: '#a855f7',
    radius: 32,
    proof: 'Engineered content-based cold-start recommender prototype at Brevton Infotech, cross-validated across 12,000+ interaction pairs.',
  },
  {
    id: 'lstm',
    label: 'LSTM / DL',
    group: 'Deep Learning',
    color: '#fbbf24',
    radius: 33,
    proof: 'NPTEL Deep Learning IIT Ropar Top 5% topper; built multi-step Solar GHI forecaster with 85% directional accuracy (Grade: A+).',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    group: 'Database',
    color: '#34d399',
    radius: 28,
    proof: 'Solved 50+ SQL problems on LeetCode; proficient in relational schema querying, joins, and window functions.',
  },
  {
    id: 'os',
    label: 'OS & Algos',
    group: 'Core CS',
    color: '#22d3ee',
    radius: 29,
    proof: 'Modeled hardware context-switch latency, arrival race conditions, dynamic aging, and achieved 1758 LeetCode rating (Top 10.3%).',
  },
  {
    id: 'ml',
    label: 'Neural Nets',
    group: 'Stanford / DL.AI',
    color: '#c084fc',
    radius: 30,
    proof: 'DeepLearning.AI & Stanford certified across Supervised ML, Advanced Learning Algorithms, Unsupervised, Recommenders & RL.',
  },
  {
    id: 'tools',
    label: 'Git & Colab',
    group: 'Dev Tools',
    color: '#f472b6',
    radius: 27,
    proof: 'Built real-time interactive Google Colab solar yield dashboards cutting manual analysis by 60%, backed by Git/GitHub.',
  },
];

export default function SkillOrbit() {
  const canvasRef = useRef(null);
  const [selected, setSelected] = useState(SKILL_NODES[0]);
  const selectedRef = useRef(SKILL_NODES[0].id);

  useEffect(() => {
    selectedRef.current = selected.id;
  }, [selected]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.parentElement.clientWidth;
    let height = 370;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.parentElement.clientWidth;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = () => width / 2;
    const cy = () => height / 2;

    const nodes = SKILL_NODES.map((n, idx) => {
      const angle = (Math.PI * 2 * idx) / SKILL_NODES.length;
      const dist = 112 + (idx % 2) * 32;
      return {
        ...n,
        x: cx() + Math.cos(angle) * dist,
        y: cy() + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        baseAngle: angle,
        orbitDist: dist,
      };
    });

    const pointer = { x: -999, y: -999, down: false, dragNode: null };

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerDown = (e) => {
      const pos = getPos(e);
      pointer.down = true;
      for (const n of nodes) {
        const d = Math.hypot(pos.x - n.x, pos.y - n.y);
        if (d <= n.radius + 6) {
          pointer.dragNode = n;
          setSelected(SKILL_NODES.find((item) => item.id === n.id));
          break;
        }
      }
    };

    const onPointerMove = (e) => {
      const pos = getPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;
      if (pointer.dragNode) {
        pointer.dragNode.x = pos.x;
        pointer.dragNode.y = pos.y;
        pointer.dragNode.vx = 0;
        pointer.dragNode.vy = 0;
      }
    };

    const onPointerUp = () => {
      pointer.down = false;
      pointer.dragNode = null;
    };

    const onPointerLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
      pointer.dragNode = null;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let frameId;
    let time = 0;

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const centerX = cx();
      const centerY = cy();

      // Draw subtle orbital rings
      [108, 146].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(168, 85, 247, 0.12)';
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Physics update
      for (const n of nodes) {
        if (pointer.dragNode === n) continue;

        const targetAngle = n.baseAngle + time;
        const tx = centerX + Math.cos(targetAngle) * Math.min(n.orbitDist, width * 0.36);
        const ty = centerY + Math.sin(targetAngle) * Math.min(n.orbitDist * 0.88, height * 0.38);

        n.vx += (tx - n.x) * 0.018;
        n.vy += (ty - n.y) * 0.018;

        // Pointer repulsion / magnetic hover
        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 95 && pDist > 1) {
          const force = (95 - pDist) / 95;
          n.vx += (pdx / pDist) * force * 0.9;
          n.vy += (pdy / pDist) * force * 0.9;
        }

        n.vx *= 0.88;
        n.vy *= 0.88;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Draw connections from center to nodes and between neighbors
      nodes.forEach((n, idx) => {
        const isSel = selectedRef.current === n.id;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = isSel ? n.color : 'rgba(148, 163, 184, 0.18)';
        ctx.lineWidth = isSel ? 1.8 : 1;
        ctx.stroke();

        const next = nodes[(idx + 1) % nodes.length];
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Center Core Hub
      const grad = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, 38);
      grad.addColorStop(0, 'rgba(34, 211, 238, 0.45)');
      grad.addColorStop(1, 'rgba(168, 85, 247, 0.12)');
      ctx.beginPath();
      ctx.arc(centerX, centerY, 36, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MAYANK', centerX, centerY - 6);
      ctx.fillStyle = '#22d3ee';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.fillText('CORE.AI', centerX, centerY + 7);

      // Draw Skill Nodes
      for (const n of nodes) {
        const isSel = selectedRef.current === n.id;
        ctx.save();
        if (isSel) {
          ctx.shadowColor = n.color;
          ctx.shadowBlur = 22;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? 'rgba(15, 23, 42, 0.96)' : 'rgba(8, 13, 27, 0.88)';
        ctx.fill();
        ctx.lineWidth = isSel ? 2.4 : 1.3;
        ctx.strokeStyle = n.color;
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 11px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.label, n.x, n.y - 4);

        ctx.fillStyle = n.color;
        ctx.font = '500 8.5px "JetBrains Mono", monospace';
        ctx.fillText(n.group.toUpperCase(), n.x, n.y + 10);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      className="holo-card skill-orbit-grid"
      style={{
        padding: '22px',
        marginBottom: '26px',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.9fr)',
        gap: '22px',
        alignItems: 'center',
      }}
    >
      <div style={{ position: 'relative', width: '100%', minHeight: '370px' }}>
        <div
          style={{
            position: 'absolute',
            top: '6px',
            left: '6px',
            zIndex: 2,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 11px',
            borderRadius: '999px',
            background: 'rgba(8, 12, 24, 0.85)',
            border: '1px solid rgba(34,211,238,0.28)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: '#22d3ee',
          }}
        >
          <Atom size={13} />
          <span>DRAG OR CLICK NODES · LIVE PHYSICS ORBIT</span>
        </div>
        <canvas
          ref={canvasRef}
          data-interactive="true"
          style={{ display: 'block', borderRadius: '16px', touchAction: 'none' }}
        />
      </div>

      <div
        style={{
          padding: '22px',
          borderRadius: '18px',
          background: 'rgba(4, 7, 16, 0.84)',
          border: `1px solid ${selected.color}55`,
          boxShadow: `0 0 30px ${selected.color}1a`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: selected.color,
              letterSpacing: '0.1em',
            }}
          >
            NODE TELEMETRY // {selected.group.toUpperCase()}
          </span>
          <Sparkles size={15} color={selected.color} />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.55rem',
            fontWeight: 700,
            color: '#f8fafc',
          }}
        >
          {selected.label}
        </h3>

        <p style={{ marginTop: '10px', color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.65 }}>
          {selected.proof}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginTop: '16px' }}>
          {SKILL_NODES.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelected(n)}
              style={{
                padding: '5px 10px',
                borderRadius: '8px',
                border:
                  selected.id === n.id
                    ? `1px solid ${n.color}`
                    : '1px solid rgba(148,163,184,0.18)',
                background:
                  selected.id === n.id ? `${n.color}22` : 'rgba(15,23,42,0.7)',
                color: selected.id === n.id ? '#fff' : '#94a3b8',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                cursor: 'pointer',
              }}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
