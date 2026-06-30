import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import UnderConstruction from '../components/UnderConstruction';

const tips = [
  "Always test your backups. A backup you haven't tested is a prayer.",
  'Terraform plan is free. Terraform apply is where the bill comes.',
  'If you have to SSH into production, your automation has failed.',
  'The best on-call rotation is the one that never gets paged.',
  'Document the why, not just the what. Future you will thank present you.',
  'Secrets in repos are like tattoos. Easy to add, painful to remove.',
  'A 99.9% SLA gives you 8.76 hours of downtime per year. Spend them wisely.',
];

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

export default function Chaos() {
  const [chaosCooldown, setChaosCooldown] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [scrambleMode, setScrambleMode] = useState(false);
  const [scrambleTexts, setScrambleTexts] = useState<Record<string, string>>(
    {}
  );
  const scrambleInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const chaosRef = useRef<HTMLDivElement>(null);

  const scrambleCharset = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  // Text scramble micro-experience
  const triggerScramble = useCallback(() => {
    setScrambleMode(true);
    const elements = chaosRef.current?.querySelectorAll('[data-scramble]');
    if (!elements) return;

    const originalTexts: Record<string, string> = {};
    elements.forEach((el, idx) => {
      const key = `el-${idx}`;
      const text = el.textContent || '';
      originalTexts[key] = text;
    });

    let iteration = 0;
    const maxIterations = 15;

    if (scrambleInterval.current) clearInterval(scrambleInterval.current);

    scrambleInterval.current = setInterval(() => {
      const newTexts: Record<string, string> = {};
      elements.forEach((el, idx) => {
        const key = `el-${idx}`;
        const original = originalTexts[key];
        const revealed = Math.floor(
          (iteration / maxIterations) * original.length
        );
        const scrambled = original
          .split('')
          .map((char, ci) => {
            if (ci < revealed) return char;
            if (char === ' ') return ' ';
            return scrambleCharset[
              Math.floor(Math.random() * scrambleCharset.length)
            ];
          })
          .join('');
        newTexts[key] = scrambled;
      });
      setScrambleTexts(newTexts);
      iteration++;
      if (iteration > maxIterations) {
        if (scrambleInterval.current) clearInterval(scrambleInterval.current);
        setScrambleMode(false);
        setScrambleTexts({});
      }
    }, 100);
  }, []);

  // Particle burst
  const triggerParticles = useCallback((e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const colors = ['#2563EB', '#F59E0B', '#EC4899'];
    const newParticles: Particle[] = Array.from({ length: 50 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 50;
      const speed = 100 + Math.random() * 200;
      return {
        id: Date.now() + i,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 4,
        life: 1,
      };
    });
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1200);
  }, []);

  // Toast micro-experience
  const triggerToast = useCallback(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setToast(randomTip);
    setTimeout(() => setToast(null), 5500);
  }, []);

  // Grid dance (CSS animation class toggle)
  const triggerGridDance = useCallback(() => {
    document.body.classList.add('grid-dance');
    setTimeout(() => document.body.classList.remove('grid-dance'), 3000);
  }, []);

  const handleChaos = useCallback(
    (e: React.MouseEvent) => {
      if (chaosCooldown) return;
      setChaosCooldown(true);
      setTimeout(() => setChaosCooldown(false), 500);

      const effects = ['scramble', 'particles', 'grid', 'toast'] as const;
      const effect = effects[Math.floor(Math.random() * effects.length)];

      switch (effect) {
        case 'scramble':
          triggerScramble();
          break;
        case 'particles':
          triggerParticles(e);
          break;
        case 'grid':
          triggerGridDance();
          break;
        case 'toast':
          triggerToast();
          break;
      }
    },
    [
      chaosCooldown,
      triggerScramble,
      triggerParticles,
      triggerGridDance,
      triggerToast,
    ]
  );

  // Animate particles
  useEffect(() => {
    if (particles.length === 0) return;
    let raf: number;
    const startTime = performance.now();

    const animate = () => {
      const elapsed = performance.now() - startTime;
      setParticles((prev) =>
        prev.map((p) => ({
          ...p,
          x: p.x + (p.vx * 16) / 1000,
          y: p.y + (p.vy * 16) / 1000 + (200 * 16 * 16) / (1000 * 1000) / 2,
          vy: p.vy + (200 * 16) / 1000,
          life: Math.max(0, 1 - elapsed / 1200),
        }))
      );
      if (elapsed < 1200) {
        raf = requestAnimationFrame(animate);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [particles.length]);

  const getScrambleText = (idx: number, original: string) => {
    if (!scrambleMode) return original;
    return scrambleTexts[`el-${idx}`] ?? original;
  };

  return (
    <div ref={chaosRef} className="chaos-page">
      {/* Particle burst overlay */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="fixed pointer-events-none z-[200] rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.life,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 z-[150] max-w-sm bg-terminal-black border-l-[3px] border-chaos-amber rounded-r-lg px-5 py-4 shadow-2xl transition-all duration-300"
          style={{
            animation: 'slideIn 300ms ease',
          }}
        >
          <p className="text-white text-sm">{toast}</p>
        </div>
      )}
      <style>{`
        @keyframes slideIn {
          from { transform: translateY(100px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .grid-dance .amber-grid {
          animation: gridDance 0.33s ease-in-out infinite;
        }
        @keyframes gridDance {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
      `}</style>

      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center bg-terminal-black overflow-hidden">
        {/* Amber grid */}
        <div
          className="amber-grid absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Radial gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.05), transparent 60%)',
          }}
        />
        <div className="relative z-10 px-6 lg:px-[8%] py-24">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-chaos-amber mb-4">
            Open Source & Experiments
          </span>
          <h1
            className="font-satoshi font-black text-white leading-none mb-6"
            style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}
          >
            <span data-scramble>
              {getScrambleText(0, 'Chaos. Play. Build.')}
            </span>
          </h1>
          <p className="text-lg text-white/60 max-w-md" data-scramble>
            {getScrambleText(
              1,
              'Everything here is free to use, fork, and improve. If it helped you, star it. If it broke, open an issue.'
            )}
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-terminal-black py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-chaos-amber mb-2">
              Featured Repositories
            </span>
            <p className="text-base text-white/50">
              Tools I actually use. Code I actually maintain.
            </p>
          </ScrollReveal>

          <UnderConstruction />
        </div>
      </section>

      {/* Contribution CTA */}
      <section className="bg-terminal-black py-20 lg:py-24 border-t border-white/10">
        <div className="max-w-xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-satoshi font-bold text-4xl text-white mb-4">
              Found a bug? Have an idea?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-white/60 leading-relaxed mb-8">
              I review every issue and PR. No bots, no auto-closers. If you took
              the time to write it, I&rsquo;ll take the time to read it.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://github.com/rjakas"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-chaos-amber text-terminal-black font-medium rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.25)] active:scale-95 transition-all"
              >
                Open an Issue on GitHub
              </a>
              <Link
                to="/resources"
                className="text-sky-blue hover:underline font-medium"
              >
                Say hi in Slack
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The Playground */}
      <section className="hidden md:block fixed right-6 bottom-6 z-50">
        <button
          onClick={handleChaos}
          disabled={chaosCooldown}
          className={`inline-flex items-center px-4 py-2 bg-chaos-amber text-terminal-black text-sm font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.25)] active:scale-95 transition-all ${
            chaosCooldown ? 'opacity-50' : ''
          }`}
        >
          Initiate Chaos
        </button>
      </section>
    </div>
  );
}
