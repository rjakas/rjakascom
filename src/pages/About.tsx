import { useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const techStack = [
  'AWS',
  'Terraform',
  'Kubernetes',
  'Docker',
  'Python',
  'Bash',
  'GitHub Actions',
  'GitLab CI',
  'PostgreSQL',
  'MongoDB',
  'CloudFormation',
  'M365/Entra ID',
];

export default function About() {
  const [hoveredForce, setHoveredForce] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[30vh] flex items-center justify-center bg-deep-blue">
        <div className="relative z-10 text-center px-6 py-20">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-bright-blue mb-4">
            The Engineer
          </span>
          <h1
            className="font-satoshi font-bold text-white max-w-2xl mx-auto leading-tight"
            style={{ fontSize: 'clamp(30px, 4vw, 40px)' }}
          >
            Pedantic about infrastructure. Human about everything else.
          </h1>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-surface-white py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-[40%_60%] gap-12 lg:gap-16">
            {/* Photo Column */}
            <ScrollReveal>
              <div className="lg:sticky lg:top-24">
                <div className="relative max-w-[360px] mx-auto">
                  {/* Sketch border - CSS approximation */}
                  <div className="relative p-3">
                    <div
                      className="absolute inset-0 rounded-lg pointer-events-none"
                      style={{
                        border: '2px dashed rgba(37,99,235,0.4)',
                        borderRadius: '12px',
                        transform: 'rotate(-0.5deg)',
                      }}
                    />
                    <div
                      className="absolute inset-0 rounded-lg pointer-events-none"
                      style={{
                        border: '2px dashed rgba(37,99,235,0.25)',
                        borderRadius: '14px',
                        transform: 'rotate(0.8deg)',
                      }}
                    />
                    <img
                      src="/profile.jpg"
                      alt="Renaldas Jakas"
                      className="w-full rounded-lg relative z-10"
                    />

                    {/* Elevates Teams Badge */}
                    <div className="absolute -top-4 -right-4 z-20 group cursor-pointer">
                      <div className="w-10 h-10 bg-bright-blue/15 hover:bg-bright-blue/30 rounded-full flex items-center justify-center transition-colors">
                        <svg
                          className="w-5 h-5 text-bright-blue"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                          />
                        </svg>
                      </div>
                      <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-[11px] text-bright-blue whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        Elevates teams
                      </span>
                    </div>
                  </div>

                  {/* Hobby icons */}
                  <div className="flex items-center justify-center gap-4 mt-5">
                    {[
                      { icon: '🎸', label: 'Guitar' },
                      { icon: '🏃', label: 'Sports' },
                      { icon: '✏️', label: 'Drawing' },
                    ].map((h) => (
                      <div key={h.label} className="flex items-center gap-1.5">
                        <span className="text-base">{h.icon}</span>
                        <span className="font-jetbrains text-[11px] text-text-muted">
                          {h.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Text Column */}
            <div className="space-y-8">
              <ScrollReveal>
                <p className="text-text-primary leading-relaxed text-[17px]">
                  {/* I&rsquo;m the person who cleans the kitchen when nobody asked. I
                  live with five housemates, and the kitchen stays clean because I
                  keep it that way. Not because someone told me to &mdash; because
                  disorder bothers me, and order creates value. I bring that same
                  energy to cloud infrastructure. */}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <p className="text-text-primary leading-relaxed text-[17px]">
                  {/* I started in IT support, troubleshooting hardware under pressure.
                  Five years later I was designing AWS architectures for a Tier 1
                  bank. That progression taught me something: every system, at
                  every scale, deserves the same care. Understand it. Document it.
                  Secure it. Automate it. */}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <p className="text-text-primary leading-relaxed text-[17px]">
                  {/* I have ADHD. My brain is chaos &mdash; always moving, always
                  connecting, always chasing the next idea. But my output is order.
                  I channel the chaos into structure: clean Terraform modules,
                  documented runbooks, reliable pipelines. The kitchen stays clean.
                  The infrastructure stays boring. That&rsquo;s the job. */}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={450}>
                <p className="text-text-primary leading-relaxed text-[17px] relative">
                  Outside of work I play guitar, draw, and stay active. The
                  discipline of practice - whether it&rsquo;s a chord
                  progression or a Kubernetes manifest - is the same. Show up.
                  Pay attention. Make it better than you found it. I&rsquo;m
                  also{' '}
                  <span
                    className="relative inline cursor-pointer text-bright-blue"
                    onMouseEnter={() => setHoveredForce(true)}
                    onMouseLeave={() => setHoveredForce(false)}
                  >
                    the driving force
                    {hoveredForce && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-ice-blue text-bright-blue text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                        Elevates team standards
                      </span>
                    )}
                  </span>{' '}
                  for improvement in my team. I believe people rise to the
                  standard you set.
                </p>
              </ScrollReveal>

              {/* Tech Stack Tags */}
              <ScrollReveal delay={600}>
                <div className="pt-6">
                  <span className="block font-jetbrains text-[11px] font-medium uppercase text-text-muted mb-3">
                    Tools I work with
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((tag) => (
                      <span
                        key={tag}
                        className="font-jetbrains text-xs bg-ice-blue text-deep-blue px-3.5 py-1.5 rounded-full hover:bg-bright-blue hover:text-white hover:scale-[1.02] transition-all cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-deep-blue py-24 lg:py-32">
        <div className="max-w-xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-satoshi font-bold text-4xl text-white mb-8">
              Now you know the human. Let&rsquo;s talk infrastructure.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-bright-blue text-white font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all mb-4"
            >
              Book a Technical Call
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={350}>
            <div className="mt-4">
              <span className="text-sky-blue">Or just say hi &rarr;</span>{' '}
              <a
                href="mailto:renaldasjakas@gmail.com"
                className="text-sky-blue hover:text-white transition-colors"
              >
                renaldasjakas@gmail.com
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
