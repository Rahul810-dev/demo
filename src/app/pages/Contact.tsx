import { Link } from 'react-router';
import { motion } from 'motion/react';
import { PageTransition } from '../components/PageTransition';
import { Mail, MessageSquare, Github, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E0F2FE]">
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
              Get in Touch
            </h1>
            <p className="text-xl text-[#0F172A]/70">
              We'd love to hear from you
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            
            <motion.a
              href="mailto:contact@clashofcoders.dev"
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Email Us</h3>
              <p className="text-[#0F172A]/70">contact@clashofcoders.dev</p>
            </motion.a>

            <motion.a
              href="#"
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#F97316] to-[#FF6B35] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Discord Community</h3>
              <p className="text-[#0F172A]/70">Join our developer community</p>
            </motion.a>

            <motion.a
              href="#"
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#2ECC71] to-[#27AE60] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Github className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">GitHub</h3>
              <p className="text-[#0F172A]/70">@clashofcoders</p>
            </motion.a>

            <motion.a
              href="#"
              className="bg-white rounded-[20px] shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#0891B2] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Twitter className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Twitter</h3>
              <p className="text-[#0F172A]/70">@ClashOfCoders</p>
            </motion.a>

          </div>

          {/* Support Note */}
          <motion.div 
            className="bg-white rounded-[24px] shadow-xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-[#0F172A] mb-4">Need Support?</h3>
            <p className="text-[#0F172A]/70 mb-6">
              For technical issues, contest questions, or partnership inquiries, reach out to us via email or join our Discord community for real-time assistance.
            </p>
            <p className="text-sm text-[#0F172A]/50">
              Average response time: 24 hours
            </p>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}
