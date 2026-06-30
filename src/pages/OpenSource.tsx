import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const repos = [
  {
    name: 'terraform-aws-vpc',
    desc: 'Opinionated VPC module with security defaults',
    lang: 'HCL',
    stars: 47,
    updated: '2 weeks ago',
    hasDocs: true,
  },
  {
    name: 'k8s-debug-kit',
    desc: 'kubectl plugin for rapid troubleshooting',
    lang: 'Go',
    stars: 23,
    updated: '1 month ago',
    hasDocs: true,
  },
  {
    name: 'gha-templates',
    desc: 'Reusable GitHub Actions workflows',
    lang: 'YAML',
    stars: 31,
    updated: '3 weeks ago',
    hasDocs: true,
  },
  {
    name: 'docs-4-infra',
    desc: 'Infrastructure documentation templates',
    lang: 'Markdown',
    stars: 12,
    updated: '2 months ago',
    hasDocs: true,
  },
  {
    name: 'aws-cost-alerts',
    desc: 'Lambda-based AWS cost anomaly detection',
    lang: 'Python',
    stars: 8,
    updated: '3 months ago',
    hasDocs: false,
  },
  {
    name: 'tf-module-scaffold',
    desc: 'Scaffold for new Terraform modules with tests and docs',
    lang: 'HCL',
    stars: 15,
    updated: '1 month ago',
    hasDocs: true,
  },
];

export default function OpenSource() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-terminal-black overflow-hidden">
        {/* Amber grid */}
        <div
          className="absolute inset-0 opacity-[0.08]"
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
        <div className="relative z-10 text-center px-6 py-24">
          <h1
            className="font-satoshi font-bold text-white mb-4"
            style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}
          >
            Open source is how I learn.
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Everything here is free to use, fork, and improve. If it helped you,
            star it. If it broke, open an issue.
          </p>
        </div>
      </section>

      {/* Repository List */}
      <section className="bg-terminal-black py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-chaos-amber mb-6">
              All Repositories
            </span>
          </ScrollReveal>

          {/* Table header */}
          <ScrollReveal>
            <div className="hidden md:grid grid-cols-[1.5fr_2.5fr_0.8fr_0.8fr_1fr_1fr] gap-4 pb-3 border-b border-chaos-amber/15">
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Name
              </span>
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Description
              </span>
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Language
              </span>
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Stars
              </span>
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Updated
              </span>
              <span className="font-inter text-xs font-semibold uppercase tracking-wider text-white/40">
                Docs
              </span>
            </div>
          </ScrollReveal>

          {/* Repo rows */}
          <div>
            {repos.map((repo, i) => (
              <ScrollReveal key={repo.name} delay={i * 60}>
                <div className="group grid grid-cols-1 md:grid-cols-[1.5fr_2.5fr_0.8fr_0.8fr_1fr_1fr] gap-2 md:gap-4 py-4 border-b border-chaos-amber/15 hover:bg-chaos-amber/5 transition-colors px-2 -mx-2 rounded">
                  <a
                    href={`https://github.com/rjakas/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-jetbrains text-[15px] text-chaos-amber hover:text-white transition-colors"
                  >
                    {repo.name}
                  </a>
                  <span
                    className={`text-sm ${
                      repo.hasDocs ? 'text-white/70' : 'text-white/40 italic'
                    }`}
                  >
                    {repo.desc}
                  </span>
                  <span className="font-jetbrains text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full w-fit">
                    {repo.lang}
                  </span>
                  <span className="font-jetbrains text-xs text-white/40">
                    &#9733; {repo.stars}
                  </span>
                  <span className="text-xs text-white/40">{repo.updated}</span>
                  {repo.hasDocs ? (
                    <Link
                      to="/resources"
                      className="text-[13px] font-medium text-sky-blue hover:underline transition-colors"
                    >
                      Read docs &rarr;
                    </Link>
                  ) : (
                    <span className="text-xs text-white/40 italic">
                      Docs coming soon
                    </span>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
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
    </>
  );
}
