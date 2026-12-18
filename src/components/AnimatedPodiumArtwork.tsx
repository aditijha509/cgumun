import { useState } from 'react';
import { HERO_ARTWORK_PATH } from '../data/munData';
import { GlobePulse } from './ui/component';

export function AnimatedPodiumArtwork() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative bg-[#090808] w-full aspect-[1672/941] overflow-hidden">
      {/* Rotating globe behind the masked stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] z-0 w-[44%] -translate-x-1/2 -translate-y-1/2"
      >
        <GlobePulse />
      </div>

      {!imageFailed ? (
        <img
          src={HERO_ARTWORK_PATH}
          alt="Minimalist illuminated United Nations assembly podium with hanging banners and delegate seating in obsidian black"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="hero-artwork-mask relative z-10 h-full w-full object-contain object-center"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(244,241,234,0.08),transparent_70%)]">
          <div className="text-center">
            <p className="font-serif italic text-3xl text-[#E5DFD3]">CGUMUN Assembly</p>
            <p className="mt-2 text-xs text-[#8E8A81]">United Nations Chamber</p>
          </div>
        </div>
      )}

      {/* Minimal outer-edge blending into #030303 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 bg-gradient-to-r from-[#030303]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 bg-gradient-to-l from-[#030303]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-5 bg-gradient-to-b from-[#030303]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-5 bg-gradient-to-t from-[#030303]/65 to-transparent"
      />
    </div>
  );
}
