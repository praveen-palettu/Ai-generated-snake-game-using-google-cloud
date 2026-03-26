import React, { useEffect, useRef, useState } from 'react';

interface SnakeGameProps {
  score: number;
  setScore: (score: number) => void;
  highScore: number;
  setHighScore: (score: number) => void;
}

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const GAME_SPEED = 100; // slightly faster for glitch feel

export default function SnakeGame({ score, setScore, highScore, setHighScore }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const snakeRef = useRef(INITIAL_SNAKE);
  const directionRef = useRef(INITIAL_DIRECTION);
  const nextDirectionRef = useRef(INITIAL_DIRECTION);
  const foodRef = useRef({ x: 15, y: 10 });
  const gameLoopRef = useRef<number | null>(null);

  const spawnFood = (currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!onSnake) break;
    }
    foodRef.current = newFood;
  };

  const resetGame = () => {
    snakeRef.current = INITIAL_SNAKE;
    directionRef.current = INITIAL_DIRECTION;
    nextDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    spawnFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && gameOver) {
        resetGame();
        return;
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused((prev) => !prev);
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      // Raw black background
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Harsh grid
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= CANVAS_SIZE; i += CELL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CANVAS_SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CANVAS_SIZE, i);
        ctx.stroke();
      }

      // Food (Magenta)
      ctx.fillStyle = '#FF00FF';
      ctx.fillRect(
        foodRef.current.x * CELL_SIZE,
        foodRef.current.y * CELL_SIZE,
        CELL_SIZE,
        CELL_SIZE
      );

      // Snake (Cyan)
      snakeRef.current.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#FFFFFF' : '#00FFFF';
        ctx.fillRect(
          segment.x * CELL_SIZE,
          segment.y * CELL_SIZE,
          CELL_SIZE,
          CELL_SIZE
        );
        ctx.strokeStyle = '#050505';
        ctx.strokeRect(
          segment.x * CELL_SIZE,
          segment.y * CELL_SIZE,
          CELL_SIZE,
          CELL_SIZE
        );
      });
    };

    const update = () => {
      if (gameOver || isPaused) {
        draw();
        return;
      }

      directionRef.current = nextDirectionRef.current;
      const head = snakeRef.current[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        handleGameOver();
        return;
      }

      if (
        snakeRef.current.some(
          (segment) => segment.x === newHead.x && segment.y === newHead.y
        )
      ) {
        handleGameOver();
        return;
      }

      const newSnake = [newHead, ...snakeRef.current];

      if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
        const newScore = score + 10;
        setScore(newScore);
        if (newScore > highScore) {
          setHighScore(newScore);
        }
        spawnFood(newSnake);
      } else {
        newSnake.pop();
      }

      snakeRef.current = newSnake;
      draw();
    };

    const handleGameOver = () => {
      setGameOver(true);
    };

    const loop = setInterval(update, GAME_SPEED);
    gameLoopRef.current = loop as unknown as number;

    return () => clearInterval(loop);
  }, [gameOver, isPaused, score, highScore, setScore, setHighScore]);

  return (
    <div className="relative w-full flex justify-center">
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="bg-[#050505] border-2 border-[#00FFFF] max-w-full h-auto"
      />
      
      {gameOver && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center border-4 border-[#FF00FF] z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#FF00FF] mb-4 glitch text-center" data-text="CRITICAL FAILURE">CRITICAL FAILURE</h2>
          <p className="text-[#00FFFF] mb-6 text-2xl animate-pulse">SYSTEM HALTED</p>
          <button
            onClick={resetGame}
            className="px-6 py-2 bg-transparent border-2 border-[#00FFFF] text-[#00FFFF] text-2xl hover:bg-[#00FFFF] hover:text-black transition-none uppercase"
          >
            [ REBOOT ]
          </button>
        </div>
      )}

      {isPaused && !gameOver && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center border-4 border-[#00FFFF] z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#00FFFF] tracking-widest glitch text-center" data-text="EXECUTION SUSPENDED">EXECUTION SUSPENDED</h2>
        </div>
      )}
    </div>
  );
}
