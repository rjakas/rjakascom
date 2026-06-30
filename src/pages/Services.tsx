import ScrollReveal from '../components/ScrollReveal';
import ProcessTimeline from '../components/ProcessTimeline';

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
    duration: '1 - 2 weeks',
    desc: 'Audit current infrastructure. Identify risks, debt, and quick wins. Document everything.',
  },
  {
    num: '02',
    title: 'Design',
    duration: '2-3 weeks',
    desc: 'Architecture diagrams. Security model. Cost projections. The plan you can show your board.',
  },
  {
    num: '03',
    title: 'Implementation',
    duration: '8-16 weeks',
    desc: 'Terraform modules. CI/CD pipelines. Security hardening. Weekly demos, not surprises.',
  },
  {
    num: '04',
    title: 'Handover',
    duration: '2-4 weeks',
    desc: 'Knowledge transfer. Runbooks. Training. You own it when I leave \u2014 but I\'m available.',
  },
];

export default function Services() {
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

      <ProcessTimeline
        subtitle="The Process"
        title="From chaos to order. Every time."
        steps={processSteps}
      />
    </>
  );
}
