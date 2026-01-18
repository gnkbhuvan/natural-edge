import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { useEffect, useState } from 'react';

// Types for wizard data
export interface EnergyScore {
  energy: number; // 1-5, 1=drained, 5=energized
  avoidFrequency: number; // 1-5, 1=never, 5=often
}

export interface WizardData {
  // Step 1: Goal Setting
  step1Goals: string[];
  step1Optional: string;

  // Step 2: Energy Snapshot
  step2Activities: string[];
  step2EnergyScores: Record<string, EnergyScore>;

  // Step 3: Flow Moments
  step3MomentType: string;
  step3WhatDoing: string;
  step3WhatFeltGood: string[];
  step3NaturalPart: string;

  // Step 4: Social Mirror
  step4SocialMirror: string[];
}

interface WizardStore {
  // Hydration state
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;

  // Current step tracking
  currentStep: number;
  currentSubStep: number;

  // Wizard data
  data: WizardData;

  // Actions
  setCurrentStep: (step: number) => void;
  setCurrentSubStep: (subStep: number) => void;
  updateData: <K extends keyof WizardData>(key: K, value: WizardData[K]) => void;
  resetWizard: () => void;
  getProgress: () => number;
}

const initialData: WizardData = {
  step1Goals: [],
  step1Optional: '',
  step2Activities: [],
  step2EnergyScores: {},
  step3MomentType: '',
  step3WhatDoing: '',
  step3WhatFeltGood: [],
  step3NaturalPart: '',
  step4SocialMirror: [],
};

export const useWizardStore = create<WizardStore>()(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),

      currentStep: 1,
      currentSubStep: 1,
      data: initialData,

      setCurrentStep: (step) => set({ currentStep: step, currentSubStep: 1 }),

      setCurrentSubStep: (subStep) => set({ currentSubStep: subStep }),

      updateData: (key, value) =>
        set((state) => ({
          data: { ...state.data, [key]: value },
        })),

      resetWizard: () =>
        set({
          currentStep: 1,
          currentSubStep: 1,
          data: initialData,
        }),

      getProgress: () => {
        const { currentStep } = get();
        const totalSteps = 5;
        return Math.round((currentStep / totalSteps) * 100);
      },
    }),
    {
      name: 'natural-edge-wizard',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

// Hook to safely use the store after hydration
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Wait for Zustand to rehydrate from localStorage
    const unsubscribe = useWizardStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    // Check if already hydrated
    if (useWizardStore.persist.hasHydrated()) {
      setHydrated(true);
    }

    return () => {
      unsubscribe();
    };
  }, []);

  return hydrated;
}

// Activity options for Step 2
export const ACTIVITY_OPTIONS = [
  { id: 'problem_solving', icon: '🧠', label: 'Deep problem solving' },
  { id: 'helping', icon: '❤️', label: 'Helping others' },
  { id: 'design', icon: '💡', label: 'Visualizing ideas / design' },
  { id: 'organizing', icon: '📊', label: 'Organizing chaos / systems' },
  { id: 'physical', icon: '🏃', label: 'Physical movement / hands-on' },
  { id: 'analyzing', icon: '📈', label: 'Analyzing data / patterns' },
  { id: 'writing', icon: '✍️', label: 'Writing / creating content' },
  { id: 'teaching', icon: '🎓', label: 'Teaching / explaining' },
];

// Goal options for Step 1
export const GOAL_OPTIONS = [
  { id: 'career_clarity', icon: '🎯', label: 'Pick a career direction' },
  { id: 'optimize_current', icon: '🚀', label: 'Optimize my current work' },
  { id: 'find_strengths', icon: '💎', label: 'Find what I\'m naturally good at' },
  { id: 'curious', icon: '🤔', label: 'Just curious / exploring' },
];

// Flow moment options for Step 3
export const FLOW_MOMENT_OPTIONS = [
  { id: 'coding', icon: '💻', label: 'I was coding and lost track of time' },
  { id: 'explaining', icon: '💬', label: 'I explained something and they finally got it' },
  { id: 'fixing', icon: '🔧', label: 'I fixed a messy problem nobody wanted to touch' },
  { id: 'designing', icon: '🎨', label: 'I designed something that just worked' },
];

// What doing options for Step 3B
export const WHAT_DOING_OPTIONS = [
  { id: 'building', label: 'Building / creating something' },
  { id: 'explaining', label: 'Explaining / teaching' },
  { id: 'solving', label: 'Solving a hard problem' },
  { id: 'designing', label: 'Designing a system' },
];

// What felt good options for Step 3C
export const WHAT_FELT_GOOD_OPTIONS = [
  { id: 'time_flew', label: 'Time went fast' },
  { id: 'challenging', label: 'Challenging but doable' },
  { id: 'competent', label: 'Knew I was doing it well' },
  { id: 'appreciated', label: 'People appreciated it' },
  { id: 'control', label: 'Felt in control' },
  { id: 'unselfconscious', label: 'Lost self-consciousness' },
];

// Natural part options for Step 3D
export const NATURAL_PART_OPTIONS = [
  { id: 'understanding', label: 'Understanding the complexity' },
  { id: 'explaining', label: 'Explaining it clearly' },
  { id: 'debugging', label: 'Debugging / fixing issues' },
  { id: 'connecting', label: 'Connecting ideas together' },
];

// Social mirror options for Step 4
export const SOCIAL_MIRROR_OPTIONS = [
  { id: 'focused_deep', label: 'Focused and deep' },
  { id: 'creative', label: 'Creative with ideas' },
  { id: 'calm', label: 'Calm problem-solver' },
  { id: 'energizing', label: 'Energizing for others' },
  { id: 'organized', label: 'Organized and decisive' },
  { id: 'explains', label: 'Explains things clearly' },
  { id: 'visionary', label: 'Thinks long-term' },
  { id: 'connector', label: 'Connects people' },
];
