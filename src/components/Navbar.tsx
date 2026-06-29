import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Menu, X, ChevronDown } from 'lucide-react';

type NavItem = {
  label: string;
  desc?: string;
  href?: string;
  color?: string;
  children?: NavItem[];
};

type NavLink =
  | {
      label: string;
      href: string;
      dropdown?: never;
      ref?: never;
      open?: never;
      setOpen?: never;
      items?: never;
    }
  | {
      label: string;
      href?: never;
      dropdown: true;
      ref: React.RefObject<HTMLDivElement | null>;
      open: boolean;
      setOpen: (open: boolean) => void;
      items: NavItem[];
    };

function getPageMode(pathname: string): 'order' | 'chaos' | 'neutral' {
  if (pathname === '/services' || pathname === '/contact') return 'order';
  if (pathname === '/chaos') return 'chaos';
  return 'neutral';
}

const scrambleChars = 'abcdefghijklmnopqrstuvwxyz';

function scrambleText(text: string): string {
  return text
    .split('')
    .map((c) =>
      c === ' ' ? ' ' : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
    )
    .join('');
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [opensourceOpen, setOpensourceOpen] = useState(false);
  const [logoText, setLogoText] = useState('rjakas');
  const [isHoveringLogo, setIsHoveringLogo] = useState(false);
  const location = useLocation();
  const mode = getPageMode(location.pathname);
  const servicesRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const opensourceRef = useRef<HTMLDivElement>(null);

  const navLinks: NavLink[] = [
    {
      label: 'Services',
      dropdown: true,
      ref: servicesRef,
      open: servicesOpen,
      setOpen: setServicesOpen,
      items: [
        {
          label: 'Order',
          desc: 'Boring and stable',
          href: '/services/order',
          color: 'bright-blue',
          children: [
            { label: 'foundations & Architecture', href: '/services/order/foundations-and-architecture' },
            { label: 'Governance & Compliance', href: '/services/order/governance-and-compliance' },
            { label: 'Delivery & Operations', href: '/services/order/delivery-and-operations' },
            { label: 'Visibility & Control', href: '/services/order/visibility-and-control' },
            { label: 'Organizational Design', href: '/services/order/organizational-design' }
          ],
        },
        { label: 'Chaos',
          desc: 'Chaotic, fast but revealing',
          href: '/services/chaos', 
          color: 'chaos-amber', 
          children: [
            { label: 'Break & Discovery', href: '/services/chaos/break-and-discovery' },
            { label: 'Shadow & Sprawl Audits', href: '/services/chaos/shadow-and-sprawl-audits' },
            { label: 'Rapid Experimentation', href: '/services/chaos/rapid-experimentation' }
          ]
        },
      ],
    },
    {
      label: 'Open Source',
      dropdown: true,
      ref: opensourceRef,
      open: opensourceOpen,
      setOpen: setOpensourceOpen,
      items: [
        { label: 'x',
          href: '/open-source', 
          desc: 'Code for building and maintaing',
          color: 'bright-blue',
        },
        { label: 'y',
          href: '/open-source/contributions' ,
          desc: 'Breaking',
          color: 'chaos-amber',
        },
      ],
    },
    {
      label: 'Resources',
      dropdown: true,
      ref: resourcesRef,
      open: resourcesOpen,
      setOpen: setResourcesOpen,
      items: [
        { label: 'Documentation', href: '/resources' },
        { label: 'Blog', href: '/resources' },
      ],
    },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setResourcesOpen(false);
    setOpensourceOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
      if (opensourceRef.current && !opensourceRef.current.contains(e.target as Node)) {
        setOpensourceOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (!isHoveringLogo) {
      setLogoText('rjakas');
      return;
    }

    setLogoText(scrambleText('rjakas'));
    const interval = setInterval(() => {
      setLogoText(scrambleText('rjakas'));
    }, 50);

    return () => clearInterval(interval);
  }, [isHoveringLogo]);

  const dotColor =
    mode === 'order' ? 'bg-bright-blue' : mode === 'chaos' ? 'bg-chaos-amber' : '';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(10,36,99,0.95)] backdrop-blur-xl shadow-lg border-b border-white/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
            onMouseEnter={() => setIsHoveringLogo(true)}
            onMouseLeave={() => setIsHoveringLogo(false)}
          >
            <span
              className={`font-jetbrains text-xl font-bold text-white tracking-wide transition-all ${
                mode === 'chaos' ? 'font-satoshi tracking-tight' : ''
              }`}
            >
              {logoText}
            </span>
            {mode === 'neutral' ? (
              <div className="flex gap-0.5">
                <div className="w-1 h-1 rounded-full bg-bright-blue" />
                <div className="w-1 h-1 rounded-full bg-chaos-amber" />
              </div>
            ) : (
              <div className={`w-1 h-1 rounded-full ${dotColor}`} />
            )}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  ref={link.ref}
                  className="relative"
                >
                  <button
                    onClick={() => link.setOpen(!link.open)}
                    className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${link.open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {link.open && (
                    <div className="absolute top-full mt-2 bg-deep-blue border border-white/10 rounded-lg shadow-xl py-2 min-w-[280px]">
                      {link.items?.map((item) => (
                        <div key={item.label}>
                          <Link
                            to={item.href ?? '/'}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors"
                            onClick={() => link.setOpen(false)}
                          >
                            {item.color ? (
                              <span className={`w-2 h-2 rounded-full bg-${item.color}`} />
                            ) : null}
                            <div>
                              <div className="text-sm text-white">{item.label}</div>
                              {item.desc ? (
                                <div className="text-xs text-white/40">{item.desc}</div>
                              ) : null}
                            </div>
                          </Link>
                          {item.children && item.children.length > 0 && (
                            <div className="border-l border-white/10 ml-6 mr-2 mb-1">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.href ?? '/'}
                                  className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors rounded"
                                  onClick={() => link.setOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href ?? '/'}
                  className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                    location.pathname === (link.href ?? '/')
                      ? 'text-white border-b-2 border-bright-blue'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/rjakas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all hover:scale-[1.02]"
            >
              <Github className="w-4 h-4" />
              <span className="text-sm font-medium">127</span>
            </a>
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-bright-blue text-white text-sm font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition-all"
            >
              Contact
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-white p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-deep-blue flex flex-col">
          <div className="flex items-center justify-between px-6 h-[72px]">
            <span className="font-jetbrains text-xl font-bold text-white">rjakas</span>
            <button onClick={() => setMobileOpen(false)} className="text-white p-2">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col items-center justify-center flex-1 gap-8">
            {[
              { label: 'Services', href: '/services' },
              { label: 'Chaos', href: '/chaos' },
              { label: 'Open Source', href: '/open-source' },
              { label: 'Resources', href: '/resources' },
              { label: 'About', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((link, i) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-satoshi font-semibold text-white hover:text-sky-blue transition-colors"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
