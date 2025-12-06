import { useRef, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VideoSectionProps {
  onVideoEnd: () => void;
}

function VideoSection({ onVideoEnd }: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  const handleVideoEnd = () => {
    onVideoEnd();
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black relative">
      <div
        className={`w-full h-screen flex items-center justify-center transition-opacity duration-1000 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <video
          ref={videoRef}
          className="max-w-full max-h-screen object-contain"
          muted
          playsInline
          onEnded={handleVideoEnd}
        >
          <source src="/video/anniversary-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <button
          onClick={toggleMute}
          className="absolute bottom-8 right-8 p-4 bg-white/10 hover:bg-white/20 rounded-full
                     backdrop-blur-sm transition-all duration-300 border border-white/20
                     hover:scale-110 group"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="text-white" size={24} />
          ) : (
            <Volume2 className="text-white" size={24} />
          )}
        </button>
      </div>
    </div>
  );
}

export default VideoSection;
