'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SelectionCardProps {
  icon: string;
  label: string;
  isSelected: boolean;
  onChange: () => void;
  type?: 'checkbox' | 'radio';
  className?: string;
}

export function SelectionCard({
  icon,
  label,
  isSelected,
  onChange,
  type = 'checkbox',
  className,
}: SelectionCardProps) {
  return (
    <label className={cn('cursor-pointer group relative block', className)}>
      <input
        type={type}
        checked={isSelected}
        onChange={onChange}
        className="peer sr-only"
      />
      <motion.div
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'flex items-center gap-4 pl-4 pr-12 py-4',
          'bg-white border-2 border-black',
          'shadow-soft',
          'transition-all duration-200',
          'hand-drawn-border-sm',
          // Selected state
          isSelected && 'bg-black text-white shadow-sketch',
          // Hover state (when not selected)
          !isSelected && 'hover:shadow-sketch-sm'
        )}
      >
        {/* Icon circle */}
        <div
          className={cn(
            'flex items-center justify-center',
            'w-10 h-10 min-w-[40px]',
            'border-2 border-black rounded-full',
            'bg-white text-black',
            'shrink-0'
          )}
        >
          <span className="text-2xl">{icon}</span>
        </div>

        {/* Label */}
        <span className="text-base font-bold font-[family-name:var(--font-body)]">
          {label}
        </span>

        {/* Check indicator */}
        <div
          className={cn(
            'absolute right-4 top-1/2 -translate-y-1/2',
            'opacity-0 transition-opacity',
            isSelected && 'opacity-100'
          )}
        >
          <span className="text-white text-2xl">✓</span>
        </div>
      </motion.div>
    </label>
  );
}
