// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Heart } from 'lucide-react';

export function AffinityBar({
  affinity,
  maxAffinity = 100,
  name,
  avatarEmoji = '✿'
}) {
  const percentage = Math.min(affinity / maxAffinity * 100, 100);
  const level = affinity >= 80 ? {
    label: '心心相印',
    color: 'text-sakura-500',
    bg: 'bg-sakura-400'
  } : affinity >= 50 ? {
    label: '惺惺相惜',
    color: 'text-sakura-400',
    bg: 'bg-sakura-300'
  } : affinity >= 20 ? {
    label: '初识芳容',
    color: 'text-lavender-500',
    bg: 'bg-lavender-200'
  } : {
    label: '萍水相逢',
    color: 'text-lavender-400',
    bg: 'bg-lavender-100'
  };
  return <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-sakura-100/50">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-sm">
            {avatarEmoji}
          </div>
          <span className="font-serif-sc text-sm font-semibold text-sakura-800">
            {name}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Heart size={14} className={level.color} fill={affinity >= 80 ? 'currentColor' : 'none'} />
          <span className={`text-xs font-wenkai font-bold ${level.color}`}>
            {level.label}
          </span>
        </div>
      </div>
      <div className="relative h-2 bg-lavender-50 rounded-full overflow-hidden">
        <div className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${level.bg}`} style={{
        width: `${percentage}%`
      }} />
        {affinity >= 80 && <div className="absolute left-0 top-0 h-full rounded-full animate-pulse-glow" style={{
        width: `${percentage}%`
      }} />}
      </div>
      <div className="text-right mt-1">
        <span className="text-[10px] font-wenkai text-lavender-400">
          {affinity}/{maxAffinity}
        </span>
      </div>
    </div>;
}