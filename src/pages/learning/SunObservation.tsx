import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ZoomIn, ZoomOut, Info } from 'lucide-react';

interface Hotspot {
  id: number;
  x: number;
  y: number;
  title: string;
  description: string;
}

const hotspots: Hotspot[] = [
  {
    id: 1,
    x: 30,
    y: 25,
    title: 'Solar Flare',
    description: 'A sudden explosion of energy! Solar flares are the most powerful explosions in our solar system, releasing as much energy as millions of atomic bombs.',
  },
  {
    id: 2,
    x: 70,
    y: 40,
    title: 'Sunspot',
    description: 'Dark spots on the Sun that are cooler than surrounding areas. They are caused by strong magnetic fields and can be larger than Earth!',
  },
  {
    id: 3,
    x: 50,
    y: 60,
    title: 'Corona',
    description: 'The Sun\'s outer atmosphere! The corona is much hotter than the Sun\'s surface, reaching temperatures of millions of degrees.',
  },
  {
    id: 4,
    x: 20,
    y: 70,
    title: 'Prominence',
    description: 'Giant loops of plasma that extend from the Sun\'s surface! These can be hundreds of thousands of kilometers long.',
  },
];

export default function SunObservation() {
  const navigate = useNavigate();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  const handleZoomIn = () => {
    setZoomLevel(Math.min(zoomLevel + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(Math.max(zoomLevel - 0.5, 1));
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-starGold">
            Sun Observation
          </h1>
          <p className="text-xl text-gray-300">
            Zoom into the Sun and discover amazing details!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-aurora-deepBlue rounded-xl p-6 neon-border border-aurora-starGold">
              <div className="relative bg-aurora-darkBlue rounded-lg overflow-hidden h-[500px] flex items-center justify-center">
                <div
                  className="relative transition-transform duration-300"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <div className="w-80 h-80 rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 shadow-2xl relative">
                    <div className="absolute inset-0 rounded-full animate-pulse opacity-50 bg-yellow-200 blur-2xl" />

                    <div className="absolute top-12 right-16 w-8 h-8 bg-red-700 rounded-full opacity-80" />
                    <div className="absolute bottom-20 left-12 w-12 h-12 bg-red-800 rounded-full opacity-70" />

                    {hotspots.map((hotspot) => (
                      <button
                        key={hotspot.id}
                        onClick={() => setSelectedHotspot(hotspot)}
                        className="absolute w-8 h-8 bg-aurora-neonBlue rounded-full animate-ping opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
                        style={{
                          left: `${hotspot.x}%`,
                          top: `${hotspot.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <div className="absolute inset-0 rounded-full bg-aurora-neonPink animate-pulse" />
                        <div className="absolute inset-2 rounded-full bg-white" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mt-6">
                <button
                  onClick={handleZoomOut}
                  disabled={zoomLevel === 1}
                  className="flex items-center space-x-2 px-6 py-3 bg-aurora-violet rounded-lg hover:bg-aurora-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                >
                  <ZoomOut size={20} />
                  <span>Zoom Out</span>
                </button>

                <div className="flex items-center px-6 py-3 bg-aurora-deepBlue rounded-lg">
                  <span className="font-bold text-aurora-neonGreen">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                </div>

                <button
                  onClick={handleZoomIn}
                  disabled={zoomLevel === 3}
                  className="flex items-center space-x-2 px-6 py-3 bg-aurora-violet rounded-lg hover:bg-aurora-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                >
                  <ZoomIn size={20} />
                  <span>Zoom In</span>
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-aurora-deepBlue rounded-xl p-6 neon-border border-aurora-neonPurple sticky top-24">
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <Info className="mr-2" size={20} />
                {selectedHotspot ? 'Details' : 'Instructions'}
              </h3>

              {selectedHotspot ? (
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-aurora-neonGreen">
                    {selectedHotspot.title}
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    {selectedHotspot.description}
                  </p>
                  <button
                    onClick={() => setSelectedHotspot(null)}
                    className="w-full px-4 py-2 bg-aurora-purple rounded-lg hover:bg-aurora-violet transition-all"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div className="space-y-4 text-gray-300">
                  <p>
                    Click on the pulsing hotspots to learn about different features of the Sun!
                  </p>
                  <p>
                    Use the zoom buttons to get a closer look at our amazing star.
                  </p>
                  <div className="bg-aurora-purple/30 rounded-lg p-4 mt-6">
                    <p className="text-sm font-bold text-aurora-neonBlue mb-2">
                      Fun Fact:
                    </p>
                    <p className="text-sm">
                      The Sun is so big that about 1.3 million Earths could fit inside it! It's the star at the center of our solar system and provides all the light and heat that makes life on Earth possible.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-br from-aurora-purple to-aurora-violet rounded-xl p-8 neon-border border-aurora-starGold">
          <h2 className="text-2xl font-bold mb-4">Amazing Sun Facts!</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-aurora-deepBlue/50 rounded-lg p-4">
              <p className="text-3xl font-bold text-aurora-neonGreen mb-2">150 million km</p>
              <p className="text-gray-300">Distance from Earth to Sun</p>
            </div>
            <div className="bg-aurora-deepBlue/50 rounded-lg p-4">
              <p className="text-3xl font-bold text-aurora-neonBlue mb-2">5,500°C</p>
              <p className="text-gray-300">Surface temperature</p>
            </div>
            <div className="bg-aurora-deepBlue/50 rounded-lg p-4">
              <p className="text-3xl font-bold text-aurora-neonPink mb-2">4.6 billion years</p>
              <p className="text-gray-300">Age of the Sun</p>
            </div>
            <div className="bg-aurora-deepBlue/50 rounded-lg p-4">
              <p className="text-3xl font-bold text-aurora-starGold mb-2">8 minutes</p>
              <p className="text-gray-300">Time for sunlight to reach Earth</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
