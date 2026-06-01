import React, { useState, useEffect } from 'react';

interface Piece {
    id: number;
    currentPosition: number;
    correctPosition: number;
}

interface PuzzleGameProps {
    onBack: () => void;
    onWin: () => void;
}

const PUZZLE_EMOJIS = [
    ['🌞', '⛅', '🌈', '⭐'],
    ['🦁', '🐯', '🐘', '🦒'],
    ['🚗', '🚕', '🚙', '🚌'],
    ['🍕', '🍔', '🍟', '🌭']
];

const PuzzleGame: React.FC<PuzzleGameProps> = ({ onBack, onWin }) => {
    const [pieces, setPieces] = useState<Piece[]>([]);
    const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
    const [moves, setMoves] = useState(0);
    const [isWon, setIsWon] = useState(false);

    useEffect(() => {
        initializeGame();
    }, []);

    const initializeGame = () => {
        const initialPieces: Piece[] = [];
        for (let i = 0; i < 16; i++) {
            initialPieces.push({
                id: i,
                currentPosition: i,
                correctPosition: i
            });
        }

        // Shuffle pieces
        const shuffled = [...initialPieces];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i].currentPosition, shuffled[j].currentPosition] =
                [shuffled[j].currentPosition, shuffled[i].currentPosition];
        }

        setPieces(shuffled);
        setSelectedPiece(null);
        setMoves(0);
        setIsWon(false);
    };

    const handlePieceClick = (pieceId: number) => {
        if (selectedPiece === null) {
            setSelectedPiece(pieceId);
        } else if (selectedPiece === pieceId) {
            setSelectedPiece(null);
        } else {
            // Swap pieces
            const newPieces = [...pieces];
            const piece1Index = newPieces.findIndex(p => p.id === selectedPiece);
            const piece2Index = newPieces.findIndex(p => p.id === pieceId);

            [newPieces[piece1Index].currentPosition, newPieces[piece2Index].currentPosition] =
                [newPieces[piece2Index].currentPosition, newPieces[piece1Index].currentPosition];

            setPieces(newPieces);
            setSelectedPiece(null);
            setMoves(moves + 1);

            // Check if won
            const won = newPieces.every(piece => piece.currentPosition === piece.correctPosition);
            if (won) {
                setIsWon(true);
                onWin();
            }
        }
    };

    const getPieceAtPosition = (position: number) => {
        return pieces.find(p => p.currentPosition === position);
    };

    const getEmojiForPiece = (piece: Piece) => {
        const row = Math.floor(piece.correctPosition / 4);
        const col = piece.correctPosition % 4;
        return PUZZLE_EMOJIS[row][col];
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-blue-600">🧩 Puzzle Fun!</h1>

            <div className="flex justify-center items-center mb-6 bg-gradient-to-r from-blue-200 to-purple-200 p-4 rounded-2xl">
                <div className="text-xl font-bold text-blue-700">
                    Moves: <span className="text-3xl">{moves}</span>
                </div>
            </div>

            <div className="mb-4">
                <p className="text-lg font-bold text-gray-700">
                    {selectedPiece !== null ? '👆 Tap another piece to swap!' : '👆 Tap a piece to select it!'}
                </p>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-6 max-w-md mx-auto">
                {Array.from({ length: 16 }).map((_, position) => {
                    const piece = getPieceAtPosition(position);
                    if (!piece) return null;

                    const isCorrect = piece.currentPosition === piece.correctPosition;
                    const isSelected = piece.id === selectedPiece;

                    return (
                        <button
                            key={position}
                            onClick={() => handlePieceClick(piece.id)}
                            className={`
                aspect-square rounded-xl text-5xl font-bold transition-all duration-300 transform
                ${isSelected
                                    ? 'bg-gradient-to-br from-yellow-300 to-orange-300 scale-110 ring-4 ring-yellow-500'
                                    : isCorrect
                                        ? 'bg-gradient-to-br from-green-300 to-blue-300'
                                        : 'bg-gradient-to-br from-pink-300 to-purple-300'
                                }
                hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl
                border-4 border-white
              `}
                        >
                            {getEmojiForPiece(piece)}
                        </button>
                    );
                })}
            </div>

            {isWon && (
                <div className="mb-6 p-6 bg-gradient-to-r from-green-300 to-blue-300 rounded-3xl animate-bounce">
                    <p className="text-4xl font-black text-green-800 mb-2">🎉 Perfect! 🎉</p>
                    <p className="text-2xl font-bold text-green-700">Solved in {moves} moves!</p>
                </div>
            )}

            <div className="flex gap-4 justify-center">
                <button
                    onClick={initializeGame}
                    className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    🔄 New Puzzle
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

export default PuzzleGame;
