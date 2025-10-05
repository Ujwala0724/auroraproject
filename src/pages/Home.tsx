import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Gamepad2, Sparkles } from 'lucide-react';
import Luna from '../components/Luna';

export default function Home() {
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('aurora-tour-seen');
    if (!hasSeenTour) {
      setTimeout(() => setShowTour(true), 1000);
    }
  }, []);

  const tourMessages = [
    "Hi there! I'm Luna, your friendly moon guide! Welcome to Aurora, where you'll learn all about amazing space weather! 🌙✨",
    "You can explore Space Learning to discover auroras, solar flares, and space storms through fun activities!",
    "Or dive into Space Games to test your knowledge with exciting quizzes and challenges!",
    "Ready to begin your cosmic adventure? Let's go! 🚀",
  ];

  const handleCloseTour = () => {
    if (tourStep < tourMessages.length - 1) {
      setTourStep(tourStep + 1);
    } else {
      setShowTour(false);
      localStorage.setItem('aurora-tour-seen', 'true');
    }
  };

  const skipTour = () => {
    setShowTour(false);
    localStorage.setItem('aurora-tour-seen', 'true');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-aurora-purple/20 rounded-full blur-3xl animate-aurora" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-aurora-neonBlue/20 rounded-full blur-3xl animate-aurora" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <div className="mb-8 inline-block">
          <Sparkles className="w-16 h-16 text-aurora-neonBlue animate-pulse mx-auto mb-4" />
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 neon-glow text-aurora-neonBlue animate-pulse">
          Welcome to Aurora
        </h1>

        <p className="text-xl md:text-2xl mb-12 text-gray-300 leading-relaxed">
          Discover the magical world of space weather! Learn about beautiful auroras,
          powerful solar flares, and the amazing connection between the Sun and Earth.
        </p>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-aurora-neonPurple">
            Ready to Dive In?
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Link
              to="/space-learning"
              className="group relative bg-gradient-to-br from-aurora-purple to-aurora-violet p-8 rounded-2xl shadow-2xl hover:shadow-aurora-neonPurple/50 transition-all duration-300 hover:scale-105 neon-border border-aurora-neonPurple"
            >
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-aurora-neonBlue group-hover:animate-bounce" />
              <h3 className="text-2xl font-bold mb-2">Space Learning</h3>
              <p className="text-gray-200">
                Explore interactive activities, animations, and creative tools to learn about space weather!
              </p>
            </Link>

            <Link
              to="/space-games"
              className="group relative bg-gradient-to-br from-aurora-violet to-aurora-neonPurple p-8 rounded-2xl shadow-2xl hover:shadow-aurora-neonPink/50 transition-all duration-300 hover:scale-105 neon-border border-aurora-neonPink"
            >
              <Gamepad2 className="w-16 h-16 mx-auto mb-4 text-aurora-neonPink group-hover:animate-bounce" />
              <h3 className="text-2xl font-bold mb-2">Space Games</h3>
              <p className="text-gray-200">
                Test your knowledge with fun quizzes, matching games, and exciting challenges!
              </p>
            </Link>
          </div>
        </div>
      </div>

      {showTour && (
        <>
          <Luna
            message={tourMessages[tourStep]}
            onClose={handleCloseTour}
            position="bottom-right"
          />
          <button
            onClick={skipTour}
            className="fixed bottom-8 left-8 z-50 px-4 py-2 bg-aurora-deepBlue/80 text-white rounded-lg hover:bg-aurora-purple/80 transition-colors"
          >
            Skip Tour
          </button>
        </>
      )}
    </div>
  );
}
