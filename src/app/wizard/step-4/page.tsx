'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useWizardStore, SOCIAL_MIRROR_OPTIONS } from '@/lib/store';
import { ProgressBar, Chip } from '@/components/ui';
import { HandDrawnFrame } from '@/components/ui/HandDrawnFrame';

export default function Step4Page() {
  const { data, updateData } = useWizardStore();
  const [socialMirror, setSocialMirror] = useState<string[]>([]);

  // Initialize state after hydration to prevent mismatch
  useEffect(() => {
    setSocialMirror(data.step4SocialMirror || []);
  }, []);

  const toggleOption = (id: string) => {
    setSocialMirror((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    updateData('step4SocialMirror', socialMirror);
  };

  return (
    <HandDrawnFrame
      showTape
      className="w-full max-w-[850px]"
      innerClassName="px-6 pt-12 pb-8 md:px-16 md:pt-16 md:pb-12 flex flex-col"
    >
      {/* Progress Bar */}
      <ProgressBar currentStep={4} totalSteps={5} className="mb-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Question */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-5xl leading-tight text-black mb-4 transform -rotate-1">
            If your closest friend
            <br />
            finished this sentence:
          </h2>
          <div className="bg-accent-yellow border-2 border-black p-4 inline-block transform rotate-1 hand-drawn-border-sm my-4">
            <p className="text-xl md:text-2xl font-bold italic">
              "When you're at your best, you're..."
            </p>
          </div>
          <p className="text-lg text-text-secondary mt-6">
            What would they say? (Pick all that apply)
          </p>
        </div>

        {/* Chip selection */}
        <div className="flex flex-wrap gap-3 justify-center mb-14 max-w-2xl mx-auto">
          {SOCIAL_MIRROR_OPTIONS.map((option) => (
            <Chip
              key={option.id}
              label={option.label}
              isSelected={socialMirror.includes(option.id)}
              onChange={() => toggleOption(option.id)}
            />
          ))}
        </div>

        {/* Optional: Ask them now section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10 text-center"
        >
          <details className="inline-block text-left">
            <summary className="cursor-pointer text-text-secondary hover:text-black transition-colors font-medium">
              💬 Want to ask them now? (Click to expand)
            </summary>
            <div className="mt-4 p-4 bg-gray-50 border-2 border-black hand-drawn-border-sm">
              <p className="text-sm text-text-secondary mb-3">
                Copy this text and send it to a friend:
              </p>
              <div className="bg-white p-3 border border-gray-300 rounded text-sm">
                <p>
                  Hey! I'm doing a quick self-discovery exercise. Can you help me?
                </p>
                <p className="mt-2 font-medium">
                  Complete this sentence about me: "When you're at your best, you're..."
                </p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    "Hey! I'm doing a quick self-discovery exercise. Can you help me?\n\nComplete this sentence about me: \"When you're at your best, you're...\""
                  );
                }}
                className="mt-3 text-sm font-bold text-black underline hover:no-underline"
              >
                📋 Copy to clipboard
              </button>
            </div>
          </details>
        </motion.div>

        {/* Navigation */}
        <div className="mt-auto pt-8 border-t-2 border-black border-dashed flex items-center justify-between">
          <Link
            href="/wizard/step-3"
            className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
          >
            <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
            Back
          </Link>

          <Link href="/results" onClick={handleNext}>
            <button
              disabled={socialMirror.length === 0}
              className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              See Your Snapshot
              <span className="text-2xl">✨</span>
            </button>
          </Link>
        </div>
      </motion.div>
    </HandDrawnFrame>
  );
}
