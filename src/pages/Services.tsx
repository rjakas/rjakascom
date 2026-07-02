import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

interface Pillar {
  num: string;
  title: string;
  subtitle: string;
  scope: string[];
  note?: string;
  relation?: string;
}

const pillars: Pillar[] = [
  {
    num: '01',
    title: 'Cloud Foundation',
    subtitle:
      'Design · Implementation · Troubleshooting · Improvement · Administration',
    scope: [
      'Account/subscription structure',
      'Networking',
      'IAM',
      'Governance',
      'IaC',
      'Operations & monitoring',
    ],
    note: 'A living layer, continuously improved.',
  },
  {
    num: '02',
    title: 'Containers & Orchestration',
    subtitle:
      'Docker · Kubernetes:  Implementation · Troubleshooting · Administration · Improvement',
    scope: [
      'Container standards',
      'Cluster architecture',
      'K8s administration',
      'GitOps',
    ],
    relation: 'Depends on Pillar 1; feeds Pillar 3.',
  },
  {
    num: '03',
    title: 'CI/CD Pipelines',
    subtitle:
      'Design · Implementation · Troubleshooting · Improvement · Administration',
    scope: [
      'Pipeline design',
      'Environment promotion',
      'Standardization',
      'Reliability',
    ],
  },
];

const crossCutting = [
  {
    num: '04',
    title: 'Security & Compliance',
    subtitle: 'Embedded across Pillars 1 to 3, not a separate practice',
    scope: [
      'Encrypted-by-default',
      'Least-privilege IAM',
      'Network segmentation',
      'Secrets management',
      'Image scanning',
      'Pod security & network policies',
      'Admission controls',
      'SAST / DAST / dependency scanning',
      'Signed artifacts',
      'Compliance-as-code',
    ],
    note: 'Compliance mapping validated continuously.',
  },
  {
    num: '05',
    title: 'FinOps',
    subtitle: 'Governs all',
    scope: [
      'Cost visibility',
      'Budgeting & forecasting',
      'Optimization',
      'Accountability',
    ],
    note: 'Why: losing money prevents investing back into the team.',
  },
];

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  return (
    <ScrollReveal delay={index * 100}>
      <div className="group h-full bg-white border border-[rgba(10,36,99,0.06)] rounded-xl p-8 lg:p-10 hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] transition-all duration-250 relative">
        <span className="absolute top-4 right-4 font-jetbrains text-xs font-medium text-text-muted bg-[rgba(10,36,99,0.06)] px-2 py-1 rounded">
          {pillar.num}
        </span>
        <h3 className="font-inter font-bold text-xl text-text-primary mb-2 pr-12">
          {pillar.title}
        </h3>
        <p className="text-text-secondary italic text-base mb-3">
          {pillar.subtitle}
        </p>
        <ul className="space-y-2 mb-3">
          {pillar.scope.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-text-secondary text-[15px] leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-bright-blue mt-2 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
        {(pillar.note ?? pillar.relation) && (
          <p className="font-jetbrains text-xs text-text-muted border-t border-[rgba(10,36,99,0.06)] pt-3 mt-3">
            {pillar.note ?? pillar.relation}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}

function CrossCuttingCard({ item, index }: { item: Pillar; index: number }) {
  const isSecurity = item.title === 'Security & Compliance';
  return (
    <ScrollReveal delay={300 + index * 100}>
      <div
        className={`group h-full rounded-xl p-8 lg:p-10 border transition-all duration-250 relative overflow-hidden ${
          isSecurity
            ? 'bg-deep-blue border-deep-blue text-white hover:shadow-[0_12px_32px_rgba(10,36,99,0.18)]'
            : 'bg-white border-[rgba(10,36,99,0.06)] hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)]'
        }`}
      >
        <span
          className={`absolute top-4 right-4 font-jetbrains text-xs font-medium px-2 py-1 rounded ${
            isSecurity
              ? 'text-sky-blue bg-white/10'
              : 'text-text-muted bg-[rgba(10,36,99,0.06)]'
          }`}
        >
          {item.num}
        </span>
        <h3
          className={`font-inter font-bold text-xl mb-2 pr-12 ${
            isSecurity ? 'text-white' : 'text-text-primary'
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`italic text-base mb-3 ${
            isSecurity ? 'text-white/80' : 'text-text-secondary'
          }`}
        >
          {item.subtitle}
        </p>
        <ul className="space-y-2 mb-3">
          {item.scope.map((s) => (
            <li
              key={s}
              className={`flex items-start gap-2 text-[15px] leading-relaxed ${
                isSecurity ? 'text-white/80' : 'text-text-secondary'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                  isSecurity ? 'bg-sky-blue' : 'bg-bright-blue'
                }`}
              />
              {s}
            </li>
          ))}
        </ul>
        {item.note && (
          <p
            className={`font-jetbrains text-xs border-t pt-3 mt-3 ${
              isSecurity
                ? 'text-white/60 border-white/10'
                : 'text-text-muted border-[rgba(10,36,99,0.06)]'
            }`}
          >
            {item.note}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}

function ArchitectureDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Security banner */}
      <div
        className={`relative z-20 max-w-3xl mx-auto mb-4 transition-all duration-700 ${
          drawn ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="bg-deep-blue text-white text-center rounded-lg px-6 py-4 shadow-[0_8px_24px_rgba(10,36,99,0.14)]">
          <span className="font-jetbrains text-xs uppercase tracking-[0.08em] text-sky-blue block mb-1">
            Embedded across every layer
          </span>
          <h4 className="font-inter font-bold text-lg">
            Security & Compliance
          </h4>
        </div>
      </div>

      {/* Connecting lines from security down to pillars */}
      <svg
        className="absolute left-1/2 -translate-x-1/2 top-[56px] w-[80%] max-w-3xl h-10 pointer-events-none z-10"
        preserveAspectRatio="none"
      >
        <line
          x1="50%"
          y1="0"
          x2="16.66%"
          y2="100%"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="8 6"
          className="transition-all duration-1000"
          style={{
            strokeDashoffset: drawn ? 0 : 200,
            opacity: drawn ? 0.45 : 0,
            transitionDelay: '300ms',
          }}
        />
        <line
          x1="50%"
          y1="0"
          x2="50%"
          y2="100%"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="8 6"
          className="transition-all duration-1000"
          style={{
            strokeDashoffset: drawn ? 0 : 200,
            opacity: drawn ? 0.45 : 0,
            transitionDelay: '450ms',
          }}
        />
        <line
          x1="50%"
          y1="0"
          x2="83.33%"
          y2="100%"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="8 6"
          className="transition-all duration-1000"
          style={{
            strokeDashoffset: drawn ? 0 : 200,
            opacity: drawn ? 0.45 : 0,
            transitionDelay: '600ms',
          }}
        />
      </svg>

      {/* Three pillars */}
      <div className="relative z-10 grid md:grid-cols-3 gap-6 mb-6">
        {pillars.map((p, i) => (
          <div
            key={p.num}
            className={`bg-white border border-[rgba(10,36,99,0.08)] rounded-xl px-4 py-5 text-center transition-all duration-500 hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] ${
              drawn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: `${200 + i * 150}ms` }}
          >
            <span className="font-jetbrains text-xs font-medium text-text-muted block mb-2">
              {p.num}
            </span>
            <h5 className="font-inter font-bold text-text-primary text-base mb-2">
              {p.title}
            </h5>
            <p className="text-text-secondary text-sm leading-relaxed">
              {p.scope.slice(0, 3).join(' · ')}
            </p>
          </div>
        ))}
      </div>

      {/* Horizontal flow arrows between pillars */}
      <svg
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-[172px] w-[66%] max-w-2xl h-6 pointer-events-none z-0"
        preserveAspectRatio="none"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#2563EB" />
          </marker>
        </defs>
        <line
          x1="0"
          y1="50%"
          x2="47%"
          y2="50%"
          stroke="#2563EB"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
          className="transition-all duration-1000"
          style={{
            strokeDasharray: 400,
            strokeDashoffset: drawn ? 0 : 400,
            opacity: drawn ? 1 : 0,
            transitionDelay: '700ms',
          }}
        />
        <line
          x1="53%"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="#2563EB"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
          className="transition-all duration-1000"
          style={{
            strokeDasharray: 400,
            strokeDashoffset: drawn ? 0 : 400,
            opacity: drawn ? 1 : 0,
            transitionDelay: '900ms',
          }}
        />
      </svg>

      {/* FinOps banner */}
      <div
        className={`relative z-20 max-w-4xl mx-auto transition-all duration-700 ${
          drawn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
        style={{ transitionDelay: '1100ms' }}
      >
        <div className="bg-white border-2 border-bright-blue rounded-xl px-8 py-6 shadow-[0_8px_24px_rgba(37,99,235,0.08)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="font-jetbrains text-xs uppercase tracking-[0.08em] text-bright-blue block mb-1">
                Pillar 05 Governs all
              </span>
              <h4 className="font-inter font-bold text-text-primary text-lg">
                FinOps
              </h4>
            </div>
            <p className="text-text-secondary text-sm text-center md:text-right max-w-md">
              Cost visibility · Budgeting & forecasting · Optimization ·
              Accountability
            </p>
          </div>
        </div>

        {/* Bracket lines connecting FinOps up to pillars */}
        <svg
          className="absolute -top-6 left-1/2 -translate-x-1/2 w-[90%] h-6 pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 24 L 0 8 L 100% 8 L 100% 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeDasharray="8 6"
            className="transition-all duration-1000"
            style={{
              strokeDashoffset: drawn ? 0 : 300,
              opacity: drawn ? 0.45 : 0,
              transitionDelay: '1300ms',
            }}
          />
        </svg>
      </div>

      {/* Legend / note */}
      <div
        className={`mt-6 text-center transition-all duration-700 ${
          drawn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '1500ms' }}
      >
        <p className="font-jetbrains text-xs text-text-muted">
          Pillar 1 → Pillar 2 → Pillar 3 · Security & Compliance embedded ·
          FinOps governs
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-deep-blue overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0A2463, #1E3A8A)' }}
        />
        <div className="relative z-10 text-center px-6 py-16">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-bright-blue mb-4">
            Services
          </span>
          <h1
            className="font-satoshi font-bold text-white"
            style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}
          >
            The Core Pillars of Cloud Foundation
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-surface-white py-14 lg:py-20 border-b border-[rgba(10,36,99,0.06)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed">
              Infrastructure that stays reliable is built on layers. Each pillar
              supports the next. Security is woven in, not bolted on. FinOps
              keeps the whole system honest.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* The three core pillars */}
      <section className="bg-surface-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="mb-8">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
              Core Pillars
            </span>
            <h2
              className="font-satoshi font-bold text-text-primary"
              style={{ fontSize: 'clamp(32px, 4vw, 40px)' }}
            >
              Build in order. Run with confidence.
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <PillarCard key={pillar.num} pillar={pillar} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="bg-white py-16 lg:py-20 border-y border-[rgba(10,36,99,0.06)]">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-10">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
              How it fits together
            </span>
            <h2
              className="font-satoshi font-bold text-text-primary"
              style={{ fontSize: 'clamp(32px, 4vw, 40px)' }}
            >
              Security in. FinOps around.
            </h2>
          </ScrollReveal>

          <ArchitectureDiagram />
        </div>
      </section>

      {/* Cross-cutting concerns */}
      <section className="bg-surface-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="mb-8">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
              Across all pillars
            </span>
            <h2
              className="font-satoshi font-bold text-text-primary"
              style={{ fontSize: 'clamp(32px, 4vw, 40px)' }}
            >
              What holds it all together
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {crossCutting.map((item, i) => (
              <CrossCuttingCard key={item.num} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-deep-blue py-16 lg:py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2
              className="font-satoshi font-bold text-white mb-4"
              style={{ fontSize: 'clamp(32px, 4vw, 44px)' }}
            >
              Ready to put the pillars in place?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="text-lg text-white/70 max-w-xl mx-auto mb-8 leading-relaxed">
              I help teams design, implement, and run cloud foundations that are
              secure, cost-aware, and built to last.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <Link
              to="/contact"
              className="inline-flex items-center px-10 py-5 bg-bright-blue text-white text-lg font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all"
            >
              Book a Technical Call
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
