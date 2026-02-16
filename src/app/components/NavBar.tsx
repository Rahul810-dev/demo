import { Link } from 'react-router';

export function NavBar() {
  return (
    <nav className="sticky top-0 z-50 px-8 py-4" style={{ backdropFilter: 'blur(6px)' }}>
      <div className="max-w-7xl mx-auto bg-white/10 rounded-2xl px-6 py-3 shadow-lg border border-white/20">
        <div className="flex items-center justify-between">
          {/* Left - Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="text-2xl">⚔️</div>
            <span className="text-white font-bold text-sm">Clash of Coders</span>
          </Link>

          {/* Center - Large Title */}
          <h1 className="absolute left-1/2 -translate-x-1/2 text-3xl font-black uppercase tracking-tight" style={{
            background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
            filter: 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.4))',
          }}>
            CLASH OF CODERS
          </h1>

          {/* Right - Links */}
          <div className="flex gap-6 text-white/90 text-sm">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/arena" className="hover:text-white transition-colors">Arenas</Link>
            <Link to="/rules" className="hover:text-white transition-colors">Rules</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
