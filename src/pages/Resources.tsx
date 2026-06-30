import { Link } from 'react-router-dom';
import {
  BookOpen,
  MessageSquare,
  Link as LinkIcon,
  PenTool,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import UnderConstruction from '../components/UnderConstruction';

const cards = [
  {
    icon: BookOpen,
    iconColor: 'text-bright-blue',
    title: 'Documentation',
    desc: 'Docs for all open-source projects. Organized by project, written for humans.',
    subItems: [
      'terraform-aws-vpc',
      'k8s-debug-kit',
      'gha-templates',
      'docs-4-infra',
      'tf-module-scaffold',
    ],
    cta: 'Browse all docs \u2192',
    href: '/resources',
  },
  {
    icon: MessageSquare,
    iconColor: 'text-chaos-amber',
    title: 'Slack Community',
    desc: 'Ask questions. Share wins. Complain about Terraform. A small, friendly group of infrastructure people.',
    note: 'No spam. No vendors. Just engineers.',
    cta: 'Join the Slack \u2192',
    href: '/resources',
  },
  {
    icon: LinkIcon,
    iconColor: 'text-success-green',
    title: 'Curated Links',
    desc: 'Tools, articles, and references I actually use. Updated when I find something worth sharing.',
    cta: 'See the list \u2192',
    href: '/resources',
  },
  {
    icon: PenTool,
    iconColor: 'text-text-muted',
    title: 'Blog',
    desc: 'If and when I write. Infrastructure opinions, war stories, and things I learned the hard way.',
    state: 'First post coming soon',
    cta: null,
    href: null,
    disabled: true,
  },
];

export default function Resources() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[30vh] flex items-center justify-center bg-deep-blue">
        <div className="relative z-10 text-center px-6 py-20">
          <h1
            className="font-satoshi font-bold text-white mb-3"
            style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}
          >
            Resources
          </h1>
          <p className="text-lg text-white/60">
            Documentation, community, and things worth reading.
          </p>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative">
            <div className="grid md:grid-cols-2 gap-6 opacity-60">
              {cards.map((card, i) => (
                <ScrollReveal key={card.title} delay={i * 100}>
                  <div
                    className={`bg-white border border-[rgba(10,36,99,0.08)] rounded-xl p-8 lg:p-10 hover:-translate-y-1 hover:border-bright-blue hover:shadow-[0_12px_32px_rgba(10,36,99,0.08)] transition-all duration-250 h-full ${
                      card.disabled ? 'opacity-70' : ''
                    }`}
                  >
                    <card.icon className={`w-6 h-6 ${card.iconColor} mb-5`} />
                    <h3 className="font-inter font-bold text-xl text-text-primary mb-3">
                      {card.title}
                    </h3>
                    <p className="text-text-secondary text-[15px] leading-relaxed mb-5">
                      {card.desc}
                    </p>

                    {'subItems' in card && card.subItems && (
                      <ul className="space-y-1 mb-5">
                        {card.subItems.map((item) => (
                          <li
                            key={item}
                            className="font-jetbrains text-xs text-text-muted"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {card.cta && card.href ? (
                      <Link
                        to={card.href}
                        className="text-sm font-medium text-bright-blue hover:text-deep-blue transition-colors"
                      >
                        {card.cta}
                      </Link>
                    ) : null}

                    {'note' in card && card.note && (
                      <p className="text-xs text-text-muted mt-3">
                        {card.note}
                      </p>
                    )}

                    {'state' in card && card.state && (
                      <p className="font-jetbrains text-xs text-text-muted italic">
                        {card.state}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface-white/40 p-6">
              <UnderConstruction dark={false} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
