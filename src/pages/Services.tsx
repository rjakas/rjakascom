import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const services = [
  {
    num: '01',
    title: 'Cloud Foundation',
    tagline: 'Build it right from day one',
    items: [
      'Multi-account AWS architecture',
      'VPC design and networking',
      'IAM strategy (least-privilege)',
      'Cost optimization and tagging',
      'Compliance alignment (SOC 2, Cyber Essentials)',
    ],
  },
  {
    num: '02',
    title: 'Kubernetes Operations',
    tagline: 'Containers that stay running',
    items: [
      'EKS cluster design and hardening',
      'Helm chart management',
      'Autoscaling (HPA, Cluster Autoscaler)',
      'Pod security policies',
      'GitOps with ArgoCD/Flux',
    ],
  },
  {
    num: '03',
    title: 'CI/CD Architecture',
    tagline: 'Ship with confidence',
    items: [
      'GitHub Actions / GitLab CI pipeline design',
      'Automated testing gates',
      'Blue-green deployments',
      'Rollback strategies',
      'Secret management in pipelines',
    ],
  },
  {
    num: '04',
    title: 'Security & Compliance',
    tagline: 'Sleep through audits',
    items: [
      'IAM audit and remediation',
      'Secrets management (Vault, AWS Secrets Manager)',
      'Compliance mapping (SOC 2, Cyber Essentials)',
      'Vulnerability management',
      'Security monitoring setup',
    ],
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discovery',
    duration: '1\u20132 weeks',
    desc: 'Audit current infrastructure. Identify risks, debt, and quick wins. Document everything.',
  },
  {
    num: '02',
    title: 'Design',
    duration: '2\u20133 weeks',
    desc: 'Architecture diagrams. Security model. Cost projections. The plan you can show your board.',
  },
  {
    num: '03',
    title: 'Implementation',
    duration: '8\u201316 weeks',
    desc: 'Terraform modules. CI/CD pipelines. Security hardening. Weekly demos, not surprises.',
  },
  {
    num: '04',
    title: 'Handover',
    duration: '2\u20134 weeks',
    desc: 'Knowledge transfer. Runbooks. Training. You own it when I leave \u2014 but I\'m available.',
  },
];

export default function Services() {
  const [lineDrawn, setLineDrawn] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLineDrawn(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-deep-blue overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0A2463, #1E3A8A)' }}
        />
        <div className="relative z-10 text-center px-6 py-24">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-bright-blue mb-4">
            Consultancy Services
          </span>
          <h1
            className="font-satoshi font-bold text-white"
            style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}
          >
            Order. Structure. Production.
          </h1>
        </div>
      </section>

      {/* Service Grid */}
      <section className="bg-surface-white py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="mb-12">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
              What I Do
            </span>
            <p className="text-lg text-text-secondary max-w-xl">
              Four disciplines. One outcome: infrastructure you never think about.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 100}>
                <div className="group bg-white border border-[rgba(10,36,99,0.06)] rounded-xl p-8 lg:p-10 hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] transition-all duration-250 relative">
                  <span className="absolute top-4 right-4 font-jetbrains text-xs font-medium text-text-muted bg-[rgba(10,36,99,0.06)] px-2 py-1 rounded">
                    {s.num}
                  </span>
                  <h3 className="font-inter font-bold text-xl text-text-primary mb-2">
                    {s.title}
                  </h3>
                  <p className="text-text-secondary italic text-base mb-5">
                    &ldquo;{s.tagline}&rdquo;
                  </p>
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-text-secondary text-[15px] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-bright-blue mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="bg-surface-white border-t border-[rgba(10,36,99,0.06)] py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6" ref={timelineRef}>
          <ScrollReveal className="mb-16">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
              The Process
            </span>
            <h2 className="font-satoshi font-bold text-4xl text-text-primary">
              From chaos to order. Every time.
            </h2>
          </ScrollReveal>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            {/* SVG connecting line */}
            <svg
              className="absolute top-6 left-0 w-full h-2"
              preserveAspectRatio="none"
            >
              <line
                x1="60"
                y1="1"
                x2="calc(100% - 60px)"
                y2="1"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset={lineDrawn ? 0 : 1000}
                style={{ transition: 'stroke-dashoffset 2s ease-in-out' }}
              />
            </svg>

            <div className="grid grid-cols-4 gap-8">
              {processSteps.map((step, i) => (
                <div
                  key={step.num}
                  className={`text-center transition-all duration-500 ${
                    lineDrawn
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${i * 500}ms` }}
                >
                  <div className="w-12 h-12 rounded-full border-2 border-bright-blue bg-surface-white flex items-center justify-center mx-auto mb-6">
                    <span className="font-jetbrains text-base font-bold text-bright-blue">
                      {step.num}
                    </span>
                  </div>
                  <h4 className="font-inter font-bold text-lg text-text-primary mb-1">
                    {step.title}
                  </h4>
                  <span className="font-jetbrains text-xs text-text-muted">
                    {step.duration}
                  </span>
                  <p className="text-text-secondary text-[15px] mt-3 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-bright-blue/30">
              <div
                className="w-full bg-bright-blue transition-all duration-2000 ease-in-out"
                style={{ height: lineDrawn ? '100%' : '0%' }}
              />
            </div>
            <div className="space-y-10">
              {processSteps.map((step, i) => (
                <div
                  key={step.num}
                  className={`relative transition-all duration-500 ${
                    lineDrawn
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${i * 500}ms` }}
                >
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full border-2 border-bright-blue bg-surface-white flex items-center justify-center">
                    <span className="font-jetbrains text-[10px] font-bold text-bright-blue">
                      {step.num}
                    </span>
                  </div>
                  <h4 className="font-inter font-bold text-lg text-text-primary mb-1">
                    {step.title}
                  </h4>
                  <span className="font-jetbrains text-xs text-text-muted">
                    {step.duration}
                  </span>
                  <p className="text-text-secondary text-[15px] mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
