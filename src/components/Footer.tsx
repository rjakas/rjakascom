export default function Footer() {
  return (
    <footer className="bg-deep-blue py-12 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Wordmark */}
          <div className="font-jetbrains text-lg font-bold text-white">
            rjakas
          </div>

          {/* Center: Tagline */}
          <p className="text-sm text-white/50 text-center max-w-md">
            Built with the same care I bring to production systems.
          </p>

          {/* Right: Copyright + Rhythm bars */}
          <div className="flex items-center gap-6">
            {/* Rhythm bars */}
            <div className="flex items-end gap-1 h-8">
              <div className="rhythm-bar" />
              <div className="rhythm-bar" />
              <div className="rhythm-bar" />
              <div className="rhythm-bar" />
              <div className="rhythm-bar" />
            </div>
            <span className="text-sm text-white/50">
              &copy; 2026 Renaldas Jakas
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
