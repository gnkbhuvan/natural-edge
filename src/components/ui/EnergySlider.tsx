'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface EnergySliderProps {
  value: number;
  onChange: (value: number) => void;
  leftLabel: string;
  rightLabel: string;
  leftEmoji?: string;
  rightEmoji?: string;
  className?: string;
}

export function EnergySlider({
  value,
  onChange,
  leftLabel,
  rightLabel,
  leftEmoji = '😴',
  rightEmoji = '⚡',
  className,
}: EnergySliderProps) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className={cn('w-full', className)}>
      {/* Labels */}
      <div className="flex justify-between items-center mb-3 px-1">
        <span className="text-sm text-text-secondary flex items-center gap-1">
          <span className="text-lg">{leftEmoji}</span>
          {leftLabel}
        </span>
        <span className="text-sm text-text-secondary flex items-center gap-1">
          {rightLabel}
          <span className="text-lg">{rightEmoji}</span>
        </span>
      </div>

      {/* Slider container */}
      <div className="relative h-12 px-2">
        {/* Track */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-3 bg-gray-200 border-2 border-black rounded-full" />

        {/* Filled track */}
        <motion.div
          className="absolute top-1/2 left-0 -translate-y-1/2 h-3 bg-accent-yellow border-2 border-black rounded-full"
          style={{ width: `${(value / 5) * 100}%` }}
          animate={{ width: `${(value / 5) * 100}%` }}
        />

        {/* Step indicators */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => onChange(step)}
              className={cn(
                'w-6 h-6 rounded-full border-2 border-black',
                'flex items-center justify-center text-xs font-bold',
                'transition-all duration-150',
                'hover:scale-110',
                step <= value ? 'bg-accent-yellow' : 'bg-white'
              )}
            >
              {step}
            </button>
          ))}
        </div>

        {/* Hidden native input for accessibility */}
        <input
          type="range"
          min={1}
          max={5}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label={`${leftLabel} to ${rightLabel}`}
        />
      </div>

      {/* Current value indicator */}
      <div className="text-center mt-3">
        <span className="text-sm font-bold text-black">
          {value === 1 && leftLabel}
          {value === 2 && 'Somewhat ' + leftLabel.toLowerCase()}
          {value === 3 && 'Neutral'}
          {value === 4 && 'Somewhat ' + rightLabel.toLowerCase()}
          {value === 5 && rightLabel}
        </span>
      </div>
    </div>
  );
}
