import React, { useEffect, useState } from 'react';

interface PointsPopupProps {
    points: number;
    show: boolean;
    position?: { x: number; y: number };
}

const PointsPopup: React.FC<PointsPopupProps> = ({ points, show, position }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (show) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 1500);
            return () => clearTimeout(timer);
        }
    }, [show]);

    if (!visible) return null;

    return (
        <div
            className="fixed z-50 pointer-events-none animate-float-up"
            style={{
                left: position?.x || '50%',
                top: position?.y || '50%',
                transform: 'translate(-50%, -50%)',
            }}
        >
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-3 rounded-full shadow-xl text-2xl font-black border-4 border-white flex items-center gap-2">
                <span>+{points}</span>
                <span>⭐</span>
            </div>

            <style>{`
        @keyframes float-up {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
          }
          20% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -150%) scale(1);
            opacity: 0;
          }
        }

        .animate-float-up {
          animation: float-up 1.5s ease-out forwards;
        }
      `}</style>
        </div>
    );
};

export default PointsPopup;
