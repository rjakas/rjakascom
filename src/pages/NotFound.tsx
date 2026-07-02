import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { path: '/home', label: 'rjakas.com', href: '/' },
  { path: '/services', label: 'What I do', href: '/services' },
  { path: '/open-source', label: 'Open source', href: '/open-source' },
  { path: '/about', label: 'The human', href: '/about' },
  { path: '/contact', label: 'Say hi', href: '/contact' },
];

export default function NotFound() {
  const [typedLines, setTypedLines] = useState<
    { text: string; color?: string; href?: string }[]
  >([]);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [chaosMode, setChaosMode] = useState(false);
  const [orderMode, setOrderMode] = useState(false);
  const bufferRef = useRef('');

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  // Terminal typing sequence
  useEffect(() => {
    const sequence = [
      { delay: 600, text: 'rj@rjakas:~$ find / -name "that-page"' },
      {
        delay: 1500,
        text: "find: 'that-page': No such file or directory",
        color: '#F59E0B',
      },
      {
        delay: 2000,
        text: 'rj@rjakas:~$ # Hmm. Let me check if you typed it wrong...',
        color: 'rgba(255,255,255,0.35)',
      },
      {
        delay: 3000,
        text: "rj@rjakas:~$ # Nope. It's definitely not here.",
        color: 'rgba(255,255,255,0.35)',
      },
      {
        delay: 4000,
        text: 'rj@rjakas:~$ # But hey, these pages DO exist:',
        color: 'rgba(255,255,255,0.35)',
      },
      { delay: 5000, text: '' },
      { delay: 5200, text: '/home', color: '#22C55E', href: '/' },
      { delay: 5400, text: '/services', color: '#22C55E', href: '/services' },
      {
        delay: 5600,
        text: '/open-source',
        color: '#22C55E',
        href: '/open-source',
      },
      { delay: 5800, text: '/about', color: '#22C55E', href: '/about' },
      { delay: 6000, text: '/contact', color: '#22C55E', href: '/contact' },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    sequence.forEach(({ delay, text, color, href }) => {
      const timer = setTimeout(() => {
        setTypedLines((prev) => [...prev, { text, color, href }]);
      }, delay);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Typing detection Easter egg
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    bufferRef.current += e.key.toLowerCase();
    if (bufferRef.current.length > 10) {
      bufferRef.current = bufferRef.current.slice(-10);
    }
    if (bufferRef.current.includes('chaos')) {
      setChaosMode(true);
      setOrderMode(false);
      setTimeout(() => setChaosMode(false), 2000);
      bufferRef.current = '';
    }
    if (bufferRef.current.includes('order')) {
      setOrderMode(true);
      setChaosMode(false);
      setTimeout(() => setOrderMode(false), 500);
      bufferRef.current = '';
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const bgClass = chaosMode
    ? 'bg-chaos-coral'
    : orderMode
      ? 'bg-deep-blue'
      : 'bg-terminal-black';

  const text404Color = chaosMode
    ? 'text-chaos-pink'
    : orderMode
      ? 'text-bright-blue'
      : 'text-chaos-amber';

  return (
    <div
      className={`min-h-[100dvh] flex flex-col items-center justify-center px-6 relative transition-colors duration-300 ${bgClass}`}
    >
      {/* Rhythm bars at bottom */}
      <div className="fixed bottom-0 left-0 right-0 flex items-end justify-center gap-1 py-2">
        {[12, 24, 18, 32, 16].map((h, i) => (
          <div
            key={i}
            className="w-[3px] rounded-sm"
            style={{
              height: `${h}px`,
              backgroundColor: 'rgba(255,255,255,0.04)',
            }}
          />
        ))}
      </div>

      {/* 404 Text */}
      <div
        className={`transition-all duration-500 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
      >
        <h1
          className={`font-satoshi font-black ${text404Color} text-center leading-none select-none transition-colors duration-300`}
          style={{
            fontSize: 'clamp(120px, 20vw, 200px)',
            transform: chaosMode ? 'rotate(2deg) scale(1.1)' : 'rotate(-2deg)',
            transition: 'transform 300ms, color 300ms',
          }}
        >
          404
        </h1>
      </div>

      {/* Subtitle */}
      <p
        className={`text-white text-xl text-center mt-6 mb-12 max-w-md transition-all duration-300 delay-200 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        This page doesn&apos;t exist. Yet. Or ever. Hard to say.
      </p>

      {/* Terminal */}
      <div
        className={`w-full max-w-lg transition-all duration-400 delay-400 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="rounded-xl border border-white/[0.08] overflow-hidden bg-terminal-black">
          {/* Title bar */}
          <div
            className="h-9 flex items-center px-4 gap-2"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="ml-3 font-jetbrains text-xs text-white/30">
              rj@rjakas:~
            </span>
          </div>

          {/* Terminal content */}
          <div className="p-4 font-jetbrains text-[13px] leading-relaxed min-h-[180px]">
            {typedLines.map((line, i) => {
              // Render clickable links
              if (line.href) {
                const path = line.text;
                const label = links.find((l) => l.path === path)?.label ?? '';
                return (
                  <div key={i} className="transition-opacity duration-200">
                    <Link to={line.href} className="hover:underline">
                      <span style={{ color: '#22C55E' }}>{path}</span>
                      <span className="text-white/50 mx-2">&rarr;</span>
                      <span className="text-sky-blue">{label}</span>
                    </Link>
                  </div>
                );
              }

              return (
                <div
                  key={i}
                  className="transition-opacity duration-200"
                  style={{ color: line.color ?? 'rgba(255,255,255,0.8)' }}
                >
                  {line.text}
                </div>
              );
            })}

            {/* Final prompt with blinking cursor */}
            <div className="mt-2 flex items-center">
              <span className="text-terminal-green">rj@rjakas:~$ </span>
              {cursorVisible && (
                <span className="w-2 h-4 bg-terminal-green ml-0.5" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className={`mt-12 transition-all duration-300 delay-[700ms] ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <Link
          to="/"
          className="inline-flex items-center px-8 py-4 bg-chaos-amber text-terminal-black font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.25)] active:scale-95 transition-all"
        >
          Take me home &rarr;
        </Link>
      </div>
    </div>
  );
}
