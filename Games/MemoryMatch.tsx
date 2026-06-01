import React, { useState, useEffect } from 'react';

interface Card {
    id: number;
    emoji: string;
    isFlipped: boolean;
    isMatched: boolean;
}

interface MemoryMatchProps {
    onBack: () => void;
    onWin: () => void;
}

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

const MemoryMatch: React.FC<MemoryMatchProps> = ({ onBack, onWin }) => {
    const [cards, setCards] = useState<Card[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [matchedPairs, setMatchedPairs] = useState(0);
    const [isWon, setIsWon] = useState(false);

    useEffect(() => {
        initializeGame();
    }, []);

    const initializeGame = () => {
        const gameCards: Card[] = [];
        EMOJIS.forEach((emoji, index) => {
            gameCards.push(
                { id: index * 2, emoji, isFlipped: false, isMatched: false },
                { id: index * 2 + 1, emoji, isFlipped: false, isMatched: false }
            );
        });

        // Shuffle cards
        const shuffled = gameCards.sort(() => Math.random() - 0.5);
        setCards(shuffled);
        setFlippedCards([]);
        setMoves(0);
        setMatchedPairs(0);
        setIsWon(false);
    };

    const handleCardClick = (id: number) => {
        if (flippedCards.length === 2) return;
        if (flippedCards.includes(id)) return;
        if (cards[cards.findIndex(c => c.id === id)].isMatched) return;

        const newFlipped = [...flippedCards, id];
        setFlippedCards(newFlipped);

        const newCards = cards.map(card =>
            card.id === id ? { ...card, isFlipped: true } : card
        );
        setCards(newCards);

        if (newFlipped.length === 2) {
            setMoves(moves + 1);
            const [first, second] = newFlipped;
            const firstCard = newCards.find(c => c.id === first);
            const secondCard = newCards.find(c => c.id === second);

            if (firstCard?.emoji === secondCard?.emoji) {
                // Match found!
                setTimeout(() => {
                    setCards(prev => prev.map(card =>
                        card.id === first || card.id === second
                            ? { ...card, isMatched: true }
                            : card
                    ));
                    setFlippedCards([]);
                    const newMatched = matchedPairs + 1;
                    setMatchedPairs(newMatched);

                    if (newMatched === EMOJIS.length) {
                        setIsWon(true);
                        onWin();
                    }
                }, 500);
            } else {
                // No match
                setTimeout(() => {
                    setCards(prev => prev.map(card =>
                        card.id === first || card.id === second
                            ? { ...card, isFlipped: false }
                            : card
                    ));
                    setFlippedCards([]);
                }, 1000);
            }
        }
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-purple-600">🧠 Memory Match!</h1>

            <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-purple-200 to-pink-200 p-4 rounded-2xl">
                <div className="text-xl font-bold text-purple-700">
                    Moves: <span className="text-3xl">{moves}</span>
                </div>
                <div className="text-xl font-bold text-pink-700">
                    Pairs: <span className="text-3xl">{matchedPairs}/{EMOJIS.length}</span>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-6">
                {cards.map((card) => (
                    <button
                        key={card.id}
                        onClick={() => handleCardClick(card.id)}
                        disabled={card.isMatched || card.isFlipped}
                        className={`
              aspect-square rounded-2xl text-5xl font-bold transition-all duration-300 transform
              ${card.isFlipped || card.isMatched
                                ? 'bg-gradient-to-br from-yellow-300 to-orange-300 scale-100'
                                : 'bg-gradient-to-br from-purple-400 to-pink-400 hover:scale-110 active:scale-95'
                            }
              ${card.isMatched ? 'opacity-50 cursor-not-allowed' : 'shadow-lg hover:shadow-xl'}
              border-4 border-white
            `}
                    >
                        {(card.isFlipped || card.isMatched) ? card.emoji : '❓'}
                    </button>
                ))}
            </div>

            {isWon && (
                <div className="mb-6 p-6 bg-gradient-to-r from-green-300 to-blue-300 rounded-3xl animate-bounce">
                    <p className="text-4xl font-black text-green-800 mb-2">🎉 You Won! 🎉</p>
                    <p className="text-2xl font-bold text-green-700">Completed in {moves} moves!</p>
                </div>
            )}

            <div className="flex gap-4 justify-center">
                <button
                    onClick={initializeGame}
                    className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    🔄 Play Again
                </button>
                <button
                    onClick={onBack}
                    className="bg-gradient-to-r from-red-400 to-pink-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    ← Back
                </button>
            </div>
        </div>
    );
};

export default MemoryMatch;
