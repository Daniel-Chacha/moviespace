'use client'

import type { StreamSource } from '../lib/vidsrc';

type PlayerControlsProps = {
  sources: StreamSource[];
  selected: number;
  onSelect: (index: number) => void;
  onReload: () => void;
  className?: string;
};

const btn = 'text-xs px-3 py-1.5 rounded text-white transition-colors';

// Recourse when the stream is down or blocked (adblock/DNS/ISP): switch
// provider, remount the player, or open it in its own tab.
export const PlayerControls = ({
  sources,
  selected,
  onSelect,
  onReload,
  className = '',
}: PlayerControlsProps) => (
  <div className={`flex flex-wrap gap-2 ${className}`}>
    {sources.length > 1 &&
      sources.map((s, i) => (
        <button
          key={s.label}
          onClick={() => onSelect(i)}
          aria-pressed={i === selected}
          className={`${btn} ${
            i === selected
              ? 'bg-cyan-500/30 ring-1 ring-cyan-300'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          {s.label}
        </button>
      ))}
    <button onClick={onReload} className={`${btn} bg-white/10 hover:bg-white/20`}>
      ⟳ Reload player
    </button>
    <a
      href={sources[selected]?.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btn} bg-white/10 hover:bg-white/20`}
    >
      Open ↗
    </a>
  </div>
);
