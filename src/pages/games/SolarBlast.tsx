import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, GripVertical, CheckCircle } from 'lucide-react';

interface SequenceStep {
  id: number;
  text: string;
  emoji: string;
}

const correctSequence = [1, 2, 3, 4, 5];

const steps: SequenceStep[] = [
  {
    id: 1,
    text: 'A solar flare erupts on the Sun\'s surface',
    emoji: '☀️',
  },
  {
    id: 2,
    text: 'Charged particles travel through space toward Earth',
    emoji: '✨',
  },
  {
    id: 3,
    text: 'Particles hit Earth\'s magnetic field',
    emoji: '🌍',
  },
  {
    id: 4,
    text: 'Auroras light up the sky near the poles',
    emoji: '🌈',
  },
  {
    id: 5,
    text: 'Communication systems on Earth may get disrupted',
    emoji: '📡',
  },
];

export default function SolarBlast() {
  const navigate = useNavigate();
  const [sequence, setSequence] = useState<SequenceStep[]>([...steps].sort(() => Math.random() - 0.5));
  const [completed, setCompleted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newSequence = [...sequence];
    [newSequence[index], newSequence[index - 1]] = [newSequence[index - 1], newSequence[index]];
    setSequence(newSequence);
  };

  const moveDown = (index: number) => {
    if (index === sequence.length - 1) return;
    const newSequence = [...sequence];
    [newSequence[index], newSequence[index + 1]] = [newSequence[index + 1], newSequence[index]];
    setSequence(newSequence);
  };

  const checkSequence = () => {
    const currentSequence = sequence.map((step) => step.id);
    const correct = JSON.stringify(currentSequence) === JSON.stringify(correctSequence);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setTimeout(() => {
        setCompleted(true);
      }, 2000);
    }
  };

  const resetGame = () => {
    setSequence([...steps].sort(() => Math.random() - 0.5));
    setCompleted(false);
    setShowFeedback(false);
    setIsCorrect(false);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <button
          onClick={() => navigate('/space-games')}
          className="flex items-center space-x-2 text-aurora-neonBlue hover:text-aurora-neonPurple transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Space Games</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-starGold">
            Solar Blast Sequence
          </h1>
          <p className="text-xl text-gray-300">
            Put the steps in the correct order!
          </p>
        </div>

        {!completed ? (
          <div className="bg-aurora-deepBlue rounded-xl p-8 neon-border border-aurora-starGold">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-center">
                Arrange these events in the right sequence:
              </h2>
              <p className="text-center text-gray-300">
                Drag or use the arrows to reorder the steps from first to last
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {sequence.map((step, index) => (
                <div
                  key={step.id}
                  className="bg-aurora-purple rounded-xl p-6 hover:bg-aurora-violet transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col space-y-2">
                      <button
                        onClick={() => moveUp(index)}
                        disabled={index === 0}
                        className="text-aurora-neonBlue hover:text-aurora-neonGreen disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        ▲
                      </button>
                      <GripVertical className="text-gray-400" size={20} />
                      <button
                        onClick={() => moveDown(index)}
                        disabled={index === sequence.length - 1}
                        className="text-aurora-neonBlue hover:text-aurora-neonGreen disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        ▼
                      </button>
                    </div>

                    <div className="flex-shrink-0 w-12 h-12 bg-aurora-darkBlue rounded-full flex items-center justify-center font-bold text-xl text-aurora-neonBlue">
                      {index + 1}
                    </div>

                    <div className="text-4xl">{step.emoji}</div>

                    <p className="flex-grow text-lg">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={checkSequence}
              disabled={showFeedback}
              className="w-full px-8 py-4 bg-aurora-neonGreen text-aurora-darkBlue rounded-lg hover:bg-aurora-neonGreen/80 transition-all font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Check My Sequence
            </button>

            {showFeedback && !isCorrect && (
              <div className="mt-6 p-6 rounded-xl bg-aurora-neonPink/20 border-2 border-aurora-neonPink">
                <p className="font-bold text-xl mb-2">Not quite right!</p>
                <p className="text-gray-200">
                  Try again! Think about what happens first when a solar flare erupts, and what happens last on Earth.
                </p>
                <button
                  onClick={() => setShowFeedback(false)}
                  className="mt-4 px-6 py-2 bg-aurora-purple rounded-lg hover:bg-aurora-violet transition-all"
                >
                  Try Again
                </button>
              </div>
            )}

            {showFeedback && isCorrect && (
              <div className="mt-6 p-6 rounded-xl bg-aurora-neonGreen/20 border-2 border-aurora-neonGreen animate-pulse">
                <div className="flex items-center space-x-3">
                  <CheckCircle size={32} className="text-aurora-neonGreen" />
                  <p className="font-bold text-xl text-aurora-neonGreen">
                    Perfect! You got the sequence right!
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold mb-4 text-aurora-neonGreen neon-glow">
              Congratulations!
            </h2>
            <p className="text-xl text-gray-300 mb-4">
              You correctly sequenced all the steps of a solar blast!
            </p>
            <p className="text-lg text-gray-300 mb-8">
              Now you understand how solar flares affect Earth and create beautiful auroras!
            </p>

            <div className="bg-gradient-to-br from-aurora-purple to-aurora-violet rounded-xl p-8 mb-8 text-left">
              <h3 className="text-2xl font-bold mb-4">The Complete Journey:</h3>
              <ol className="space-y-3">
                {steps.map((step, index) => (
                  <li key={step.id} className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-aurora-neonGreen text-aurora-darkBlue rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <span className="text-3xl">{step.emoji}</span>
                    <p className="text-lg leading-relaxed">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={resetGame}
                className="px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-lg"
              >
                Play Again
              </button>
              <button
                onClick={() => navigate('/space-games')}
                className="px-8 py-4 bg-aurora-neonBlue text-aurora-darkBlue rounded-lg hover:bg-aurora-neonBlue/80 transition-all font-bold text-lg"
              >
                More Games
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
