import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_01: NEON_DECAY.WAV",
    artist: "SYS.BOT",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "SECTOR_7_AMBIENCE.WAV",
    artist: "NEURAL_NET",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "CORRUPTED_DATA_STREAM",
    artist: "ALGORITHM_9",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = Number(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="flex flex-col h-full justify-between text-[#00FFFF] font-mono">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <h2 className="text-3xl mb-6 border-b-2 border-[#FF00FF] pb-2 glitch" data-text="AUDIO.SUBSYSTEM">AUDIO.SUBSYSTEM</h2>

      {/* Track Info */}
      <div className="mb-6">
        <div className="border-2 border-[#00FFFF] p-4 bg-[#00FFFF]/10 relative">
          <div className="absolute top-0 right-0 bg-[#00FFFF] text-black px-2 text-sm font-bold">NOW_PLAYING</div>
          <h3 className="text-xl font-bold text-[#FF00FF] truncate mt-2">
            {currentTrack.title}
          </h3>
          <p className="text-[#00FFFF] text-lg mt-1">BY: {currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-1">
          <span>PROGRESS</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={progress || 0}
          onChange={handleProgressChange}
          className="w-full h-4 bg-black border-2 border-[#00FFFF] appearance-none cursor-pointer rounded-none"
          style={{
            background: `linear-gradient(to right, #FF00FF ${progress}%, #050505 ${progress}%)`
          }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-8 border-y-2 border-[#00FFFF] py-4">
        <button
          onClick={handlePrev}
          className="text-2xl hover:bg-[#00FFFF] hover:text-black px-2 transition-none"
        >
          [ &lt;&lt; ]
        </button>
        
        <button
          onClick={togglePlay}
          className="text-3xl font-bold text-[#FF00FF] hover:bg-[#FF00FF] hover:text-black px-4 transition-none"
        >
          [ {isPlaying ? '||' : '>'} ]
        </button>

        <button
          onClick={handleNext}
          className="text-2xl hover:bg-[#00FFFF] hover:text-black px-2 transition-none"
        >
          [ &gt;&gt; ]
        </button>
      </div>

      {/* Volume */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={toggleMute} className="text-xl hover:bg-[#00FFFF] hover:text-black px-2 transition-none">
          [ {isMuted || volume === 0 ? 'MUTE' : 'VOL'} ]
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full h-4 bg-black border-2 border-[#FF00FF] appearance-none cursor-pointer rounded-none"
          style={{
            background: `linear-gradient(to right, #00FFFF ${(isMuted ? 0 : volume) * 100}%, #050505 ${(isMuted ? 0 : volume) * 100}%)`
          }}
        />
      </div>
      
      {/* Playlist Preview */}
      <div className="mt-auto">
        <h4 className="text-xl border-b-2 border-[#00FFFF] mb-2">QUEUE</h4>
        <div className="space-y-2">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id} 
              className={`flex justify-between items-center text-lg p-2 cursor-pointer border-l-4 ${idx === currentTrackIndex ? 'border-[#FF00FF] bg-[#FF00FF]/20 text-[#FF00FF]' : 'border-transparent hover:border-[#00FFFF] hover:bg-[#00FFFF]/10'}`}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
            >
              <span className="truncate mr-2">
                {idx + 1}. {track.title}
              </span>
              <span className="text-sm opacity-70">{track.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
