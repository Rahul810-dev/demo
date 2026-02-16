import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useState } from 'react';
import { NavBar } from '../components/NavBar';
import { CTAButton } from '../components/CTAButton';
import { WarriorAnimation } from '../components/WarriorAnimation';
import { PageTransition } from '../components/PageTransition';
import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Home() {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleEnterArena = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/arena');
    }, 350);
  };

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        {/* INFINITE VIDEO BACKGROUND PLACEHOLDER */}
        {/* Replace with: <video autoPlay loop muted playsInline className="...">
            <source src="VIDEO_BG_URL_HERE" type="video/mp4" />
        </video> */}
        <div className="absolute inset-0 z-0">
          {/* Fallback Image */}
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1613477757272-96c69d8a64de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYmF0dGxlJTIwd2FycmlvcnMlMjBjbGFzaHxlbnwxfHx8fDE3NzA5MDExMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Battle Background"
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#00000099] via-[#000000cc] to-[#00000099]" />
          
          {/* VIDEO PLACEHOLDER ANNOTATION */}
          <div className="absolute top-4 left-4 bg-black/80 text-white text-xs font-mono p-3 rounded-lg z-10">
            <p>VIDEO_BG_URL_HERE</p>
            <p className="text-white/60 mt-1">Replace with infinite looping video</p>
          </div>
        </div>

        {/* Glassmorphism NavBar with blur */}
        <NavBar />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-4">
          {/* Animated Title with Warriors */}
          <motion.div 
            className="flex items-center gap-8 md:gap-12 mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <WarriorAnimation position="left" />
            
            <h1 
              className="text-6xl md:text-8xl font-black uppercase tracking-tight text-center"
              style={{
                background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 4px 16px rgba(0, 0, 0, 0.6)',
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
              }}
            >
              CLASH OF<br />CODERS
            </h1>
            
            <WarriorAnimation position="right" />
          </motion.div>

          {/* CTA Button with delayed route transition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-6"
          >
            <CTAButton 
              onClick={handleEnterArena}
              ariaLabel="Enter the Arena"
            >
              Enter the Arena
            </CTAButton>
            
            {/* Caption */}
            <p className="text-white/70 text-sm">
              Enter contests on HackerRank
            </p>
            
            {/* Scroll hint */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-8"
            >
              <ChevronDown className="w-8 h-8 text-white/50" />
            </motion.div>
          </motion.div>
        </div>

        {/* Transition Overlay */}
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black z-50"
          />
        )}

        {/* Global Styles for Animations */}
        <style>{`
          /* Backdrop blur utility - Tailwind v3 compatible */
          .backdrop-blur-sm {
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
          }
        `}</style>
      </div>
    </PageTransition>
  );
}

/* 
DEVELOPER NOTES:
================

INFINITE VIDEO BACKGROUND:
Replace the ImageWithFallback component with:
<video autoPlay loop muted playsInline className="w-full h-full object-cover">
  <source src="VIDEO_BG_URL_HERE" type="video/mp4" />
</video>

GLASSMORPHISM NAV:
- backdrop-filter: blur(6px)
- bg-white/10
- border border-white/20

ROUTE TRANSITION SPEC:
- Duration: 0.35s
- Easing: ease-out
- Exit: fadeOut (opacity 0) + slideUp (y: -20)
- Navigate after 350ms delay
- Enter: fadeIn (opacity 1) + slideDown (y: 0)

WARRIOR ANIMATIONS:
- Use Lottie or Framer Motion
- translateX: ±12px
- scale: 0.98–1.02
- duration: 1.2s
- loop: infinite

TAILWIND CLASSES USED:
- px-8 py-4 (NavBar padding)
- rounded-2xl (buttons, cards)
- bg-white/10 (glassmorphism)
- shadow-lg (depth)
- backdrop-filter: blur(6px) (glassmorphism)
*/
