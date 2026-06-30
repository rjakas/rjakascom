import { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';

export interface ProcessStep {
  num: string;
  title: string;
  duration: string;
  desc: string;
}

interface ProcessTimelineProps {
  subtitle: string;
  title: string;
  steps: ProcessStep[];
}

export default function ProcessTimeline({
  subtitle,
  title,
  steps,
}: ProcessTimelineProps) {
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
    <section className="bg-surface-white border-t border-[rgba(10,36,99,0.06)] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6" ref={timelineRef}>
        <ScrollReveal className="mb-16">
          <span className="inline-block font-jetbrains text-xs font-medium uppercase tracking-[0.08em] text-text-muted mb-3">
            {subtitle}
          </span>
          <h2 className="font-satoshi font-bold text-4xl text-text-primary">
            {title}
          </h2>
        </ScrollReveal>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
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
            {steps.map((step, i) => (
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
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-bright-blue/30">
            <div
              className="w-full bg-bright-blue transition-all duration-2000 ease-in-out"
              style={{ height: lineDrawn ? '100%' : '0%' }}
            />
          </div>
          <div className="space-y-10">
            {steps.map((step, i) => (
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
  );
}
