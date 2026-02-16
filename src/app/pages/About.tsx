import { Link } from 'react-router';
import { motion } from 'motion/react';
import { PageTransition } from '../components/PageTransition';
import { Target, Zap, Users, Trophy } from 'lucide-react';

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#FFF1F0]">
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
            <h1 
              className="text-6xl font-black uppercase mb-4"
              style={{
                background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
              }}
            >
              About Clash of Coders
            </h1>
            <p className="text-xl text-[#0F172A]/70">
              Where developers battle for supremacy
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div 
            className="bg-white rounded-[24px] shadow-xl p-10 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-[#0F172A] mb-6">Our Mission</h2>
            <p className="text-lg text-[#0F172A]/80 leading-relaxed mb-4">
              Clash of Coders is a gamified competitive programming platform designed to bring together developers from around the world in epic coding battles. We believe that learning to code should be exciting, collaborative, and rewarding.
            </p>
            <p className="text-lg text-[#0F172A]/80 leading-relaxed">
              Through themed arenas and challenging contests, we create an environment where programmers can test their skills, learn from peers, and climb the leaderboards to become legendary coders.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            
            <motion.div 
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Themed Arenas</h3>
              <p className="text-[#0F172A]/70">
                Battle through unique coding challenges in themed environments from volcanic fire to cyber steel
              </p>
            </motion.div>

            <motion.div 
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#F97316] to-[#FF6B35] flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Real-time Competition</h3>
              <p className="text-[#0F172A]/70">
                Compete against hundreds of developers in live contests with instant leaderboard updates
              </p>
            </motion.div>

            <motion.div 
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#2ECC71] to-[#27AE60] flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Team Battles</h3>
              <p className="text-[#0F172A]/70">
                Form teams with fellow developers and dominate arenas together through collaborative problem-solving
              </p>
            </motion.div>

            <motion.div 
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center mb-4">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Arena Rulership</h3>
              <p className="text-[#0F172A]/70">
                Win contests to rule arenas and earn exclusive badges, rankings, and recognition
              </p>
            </motion.div>

          </div>

          {/* Stats */}
          <motion.div 
            className="bg-gradient-to-r from-[#3B82F6] to-[#F97316] rounded-[24px] shadow-xl p-10 text-white text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-black mb-2">5000+</div>
                <div className="text-white/80">Active Developers</div>
              </div>
              <div>
                <div className="text-5xl font-black mb-2">50+</div>
                <div className="text-white/80">Contests Hosted</div>
              </div>
              <div>
                <div className="text-5xl font-black mb-2">5</div>
                <div className="text-white/80">Themed Arenas</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}
