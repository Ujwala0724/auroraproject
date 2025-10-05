import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import Luna from '../../components/Luna';

interface MatchItem {
  id: number;
  image: string;
  description: string;
  matched: boolean;
}

const initialItems: MatchItem[] = [
  {
    id: 1,
    image: '🌈',
    description: 'Beautiful dancing lights in the sky near the North and South poles, created when solar particles hit Earth\'s atmosphere.',
    matched: false,
  },
  {
    id: 2,
    image: '☀️',
    description: 'A sudden explosion of energy on the Sun that releases intense radiation and can affect radio communications on Earth.',
    matched: false,
  },
  {
    id: 3,
    image: '💫',
    description: 'A huge bubble of solar wind and magnetic fields rising above the Sun\'s corona and released into space.',
    matched: false,
  },
  {
    id: 4,
    image: '🌍',
    description: 'A disturbance in Earth\'s magnetic field caused by solar wind, which can create auroras and affect satellites.',
    matched: false,
  },
];

const correctNames = ['Aurora Borealis', 'Solar Flare', 'Coronal Mass Ejection', 'Geomagnetic Storm'];

export default function WordMatch() {
  const navigate = useNavigate();
  const [items, setItems] = useState(initialItems);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedDescription, setSelectedDescription] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ show: boolean; correct: boolean; message: string }>({
    show: false,
    correct: false,
    message: '',
  });
  const [score, setScore] = useState(0);

  const handleImageClick = (id: number) => {
    if (items.find((i) => i.id === id)?.matched) return;
    setSelectedImage(id);
    checkMatch(id, selectedDescription);
  };

  const handleDescriptionClick = (id: number) => {
    if (items.find((i) => i.id === id)?.matched) return;
    setSelectedDescription(id);
    checkMatch(selectedImage, id);
  };

  const checkMatch = (imageId: number | null, descId: number | null) => {
    if (imageId === null || descId === null) return;
    if (imageId !== descId) return;

    const updatedItems = items.map((item) =>
      item.id === imageId ? { ...item, matched: true } : item
    );
    setItems(updatedItems);
    setSelectedImage(null);
    setSelectedDescription(null);
    setScore(score + 1);

    setFeedback({
      show: true,
      correct: true,
      message: `Perfect match! That's the ${correctNames[imageId - 1]}! ✨`,
    });

    setTimeout(() => setFeedback({ show: false, correct: false, message: '' }), 3000);
  };

  const allMatched = items.every((item) => item.matched);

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonBlue">
            Word Match Game
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            Match each space weather phenomenon with its description!
          </p>
          <div className="text-2xl font-bold text-aurora-neonGreen">
            Score: {score} / {items.length}
          </div>
        </div>

        {!allMatched ? (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-aurora-neonPurple mb-4">
                Space Phenomena
              </h2>
              {items.map((item) => (
                <button
                  key={`img-${item.id}`}
                  onClick={() => handleImageClick(item.id)}
                  disabled={item.matched}
                  className={`w-full p-6 rounded-xl transition-all text-center ${
                    item.matched
                      ? 'bg-aurora-neonGreen/20 opacity-50 cursor-not-allowed'
                      : selectedImage === item.id
                      ? 'bg-aurora-neonPink neon-border border-aurora-neonPink scale-105'
                      : 'bg-aurora-deepBlue hover:bg-aurora-purple/50'
                  }`}
                >
                  <div className="text-6xl mb-2">{item.image}</div>
                  {item.matched && (
                    <div className="flex items-center justify-center space-x-2 text-aurora-neonGreen font-bold">
                      <CheckCircle size={20} />
                      <span>Matched!</span>
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-aurora-neonPink mb-4">
                Descriptions
              </h2>
              {items.map((item) => (
                <button
                  key={`desc-${item.id}`}
                  onClick={() => handleDescriptionClick(item.id)}
                  disabled={item.matched}
                  className={`w-full p-6 rounded-xl transition-all text-left ${
                    item.matched
                      ? 'bg-aurora-neonGreen/20 opacity-50 cursor-not-allowed'
                      : selectedDescription === item.id
                      ? 'bg-aurora-neonPurple neon-border border-aurora-neonPurple scale-105'
                      : 'bg-aurora-deepBlue hover:bg-aurora-purple/50'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{item.description}</p>
                  {item.matched && (
                    <div className="flex items-center space-x-2 text-aurora-neonGreen font-bold mt-3">
                      <CheckCircle size={20} />
                      <span>{correctNames[item.id - 1]}</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold mb-4 text-aurora-neonGreen neon-glow">
              Congratulations!
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              You matched all the space weather phenomena correctly!
            </p>
            <button
              onClick={() => navigate('/space-learning')}
              className="px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-lg"
            >
              Continue Learning
            </button>
          </div>
        )}
      </div>

      {feedback.show && (
        <div className="fixed top-24 right-8 z-50 bg-aurora-neonGreen text-aurora-darkBlue p-6 rounded-xl shadow-2xl animate-bounce">
          <div className="flex items-center space-x-3">
            <CheckCircle size={32} />
            <p className="font-bold text-lg">{feedback.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
