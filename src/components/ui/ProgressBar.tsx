'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export function ProgressBar({ currentStep, totalSteps, className }: ProgressBarProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className={cn('flex flex-col gap-2 w-full max-w-md mx-auto', className)}>
      {/* Labels */}
      <div className="flex justify-between items-end px-1">
        <span className="text-sm font-bold text-black uppercase tracking-widest">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-xs font-bold text-black border-2 border-black bg-white px-2 py-0.5 transform rotate-3">
          {percentage}%
        </span>
      </div>

      {/* Progress bar container */}
      <div className="h-4 w-full border-2 border-black rounded-full p-0.5 bg-white">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-accent-yellow border border-black rounded-full relative overflow-hidden"
        >
          {/* Diagonal stripes overlay */}
          <div className="absolute inset-0 progress-stripes" />
        </motion.div>
      </div>
    </div>
  );
}
