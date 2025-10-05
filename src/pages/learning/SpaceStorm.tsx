import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, RotateCcw, Info } from 'lucide-react';

export default function SpaceStorm() {
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const startAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 8000);
  };

  const resetAnimation = () => {
    setIsAnimating(false);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <button
          onClick={() => navigate('/space-learning')}
          className="flex items-center space-x-2 text-aurora-neonBlue hover:text-aurora-neonPurple transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Space Learning</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonPurple">
            Space Storm Animation
          </h1>
          <p className="text-xl text-gray-300">
            Watch a solar flare travel from the Sun to Earth!
          </p>
        </div>

        <div className="bg-aurora-deepBlue rounded-xl p-8 neon-border border-aurora-neonBlue mb-8">
          <div className="relative bg-aurora-darkBlue rounded-lg h-96 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-between px-12">
              <div className="relative">
                <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-2xl ${isAnimating ? 'animate-pulse' : ''}`}>
                  <div className="absolute inset-0 rounded-full animate-pulse opacity-50 bg-yellow-300 blur-xl" />
                </div>

                {isAnimating && (
                  <div className="absolute top-1/2 left-full -translate-y-1/2 ml-4">
                    <div className="w-8 h-8 bg-aurora-neonPink rounded-full animate-ping" style={{ animationDuration: '0.5s' }} />
                    <div
                      className="absolute w-6 h-6 bg-aurora-neonPurple rounded-full top-1 left-1"
                      style={{
                        animation: 'flareTravel 6s ease-in-out forwards',
                      }}
                    />
                  </div>
                )}

                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-lg font-bold text-yellow-400">Sun</span>
                </div>
              </div>

              <div className="relative">
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-green-400 shadow-2xl ${isAnimating ? 'animate-pulse delay-[6s]' : ''}`}>
                  <div className="absolute inset-0 rounded-full opacity-50 bg-blue-300 blur-lg" />

                  {isAnimating && (
                    <div
                      className="absolute inset-0 rounded-full opacity-0"
                      style={{
                        animation: 'impactFlash 2s ease-out 6s forwards',
                        background: 'radial-gradient(circle, rgba(188,19,254,0.8) 0%, transparent 70%)',
                      }}
                    />
                  )}
                </div>

                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-lg font-bold text-blue-400">Earth</span>
                </div>
              </div>
            </div>

            {isAnimating && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-aurora-deepBlue/90 px-6 py-3 rounded-full">
                <span className="text-sm font-bold text-aurora-neonGreen animate-pulse">
                  Solar Flare in Progress...
                </span>
              </div>
            )}
          </div>

          <div className="flex justify-center space-x-4 mt-6">
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className="flex items-center space-x-2 px-8 py-4 bg-aurora-neonGreen text-aurora-darkBlue rounded-lg hover:bg-aurora-neonGreen/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg"
            >
              <Play size={24} />
              <span>Start Animation</span>
            </button>

            <button
              onClick={resetAnimation}
              disabled={isAnimating}
              className="flex items-center space-x-2 px-8 py-4 bg-aurora-violet rounded-lg hover:bg-aurora-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg"
            >
              <RotateCcw size={24} />
              <span>Reset</span>
            </button>

            <button
              onClick={() => setShowInfo(!showInfo)}
              className="flex items-center space-x-2 px-8 py-4 bg-aurora-neonBlue text-aurora-darkBlue rounded-lg hover:bg-aurora-neonBlue/80 transition-all font-bold text-lg"
            >
              <Info size={24} />
              <span>Learn More</span>
            </button>
          </div>
        </div>

        {showInfo && (
          <div className="bg-gradient-to-br from-aurora-purple to-aurora-violet rounded-xl p-8 neon-border border-aurora-neonPink">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <Info className="mr-3" size={28} />
              Did You Know?
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                <strong className="text-aurora-neonGreen">Solar Flares</strong> are powerful explosions on the Sun that release enormous amounts of energy!
              </p>
              <p>
                When a solar flare erupts, it sends charged particles racing through space at incredible speeds. The journey from the Sun to Earth takes about <strong className="text-aurora-neonBlue">1-3 days</strong>!
              </p>
              <p>
                <strong className="text-aurora-neonPink">What happens when it reaches Earth?</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Beautiful auroras light up the sky near the North and South poles</li>
                <li>Satellites in space might experience temporary problems</li>
                <li>Radio communications can be disrupted</li>
                <li>Power grids on Earth might be affected</li>
                <li>Astronauts in space need extra protection</li>
              </ul>
              <p className="text-aurora-neonGreen font-bold">
                Scientists monitor the Sun 24/7 to predict these space weather events and keep us safe!
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes flareTravel {
          0% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateX(400px) scale(1.5);
            opacity: 0.8;
          }
          100% {
            transform: translateX(800px) scale(0.5);
            opacity: 0;
          }
        }

        @keyframes impactFlash {
          0% {
            opacity: 0;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(2);
          }
          100% {
            opacity: 0;
            transform: scale(3);
          }
        }
      `}</style>
    </div>
  );
}
