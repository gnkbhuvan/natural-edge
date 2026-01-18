'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface HandDrawnFrameProps {
  children: ReactNode;
  showTape?: boolean;
  className?: string;
  innerClassName?: string;
}

export function HandDrawnFrame({
  children,
  showTape = true,
  className,
  innerClassName,
}: HandDrawnFrameProps) {
  return (
    <div
      className={cn(
        'relative bg-white border-2 border-black',
        'shadow-sketch-lg hand-drawn-border',
        className
      )}
    >
      {/* Tape decoration at top */}
      {showTape && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-yellow-100 border-2 border-black -rotate-1 z-20 opacity-90" />
      )}

      {/* Inner content */}
      <div className={cn('relative', innerClassName)}>{children}</div>
    </div>
  );
}
