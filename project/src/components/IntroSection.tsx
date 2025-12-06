import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface IntroSectionProps {
  onBegin: () => void;
}

function IntroSection({ onBegin }: IntroSectionProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-rose-900/20 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,182,193,0.1)_0%,_transparent_70%)]"></div>

      <div
        className={`text-center z-10 px-6 transition-all duration-1500 ease-out transform ${
          showContent
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="mb-8 flex justify-center">
          <Heart
            className="text-rose-300 animate-pulse"
            size={48}
            fill="currentColor"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-serif text-rose-50 mb-6 tracking-tight">
          Happy 6th Date & Anniversary
        </h1>

        <p className="text-xl md:text-2xl text-rose-200/80 mb-12 font-light max-w-2xl mx-auto">
          For the girl who makes everything feel right.
        </p>

        <button
          onClick={onBegin}
          className="group relative px-10 py-4 bg-rose-500/20 hover:bg-rose-500/30 text-rose-100 rounded-full
                     transition-all duration-500 ease-out border border-rose-300/30 hover:border-rose-300/50
                     hover:scale-105 hover:shadow-[0_0_30px_rgba(251,113,133,0.3)]"
        >
          <span className="text-lg font-light tracking-wide">Tap to begin</span>
        </button>
      </div>
    </div>
  );
}

export default IntroSection;
