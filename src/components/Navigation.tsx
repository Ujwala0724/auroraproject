import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Gamepad2 } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-aurora-deepBlue/80 backdrop-blur-md border-b border-aurora-neonBlue/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aurora-moonWhite to-gray-300 flex items-center justify-center animate-float">
              <span className="text-2xl">🌙</span>
            </div>
            <span className="text-2xl font-bold neon-glow text-aurora-neonBlue">Aurora</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/')
                  ? 'bg-aurora-neonBlue/20 text-aurora-neonBlue neon-border'
                  : 'text-white hover:bg-aurora-purple/20'
              }`}
            >
              <Home size={20} />
              <span className="font-medium">Home</span>
            </Link>

            <Link
              to="/space-learning"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/space-learning')
                  ? 'bg-aurora-neonPurple/20 text-aurora-neonPurple neon-border'
                  : 'text-white hover:bg-aurora-purple/20'
              }`}
            >
              <BookOpen size={20} />
              <span className="font-medium">Space Learning</span>
            </Link>

            <Link
              to="/space-games"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/space-games')
                  ? 'bg-aurora-neonPink/20 text-aurora-neonPink neon-border'
                  : 'text-white hover:bg-aurora-purple/20'
              }`}
            >
              <Gamepad2 size={20} />
              <span className="font-medium">Space Games</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
