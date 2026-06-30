import { Construction, Hammer } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function UnderConstruction() {
  return (
    <ScrollReveal>
      <div className="relative overflow-hidden rounded-lg border-2 border-dashed border-chaos-amber/40 bg-chaos-amber/5 p-8 text-center">
        {/* animated hazard stripe */}
        <div
          className="absolute top-0 left-0 right-0 h-3 animate-pulse"
          style={{
            background:
              'repeating-linear-gradient(45deg, rgba(245,158,11,0.9), rgba(245,158,11,0.9) 12px, rgba(0,0,0,0.6) 12px, rgba(0,0,0,0.6) 24px)',
          }}
        />

        <div className="flex items-center justify-center gap-4 mt-2 mb-5">
          <Construction className="w-10 h-10 text-chaos-amber" />
          <Hammer className="w-8 h-8 text-white/70 animate-bounce" />
        </div>

        <h3 className="font-satoshi font-bold text-2xl text-white mb-2">
          Pardon the dust!
        </h3>
        <p className="text-white/60 max-w-md mx-auto mb-4">
          This corner of the site is still being welded together. Hard hats
          required beyond this point.
        </p>

        <div className="inline-flex items-center gap-2 font-jetbrains text-xs uppercase tracking-wider text-chaos-amber bg-black/30 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-chaos-amber animate-pulse" />
          Work in progress
        </div>
      </div>
    </ScrollReveal>
  );
}
