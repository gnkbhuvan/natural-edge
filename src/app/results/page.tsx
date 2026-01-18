'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useWizardStore, ACTIVITY_OPTIONS, SOCIAL_MIRROR_OPTIONS, WizardData, EnergyScore } from '@/lib/store';
import { HandDrawnFrame } from '@/components/ui/HandDrawnFrame';

// Types for AI analysis response
interface AnalysisResult {
  archetype: {
    name: string;
    tagline: string;
    traits: string[];
  };
  energyMap: {
    fuel: string[];
    drain: string[];
  };
  topSkills: {
    name: string;
    level: number;
  }[];
  possibleRoles: {
    title: string;
    category: string;
    matchPercent: number;
  }[];
  experiments: {
    title: string;
    description: string;
  }[];
}

// Fallback mock results
function generateFallbackResults(data: WizardData): AnalysisResult {
  const energizingActivities = Object.entries(data.step2EnergyScores)
    .filter(([_, score]: [string, EnergyScore]) => score.energy >= 4)
    .map(([id]: [string, EnergyScore]) => ACTIVITY_OPTIONS.find((a) => a.id === id)?.label || id);

  const drainingActivities = Object.entries(data.step2EnergyScores)
    .filter(([_, score]: [string, EnergyScore]) => score.energy <= 2 || score.avoidFrequency >= 4)
    .map(([id]: [string, EnergyScore]) => ACTIVITY_OPTIONS.find((a) => a.id === id)?.label || id);

  const socialTraits = data.step4SocialMirror
    .map((id: string) => SOCIAL_MIRROR_OPTIONS.find((o) => o.id === id)?.label)
    .filter(Boolean) as string[];

  return {
    archetype: {
      name: 'THE HYPER-FOCUS HUNTER',
      tagline: 'You thrive in deep work sprints but struggle with context switching. Your superpower is the ability to lock onto a problem and solve it.',
      traits: socialTraits.slice(0, 3) || ['Sprint-based', 'Visual thinker', 'Autonomy driven'],
    },
    energyMap: {
      fuel: energizingActivities.slice(0, 2) || ['Creative problem solving', 'Visual design work'],
      drain: drainingActivities.slice(0, 2) || ['Routine data entry', 'Back-to-back meetings'],
    },
    topSkills: [
      { name: 'Strategic Planning', level: 4 },
      { name: 'Rapid Prototyping', level: 3 },
      { name: 'System Analysis', level: 2 },
    ],
    possibleRoles: [
      { title: 'Product Manager', category: 'Tech & Design', matchPercent: 98 },
      { title: 'UX Researcher', category: 'Design', matchPercent: 92 },
      { title: 'Growth Lead', category: 'Marketing', matchPercent: 85 },
    ],
    experiments: [
      { title: 'The Pomodoro Sprint', description: 'Work for 25 mins, break for 5. Great for hyper-focus initiation.' },
      { title: 'Meeting-Free Wednesday', description: 'Block an entire day for deep work tasks only. No interruptions.' },
      { title: 'Body Doubling', description: 'Work alongside a colleague silently to maintain accountability.' },
    ],
  };
}

// Skill level bar component
function SkillLevelBar({ level }: { level: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-5 h-2 rounded-full ${i <= level ? 'bg-accent-yellow' : 'bg-gray-600'}`}
        />
      ))}
    </div>
  );
}

export default function ResultsPage() {
  const { data } = useWizardStore();
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error('API request failed');
        }

        const result = await response.json();
        
        if (result.error) {
          throw new Error(result.error);
        }

        setAnalysisResult(result);
      } catch (err) {
        console.error('Analysis failed, using fallback:', err);
        setError('Using fallback analysis');
        setAnalysisResult(generateFallbackResults(data));
      } finally {
        setIsLoading(false);
      }
    }

    fetchAnalysis();
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-6 animate-bounce">🧠</div>
          <h2 className="text-2xl font-bold mb-2">AI is analyzing your patterns...</h2>
          <p className="text-text-secondary">Powered by DeepSeek</p>
        </motion.div>
      </div>
    );
  }

  if (!analysisResult) return null;

  return (
    <div className="min-h-screen bg-background-primary py-8 px-4 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-2">YOUR TALENT SNAPSHOT</h1>
          <p className="text-text-secondary">
            AI-powered analysis based on your responses
            {error && <span className="text-amber-600 ml-2">(Fallback mode)</span>}
          </p>
        </motion.div>

        {/* Main Bento Grid - New Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-8">
          
          {/* Core Archetype - Large Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 lg:row-span-2 bg-white border-2 border-black shadow-sketch hand-drawn-border overflow-hidden"
          >
            {/* Badge */}
            <div className="p-6 pb-0">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent-yellow border border-black rounded-full text-xs font-bold">
                <span className="w-2 h-2 bg-black rounded-full"></span>
                CORE ARCHETYPE
              </span>
            </div>
            
            {/* Archetype Name */}
            <div className="p-6 pt-4">
              <h2 className="text-4xl md:text-5xl leading-tight mb-4">
                {analysisResult.archetype.name.split(' ').map((word, i) => (
                  <span key={i} className={word.startsWith('HYPER') || word === 'FOCUS' || word === 'HUNTER' ? 'text-accent-yellow' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h2>
              
              {/* Description box */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-4">
                <p className="text-sm text-text-secondary leading-relaxed">
                  {analysisResult.archetype.tagline}
                </p>
              </div>
            </div>

            {/* Dark section with abstract visual */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 h-32 relative">
              <div className="absolute inset-0 opacity-30">
                <svg viewBox="0 0 200 100" className="w-full h-full">
                  <path d="M0,50 Q50,0 100,50 T200,50" fill="none" stroke="white" strokeWidth="0.5" opacity="0.5"/>
                  <path d="M0,60 Q50,20 100,60 T200,60" fill="none" stroke="white" strokeWidth="0.3" opacity="0.3"/>
                </svg>
              </div>
            </div>

            {/* Trait badges */}
            <div className="p-6 flex flex-wrap gap-2">
              {analysisResult.archetype.traits.map((trait, i) => (
                <span key={i} className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-black rounded-full text-sm font-medium">
                  <span>{i === 0 ? '⚡' : i === 1 ? '👁️' : '🎯'}</span>
                  {trait}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Energy Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center">🔋</span>
              <h3 className="font-bold uppercase tracking-wider">Energy Map</h3>
            </div>

            {/* Fuel Section */}
            <div className="bg-accent-yellow/20 border-2 border-dashed border-accent-yellow p-4 rounded-lg mb-4">
              <p className="text-xs font-bold text-black mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                FUEL (ENERGIZING)
              </p>
              <div className="space-y-2">
                {analysisResult.energyMap.fuel.map((item, i) => (
                  <p key={i} className="text-sm flex items-center gap-2">
                    <span className="text-accent-yellow">⚡</span>
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* Drain Section */}
            <div className="bg-gray-900 text-white p-4 rounded-lg">
              <p className="text-xs font-bold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                DRAIN (DEPLETING)
              </p>
              <div className="space-y-2">
                {analysisResult.energyMap.drain.map((item, i) => (
                  <p key={i} className="text-sm flex items-center gap-2 text-gray-300">
                    <span>📉</span>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Top Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-4 bg-black text-white p-6 shadow-sketch hand-drawn-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center">💪</span>
                <h3 className="font-bold uppercase tracking-wider">Top Skills</h3>
              </div>
              <span className="px-2 py-1 bg-accent-yellow text-black text-xs font-bold rounded">RANKED</span>
            </div>

            <div className="space-y-4">
              {analysisResult.topSkills.map((skill, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{skill.name}</p>
                    <SkillLevelBar level={skill.level} />
                  </div>
                  <span className="text-xs text-gray-400">LVL {skill.level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Possible Roles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-4 bg-black text-white p-6 shadow-sketch hand-drawn-border"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center">🎯</span>
              <h3 className="font-bold uppercase tracking-wider">Possible Roles</h3>
            </div>

            <div className="space-y-3">
              {analysisResult.possibleRoles.map((role, i) => (
                <div key={i} className="bg-gray-800 p-3 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm">{role.title}</p>
                    <p className="text-xs text-gray-400">{role.category}</p>
                  </div>
                  <span className="px-2 py-1 bg-accent-yellow text-black text-sm font-bold rounded">
                    {role.matchPercent}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* One-Week Experiments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border-2 border-black p-6 md:p-8 shadow-sketch hand-drawn-border mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <span className="w-12 h-12 bg-accent-yellow border-2 border-black rounded-full flex items-center justify-center text-xl">
                🧪
              </span>
              <div>
                <h3 className="text-xl font-bold uppercase">One-Week Experiments</h3>
                <span className="inline-block bg-accent-yellow px-2 py-0.5 text-xs font-medium">
                  Actionable steps to optimize your workflow this week.
                </span>
              </div>
            </div>
            <button className="text-sm font-bold underline hover:no-underline">
              VIEW ALL EXPERIMENTS
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {analysisResult.experiments.map((exp, i) => (
              <label key={i} className="bg-white border-2 border-black p-4 rounded-lg cursor-pointer hover:shadow-sketch-sm transition-all group">
                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1 w-5 h-5 accent-black" />
                  <div>
                    <p className="font-bold mb-1 group-hover:underline">{exp.title}</p>
                    <p className="text-sm text-text-secondary">{exp.description}</p>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-sm text-text-muted font-medium">DETAILED ANALYSIS</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Original Results Section - Kept Below */}
        <HandDrawnFrame showTape={false} className="p-4 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Box 1: Core Pattern */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="lg:row-span-2 bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                🎯 Your Core Pattern
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-text-secondary mb-1">You come alive when:</p>
                  <p className="font-bold text-lg">
                    <span className="bg-accent-yellow px-2 py-0.5">
                      {analysisResult.energyMap.fuel.slice(0, 2).join(' + ')}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary mb-1">You prefer problems that are:</p>
                  <p className="font-medium">Complex but structured, with clear feedback</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary mb-1">Your natural style:</p>
                  <p className="font-medium">{analysisResult.archetype.traits.join(', ')}</p>
                </div>
              </div>
            </motion.div>

            {/* Box 2: Energy Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                ⚡ Energy Map
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-bold text-status-success mb-2">✓ ENERGIZING</p>
                  <div className="space-y-1">
                    {analysisResult.energyMap.fuel.map((item, i) => (
                      <p key={i} className="text-sm">• {item}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-red-500 mb-2">✗ DRAINS</p>
                  <div className="space-y-1">
                    {analysisResult.energyMap.drain.map((item, i) => (
                      <p key={i} className="text-sm text-text-secondary">• {item}</p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Box 3: Flow Zone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                🎯 Flow Zone
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-text-secondary mb-1">You hit flow when:</p>
                  <p className="font-bold">{data.step3MomentType || 'Solving complex problems'}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary mb-1">Natural part:</p>
                  <p className="font-medium">{data.step3NaturalPart || 'Understanding complexity'}</p>
                </div>
              </div>
            </motion.div>

            {/* Box 4: Next Week Experiments */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-accent-yellow border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-4">
                🧪 Next Week: Pick 1
              </h3>
              <div className="space-y-3">
                {analysisResult.experiments.map((exp, i) => (
                  <label key={i} className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" className="mt-1 w-5 h-5 accent-black" />
                    <span className="text-sm font-medium group-hover:underline">{exp.title}</span>
                  </label>
                ))}
              </div>
            </motion.div>

            {/* Box 5: Top Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="md:col-span-2 lg:col-span-2 bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                💪 Top Skills (Ranked by strength)
              </h3>
              <div className="space-y-3">
                {analysisResult.topSkills.map((skill, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="px-2 py-1 text-xs font-bold rounded bg-status-success text-white">
                      #{i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-bold">{skill.name}</p>
                      <p className="text-xs text-text-secondary">Level {skill.level}/5</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Box 6: Roles That Fit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="md:col-span-2 lg:col-span-3 bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border-sm"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-4">
                🎯 Roles That Fit (Ranked by match)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {analysisResult.possibleRoles.map((role, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <span className="px-2 py-1 text-xs font-bold rounded whitespace-nowrap bg-status-success text-white">
                      {role.matchPercent}%
                    </span>
                    <div>
                      <p className="font-bold text-sm">{role.title}</p>
                      <p className="text-xs text-text-secondary">{role.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </HandDrawnFrame>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <button className="bg-white text-black font-bold px-6 py-3 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:translate-x-[2px] hover:translate-y-[2px] transition-all hand-drawn-border-sm flex items-center gap-2">
            ↓ Download Full Report
          </button>
          <button className="bg-white text-black font-bold px-6 py-3 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:translate-x-[2px] hover:translate-y-[2px] transition-all hand-drawn-border-sm flex items-center gap-2">
            📤 Share Results
          </button>
          <Link href="/wizard/step-1">
            <button className="bg-black text-white font-bold px-6 py-3 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all hand-drawn-border-sm flex items-center gap-2">
              🔄 Run Again
            </button>
          </Link>
        </motion.div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link href="/" className="text-text-secondary hover:text-black transition-colors underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
