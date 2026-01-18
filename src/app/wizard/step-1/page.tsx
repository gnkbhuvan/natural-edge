'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useWizardStore, GOAL_OPTIONS } from '@/lib/store';
import { ProgressBar, SelectionCard } from '@/components/ui';
import { HandDrawnFrame } from '@/components/ui/HandDrawnFrame';

export default function Step1Page() {
  const { data, updateData } = useWizardStore();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [optionalNote, setOptionalNote] = useState('');
  const [mounted, setMounted] = useState(false);

  // Initialize state after hydration to prevent mismatch
  useEffect(() => {
    setSelectedGoals(data.step1Goals || []);
    setOptionalNote(data.step1Optional || '');
    setMounted(true);
  }, []);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((id) => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleNext = () => {
    updateData('step1Goals', selectedGoals);
    updateData('step1Optional', optionalNote);
  };

  return (
    <HandDrawnFrame
      showTape
      className="w-full max-w-[850px]"
      innerClassName="px-6 pt-12 pb-8 md:px-16 md:pt-16 md:pb-12 flex flex-col"
    >
      {/* Progress Bar */}
      <ProgressBar currentStep={1} totalSteps={5} className="mb-10" />

      {/* Question */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h2 className="text-3xl md:text-5xl leading-tight text-black mb-6 transform -rotate-1">
          What{' '}
          <span className="relative inline-block px-2">
            <span className="absolute inset-0 bg-accent-yellow transform -skew-y-2 rounded-sm" />
            <span className="relative z-10">BROUGHT</span>
          </span>
          {' '}you here today?
        </h2>
        <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto">
          Select what resonates. This helps us personalize your results.
        </p>
      </motion.div>

      {/* Selection Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
      >
        {GOAL_OPTIONS.map((goal) => (
          <SelectionCard
            key={goal.id}
            icon={goal.icon}
            label={goal.label}
            isSelected={selectedGoals.includes(goal.id)}
            onChange={() => toggleGoal(goal.id)}
          />
        ))}
      </motion.div>

      {/* Optional text field */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-14"
      >
        <label className="block text-sm font-bold text-text-secondary mb-2">
          Anything specific on your mind? (Optional)
        </label>
        <textarea
          value={optionalNote}
          onChange={(e) => setOptionalNote(e.target.value)}
          placeholder="E.g., 'Want to know if I should push toward management'"
          className="w-full p-4 border-2 border-black rounded-lg resize-none h-24 focus:outline-none focus:ring-2 focus:ring-accent-yellow hand-drawn-border-sm"
        />
      </motion.div>

      {/* Navigation */}
      <div className="mt-auto pt-8 border-t-2 border-black border-dashed flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
        >
          <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
          Back
        </Link>

        <Link href="/wizard/step-2" onClick={handleNext}>
          <button
            disabled={selectedGoals.length === 0}
            className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Step
            <span className="text-2xl">→</span>
          </button>
        </Link>
      </div>
    </HandDrawnFrame>
  );
}
