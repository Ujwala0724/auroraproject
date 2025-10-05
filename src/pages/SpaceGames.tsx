import { Link } from 'react-router-dom';
import { Sparkles, BookText, CheckCircle, ArrowRightLeft } from 'lucide-react';

export default function SpaceGames() {
  const games = [
    {
      title: 'Aurora Learning',
      description: 'Identify auroras and answer questions about them!',
      icon: Sparkles,
      path: '/space-games/aurora-learning',
      gradient: 'from-aurora-neonPink to-aurora-neonPurple',
      borderColor: 'border-aurora-neonPink',
    },
    {
      title: 'Word Adventure',
      description: 'Quiz yourself on space weather concepts!',
      icon: BookText,
      path: '/space-games/word-adventure',
      gradient: 'from-aurora-purple to-aurora-violet',
      borderColor: 'border-aurora-neonBlue',
    },
    {
      title: 'Sunny Stroke',
      description: 'True or False quiz about solar storms!',
      icon: CheckCircle,
      path: '/space-games/sunny-stroke',
      gradient: 'from-aurora-violet to-aurora-neonBlue',
      borderColor: 'border-aurora-neonPurple',
    },
    {
      title: 'Solar Blast Sequence',
      description: 'Put the solar flare events in the right order!',
      icon: ArrowRightLeft,
      path: '/space-games/solar-blast',
      gradient: 'from-aurora-neonBlue to-aurora-starGold',
      borderColor: 'border-aurora-starGold',
    },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 neon-glow text-aurora-neonPink">
            Space Games
          </h1>
          <p className="text-xl text-gray-300">
            Test your knowledge with fun quizzes and exciting challenges!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {games.map((game) => (
            <Link
              key={game.path}
              to={game.path}
              className={`group relative bg-gradient-to-br ${game.gradient} p-8 rounded-2xl shadow-2xl hover:shadow-${game.borderColor}/50 transition-all duration-300 hover:scale-105 neon-border ${game.borderColor}`}
            >
              <game.icon className="w-16 h-16 mx-auto mb-4 text-white group-hover:animate-bounce" />
              <h3 className="text-2xl font-bold mb-2 text-center">{game.title}</h3>
              <p className="text-gray-100 text-center">{game.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
