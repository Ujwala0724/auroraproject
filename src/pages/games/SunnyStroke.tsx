import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

interface TrueFalseQuestion {
  statement: string;
  answer: boolean;
  explanation: string;
}

const questions: TrueFalseQuestion[] = [
  {
    statement: 'Solar flares are explosions on the Sun\'s surface.',
    answer: true,
    explanation: 'That\'s right! Solar flares are powerful explosions that happen on the Sun. They release lots of energy!',
  },
  {
    statement: 'It takes solar particles about 8 seconds to travel from the Sun to Earth.',
    answer: false,
    explanation: 'Not quite! Solar particles take about 1-3 days to travel from the Sun to Earth. Sunlight takes 8 minutes, but particles move slower!',
  },
  {
    statement: 'Solar storms can create beautiful auroras near Earth\'s poles.',
    answer: true,
    explanation: 'Correct! When solar particles from storms reach Earth, they can create stunning auroras in the sky!',
  },
  {
    statement: 'Solar storms only affect astronauts in space, not people on Earth.',
    answer: false,
    explanation: 'Not true! Solar storms can affect power grids, satellites, and radio communications on Earth too!',
  },
  {
    statement: 'The Sun\'s corona is hotter than its surface.',
    answer: true,
    explanation: 'Yes! Amazingly, the Sun\'s outer atmosphere (corona) is much hotter than its surface. Scientists are still studying why!',
  },
  {
    statement: 'Auroras can only be seen during winter.',
    answer: false,
    explanation: 'Not true! Auroras can appear any time of year, though they\'re easier to see during long winter nights!',
  },
  {
    statement: 'Solar storms are created by magnetic activity on the Sun.',
    answer: true,
    explanation: 'Exactly right! The Sun\'s powerful magnetic fields cause solar flares and storms!',
  },
];

export default function SunnyStroke() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (answer: boolean) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === questions[currentQuestion].answer;

    if (isCorrect) {
      setScore(score + 1);
    }

    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedAnswer(null);
    setCompleted(false);
  };

  const isCorrect = selectedAnswer === questions[currentQuestion].answer;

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonGreen">
            Sunny Stroke
          </h1>
          <p className="text-xl text-gray-300">
            True or False? Test your solar storm knowledge!
          </p>
        </div>

        {!completed ? (
          <div className="bg-aurora-deepBlue rounded-xl p-8 neon-border border-aurora-neonGreen">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold text-aurora-neonGreen">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-lg font-bold text-aurora-neonPurple">
                  Score: {score}
                </span>
              </div>
              <div className="w-full bg-aurora-darkBlue rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-aurora-neonGreen to-aurora-neonBlue h-3 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-aurora-darkBlue rounded-xl p-8 mb-8 min-h-[200px] flex items-center justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-center leading-relaxed">
                {questions[currentQuestion].statement}
              </h2>
            </div>

            {!showFeedback ? (
              <div className="grid grid-cols-2 gap-6">
                <button
                  onClick={() => handleAnswer(true)}
                  className="group relative p-12 rounded-2xl bg-gradient-to-br from-aurora-neonGreen to-green-400 hover:scale-105 transition-all shadow-2xl hover:shadow-aurora-neonGreen/50"
                >
                  <div className="text-6xl mb-4">✓</div>
                  <span className="text-3xl font-bold text-aurora-darkBlue">TRUE</span>
                </button>

                <button
                  onClick={() => handleAnswer(false)}
                  className="group relative p-12 rounded-2xl bg-gradient-to-br from-aurora-neonPink to-red-400 hover:scale-105 transition-all shadow-2xl hover:shadow-aurora-neonPink/50"
                >
                  <div className="text-6xl mb-4">✗</div>
                  <span className="text-3xl font-bold text-white">FALSE</span>
                </button>
              </div>
            ) : (
              <>
                <div className={`p-6 rounded-xl mb-6 ${
                  isCorrect
                    ? 'bg-aurora-neonGreen/20 border-2 border-aurora-neonGreen'
                    : 'bg-aurora-neonPink/20 border-2 border-aurora-neonPink'
                }`}>
                  <div className="flex items-center mb-4">
                    {isCorrect ? (
                      <>
                        <CheckCircle size={32} className="text-aurora-neonGreen mr-3" />
                        <p className="font-bold text-2xl text-aurora-neonGreen">Correct!</p>
                      </>
                    ) : (
                      <>
                        <XCircle size={32} className="text-aurora-neonPink mr-3" />
                        <p className="font-bold text-2xl text-aurora-neonPink">Not Quite!</p>
                      </>
                    )}
                  </div>
                  <p className="text-lg text-gray-200 leading-relaxed">
                    {questions[currentQuestion].explanation}
                  </p>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-xl"
                >
                  {currentQuestion < questions.length - 1 ? 'Next Question →' : 'See Results'}
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">
              {score === questions.length ? '🏆' : score >= questions.length * 0.7 ? '⭐' : '🌟'}
            </div>
            <h2 className="text-4xl font-bold mb-4 text-aurora-neonGreen neon-glow">
              Quiz Complete!
            </h2>
            <p className="text-3xl text-gray-300 mb-4">
              You scored <span className="text-aurora-neonGreen font-bold">{score}</span> out of{' '}
              <span className="text-aurora-neonBlue font-bold">{questions.length}</span>!
            </p>
            <p className="text-xl text-gray-300 mb-2">
              That's {Math.round((score / questions.length) * 100)}% correct!
            </p>
            <p className="text-xl text-gray-300 mb-8">
              {score === questions.length
                ? '🎉 Perfect! You know everything about solar storms!'
                : score >= questions.length * 0.7
                ? '🌟 Awesome job! You really understand solar storms!'
                : '💫 Good start! Keep learning about the Sun!'}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={resetQuiz}
                className="px-8 py-4 bg-aurora-neonGreen text-aurora-darkBlue rounded-lg hover:bg-aurora-neonGreen/80 transition-all font-bold text-lg"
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
