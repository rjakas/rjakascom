import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Terminal from '../components/Terminal';
import ScrollReveal from '../components/ScrollReveal';
import ProcessTimeline from '../components/ProcessTimeline';

/* ─────────── Hero Section ─────────── */
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const heroCommands = [
    {
      prompt: 'rj@chaos:~$',
      command: 'rjakas --status',
      output: [
        '\u2615 Brewing coffee...',
        '\ud83d\udd0d Checking uptime...',
        "\u2705 Everything's fine. Probably.",
      ],
      outputColors: ['#F59E0B', '#60A5FA', '#22C55E'],
    },
    {
      prompt: 'rj@chaos:~$',
      command: 'kubectl get pods --all-namespaces',
      output: [
        'NAMESPACE    NAME                     READY   STATUS',
        'default      api-gateway-7d9f4b       3/3     Running',
        'default      auth-service-5b2c1f      2/2     Running',
        'monitoring   prometheus-9a3e2b        1/1     Running',
      ],
      outputColors: ['#94A3B8', '#FFFFFF', '#FFFFFF', '#22C55E'],
    },
    {
      prompt: 'rj@chaos:~$',
      command: 'terraform plan',
      output: ['No changes. Your infrastructure matches the configuration.'],
      outputColors: ['#22C55E'],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Diagonal split background */}
      <div className="absolute inset-0">
        {/* Left side - deep blue */}
        <div
          className="absolute inset-0 bg-deep-blue"
          style={{ clipPath: 'polygon(0 0, 65% 0, 55% 100%, 0 100%)' }}
        />
        {/* Right side - terminal black with amber grid */}
        <div
          className="absolute inset-0 bg-terminal-black"
          style={{ clipPath: 'polygon(65% 0, 100% 0, 100% 100%, 55% 100%)' }}
        >
          {/* Amber grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        {/* Diagonal line glow */}
        <div
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-chaos-amber/30 to-transparent"
          style={{
            left: '60%',
            transform: 'rotate(15deg)',
            transformOrigin: 'top center',
          }}
        />
      </div>

      {/* Diagonal particle */}
      <div
        className="absolute z-10 pointer-events-none"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'linear-gradient(90deg, #2563EB, #F59E0B)',
          boxShadow: '0 0 12px rgba(245,158,11,0.5)',
          animation: 'particle 8s linear infinite',
        }}
      />

      <style>{`
        @keyframes particle {
          0% { left: 55%; top: 100%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 65%; top: 0%; opacity: 0; }
        }
      `}</style>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div
            className={`transition-all duration-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-bright-blue mb-4">
              Cloud Infrastructure
            </span>
            <h1
              className="font-satoshi font-extrabold text-white leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}
            >
              Infrastructure that just works.
            </h1>
            <p className="text-lg text-white/75 max-w-[520px] mb-8 leading-relaxed">
              I build, improve and secure cloud and on-premise platforms.
              Security-first, structure - always! For teams that can&apos;t
              afford surprises.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-4 bg-bright-blue text-white font-inter font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all"
              >
                My Experience & Services
              </Link>
              <Link
                to="/open-source"
                className="text-sky-blue hover:text-white transition-colors font-medium"
              >
                See my open source
              </Link>
            </div>
          </div>

          {/* Right: Terminal */}
          <div
            className={`transition-all duration-700 delay-300 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Terminal
              commands={heroCommands}
              title="rj@chaos:~"
              autoCycle
              cycleInterval={8000}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Services Overview Section ─────────── */
function ServicesOverviewSection() {
  return (
    <section className="bg-surface-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
            Two Modes, One Engineer
          </span>
          <h2
            className="font-satoshi font-bold text-text-primary"
            style={{ fontSize: 'clamp(32px, 4vw, 40px)' }}
          >
            Pick your poison.
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="group bg-white border-2 border-deep-blue rounded-xl p-10 md:p-12 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] transition-all duration-250 h-full">
              <h3 className="font-inter font-bold text-2xl text-text-primary mb-3">
                My Services
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                Production-grade cloud infrastructure. Terraform. Kubernetes.
                CI/CD. Security. FinOps. The boring stuff that keeps you
                shipping.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Cloud foundation troubleshooting, design, implementation, improvement and administration.',
                  'Container (docker), Container orchestration platform (Kubernetes) implementation troubleshooting, administration and improvement.',
                  'CI/CD Pipeline troubleshooting, design, implementation, improvement and administration.',
                  'Security and Compliance in each step and process rather considering it a separate practice.',
                  'FinOps, because loosing money prevents you buying toys to your technical team.',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-text-secondary text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-bright-blue flex-shrink-0 self-center" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="inline-flex items-center text-deep-blue font-medium hover:underline"
              >
                Explore Services
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="group bg-terminal-black border-2 border-chaos-amber rounded-xl p-10 md:p-12 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(245,158,11,0.15)] transition-all duration-250 h-full relative">
              <h3 className="font-inter font-bold text-2xl text-white mb-3">
                Open Source & Experiments
              </h3>
              <p className="text-white/75 leading-relaxed mb-6">
                Tools I build because I need them. Documentation because I care.
                Community because infrastructure knowledge should be free.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Terraform modules & tools',
                  'Kubernetes utilities',
                  'Documentation & guides',
                  'Community & Slack',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-white/70 text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-chaos-amber" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/open-source"
                className="inline-flex items-center text-chaos-amber font-medium hover:underline"
              >
                Explore Open Source
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Metrics Section ─────────── */
const metrics = [
  { value: 5, suffix: '+', label: 'Years in infrastructure' },
  { value: 5, suffix: '', label: 'Companies Accelerated' },
  { value: 99.0, suffix: '%', label: 'Uptime delivered', decimal: true },
  { value: '0', suffix: '', label: 'Downtimes I caused', isZero: true },
];

function MetricsSection() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed) return;

    // Animate counts
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      setCounts(
        metrics.map((m) => {
          if (m.isZero) return 0;
          if (m.decimal) return Math.round(eased * m.value * 10) / 10;
          return Math.round(eased * m.value);
        })
      );

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [revealed]);

  return (
    <section ref={sectionRef} className="bg-deep-blue py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {metrics.map((m, i) => (
            <div key={m.label} className="text-center">
              <div
                className={`font-satoshi font-extrabold text-5xl lg:text-6xl mb-2 ${
                  m.isZero ? 'text-chaos-amber' : 'text-white'
                }`}
              >
                {m.isZero ? (
                  <span>0</span>
                ) : (
                  <>
                    {m.decimal ? counts[i].toFixed(1) : counts[i]}
                    {m.suffix}
                  </>
                )}
              </div>
              <span className="font-jetbrains text-xs font-medium uppercase text-white/50 tracking-wide">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── CTA Section ─────────── */
function CTASection() {
  return (
    <section className="relative bg-deep-blue py-32 lg:py-40 overflow-hidden">
      {/* Convergence lines SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="convergence"
            patternUnits="userSpaceOnUse"
            width="100"
            height="100"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={50 + Math.cos((i * Math.PI * 2) / 12) * 5}
                y1={50 + Math.sin((i * Math.PI * 2) / 12) * 5}
                x2={50 + Math.cos((i * Math.PI * 2) / 12) * 80}
                y2={50 + Math.sin((i * Math.PI * 2) / 12) * 80}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="0.5"
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#convergence)" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2
            className="font-satoshi font-extrabold text-white mb-6"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Let&apos;s make your infrastructure boring.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Boring means reliable. Boring means secure. Boring means you sleep
            through the night.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={300}>
          <Link
            to="/contact"
            className="inline-flex items-center px-10 py-5 bg-bright-blue text-white text-lg font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all mb-8"
          >
            Book a Technical Call
          </Link>
        </ScrollReveal>
        <ScrollReveal delay={450}>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-sky-blue">
            <a
              href="mailto:renaldasjakas@gmail.com"
              className="hover:text-white transition-colors"
            >
              renaldasjakas@gmail.com
            </a>
            <span className="text-white/20">&middot;</span>
            <a
              href="https://www.linkedin.com/in/renaldas-jakas-82b064200/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors cursor-pointer"
            >
              LinkedIn
            </a>
            <span className="text-white/20">&middot;</span>
            <a
              href="https://github.com/rjakas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors cursor-pointer"
            >
              GitHub
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

const processSteps = [
  {
    num: '01',
    title: 'Discovery',
    duration: '1 to 2 weeks',
    desc: 'Audit current infrastructure. Identify risks, debt, and quick wins. Document everything.',
  },
  {
    num: '02',
    title: 'Design',
    duration: '2 to 3 weeks',
    desc: 'Architecture diagrams. Security model. Cost projections. The plan you can show your board.',
  },
  {
    num: '03',
    title: 'Implementation',
    duration: '8 to 16 weeks',
    desc: 'Terraform modules. CI/CD pipelines. Security hardening. Weekly demos, not surprises.',
  },
  {
    num: '04',
    title: 'Handover',
    duration: '2 to 4 weeks',
    desc: "Knowledge transfer. Runbooks. Training. You own it when I leave - but I'm available.",
  },
];

/* ─────────── Home Page ─────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverviewSection />
      <MetricsSection />
      <ProcessTimeline
        subtitle="The Process"
        title="From chaos to order. Every time."
        steps={processSteps}
      />
      <CTASection />
    </>
  );
}
