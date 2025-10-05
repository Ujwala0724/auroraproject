import { Link } from 'react-router-dom';
import { Palette, Grid3x3, Zap, Sun } from 'lucide-react';

export default function SpaceLearning() {
  const activities = [
    {
      title: 'Draw & Color',
      description: 'Paint beautiful space weather scenes with our neon color palette!',
      icon: Palette,
      path: '/space-learning/draw-color',
      gradient: 'from-aurora-neonPink to-aurora-neonPurple',
      borderColor: 'border-aurora-neonPink',
    },
    {
      title: 'Word Match Game',
      description: 'Match space weather images with their descriptions!',
      icon: Grid3x3,
      path: '/space-learning/word-match',
      gradient: 'from-aurora-purple to-aurora-violet',
      borderColor: 'border-aurora-neonBlue',
    },
    {
      title: 'Space Storm Animation',
      description: 'Watch a solar flare travel from the Sun to Earth!',
      icon: Zap,
      path: '/space-learning/space-storm',
      gradient: 'from-aurora-violet to-aurora-neonBlue',
      borderColor: 'border-aurora-neonPurple',
    },
    {
      title: 'Sun Observation',
      description: 'Zoom into the Sun and discover amazing details!',
      icon: Sun,
      path: '/space-learning/sun-observation',
      gradient: 'from-aurora-neonBlue to-aurora-starGold',
      borderColor: 'border-aurora-starGold',
    },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 neon-glow text-aurora-neonBlue">
            Space Learning
          </h1>
          <p className="text-xl text-gray-300">
            Explore interactive activities to discover the wonders of space weather!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {activities.map((activity) => (
            <Link
              key={activity.path}
              to={activity.path}
              className={`group relative bg-gradient-to-br ${activity.gradient} p-8 rounded-2xl shadow-2xl hover:shadow-${activity.borderColor}/50 transition-all duration-300 hover:scale-105 neon-border ${activity.borderColor}`}
            >
              <activity.icon className="w-16 h-16 mx-auto mb-4 text-white group-hover:animate-bounce" />
              <h3 className="text-2xl font-bold mb-2 text-center">{activity.title}</h3>
              <p className="text-gray-100 text-center">{activity.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
