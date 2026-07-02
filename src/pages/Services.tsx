import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import ProcessTimeline from '../components/ProcessTimeline';
import ServiceCard from '../components/ServiceCard';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

const services = [
  {
    num: '01',
    title: 'Cloud & Infrastructure',
    tagline: 'Boring and stable',
    items: [
      'Cloud Migration & Setup (AWS, Azure, Google Cloud)',
      'Cloud Cost Optimization',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Server & Network Management',
    ],
  },
  {
    num: '02',
    title: 'DevOps & Automation',
    tagline: 'Ship with confidence',
    items: [
      'CI/CD Pipeline Setup (GitHub Actions, GitLab, Jenkins)',
      'Containerization & Kubernetes Deployment',
      'Infrastructure Automation & Scripting',
      'Monitoring & Alerting Setup',
    ],
  },
  {
    num: '03',
    title: 'FinOps & Cloud Cost Optimization',
    tagline: 'Spend wisely',
    items: [
      'Cloud billing analysis and budget alerts',
      'Reserved instance and savings plan strategy',
      'Cost allocation and chargeback models',
      'Waste cleanup and right-sizing recommendations',
    ],
  },
  {
    num: '04',
    title: 'Cybersecurity',
    tagline: 'Sleep through audits',
    items: [
      'IAM audit and remediation',
      'Secrets management (Vault, AWS Secrets Manager)',
      'Compliance mapping (SOC 2, Cyber Essentials)',
      'Vulnerability management',
      'Security monitoring setup',
    ],
  },
  {
    num: '05',
    title: 'IT Support & Strategy',
    tagline: 'Keep the lights on and the roadmap clear',
    items: [
      'Fractional CTO and infrastructure advisory',
      'Incident response and on-call process design',
      'Vendor evaluation and tooling decisions',
      'Technical documentation and runbooks',
    ],
  },
  {
    num: '06',
    title: 'AI incorporation & Improvement',
    tagline: 'Use AI without the chaos',
    items: [
      'AI-assisted workflow audits',
      'LLM integration strategy and guardrails',
      'Automation of repetitive engineering tasks',
      'Team training and responsible AI policies',
    ],
  },
];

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
    desc: "Knowledge transfer. Runbooks. Training. You own it when I leave \u2014 but I'm available.",
  },
];

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    const navbarOffset = 77; // 72px navbar + 5px spacing
    const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }, [hash]);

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
              Cloud, DevOps, FinOps, security, support, and AI. One outcome:
              infrastructure you never think about.
            </p>
          </ScrollReveal>

          <div className="flex flex-col items-center gap-6 w-full md:w-[70%] mx-auto">
            {services.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 100} className="w-full">
                <ServiceCard
                  id={slugify(s.title)}
                  num={s.num}
                  title={s.title}
                  tagline={s.tagline}
                  items={s.items}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline
        subtitle="The Process"
        title="From chaos to order. Every time."
        steps={processSteps}
      />
    </>
  );
}
