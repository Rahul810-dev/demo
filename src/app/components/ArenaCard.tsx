import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Users } from 'lucide-react';

interface ArenaCardProps {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  participants: number;
  themeColor: string;
  splineUrl?: string;
  alignLeft?: boolean;
}

export function ArenaCard({
  id,
  title,
  description,
  difficulty,
  participants,
  themeColor,
  splineUrl = 'SPLINE_SCENE_URL_HERE',
  alignLeft = true
}: ArenaCardProps) {
  return (
    <section className="grid md:grid-cols-2 gap-16 items-center mb-32">
      {/* Spline Scene */}
      <motion.div 
        className={`relative group ${alignLeft ? 'md:order-1' : 'md:order-2'}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div 
          className="absolute -inset-4 rounded-[32px] opacity-20 group-hover:opacity-30 transition-opacity blur-xl"
          style={{ backgroundColor: themeColor }}
        />
        <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 to-gray-800 h-[420px] flex items-center justify-center transform group-hover:scale-[1.02] transition-transform duration-300">
          {/* Spline Placeholder */}
          <div className="text-center text-white/50">
            <div className="text-6xl mb-4 animate-float">🎮</div>
            <p className="text-sm font-mono">{splineUrl}</p>
            <p className="text-xs mt-2">@splinetool/react-spline</p>
            <p className="text-xs">h-96 md:h-[420px]</p>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div 
        className={`space-y-6 ${alignLeft ? 'md:order-2' : 'md:order-1'}`}
        initial={{ opacity: 0, x: alignLeft ? -20 : 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="inline-block px-4 py-2 rounded-full text-sm font-bold"
            style={{ 
              backgroundColor: `${themeColor}20`,
              color: themeColor 
            }}
          >
            {difficulty}
          </div>
          <div className="flex items-center gap-2 text-[#0F172A]/60">
            <Users className="w-4 h-4" />
            <span className="text-sm">{participants} active</span>
          </div>
        </div>
        
        <h2 className="text-5xl font-black text-[#0F172A]">
          {title}
        </h2>
        
        <p className="text-xl text-[#0F172A]/70">
          {description}
        </p>
        
        <Link to={`/arena/${id}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-8 py-4 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ backgroundColor: themeColor }}
            aria-label={`View ${title}`}
          >
            View Arena
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
}

/* CSS for float animation - add to component or global styles */
const styles = `
@keyframes float {
  0%, 100% { transform: translateY(0px) rotateY(0deg); }
  50% { transform: translateY(-8px) rotateY(6deg); }
}
.animate-float {
  animation: float 3s ease-in-out infinite;
}
`;
