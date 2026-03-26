import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-[#00FFFF] font-mono relative overflow-hidden noise-bg selection:bg-[#FF00FF] selection:text-black">
      <div className="scanlines"></div>
      <div className="crt-flicker absolute inset-0 bg-[#00FFFF]/5 mix-blend-overlay pointer-events-none z-50"></div>

      <div className="relative z-10 p-4 md:p-8 max-w-7xl mx-auto flex flex-col h-screen">
        <header className="mb-8 border-b-4 border-[#FF00FF] pb-4 flex flex-col md:flex-row justify-between items-end">
          <div>
            <h1 className="text-5xl md:text-7xl glitch uppercase tracking-widest" data-text="SYS.OP.SNAKE">
              SYS.OP.SNAKE
            </h1>
            <p className="text-[#FF00FF] text-xl md:text-2xl mt-2 animate-pulse">&gt;&gt; NEURAL_LINK_ESTABLISHED...</p>
          </div>
          <div className="text-left md:text-right mt-4 md:mt-0">
            <div className="text-2xl md:text-3xl">DATA_FRAGMENTS: <span className="text-[#FF00FF]">{score}</span></div>
            <div className="text-xl md:text-2xl opacity-70">PEAK_CAPACITY: {highScore}</div>
          </div>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row gap-8 items-start justify-center min-h-0">
          <section className="flex-1 w-full max-w-2xl flex flex-col items-center justify-center border-2 border-[#00FFFF] bg-black p-4 relative">
            <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#FF00FF]"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#FF00FF]"></div>
            <SnakeGame score={score} setScore={setScore} highScore={highScore} setHighScore={setHighScore} />
            <div className="w-full flex justify-between mt-4 text-lg md:text-xl opacity-80">
              <span>INPUT: [W,A,S,D] / [ARROWS]</span>
              <span>HALT: [SPACE]</span>
            </div>
          </section>

          <aside className="w-full lg:w-96 border-2 border-[#FF00FF] bg-black p-6 relative">
            <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#00FFFF]"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#00FFFF]"></div>
            <MusicPlayer />
          </aside>
        </main>
      </div>
    </div>
  );
}
