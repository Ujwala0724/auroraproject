import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

const images = [
  { id: 'aurora', emoji: '🌈', name: 'Aurora' },
  { id: 'solar-storm', emoji: '☀️', name: 'Solar Storm' },
  { id: 'cme', emoji: '💫', name: 'CME' },
  { id: 'geo-storm', emoji: '🌍', name: 'Geomagnetic Storm' },
];

const questions: Question[] = [
  {
    question: 'What causes the beautiful colors in an aurora?',
    options: [
      'Particles from the Sun hitting Earth\'s atmosphere',
      'Rain falling from clouds',
      'Lightning in the sky',
      'Airplanes flying fast',
    ],
    correctAnswer: 0,
  },
  {
    question: 'Where can you see auroras on Earth?',
    options: [
      'At the beach',
      'Near the North and South poles',
      'In the desert',
      'At the equator',
    ],
    correctAnswer: 1,
  },
  {
    question: 'What is another name for the Northern Lights?',
    options: [
      'Sky Rainbow',
      'Star Dance',
      'Aurora Borealis',
      'Moon Glow',
    ],
    correctAnswer: 2,
  },
];

export default function AuroraLearning() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'image' | 'question'>('image');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleImageSelect = (imageId: string) => {
    setSelectedImage(imageId);
    if (imageId === 'aurora') {
      setFeedbackMessage('Perfect! You found the aurora! Now let\'s test your knowledge about it.');
      setIsCorrect(true);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        setStep('question');
      }, 2000);
    } else {
      setFeedbackMessage('Hmm, that\'s not an aurora. Try again!');
      setIsCorrect(false);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedImage(null);
      }, 2000);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const question = questions[currentQuestion];
    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
      setFeedbackMessage('Great job! You picked the aurora and know it\'s caused by solar particles. Auroras light up our skies beautifully because of this!');
      setIsCorrect(true);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          setCompleted(true);
        }
      }, 3000);
    } else {
      setFeedbackMessage('Not quite! Think about what makes auroras so special. Hint: It has to do with particles from space!');
      setIsCorrect(false);
      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
      }, 2000);
    }
  };

  const resetQuiz = () => {
    setStep('image');
    setSelectedImage(null);
    setCurrentQuestion(0);
    setScore(0);
    setCompleted(false);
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonPink">
            Aurora Learning
          </h1>
          <p className="text-xl text-gray-300">
            Find the aurora and answer questions about it!
          </p>
          {step === 'question' && (
            <div className="text-2xl font-bold text-aurora-neonGreen mt-4">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          )}
        </div>

        {!completed ? (
          <div className="bg-aurora-deepBlue rounded-xl p-8 neon-border border-aurora-neonPink">
            {step === 'image' ? (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Which picture shows an aurora?
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {images.map((image) => (
                    <button
                      key={image.id}
                      onClick={() => handleImageSelect(image.id)}
                      disabled={selectedImage !== null}
                      className={`p-8 rounded-xl transition-all ${
                        selectedImage === image.id
                          ? 'bg-aurora-neonPurple neon-border border-aurora-neonPurple scale-105'
                          : 'bg-aurora-purple hover:bg-aurora-violet'
                      } ${selectedImage !== null ? 'cursor-not-allowed opacity-50' : ''}`}
                    >
                      <div className="text-6xl mb-2">{image.emoji}</div>
                      <p className="text-sm font-medium">{image.name}</p>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  {questions[currentQuestion].question}
                </h2>
                <div className="grid gap-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showFeedback}
                      className="p-6 rounded-xl bg-aurora-purple hover:bg-aurora-violet transition-all text-left text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="font-bold text-aurora-neonBlue mr-3">
                        {String.fromCharCode(65 + index)})
                      </span>
                      {option}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold mb-4 text-aurora-neonGreen neon-glow">
              Congratulations!
            </h2>
            <p className="text-2xl text-gray-300 mb-4">
              You scored {score} out of {questions.length + 1}!
            </p>
            <p className="text-xl text-gray-300 mb-8">
              You're an aurora expert! You know all about these beautiful lights in the sky.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={resetQuiz}
                className="px-8 py-4 bg-aurora-neonPurple rounded-lg hover:bg-aurora-purple transition-all font-bold text-lg"
              >
                Play Again
              </button>
              <button
                onClick={() => navigate('/space-games')}
                className="px-8 py-4 bg-aurora-neonBlue text-aurora-darkBlue rounded-lg hover:bg-aurora-neonBlue/80 transition-all font-bold text-lg"
              >
                Try Another Game
              </button>
            </div>
          </div>
        )}
      </div>

      {showFeedback && (
        <div className={`fixed top-24 right-8 z-50 p-6 rounded-xl shadow-2xl animate-bounce max-w-md ${
          isCorrect ? 'bg-aurora-neonGreen text-aurora-darkBlue' : 'bg-aurora-neonPink text-white'
        }`}>
          <div className="flex items-start space-x-3">
            {isCorrect ? <CheckCircle size={32} /> : <XCircle size={32} />}
            <p className="font-bold text-lg">{feedbackMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
