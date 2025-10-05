import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Undo, RotateCcw, Save, ArrowLeft, Sparkles } from 'lucide-react';
import Luna from '../../components/Luna';

interface DrawingTemplate {
  name: string;
  description: string;
  funFact: string;
  paths: string[];
}

const templates: DrawingTemplate[] = [
  {
    name: 'Aurora Borealis',
    description: 'Beautiful dancing lights in the sky!',
    funFact: 'Auroras are colorful lights caused by particles from the Sun hitting Earth\'s atmosphere! They dance and shimmer in the night sky near the North and South poles.',
    paths: [
      'M 50 150 Q 100 100 150 150 T 250 150 T 350 150',
      'M 50 180 Q 120 130 180 180 T 350 180',
      'M 30 200 Q 100 160 170 200 T 370 200',
    ],
  },
  {
    name: 'Solar Flare',
    description: 'A powerful explosion from the Sun!',
    funFact: 'Solar flares are like giant explosions on the Sun! They release as much energy as millions of atomic bombs and can affect satellites and power grids on Earth.',
    paths: [
      'M 200 200 L 180 150 L 185 200 L 150 180 L 185 205 L 170 240 L 200 210 L 220 250 L 215 210 L 250 220 L 215 205 L 240 170 L 210 200 L 220 150 Z',
      'M 200 200 m -50 0 a 50 50 0 1 0 100 0 a 50 50 0 1 0 -100 0',
    ],
  },
  {
    name: 'Coronal Mass Ejection',
    description: 'A huge bubble of solar wind!',
    funFact: 'A CME is like a giant bubble of magnetic field and solar wind ejected from the Sun! When it reaches Earth, it can create beautiful auroras and sometimes disrupt technology.',
    paths: [
      'M 150 200 Q 150 150 200 150 Q 250 150 250 200 Q 250 250 200 280 Q 150 250 150 200',
      'M 170 200 Q 170 170 200 170 Q 230 170 230 200 Q 230 230 200 250 Q 170 230 170 200',
      'M 200 150 L 180 120 M 200 150 L 200 110 M 200 150 L 220 120',
    ],
  },
];

const neonColors = [
  { name: 'Neon Pink', color: '#ff006e' },
  { name: 'Neon Blue', color: '#00f5ff' },
  { name: 'Neon Green', color: '#39ff14' },
  { name: 'Neon Purple', color: '#bc13fe' },
  { name: 'Neon Yellow', color: '#ffff00' },
  { name: 'Neon Orange', color: '#ff6600' },
  { name: 'White', color: '#ffffff' },
  { name: 'Gold', color: '#ffd700' },
];

export default function DrawAndColor() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [selectedColor, setSelectedColor] = useState(neonColors[0].color);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [strokes, setStrokes] = useState<Array<{ x: number; y: number; color: string }[]>>([]);
  const [currentStroke, setCurrentStroke] = useState<Array<{ x: number; y: number; color: string }>>([]);

  useEffect(() => {
    drawTemplate();
  }, [selectedTemplate]);

  const drawTemplate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0a1628';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const template = templates[selectedTemplate];
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;

    template.paths.forEach((pathData) => {
      const path = new Path2D(pathData);
      ctx.stroke(path);
    });

    redrawStrokes();
  };

  const redrawStrokes = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    strokes.forEach((stroke) => {
      if (stroke.length < 2) return;

      ctx.strokeStyle = stroke[0].color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);

      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }

      ctx.stroke();
    });
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentStroke([{ x, y, color: selectedColor }]);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const rect = canvas?.getBoundingClientRect();
    if (!canvas || !rect) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newPoint = { x, y, color: selectedColor };
    setCurrentStroke((prev) => [...prev, newPoint]);

    if (currentStroke.length > 0) {
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(currentStroke[currentStroke.length - 1].x, currentStroke[currentStroke.length - 1].y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    if (isDrawing && currentStroke.length > 0) {
      setStrokes((prev) => [...prev, currentStroke]);
      setCurrentStroke([]);
    }
    setIsDrawing(false);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
    setTimeout(drawTemplate, 0);
  };

  const handleReset = () => {
    setStrokes([]);
    setCurrentStroke([]);
    drawTemplate();
  };

  const handleSave = () => {
    setShowFeedback(true);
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-glow text-aurora-neonPink">
            Draw & Color
          </h1>
          <p className="text-xl text-gray-300">
            Choose a template and paint it with beautiful neon colors!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {templates.map((template, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedTemplate(index);
                handleReset();
              }}
              className={`p-4 rounded-xl transition-all ${
                selectedTemplate === index
                  ? 'bg-aurora-purple neon-border border-aurora-neonPink'
                  : 'bg-aurora-deepBlue hover:bg-aurora-purple/50'
              }`}
            >
              <h3 className="font-bold text-lg mb-2">{template.name}</h3>
              <p className="text-sm text-gray-300">{template.description}</p>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="bg-aurora-deepBlue rounded-xl p-6 neon-border border-aurora-neonBlue">
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="w-full border-2 border-aurora-purple rounded-lg cursor-crosshair"
              />

              <div className="flex justify-center space-x-4 mt-6">
                <button
                  onClick={handleUndo}
                  disabled={strokes.length === 0}
                  className="flex items-center space-x-2 px-6 py-3 bg-aurora-violet rounded-lg hover:bg-aurora-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Undo size={20} />
                  <span>Undo</span>
                </button>

                <button
                  onClick={handleReset}
                  className="flex items-center space-x-2 px-6 py-3 bg-aurora-neonPink rounded-lg hover:bg-aurora-neonPink/80 transition-all"
                >
                  <RotateCcw size={20} />
                  <span>Reset</span>
                </button>

                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-6 py-3 bg-aurora-neonGreen text-aurora-darkBlue rounded-lg hover:bg-aurora-neonGreen/80 transition-all font-bold"
                >
                  <Save size={20} />
                  <span>Finish!</span>
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-aurora-deepBlue rounded-xl p-6 neon-border border-aurora-neonPurple sticky top-24">
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <Sparkles className="mr-2" size={20} />
                Color Palette
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {neonColors.map((color) => (
                  <button
                    key={color.color}
                    onClick={() => setSelectedColor(color.color)}
                    className={`h-16 rounded-lg transition-all ${
                      selectedColor === color.color ? 'ring-4 ring-white scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.color }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showFeedback && (
        <Luna
          message={`Great job! Did you know? ${templates[selectedTemplate].funFact}`}
          onClose={() => setShowFeedback(false)}
          position="bottom-right"
        />
      )}
    </div>
  );
}
