'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useWizardStore, ACTIVITY_OPTIONS, EnergyScore } from '@/lib/store';
import { ProgressBar, SelectionCard, EnergySlider } from '@/components/ui';
import { HandDrawnFrame } from '@/components/ui/HandDrawnFrame';

export default function Step2Page() {
  const { data, updateData } = useWizardStore();
  const [subStep, setSubStep] = useState<'select' | 'rate'>('select');
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [energyScores, setEnergyScores] = useState<Record<string, EnergyScore>>({});
  const [currentRatingIndex, setCurrentRatingIndex] = useState(0);

  // Initialize state after hydration to prevent mismatch
  useEffect(() => {
    setSelectedActivities(data.step2Activities || []);
    setEnergyScores(data.step2EnergyScores || {});
  }, []);

  const toggleActivity = (activityId: string) => {
    setSelectedActivities((prev) =>
      prev.includes(activityId)
        ? prev.filter((id) => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleActivityNext = () => {
    updateData('step2Activities', selectedActivities);
    // Initialize energy scores for selected activities
    const initialScores: Record<string, EnergyScore> = {};
    selectedActivities.forEach((id) => {
      initialScores[id] = energyScores[id] || { energy: 3, avoidFrequency: 3 };
    });
    setEnergyScores(initialScores);
    setSubStep('rate');
    setCurrentRatingIndex(0);
  };

  const handleEnergyChange = (activityId: string, field: keyof EnergyScore, value: number) => {
    setEnergyScores((prev) => ({
      ...prev,
      [activityId]: {
        ...prev[activityId],
        [field]: value,
      },
    }));
  };

  const handleRatingNext = () => {
    if (currentRatingIndex < selectedActivities.length - 1) {
      setCurrentRatingIndex((prev) => prev + 1);
    } else {
      // Save and go to next step
      updateData('step2EnergyScores', energyScores);
    }
  };

  const handleRatingBack = () => {
    if (currentRatingIndex > 0) {
      setCurrentRatingIndex((prev) => prev - 1);
    } else {
      setSubStep('select');
    }
  };

  const currentActivity = ACTIVITY_OPTIONS.find(
    (a) => a.id === selectedActivities[currentRatingIndex]
  );

  const isLastRating = currentRatingIndex === selectedActivities.length - 1;

  return (
    <HandDrawnFrame
      showTape
      className="w-full max-w-[850px]"
      innerClassName="px-6 pt-12 pb-8 md:px-16 md:pt-16 md:pb-12 flex flex-col"
    >
      {/* Progress Bar */}
      <ProgressBar currentStep={2} totalSteps={5} className="mb-10" />

      <AnimatePresence mode="wait">
        {subStep === 'select' ? (
          <motion.div
            key="select"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            {/* Question */}
            <div className="mb-10 text-center">
              <h2 className="text-3xl md:text-5xl leading-tight text-black mb-6 transform -rotate-1">
                What kind of tasks make
                <br className="hidden md:block" />
                <span className="relative inline-block px-2 mt-2">
                  <span className="absolute inset-0 bg-accent-yellow transform -skew-y-2 rounded-sm" />
                  <span className="relative z-10">TIME FLY</span>
                </span>
                {' '}for you?
              </h2>
              <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto">
                Select all that apply to personalize your workflow.
              </p>
            </div>

            {/* Activity Selection Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
              {ACTIVITY_OPTIONS.map((activity) => (
                <SelectionCard
                  key={activity.id}
                  icon={activity.icon}
                  label={activity.label}
                  isSelected={selectedActivities.includes(activity.id)}
                  onChange={() => toggleActivity(activity.id)}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="mt-auto pt-8 border-t-2 border-black border-dashed flex items-center justify-between">
              <Link
                href="/wizard/step-1"
                className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
              >
                <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
                Back
              </Link>

              <button
                onClick={handleActivityNext}
                disabled={selectedActivities.length === 0}
                className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
                <span className="text-2xl">→</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="rate"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Rating header */}
            <div className="mb-10 text-center">
              <p className="text-sm font-bold text-text-muted mb-4">
                Rating {currentRatingIndex + 1} of {selectedActivities.length}
              </p>
              <h2 className="text-3xl md:text-5xl leading-tight text-black mb-6">
                How do these{' '}
                <span className="relative inline-block px-2">
                  <span className="absolute inset-0 bg-accent-yellow transform -skew-y-2 rounded-sm" />
                  <span className="relative z-10">ENERGIZE</span>
                </span>
                {' '}you?
              </h2>
            </div>

            {/* Current activity being rated */}
            {currentActivity && (
              <motion.div
                key={currentActivity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10"
              >
                <div className="bg-black text-white p-4 mb-8 inline-flex items-center gap-3 hand-drawn-border-sm">
                  <span className="text-2xl">{currentActivity.icon}</span>
                  <span className="font-bold text-lg">{currentActivity.label}</span>
                </div>

                {/* Energy slider */}
                <div className="mb-8">
                  <h3 className="font-bold text-lg mb-4">Energy after doing this:</h3>
                  <EnergySlider
                    value={energyScores[currentActivity.id]?.energy || 3}
                    onChange={(value) => handleEnergyChange(currentActivity.id, 'energy', value)}
                    leftLabel="Drained"
                    rightLabel="Energized"
                    leftEmoji="😴"
                    rightEmoji="⚡"
                  />
                </div>

                {/* Avoid frequency slider */}
                <div className="mb-8">
                  <h3 className="font-bold text-lg mb-4">How often do you avoid this?</h3>
                  <EnergySlider
                    value={energyScores[currentActivity.id]?.avoidFrequency || 3}
                    onChange={(value) => handleEnergyChange(currentActivity.id, 'avoidFrequency', value)}
                    leftLabel="Never"
                    rightLabel="Often"
                    leftEmoji="✅"
                    rightEmoji="🙈"
                  />
                </div>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="mt-auto pt-8 border-t-2 border-black border-dashed flex items-center justify-between">
              <button
                onClick={handleRatingBack}
                className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
              >
                <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
                Back
              </button>

              {isLastRating ? (
                <Link href="/wizard/step-3" onClick={() => updateData('step2EnergyScores', energyScores)}>
                  <button className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm">
                    Next Step
                    <span className="text-2xl">→</span>
                  </button>
                </Link>
              ) : (
                <button
                  onClick={handleRatingNext}
                  className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm"
                >
                  Next
                  <span className="text-2xl">→</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </HandDrawnFrame>
  );
}
