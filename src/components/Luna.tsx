import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface LunaProps {
  message: string;
  onClose?: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export default function Luna({ message, onClose, position = 'bottom-right' }: LunaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const positionClasses = {
    'bottom-right': 'bottom-8 right-8',
    'bottom-left': 'bottom-8 left-8',
    'top-right': 'top-24 right-8',
    'top-left': 'top-24 left-8',
  };

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  return (
    <div
      className={`fixed ${positionClasses[position]} z-40 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-end space-x-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white to-gray-300 flex items-center justify-center animate-float shadow-2xl">
            <div className="absolute inset-0 rounded-full animate-sparkle opacity-50">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animation: `twinkle ${1 + Math.random()}s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                />
              ))}
            </div>
            <div className="text-5xl z-10">🌙</div>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-aurora-starGold rounded-full animate-pulse" />
        </div>

        <div className="relative bg-white text-aurora-darkBlue rounded-2xl p-4 max-w-sm shadow-2xl">
          <div className="absolute -left-3 bottom-6 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-white border-b-8 border-b-transparent" />

          {onClose && (
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 text-aurora-darkBlue/50 hover:text-aurora-darkBlue transition-colors"
            >
              <X size={16} />
            </button>
          )}

          <p className="text-sm font-medium leading-relaxed pr-4">{message}</p>
        </div>
      </div>
    </div>
  );
}
