import { useState } from 'react';
import IntroSection from './components/IntroSection';
import VideoSection from './components/VideoSection';
import MemoryWallSection from './components/MemoryWallSection';

type Section = 'intro' | 'video' | 'memories';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('intro');
  const [fadeOut, setFadeOut] = useState(false);

  const transitionToSection = (nextSection: Section) => {
    setFadeOut(true);
    setTimeout(() => {
      setCurrentSection(nextSection);
      setFadeOut(false);
    }, 800);
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <div
        className={`transition-opacity duration-800 ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {currentSection === 'intro' && (
          <IntroSection onBegin={() => transitionToSection('video')} />
        )}
        {currentSection === 'video' && (
          <VideoSection onVideoEnd={() => transitionToSection('memories')} />
        )}
        {currentSection === 'memories' && <MemoryWallSection />}
      </div>
    </div>
  );
}

export default App;
