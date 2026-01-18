'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <header className="w-full px-6 py-6 lg:px-12 max-w-[1440px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="size-10 border-2 border-black bg-white shadow-sketch-sm flex items-center justify-center hand-drawn-border-sm transform -rotate-2">
            <span className="text-xl">✨</span>
          </div>
          <span className="text-lg font-bold">Natural Edge</span>
        </div>
        <Link href="/wizard/step-1">
          <button className="hidden sm:flex bg-black text-white font-bold text-sm px-5 py-2.5 border-2 border-black hover:bg-accent-yellow hover:text-black transition-all hand-drawn-border-sm">
            Get Started →
          </button>
        </Link>
      </header>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 pt-8 pb-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left content */}
          <div className="flex-1 max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-black rounded-full text-xs font-bold mb-6 bg-white">
              <span className="w-2 h-2 bg-accent-yellow rounded-full"></span>
              ADHD-FRIENDLY DESIGN
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6">
              UNLOCK YOUR
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">NATURAL FLOW</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent-yellow -z-0 transform -rotate-1"></span>
              </span>
            </h1>

            <p className="text-lg text-text-secondary mb-8 max-w-md leading-relaxed">
              Stop fighting your brain. Discover careers and workflows that align with how your mind actually works.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="/wizard/step-1">
                <button className="bg-black text-white font-bold text-base px-6 py-3 border-2 border-black shadow-sketch hover:shadow-sketch-sm hover:bg-accent-yellow hover:text-black transition-all hand-drawn-border-sm flex items-center gap-2">
                  Start Your Discovery →
                </button>
              </Link>
              <a href="#how-it-works">
                <button className="bg-white text-black font-bold text-base px-6 py-3 border-2 border-black hover:bg-gray-50 transition-all hand-drawn-border-sm flex items-center gap-2">
                  <span className="text-lg">◉</span>
                  How it works
                </button>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {['🧑‍💻', '👩‍🎨', '🧑‍🔬'].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-black bg-gray-100 flex items-center justify-center text-sm"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                Joined by <strong className="text-black">10,000+</strong> explorers
              </span>
            </div>
          </div>

          {/* Right illustration */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Background blob */}
              <div className="absolute inset-0 bg-gray-100 rounded-full transform translate-x-8 translate-y-8"></div>
              
              {/* Meditating figure - simplified SVG */}
              <svg viewBox="0 0 200 200" className="relative z-10 w-full h-full">
                {/* Body */}
                <ellipse cx="100" cy="140" rx="50" ry="30" fill="none" stroke="black" strokeWidth="2" strokeDasharray="5,5"/>
                <circle cx="100" cy="80" r="25" fill="none" stroke="black" strokeWidth="2"/>
                {/* Crown */}
                <polygon points="100,45 95,55 100,52 105,55" fill="#FFD700" stroke="black" strokeWidth="1.5"/>
                {/* Arms */}
                <path d="M60,100 Q50,120 60,140" fill="none" stroke="black" strokeWidth="2"/>
                <path d="M140,100 Q150,120 140,140" fill="none" stroke="black" strokeWidth="2"/>
                {/* Crossed legs */}
                <path d="M70,150 Q100,170 130,150" fill="none" stroke="black" strokeWidth="2"/>
                {/* Face */}
                <line x1="92" y1="75" x2="92" y2="78" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                <line x1="108" y1="75" x2="108" y2="78" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                <path d="M95,88 Q100,92 105,88" fill="none" stroke="black" strokeWidth="1.5"/>
              </svg>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-accent-yellow rounded-full"></div>
              <div className="absolute top-12 right-12 text-2xl">✨</div>
              <div className="absolute bottom-20 right-0 border border-dashed border-gray-400 rounded-lg w-16 h-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-black text-white py-4 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
          {[...Array(3)].map((_, setIndex) => (
            <div key={setIndex} className="flex items-center gap-8">
              <span className="text-sm font-bold tracking-wider">FIND YOUR FOCUS</span>
              <span className="text-accent-yellow text-lg">★</span>
              <span className="text-sm font-bold tracking-wider">EMBRACE YOUR BRAIN</span>
              <span className="text-accent-yellow text-lg">★</span>
              <span className="text-sm font-bold tracking-wider">DESIGN YOUR LIFE</span>
              <span className="text-accent-yellow text-lg">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 lg:px-12 py-20 max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">
            DESIGNED FOR{' '}
            <span className="relative inline-block">
              <span className="relative z-10">HOW YOU THINK</span>
              <span className="absolute bottom-0 left-0 w-full h-2 bg-accent-yellow -z-0"></span>
            </span>
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Traditional career advice fails neurodivergent minds. We built this from the ground up for your unique cognitive style.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border relative overflow-hidden">
            <div className="absolute top-4 right-4 w-16 h-16 bg-gray-100 rounded-full -z-0"></div>
            <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4 relative z-10">
              <span className="text-xl">🌙</span>
            </div>
            <h3 className="font-bold text-lg mb-2 uppercase tracking-wide">Low-Noise Discovery</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A distraction-free interface that breaks big questions into bite-sized pieces, preventing overwhelm and decision fatigue.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border relative overflow-hidden">
            <div className="absolute top-4 right-4 w-8 h-8 bg-accent-yellow rounded-full -z-0"></div>
            <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4 relative z-10">
              <span className="text-xl">🔍</span>
            </div>
            <h3 className="font-bold text-lg mb-2 uppercase tracking-wide">Energy Mapping</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Identify tasks that give you energy versus those that drain you. Build a career path based on your natural dopamine drivers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border-2 border-black p-6 shadow-sketch hand-drawn-border relative overflow-hidden">
            <div className="absolute top-4 right-4 w-12 h-6 bg-gray-200 rounded-full -z-0"></div>
            <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4 relative z-10">
              <span className="text-xl">🧪</span>
            </div>
            <h3 className="font-bold text-lg mb-2 uppercase tracking-wide">Personalized Experiments</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Don't just guess—test. We generate small, safe-to-fail experiments you can try in the real world to validate your interests.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="mx-6 lg:mx-12 mb-12 max-w-[1200px] lg:mx-auto">
        <div className="bg-black text-white p-8 md:p-16 hand-drawn-border relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-8 right-8 text-2xl">✨</div>
          <div className="absolute bottom-8 left-8 w-4 h-4 bg-accent-yellow rounded-full"></div>
          
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-3xl md:text-4xl mb-4 text-white">
              READY TO FIND
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">YOUR FLOW</span>
                <span className="absolute bottom-0 left-0 w-full h-2 bg-accent-yellow -z-0"></span>
              </span>
              ?
            </h2>
            <p className="text-gray-400 mb-8">
              Join thousands of neurodivergent professionals who have found clarity and confidence.
            </p>

            <Link href="/wizard/step-1">
              <button className="bg-white text-black font-bold text-base px-8 py-4 border-2 border-white hover:bg-accent-yellow hover:border-accent-yellow transition-all hand-drawn-border-sm inline-flex items-center gap-2 mx-auto">
                Start Free Discovery →
              </button>
            </Link>

            <p className="text-sm text-gray-500 mt-6 flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-accent-yellow rounded-full"></span>
              No credit card required • 2-minute setup
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-12 py-8 border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <span className="font-bold">Natural Edge</span>
          </div>
          <p className="text-sm text-text-muted">
            © 2024 Natural Edge. Made with ❤️ for the neurodivergent.
          </p>
        </div>
      </footer>

      {/* CSS for marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
