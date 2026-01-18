'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useWizardStore,
  FLOW_MOMENT_OPTIONS,
  WHAT_DOING_OPTIONS,
  WHAT_FELT_GOOD_OPTIONS,
  NATURAL_PART_OPTIONS,
} from '@/lib/store';
import { ProgressBar, SelectionCard, Chip } from '@/components/ui';
import { HandDrawnFrame } from '@/components/ui/HandDrawnFrame';

type SubStep = 'moment' | 'doing' | 'felt' | 'natural';

export default function Step3Page() {
  const { data, updateData } = useWizardStore();
  const [subStep, setSubStep] = useState<SubStep>('moment');

  const [momentType, setMomentType] = useState('');
  const [customMoment, setCustomMoment] = useState('');
  const [whatDoing, setWhatDoing] = useState('');
  const [customDoing, setCustomDoing] = useState('');
  const [whatFeltGood, setWhatFeltGood] = useState<string[]>([]);
  const [naturalPart, setNaturalPart] = useState('');
  const [customNatural, setCustomNatural] = useState('');

  // Initialize state after hydration to prevent mismatch
  useEffect(() => {
    setMomentType(data.step3MomentType || '');
    setWhatDoing(data.step3WhatDoing || '');
    setWhatFeltGood(data.step3WhatFeltGood || []);
    setNaturalPart(data.step3NaturalPart || '');
  }, []);

  const toggleFeltGood = (id: string) => {
    setWhatFeltGood((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    switch (subStep) {
      case 'moment':
        updateData('step3MomentType', momentType === 'custom' ? customMoment : momentType);
        setSubStep('doing');
        break;
      case 'doing':
        updateData('step3WhatDoing', whatDoing === 'custom' ? customDoing : whatDoing);
        setSubStep('felt');
        break;
      case 'felt':
        updateData('step3WhatFeltGood', whatFeltGood);
        setSubStep('natural');
        break;
      case 'natural':
        updateData('step3NaturalPart', naturalPart === 'custom' ? customNatural : naturalPart);
        break;
    }
  };

  const handleBack = () => {
    switch (subStep) {
      case 'moment':
        break; // Go to step 2
      case 'doing':
        setSubStep('moment');
        break;
      case 'felt':
        setSubStep('doing');
        break;
      case 'natural':
        setSubStep('felt');
        break;
    }
  };

  const canProceed = () => {
    switch (subStep) {
      case 'moment':
        return momentType !== '' && (momentType !== 'custom' || customMoment.trim() !== '');
      case 'doing':
        return whatDoing !== '' && (whatDoing !== 'custom' || customDoing.trim() !== '');
      case 'felt':
        return whatFeltGood.length > 0;
      case 'natural':
        return naturalPart !== '' && (naturalPart !== 'custom' || customNatural.trim() !== '');
    }
  };

  const subStepTitles = {
    moment: { question: 'When did you feel', highlight: 'IN THE ZONE', suffix: '?' },
    doing: { question: 'Describe that moment:', highlight: 'WHAT', suffix: ' were you doing exactly?' },
    felt: { question: 'What felt', highlight: 'GOOD', suffix: ' about it?' },
    natural: { question: 'What part came most', highlight: 'NATURALLY', suffix: ' to you?' },
  };

  const current = subStepTitles[subStep];

  return (
    <HandDrawnFrame
      showTape
      className="w-full max-w-[850px]"
      innerClassName="px-6 pt-12 pb-8 md:px-16 md:pt-16 md:pb-12 flex flex-col"
    >
      {/* Progress Bar */}
      <ProgressBar currentStep={3} totalSteps={5} className="mb-10" />

      <AnimatePresence mode="wait">
        <motion.div
          key={subStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          {/* Question */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-5xl leading-tight text-black mb-6 transform -rotate-1">
              {current.question}{' '}
              <span className="relative inline-block px-2">
                <span className="absolute inset-0 bg-accent-yellow transform -skew-y-2 rounded-sm" />
                <span className="relative z-10">{current.highlight}</span>
              </span>
              {current.suffix}
            </h2>
            {subStep === 'moment' && (
              <p className="text-lg md:text-xl text-text-secondary max-w-xl mx-auto">
                Think of a recent moment where time disappeared and you were fully absorbed.
              </p>
            )}
          </div>

          {/* SubStep Content */}
          {subStep === 'moment' && (
            <div className="space-y-4 mb-14">
              {FLOW_MOMENT_OPTIONS.map((option) => (
                <SelectionCard
                  key={option.id}
                  icon={option.icon}
                  label={option.label}
                  isSelected={momentType === option.id}
                  onChange={() => setMomentType(option.id)}
                  type="radio"
                />
              ))}
              {/* Custom option */}
              <div
                className={`p-4 border-2 border-black hand-drawn-border-sm cursor-pointer transition-all ${
                  momentType === 'custom' ? 'bg-black text-white' : 'bg-white'
                }`}
                onClick={() => setMomentType('custom')}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">📝</span>
                  <span className="font-bold">Or describe your own moment...</span>
                </div>
                {momentType === 'custom' && (
                  <textarea
                    value={customMoment}
                    onChange={(e) => setCustomMoment(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Describe your flow moment..."
                    className="w-full p-3 mt-2 border-2 border-white bg-gray-800 text-white rounded resize-none h-20 focus:outline-none"
                  />
                )}
              </div>
            </div>
          )}

          {subStep === 'doing' && (
            <div className="space-y-4 mb-14">
              {WHAT_DOING_OPTIONS.map((option) => (
                <div
                  key={option.id}
                  onClick={() => setWhatDoing(option.id)}
                  className={`p-4 border-2 border-black hand-drawn-border-sm cursor-pointer transition-all flex items-center gap-3 ${
                    whatDoing === option.id ? 'bg-black text-white shadow-sketch' : 'bg-white hover:shadow-sketch-sm'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 ${whatDoing === option.id ? 'border-white bg-white' : 'border-black'} flex items-center justify-center`}>
                    {whatDoing === option.id && <div className="w-2 h-2 rounded-full bg-black" />}
                  </div>
                  <span className="font-bold">{option.label}</span>
                </div>
              ))}
              {/* Custom option */}
              <div
                className={`p-4 border-2 border-black hand-drawn-border-sm cursor-pointer transition-all ${
                  whatDoing === 'custom' ? 'bg-black text-white' : 'bg-white'
                }`}
                onClick={() => setWhatDoing('custom')}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 ${whatDoing === 'custom' ? 'border-white bg-white' : 'border-black'} flex items-center justify-center`}>
                    {whatDoing === 'custom' && <div className="w-2 h-2 rounded-full bg-black" />}
                  </div>
                  <span className="font-bold">Something else...</span>
                </div>
                {whatDoing === 'custom' && (
                  <input
                    type="text"
                    value={customDoing}
                    onChange={(e) => setCustomDoing(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="What were you doing?"
                    className="w-full p-3 mt-3 border-2 border-white bg-gray-800 text-white rounded focus:outline-none"
                  />
                )}
              </div>
            </div>
          )}

          {subStep === 'felt' && (
            <div className="mb-14">
              <p className="text-text-secondary mb-6 text-center">Select all that apply.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {WHAT_FELT_GOOD_OPTIONS.map((option) => (
                  <Chip
                    key={option.id}
                    label={option.label}
                    isSelected={whatFeltGood.includes(option.id)}
                    onChange={() => toggleFeltGood(option.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {subStep === 'natural' && (
            <div className="space-y-4 mb-14">
              {NATURAL_PART_OPTIONS.map((option) => (
                <div
                  key={option.id}
                  onClick={() => setNaturalPart(option.id)}
                  className={`p-4 border-2 border-black hand-drawn-border-sm cursor-pointer transition-all flex items-center gap-3 ${
                    naturalPart === option.id ? 'bg-black text-white shadow-sketch' : 'bg-white hover:shadow-sketch-sm'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 ${naturalPart === option.id ? 'border-white bg-white' : 'border-black'} flex items-center justify-center`}>
                    {naturalPart === option.id && <div className="w-2 h-2 rounded-full bg-black" />}
                  </div>
                  <span className="font-bold">{option.label}</span>
                </div>
              ))}
              {/* Custom option */}
              <div
                className={`p-4 border-2 border-black hand-drawn-border-sm cursor-pointer transition-all ${
                  naturalPart === 'custom' ? 'bg-black text-white' : 'bg-white'
                }`}
                onClick={() => setNaturalPart('custom')}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 ${naturalPart === 'custom' ? 'border-white bg-white' : 'border-black'} flex items-center justify-center`}>
                    {naturalPart === 'custom' && <div className="w-2 h-2 rounded-full bg-black" />}
                  </div>
                  <span className="font-bold">Something else...</span>
                </div>
                {naturalPart === 'custom' && (
                  <input
                    type="text"
                    value={customNatural}
                    onChange={(e) => setCustomNatural(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="What came naturally?"
                    className="w-full p-3 mt-3 border-2 border-white bg-gray-800 text-white rounded focus:outline-none"
                  />
                )}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-auto pt-8 border-t-2 border-black border-dashed flex items-center justify-between">
            {subStep === 'moment' ? (
              <Link
                href="/wizard/step-2"
                className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
              >
                <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
                Back
              </Link>
            ) : (
              <button
                onClick={handleBack}
                className="group flex items-center gap-2 text-black hover:opacity-70 font-bold text-base px-4 py-2 transition-all"
              >
                <span className="text-2xl transition-transform group-hover:-translate-x-1">←</span>
                Back
              </button>
            )}

            {subStep === 'natural' ? (
              <Link href="/wizard/step-4" onClick={handleNext}>
                <button
                  disabled={!canProceed()}
                  className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                  <span className="text-2xl">→</span>
                </button>
              </Link>
            ) : (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-black text-white font-bold text-xl px-8 py-4 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-3 active:scale-[0.98] hand-drawn-border-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <span className="text-2xl">→</span>
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </HandDrawnFrame>
  );
}
