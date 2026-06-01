import React, { useEffect, useState } from 'react';

interface CelebrationEffectProps {
    show: boolean;
    type?: 'flowers' | 'stars' | 'hearts' | 'confetti';
    message?: string;
}

const CelebrationEffect: React.FC<CelebrationEffectProps> = ({
    show,
    type = 'stars',
    message = 'Great Job!'
}) => {
    const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([]);

    useEffect(() => {
        if (show) {
            const newParticles = Array.from({ length: 15 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                delay: Math.random() * 0.5,
            }));
            setParticles(newParticles);
        }
    }, [show]);

    if (!show) return null;

    const getEmoji = () => {
        switch (type) {
            case 'flowers': return ['🌸', '🌺', '🌼', '🌻', '🌷'];
            case 'hearts': return ['❤️', '💖', '💕', '💗', '💝'];
            case 'confetti': return ['🎉', '🎊', '✨', '🎈', '🎁'];
            default: return ['⭐', '🌟', '✨', '💫', '⚡'];
        }
    };

    const emojis = getEmoji();
    const encouragements = [
        'Amazing! 🎉',
        'Superb! 🌟',
        'Excellent! 👏',
        'Wonderful! 💖',
        'Fantastic! 🎊',
        'You\'re a Star! ⭐',
        'Great Job! 🎯',
        'Perfect! 💯',
    ];

    const randomMessage = message || encouragements[Math.floor(Math.random() * encouragements.length)];

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {/* Falling particles */}
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="absolute animate-fall"
                    style={{
                        left: `${particle.x}%`,
                        top: '-50px',
                        animationDelay: `${particle.delay}s`,
                        fontSize: '2rem',
                    }}
                >
                    {emojis[particle.id % emojis.length]}
                </div>
            ))}

            {/* Center message */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-bounce-in">
                <div className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-white px-8 py-4 rounded-full shadow-2xl text-3xl font-black border-4 border-white">
                    {randomMessage}
                </div>
            </div>

            <style>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }

        .animate-fall {
          animation: fall 3s linear forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out forwards;
        }
      `}</style>
        </div>
    );
};

export default CelebrationEffect;
