import { useState, useEffect, useRef } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import UnderConstruction from '../components/UnderConstruction';

const steps = [
  'Tell me about your infrastructure.',
  "I'll ask questions. Probably a lot of them.",
  'We figure out if I can help.',
  'If yes, we plan. If no, you still got free advice.',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [checksVisible, setChecksVisible] = useState<boolean[]>([
    false,
    false,
    false,
    false,
  ]);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reveal checks one by one
            steps.forEach((_, i) => {
              setTimeout(() => {
                setChecksVisible((prev) => {
                  const next = [...prev];
                  next[i] = true;
                  return next;
                });
              }, i * 400);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="bg-deep-blue min-h-[calc(100dvh-72px)]">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div>
            <ScrollReveal>
              <h1
                className="font-satoshi font-bold text-white mb-4"
                style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}
              >
                Let&rsquo;s talk infrastructure.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-lg text-white/70 mb-12">
                30-minute technical call. No sales pitch. Just engineering.
              </p>
            </ScrollReveal>

            {/* Steps */}
            <div ref={stepsRef} className="space-y-6 mb-12">
              {steps.map((step, i) => (
                <ScrollReveal key={i} delay={300 + i * 150}>
                  <div className="flex items-center gap-4">
                    <span className="font-jetbrains text-xl font-bold text-bright-blue w-8 text-right shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-white flex-1">{step}</p>
                    <div
                      className={`w-5 h-5 rounded-full bg-success-green flex items-center justify-center shrink-0 transition-all duration-300 ${
                        checksVisible[i]
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-0'
                      }`}
                      style={{
                        transitionTimingFunction:
                          'cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Direct Links */}
            <ScrollReveal delay={800}>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="mailto:renaldasjakas@gmail.com"
                  className="flex items-center gap-2 text-sm text-sky-blue hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  renaldasjakas@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/renaldas-jakas-82b064200/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-sky-blue hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="hover:text-white transition-colors cursor-pointer">
                    LinkedIn
                  </span>
                </a>
                <a
                  href="https://github.com/rjakas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-sky-blue hover:text-white transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column — Form */}
          <ScrollReveal delay={300}>
            <div className="relative bg-white/5 border border-white/[0.08] rounded-xl p-8 lg:p-12">
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-deep-blue/70 backdrop-blur-sm rounded-xl p-6">
                <UnderConstruction />
              </div>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-jetbrains text-[11px] font-medium uppercase tracking-wider text-white/50 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-white/35 focus:border-bright-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.2)] focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-jetbrains text-[11px] font-medium uppercase tracking-wider text-white/50 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-white/35 focus:border-bright-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.2)] focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-jetbrains text-[11px] font-medium uppercase tracking-wider text-white/50 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company (optional)"
                      className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-white/35 focus:border-bright-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.2)] focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-jetbrains text-[11px] font-medium uppercase tracking-wider text-white/50 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your infrastructure..."
                      rows={4}
                      required
                      className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-white/35 focus:border-bright-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.2)] focus:outline-none transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-bright-blue text-white font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] active:scale-[0.98] transition-all"
                  >
                    Send
                  </button>
                  <p className="text-xs text-white/35 text-center">
                    No spam. No lists. Your info stays between us.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <p className="text-success-green text-base mb-2">
                    Message sent. I&rsquo;ll get back to you within 24 hours.
                  </p>
                  <p className="text-white/50 text-sm">
                    If it&rsquo;s urgent, email me directly.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
