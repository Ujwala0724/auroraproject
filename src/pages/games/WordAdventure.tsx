import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: QuizQuestion[] = [
  {
    question: 'What are auroras?',
    options: [
      'Colorful lights in the sky caused by solar particles hitting Earth\'s atmosphere',
      'Clouds that glow at night',
      'Shooting stars',
      'Reflections from city lights',
    ],
    correctAnswer: 0,
    explanation: 'Auroras are beautiful dancing lights created when particles from the Sun collide with gases in Earth\'s atmosphere!',
  },
  {
    question: 'What is a solar flare?',
    options: [
      'A type of sunburn',
      'A sudden explosion of energy on the Sun',
      'A solar panel',
      'A planet near the Sun',
    ],
    correctAnswer: 1,
    explanation: 'Solar flares are powerful explosions on the Sun that release huge amounts of energy and radiation!',
  },
  {
    question: 'What does CME stand for?',
    options: [
      'Cool Moon Energy',
      'Cosmic Matter Element',
      'Coronal Mass Ejection',
      'Circular Magnetic Effect',
    ],
    correctAnswer: 2,
    explanation: 'CME means Coronal Mass Ejection - it\'s a giant bubble of solar wind and magnetic fields released from the Sun!',
  },
  {
    question: 'What is a geomagnetic storm?',
    options: [
      'A thunderstorm on Earth',
      'A disturbance in Earth\'s magnetic field caused by solar wind',
      'A tornado in space',
      'Rain made of magnets',
    ],
    correctAnswer: 1,
    explanation: 'Geomagnetic storms happen when solar wind disturbs Earth\'s magnetic field, often creating beautiful auroras!',
  },
  {
    question: 'Where do auroras appear on Earth?',
    options: [
      'Only at the equator',
      'Everywhere equally',
      'Near the North and South poles',
      'Only in cities',
    ],
    correctAnswer: 2,
    explanation: 'Auroras are most visible near the poles because that\'s where Earth\'s magnetic field directs the solar particles!',
  },
];

export default function WordAdventure() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer;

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

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonBlue">
            Word Adventure
          </h1>
          <p className="text-xl text-gray-300">
            Test your knowledge of space weather!
          </p>
        </div>

        {!completed ? (
          <div className="bg-aurora-deepBlue rounded-xl p-8 neon-border border-aurora-neonBlue">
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
                  className="bg-gradient-to-r from-aurora-neonBlue to-aurora-neonPurple h-3 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-center leading-relaxed">
              {currentQ.question}
            </h2>

            <div className="grid gap-4 mb-6">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`p-6 rounded-xl transition-all text-left text-lg ${
                    showFeedback
                      ? selectedAnswer === index
                        ? isCorrect
                          ? 'bg-aurora-neonGreen text-aurora-darkBlue neon-border border-aurora-neonGreen'
                          : 'bg-aurora-neonPink text-white neon-border border-aurora-neonPink'
                        : index === currentQ.correctAnswer
                        ? 'bg-aurora-neonGreen/30 border-2 border-aurora-neonGreen'
                        : 'bg-aurora-purple/50 opacity-50'
                      : 'bg-aurora-purple hover:bg-aurora-violet cursor-pointer'
                  } ${showFeedback ? 'cursor-not-allowed' : ''}`}
                >
                  <div className="flex items-center">
                    <span className="font-bold text-aurora-neonBlue mr-3 text-xl">
                      {String.fromCharCode(65 + index)})
                    </span>
                    <span>{option}</span>
                    {showFeedback && index === currentQ.correctAnswer && (
                      <CheckCircle className="ml-auto" size={24} />
                    )}
                    {showFeedback && selectedAnswer === index && !isCorrect && (
                      <XCircle className="ml-auto" size={24} />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {showFeedback && (
              <div className={`p-6 rounded-xl mb-6 ${
                isCorrect ? 'bg-aurora-neonGreen/20 border-2 border-aurora-neonGreen' : 'bg-aurora-neonPink/20 border-2 border-aurora-neonPink'
              }`}>
                <p className="font-bold text-lg mb-2">
                  {isCorrect ? '🎉 Correct!' : '💡 Not quite!'}
                </p>
                <p className="text-gray-200">{currentQ.explanation}</p>
              </div>
            )}

            {showFeedback && (
              <button
                onClick={handleNext}
                className="w-full px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-lg"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
              </button>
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
              You scored <span className="text-aurora-neonPurple font-bold">{score}</span> out of{' '}
              <span className="text-aurora-neonBlue font-bold">{questions.length}</span>!
            </p>
            <p className="text-xl text-gray-300 mb-8">
              {score === questions.length
                ? 'Perfect score! You\'re a space weather master!'
                : score >= questions.length * 0.7
                ? 'Great job! You really know your space weather!'
                : 'Good effort! Keep learning about space weather!'}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={resetQuiz}
                className="px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-lg"
              >
                Try Again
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
