'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

export default function WizardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background-primary bg-noise flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-6 py-6 lg:px-12 max-w-[1440px] mx-auto relative z-20">
        <Link href="/" className="flex items-center gap-3">
          <div className="size-12 border-2 border-black bg-white shadow-sketch flex items-center justify-center text-black hand-drawn-border-sm transform -rotate-2">
            <span className="text-2xl">✨</span>
          </div>
          <h1 className="text-black text-xl">Natural Edge</h1>
        </Link>

        <Link
          href="/"
          className="flex items-center justify-center size-12 border-2 border-black bg-white hover:bg-gray-50 text-black transition-all shadow-sketch hover:shadow-sketch-sm hover:translate-x-[2px] hover:translate-y-[2px] hand-drawn-border-sm"
          aria-label="Close wizard"
        >
          <span className="text-2xl font-bold">×</span>
        </Link>
      </header>

      {/* Main content */}
      <main className="flex-grow flex items-center justify-center p-4 lg:p-8 relative z-0">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <svg
            className="absolute top-20 left-10 w-64 h-64 text-gray-200 opacity-50"
            viewBox="0 0 200 200"
          >
            <path
              d="M40,100 Q40,40 100,40 T160,100 T100,160 T40,100"
              fill="none"
              stroke="currentColor"
              strokeDasharray="10,10"
              strokeWidth="4"
            />
          </svg>
          <svg
            className="absolute bottom-20 right-10 w-96 h-96 text-gray-200 opacity-50 transform rotate-12"
            viewBox="0 0 100 100"
          >
            <path
              d="M10,50 L20,40 L30,60 L40,30 L50,70 L60,20 L70,80"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </div>

        {children}
      </main>
    </div>
  );
}
