'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ChipProps {
  label: string;
  isSelected: boolean;
  onChange: () => void;
  className?: string;
}

export function Chip({ label, isSelected, onChange, className }: ChipProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onChange}
      className={cn(
        'px-4 py-3 min-h-[44px]',
        'text-base font-medium',
        'border-2 border-black',
        'rounded-full',
        'transition-all duration-150',
        'flex items-center gap-2',
        // Default state
        !isSelected && 'bg-gray-100 text-black hover:bg-gray-200',
        // Selected state
        isSelected && 'bg-black text-white',
        className
      )}
    >
      {/* Checkmark */}
      {isSelected && <span className="text-sm">✓</span>}
      {label}
    </motion.button>
  );
}
