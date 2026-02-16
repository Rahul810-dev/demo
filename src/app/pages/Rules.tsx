import { Link } from 'react-router';
import { motion } from 'motion/react';
import { CTAButton } from '../components/CTAButton';
import { PageTransition } from '../components/PageTransition';
import { Shield, Trophy, Users, ExternalLink } from 'lucide-react';

export default function Rules() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E0E7FF]">
        {/* Glassmorphism Navbar */}
        <nav className="sticky top-0 z-50 px-8 py-4" style={{ backdropFilter: 'blur(6px)' }}>
          <div className="max-w-7xl mx-auto bg-white/80 rounded-2xl px-6 py-3 shadow-lg border border-white/20">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3">
                <div className="text-2xl">⚔️</div>
                <span className="font-bold text-[#0F172A]">Clash of Coders</span>
              </Link>
              <div className="flex gap-6 text-[#0F172A]/70 text-sm">
                <Link to="/about" className="hover:text-[#0F172A] transition-colors">About</Link>
                <Link to="/arena" className="hover:text-[#0F172A] transition-colors">Arenas</Link>
                <Link to="/rules" className="hover:text-[#0F172A] transition-colors">Rules</Link>
                <Link to="/contact" className="hover:text-[#0F172A] transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-8 py-16">
          
          {/* Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full shadow-2xl text-3xl font-black uppercase mb-4"
              style={{
                background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                boxShadow: '0 8px 32px rgba(255, 215, 0, 0.4)',
              }}
            >
              <Shield className="w-8 h-8 text-[#00000099]" />
              <span style={{
                color: '#00000099',
                textShadow: '0 1px 2px rgba(255, 255, 255, 0.5)',
              }}>
                CLASH OF CODERS
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-4">
              Official Contest Guidelines
            </h2>
          </motion.div>

          {/* Rules Content */}
          <motion.div 
            className="bg-white rounded-[24px] shadow-xl p-10 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            
            {/* General Instructions */}
            <section>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-4 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-[#F97316]" />
                General Instructions
              </h3>
              <div className="space-y-3 text-[#0F172A]/80">
                <p>• This is a team-based coding competition with multiple rounds of challenges</p>
                <p>• All contests will be hosted on HackerRank platform</p>
                <p>• Teams must register before the contest begins</p>
                <p>• Fair play and original code submissions are mandatory</p>
                <p>• Use of external libraries must be approved by moderators</p>
              </div>
            </section>

            {/* Round 0 */}
            <section className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] flex items-center justify-center text-white font-black text-xl">
                  0
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">
                  Round 0: Warm-Up Challenge
                </h3>
              </div>
              <div className="space-y-3 text-[#0F172A]/80 ml-15">
                <p><strong>Format:</strong> Individual or team participation</p>
                <p><strong>Duration:</strong> 60 minutes</p>
                <p><strong>Difficulty:</strong> Easy to Medium</p>
                <p><strong>Objective:</strong> Solve basic algorithmic problems to familiarize with the platform</p>
                <p><strong>Scoring:</strong> Points awarded for correct submissions and execution time</p>
              </div>
            </section>

            {/* Round 1 */}
            <section className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#F97316] to-[#FF6B35] flex items-center justify-center text-white font-black text-xl">
                  1
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">
                  Round 1: Arena Qualifiers
                </h3>
              </div>
              <div className="space-y-3 text-[#0F172A]/80 ml-15">
                <p><strong>Format:</strong> Team competition (2-4 members per team)</p>
                <p><strong>Duration:</strong> 120 minutes</p>
                <p><strong>Difficulty:</strong> Medium to Hard</p>
                <p><strong>Objective:</strong> Solve domain-specific challenges across different arenas</p>
                <p><strong>Arenas:</strong> String Manipulation, Algorithms, Data Structures, Dynamic Programming</p>
                <p><strong>Advancement:</strong> Top 50% of teams qualify for Round 2</p>
              </div>
            </section>

            {/* Round 2 */}
            <section className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center text-white font-black text-xl">
                  2
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">
                  Round 2: Championship Battle
                </h3>
              </div>
              <div className="space-y-3 text-[#0F172A]/80 ml-15">
                <p><strong>Format:</strong> Qualified teams only</p>
                <p><strong>Duration:</strong> 180 minutes</p>
                <p><strong>Difficulty:</strong> Hard to Expert</p>
                <p><strong>Objective:</strong> Solve complex real-world coding challenges</p>
                <p><strong>Scoring:</strong> Based on correctness, efficiency, and code quality</p>
                <p><strong>Prize:</strong> Top 3 teams win arena rulership and exclusive rewards</p>
              </div>
            </section>

            {/* Code of Conduct */}
            <section className="border-t border-gray-200 pt-8">
              <h3 className="text-2xl font-bold text-[#0F172A] mb-4 flex items-center gap-3">
                <Users className="w-6 h-6 text-[#06B6D4]" />
                Code of Conduct
              </h3>
              <div className="space-y-3 text-[#0F172A]/80">
                <p>• <strong>No plagiarism:</strong> All code must be original work</p>
                <p>• <strong>Collaboration:</strong> Only within registered team members</p>
                <p>• <strong>Respectful communication:</strong> Maintain professional conduct in all interactions</p>
                <p>• <strong>Technical issues:</strong> Report immediately to moderators</p>
                <p>• <strong>Disqualification:</strong> Any violation of rules results in immediate removal</p>
              </div>
            </section>

          </motion.div>

          {/* CTA Button */}
          <motion.div 
            className="flex justify-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <CTAButton
              href="https://www.hackerrank.com"
              ariaLabel="Enter Contest on HackerRank"
            >
              <span>Enter Contest</span>
              <ExternalLink className="w-5 h-5" />
            </CTAButton>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}

/* 
DEVELOPER NOTES:
================

TAILWIND CLASSES:
- rounded-[24px] (main card)
- px-10 py-5 (header padding)
- space-y-8 (section spacing)
- border-t border-gray-200 (dividers)

TYPOGRAPHY:
- Headers: text-2xl font-bold
- Body: text-[#0F172A]/80
- Strong emphasis: font-bold

ACCESSIBILITY:
- High contrast text
- Clear hierarchy
- Keyboard navigation
- aria-labels on CTAs
*/
