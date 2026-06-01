import React, { useRef, useState, useEffect } from 'react';

interface DrawingBoardProps {
    onBack: () => void;
    onWin: () => void;
}

const COLORS = [
    { name: 'Red', value: '#FF6B6B' },
    { name: 'Orange', value: '#FFA500' },
    { name: 'Yellow', value: '#FFD93D' },
    { name: 'Green', value: '#6BCB77' },
    { name: 'Blue', value: '#4D96FF' },
    { name: 'Purple', value: '#9D4EDD' },
    { name: 'Pink', value: '#FF6AC1' },
    { name: 'Black', value: '#2C3333' },
];

const BRUSH_SIZES = [
    { name: 'Small', value: 3, emoji: '🖊️' },
    { name: 'Medium', value: 8, emoji: '🖍️' },
    { name: 'Large', value: 15, emoji: '🖌️' },
];

const DrawingBoard: React.FC<DrawingBoardProps> = ({ onBack, onWin }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [currentColor, setCurrentColor] = useState(COLORS[0].value);
    const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].value);
    const [hasDrawn, setHasDrawn] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        canvas.width = 600;
        canvas.height = 400;

        // Fill with white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        setHasDrawn(true);
        draw(e);
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (ctx) {
            ctx.beginPath();
        }
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing && e.type !== 'mousedown' && e.type !== 'touchstart') return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !canvas) return;

        const rect = canvas.getBoundingClientRect();
        let clientX, clientY;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.strokeStyle = currentColor;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !canvas) return;

        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setHasDrawn(false);
    };

    const saveDrawing = () => {
        if (hasDrawn) {
            onWin();
            alert('🎨 Amazing artwork! Keep creating! 🌟');
        }
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-pink-600">🎨 Drawing Board!</h1>

            <div className="mb-4">
                <p className="text-lg font-bold text-gray-700 mb-2">Choose Color:</p>
                <div className="flex gap-2 justify-center flex-wrap">
                    {COLORS.map((color) => (
                        <button
                            key={color.value}
                            onClick={() => setCurrentColor(color.value)}
                            className={`
                w-12 h-12 rounded-full transition-all duration-200 transform
                ${currentColor === color.value
                                    ? 'scale-125 ring-4 ring-yellow-400'
                                    : 'scale-100 hover:scale-110'
                                }
                shadow-lg hover:shadow-xl border-4 border-white
              `}
                            style={{ backgroundColor: color.value }}
                            title={color.name}
                        />
                    ))}
                </div>
            </div>

            <div className="mb-4">
                <p className="text-lg font-bold text-gray-700 mb-2">Brush Size:</p>
                <div className="flex gap-2 justify-center">
                    {BRUSH_SIZES.map((size) => (
                        <button
                            key={size.value}
                            onClick={() => setBrushSize(size.value)}
                            className={`
                px-6 py-3 rounded-full text-2xl font-bold transition-all duration-200 transform
                ${brushSize === size.value
                                    ? 'bg-gradient-to-r from-purple-400 to-pink-400 scale-110 ring-4 ring-purple-300'
                                    : 'bg-gradient-to-r from-gray-300 to-gray-400 hover:scale-105'
                                }
                shadow-lg hover:shadow-xl border-4 border-white
              `}
                        >
                            {size.emoji}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-4 flex justify-center">
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseUp={stopDrawing}
                    onMouseMove={draw}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchEnd={stopDrawing}
                    onTouchMove={draw}
                    className="border-8 border-purple-400 rounded-2xl shadow-2xl bg-white cursor-crosshair"
                    style={{ maxWidth: '100%', height: 'auto' }}
                />
            </div>

            <div className="flex gap-4 justify-center flex-wrap">
                <button
                    onClick={clearCanvas}
                    className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-6 py-3 rounded-full text-xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    🗑️ Clear
                </button>
                <button
                    onClick={saveDrawing}
                    disabled={!hasDrawn}
                    className={`
            ${hasDrawn
                            ? 'bg-gradient-to-r from-green-400 to-blue-400'
                            : 'bg-gray-400 cursor-not-allowed'
                        }
            text-white px-6 py-3 rounded-full text-xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white
          `}
                >
                    💾 Save Art
                </button>
                <button
                    onClick={onBack}
                    className="bg-gradient-to-r from-red-400 to-pink-400 text-white px-6 py-3 rounded-full text-xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    ← Back
                </button>
            </div>
        </div>
    );
};

export default DrawingBoard;
