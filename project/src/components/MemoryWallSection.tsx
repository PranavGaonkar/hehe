import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface PhotoPosition {
  id: number;
  src: string;
  rotation: number;
  x: number;
  y: number;
  delay: number;
  scale: number;
}

function MemoryWallSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [photos, setPhotos] = useState<PhotoPosition[]>([]);

  useEffect(() => {
    const photoCount = 12;
    const generatedPhotos: PhotoPosition[] = [];

    for (let i = 1; i <= photoCount; i++) {
      generatedPhotos.push({
        id: i,
        src: `/photos/photo-${i}.jpg`,
        rotation: Math.random() * 20 - 10,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        delay: Math.random() * 2,
        scale: 0.9 + Math.random() * 0.2,
      });
    }

    setPhotos(generatedPhotos);

    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }, 500);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(251,207,232,0.3)_0%,_transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(254,215,170,0.3)_0%,_transparent_50%)]"></div>

      <div className="relative z-10 w-full h-screen p-4 md:p-8">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="absolute animate-float"
            style={{
              left: `${photo.x}%`,
              top: `${photo.y}%`,
              animationDelay: `${photo.delay}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            <div
              className="photo-polaroid transform hover:scale-110 hover:z-50 transition-all duration-500 cursor-pointer"
              style={{
                rotate: `${photo.rotation}deg`,
                transform: `scale(${photo.scale})`,
              }}
            >
              <div className="bg-white p-3 pb-8 shadow-2xl rounded-sm">
                <div className="relative w-48 h-48 md:w-64 md:h-64 overflow-hidden bg-gray-100">
                  <img
                    src={photo.src}
                    alt={`Memory ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-white/80 backdrop-blur-lg rounded-full px-6 py-4 shadow-2xl border border-rose-200/50">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleAudio}
              className="p-3 bg-rose-500 hover:bg-rose-600 rounded-full transition-all duration-300
                         hover:scale-110 shadow-lg hover:shadow-rose-300/50"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="text-white" size={20} fill="white" />
              ) : (
                <Play className="text-white" size={20} fill="white" />
              )}
            </button>
            <span className="text-sm text-rose-900 font-light">
              {isPlaying ? 'Playing voice note...' : 'Paused'}
            </span>
          </div>
        </div>
      </div>

      <audio ref={audioRef} loop>
        <source src="/audio/voice-note.mp3" type="audio/mpeg" />
        <source src="/audio/voice-note.wav" type="audio/wav" />
        Your browser does not support the audio tag.
      </audio>
    </div>
  );
}

export default MemoryWallSection;
