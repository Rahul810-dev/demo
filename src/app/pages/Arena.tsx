import { ArenaCard } from '../components/ArenaCard';
import { PageTransition } from '../components/PageTransition';

export default function Arena() {
  const arenas = [
    {
      id: 'volcanic-fire',
      title: 'Volcanic Fire Arena',
      description: 'Master string manipulation in the fiery depths of code',
      difficulty: 'MEDIUM',
      participants: 847,
      themeColor: '#FF6B35',
    },
    {
      id: 'frost-ice',
      title: 'Frost Ice Realm',
      description: 'Navigate through frozen algorithmic challenges',
      difficulty: 'HARD',
      participants: 623,
      themeColor: '#7AD7FF',
    },
    {
      id: 'jungle-green',
      title: 'Jungle Code Forest',
      description: 'Explore recursive paths through the dense algorithm jungle',
      difficulty: 'EASY',
      participants: 1203,
      themeColor: '#2ECC71',
    },
    {
      id: 'arcane-purple',
      title: 'Arcane Mystic Tower',
      description: 'Unlock mystical data structures and ancient patterns',
      difficulty: 'EXPERT',
      participants: 412,
      themeColor: '#8B5CF6',
    },
    {
      id: 'cyber-steel',
      title: 'Cyber Steel Nexus',
      description: 'Battle through binary challenges in the digital frontier',
      difficulty: 'MEDIUM',
      participants: 956,
      themeColor: '#06B6D4',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC] relative overflow-hidden">
        {/* 3D Warriors Background Placeholder */}
        <div className="fixed inset-0 pointer-events-none opacity-5 z-0">
          <div className="absolute top-20 left-10 text-8xl animate-float-slow">⚔️</div>
          <div className="absolute top-40 right-20 text-8xl animate-float-slow-delayed">🛡️</div>
          <div className="absolute bottom-40 left-1/4 text-8xl animate-float-slow">🏆</div>
          <div className="absolute bottom-20 right-1/3 text-8xl animate-float-slow-delayed">⚡</div>
        </div>

        {/* Background Annotation */}
        <div className="fixed top-4 left-4 bg-black/80 text-white text-xs font-mono p-3 rounded-lg z-50">
          <p>3D_WARRIORS_SCENE</p>
          <p className="text-white/60 mt-1">Replace with small Spline scenes</p>
          <p className="text-white/60">Looping 3D warrior models (low-poly)</p>
        </div>

        {/* Glassmorphism Navbar */}
        <nav className="sticky top-0 z-40 px-8 py-4" style={{ backdropFilter: 'blur(6px)' }}>
          <div className="max-w-7xl mx-auto bg-white/80 rounded-2xl px-6 py-3 shadow-lg border border-white/20">
            <div className="flex items-center justify-between">
              <a href="/" className="flex items-center gap-3">
                <div className="text-2xl">⚔️</div>
                <span className="font-bold text-[#0F172A]">Clash of Coders</span>
              </a>
              <div className="flex gap-6 text-[#0F172A]/70 text-sm">
                <a href="/about" className="hover:text-[#0F172A] transition-colors">About</a>
                <a href="/arena" className="hover:text-[#0F172A] transition-colors">Arenas</a>
                <a href="/rules" className="hover:text-[#0F172A] transition-colors">Rules</a>
                <a href="/contact" className="hover:text-[#0F172A] transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Arena Cards */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 py-20">
          {arenas.map((arena, index) => (
            <ArenaCard
              key={arena.id}
              {...arena}
              alignLeft={index % 2 === 0}
            />
          ))}
        </div>

        {/* Animation Styles */}
        <style>{`
          @keyframes float-slow {
            0%, 100% { 
              transform: translateY(0px) rotateY(0deg); 
            }
            50% { 
              transform: translateY(-8px) rotateY(6deg); 
            }
          }
          
          .animate-float-slow {
            animation: float-slow 4s ease-in-out infinite;
          }
          
          .animate-float-slow-delayed {
            animation: float-slow 4s ease-in-out infinite;
            animation-delay: 2s;
          }

          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotateY(0deg); 
            }
            50% { 
              transform: translateY(-8px) rotateY(6deg); 
            }
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </PageTransition>
  );
}

/* 
DEVELOPER NOTES:
================

SPLINE 3D SCENES:
Each ArenaCard contains a Spline scene placeholder.
Replace with:
```jsx
import Spline from '@splinetool/react-spline';
<div className="h-96 md:h-[420px]">
  <Spline scene="SPLINE_SCENE_URL_HERE" />
</div>
```

SPLINE OPTIMIZATION:
- Use low-poly models
- Baked lighting
- LOD (Level of Detail)
- Y-axis bobbing animation: ±8px
- RotateY animation: ±6deg
- Duration: 3-4s loop

3D WARRIORS BACKGROUND:
Replace emoji placeholders with small looping Spline scenes
- Scattered across background
- Low opacity (5-10%)
- Continuous rotation/float animations
- Non-interactive (pointer-events: none)

ARENA THEMES:
1. Volcanic Fire (#FF6B35) - orange-red
2. Frost Ice (#7AD7FF) - cyan-blue  
3. Jungle Green (#2ECC71) - green
4. Arcane Purple (#8B5CF6) - mystic purple
5. Cyber Steel (#06B6D4) - teal

ACCESSIBILITY:
- All CTAs have aria-labels
- Keyboard focusable
- High contrast maintained
*/
