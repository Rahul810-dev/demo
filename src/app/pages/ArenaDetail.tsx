import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { Crown, Users, Trophy, ExternalLink } from 'lucide-react';
import { CTAButton } from '../components/CTAButton';
import { PageTransition } from '../components/PageTransition';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ArenaDetail() {
  const { arenaId } = useParams();
  
  // Arena data mapping
  const arenaData: Record<string, any> = {
    'volcanic-fire': {
      name: 'Volcanic Fire Arena',
      theme: '#FF6B35',
      bgGradient: 'from-[#FFF5F0] to-[#FFE8DC]',
      ruler: 'Team Inferno',
      participants: 847,
      leaderboard: [
        { rank: 1, team: 'Team Inferno', score: 2890 },
        { rank: 2, team: 'Code Blazers', score: 2720 },
        { rank: 3, team: 'Fire Bugs', score: 2580 },
      ]
    },
    'frost-ice': {
      name: 'Frost Ice Realm',
      theme: '#7AD7FF',
      bgGradient: 'from-[#EFF6FF] to-[#DBEAFE]',
      ruler: 'Ice Coders',
      participants: 623,
      leaderboard: [
        { rank: 1, team: 'Ice Coders', score: 3120 },
        { rank: 2, team: 'Frozen Array', score: 2950 },
        { rank: 3, team: 'Arctic Logic', score: 2840 },
      ]
    },
    'jungle-green': {
      name: 'Jungle Code Forest',
      theme: '#2ECC71',
      bgGradient: 'from-[#F0FDF4] to-[#DCFCE7]',
      ruler: 'Forest Rangers',
      participants: 1203,
      leaderboard: [
        { rank: 1, team: 'Forest Rangers', score: 2650 },
        { rank: 2, team: 'Tree Traversal', score: 2540 },
        { rank: 3, team: 'Recursion Kings', score: 2430 },
      ]
    },
    'arcane-purple': {
      name: 'Arcane Mystic Tower',
      theme: '#8B5CF6',
      bgGradient: 'from-[#FAF5FF] to-[#F3E8FF]',
      ruler: 'Mystic Minds',
      participants: 412,
      leaderboard: [
        { rank: 1, team: 'Mystic Minds', score: 3450 },
        { rank: 2, team: 'Pattern Wizards', score: 3280 },
        { rank: 3, team: 'Data Sorcerers', score: 3150 },
      ]
    },
    'cyber-steel': {
      name: 'Cyber Steel Nexus',
      theme: '#06B6D4',
      bgGradient: 'from-[#ECFEFF] to-[#CFFAFE]',
      ruler: 'Binary Warriors',
      participants: 956,
      leaderboard: [
        { rank: 1, team: 'Binary Warriors', score: 2980 },
        { rank: 2, team: 'Cyber Knights', score: 2860 },
        { rank: 3, team: 'Digital Monks', score: 2740 },
      ]
    },
  };

  const arena = arenaData[arenaId || 'volcanic-fire'] || arenaData['volcanic-fire'];

  return (
    <PageTransition>
      <div className={`min-h-screen bg-gradient-to-br ${arena.bgGradient}`}>
        {/* Glassmorphism Navbar */}
        <nav className="sticky top-0 z-50 px-8 py-4" style={{ backdropFilter: 'blur(6px)' }}>
          <div className="max-w-7xl mx-auto bg-white/80 rounded-2xl px-6 py-3 shadow-lg border border-white/20">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3">
                <div className="text-2xl">⚔️</div>
                <span className="font-bold text-[#0F172A]">Clash of Coders</span>
              </Link>
              <Link to="/arena" className="text-[#0F172A]/70 hover:text-[#0F172A] transition-colors text-sm">
                ← Back to Arenas
              </Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-8 py-12">
          
          {/* Arena Title - Gold/Black Theme */}
          <motion.div 
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full shadow-2xl text-2xl font-black uppercase"
              style={{
                background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                boxShadow: '0 8px 32px rgba(255, 215, 0, 0.4), inset 0 2px 4px rgba(0, 0, 0, 0.2)',
              }}
            >
              <Trophy className="w-7 h-7 text-[#00000099]" />
              <span style={{
                color: '#00000099',
                textShadow: '0 1px 2px rgba(255, 255, 255, 0.5)',
              }}>
                {arena.name}
              </span>
            </div>
          </motion.div>

          {/* Three Column Layout */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            
            {/* Left Card - Attend Contest */}
            <motion.div 
              className="bg-white rounded-[20px] shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  Join the Battle
                </h3>
                <p className="text-[#0F172A]/60 mb-6">
                  Challenge yourself on HackerRank and compete for glory
                </p>
              </div>
              <CTAButton
                href="https://www.hackerrank.com"
                variant="themed"
                theme={arena.theme}
                ariaLabel="Attend Contest on HackerRank"
                className="w-full"
              >
                <span>Attend Contest</span>
                <ExternalLink className="w-5 h-5" />
              </CTAButton>
            </motion.div>

            {/* Center Card - Team Leader with Crown */}
            <motion.div 
              className="bg-white rounded-[20px] shadow-xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="relative mb-6">
                {/* Crown Above */}
                <motion.div 
                  className="absolute -top-10 left-1/2 -translate-x-1/2"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Crown className="w-12 h-12 text-[#ffd700] fill-[#ffd700]" style={{
                    filter: 'drop-shadow(0 4px 12px rgba(255, 215, 0, 0.6))',
                  }} />
                </motion.div>
                
                {/* Circular Profile Image */}
                <div 
                  className="relative rounded-full overflow-hidden w-32 h-32 ring-4 ring-offset-4"
                  style={{ ringColor: arena.theme }}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA5MDExMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Team Leader"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-2">
                {arena.ruler}
              </h3>
              <p className="text-[#0F172A]/60 mb-6">
                Current Arena Champions
              </p>

              {/* Ruling Badge - Gold Theme */}
              <div 
                className="w-full px-6 py-3 rounded-full font-bold shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                  color: '#00000099',
                  boxShadow: '0 4px 16px rgba(255, 215, 0, 0.4)',
                }}
              >
                Currently Ruling
              </div>
            </motion.div>

            {/* Right Card - Leaderboard */}
            <motion.div 
              className="bg-white rounded-[20px] shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-[#0F172A] mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6" style={{ color: arena.theme }} />
                Leaderboard
              </h3>
              
              <div className="space-y-4">
                {arena.leaderboard.map((entry: any) => (
                  <motion.div 
                    key={entry.rank}
                    className={`flex items-center justify-between p-4 rounded-xl ${
                      entry.rank === 1 
                        ? 'text-white shadow-lg' 
                        : 'bg-gray-50 text-[#0F172A]'
                    }`}
                    style={entry.rank === 1 ? { backgroundColor: arena.theme } : {}}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                        entry.rank === 1 ? 'bg-white/20 text-white' : 'bg-white text-[#0F172A]/60'
                      }`}>
                        {entry.rank}
                      </div>
                      <span className="font-bold">{entry.team}</span>
                    </div>
                    <span className={`text-sm font-mono ${entry.rank === 1 ? 'text-white/90' : 'text-[#0F172A]/60'}`}>
                      {entry.score}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Bottom - Participants Counter */}
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-white rounded-full shadow-lg">
              <Users className="w-6 h-6" style={{ color: arena.theme }} />
              <span className="font-bold text-[#0F172A]">
                {arena.participants} Participants Online
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}

/* 
DEVELOPER NOTES:
================

GOLD/BLACK THEME:
Title uses:
- Gold gradient: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)
- Dark text: #00000099
- Gold glow shadow

CARDS:
- All cards: rounded-[20px]
- Soft layered shadows
- Hover: -translate-y-1, shadow-2xl
- Transition: 0.3s

EXTERNAL LINK:
- target="_blank" 
- rel="noopener noreferrer"
- Accessible with aria-label

TAILWIND CLASSES:
- px-8 py-4 (standard padding)
- rounded-[20px] (cards)
- shadow-xl (depth)
- hover:-translate-y-1 (lift effect)
*/
