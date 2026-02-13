import { useState, useEffect, useRef } from 'react';
import LandingPage from './components/LandingPage';
import FlowerComparison from './components/FlowerComparison';
import MemoryVideos from './components/MemoryVideos';
import PhotoGallery from './components/PhotoGallery';
import LetterGenerator from './components/LetterGenerator';
import BirthdayWishes from './components/BirthdayWishes';
import ForeverBesties from './components/ForeverBesties';
import SurprisePopup from './components/SurprisePopup';
import './App.css';

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false); // Track if popup was dismissed
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Show popup after user has scrolled through most of the content
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      // Only show if not yet dismissed and scroll threshold reached
      if (scrollPercent > 80 && !showPopup && !popupDismissed) {
        setShowPopup(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showPopup, popupDismissed]); // Add popupDismissed to dependencies

  const handleEnterGarden = () => {
    // Start music and scroll to next section
    if (audioRef.current && !musicPlaying) {
      audioRef.current.play().catch(err => console.log('Audio autoplay prevented:', err));
      setMusicPlaying(true);
    }

    // Smooth scroll to flower comparison section
    const flowerSection = document.querySelector('.flower-comparison');
    if (flowerSection) {
      flowerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Background Music - User can replace with their choice */}
      <audio ref={audioRef} loop>
        {/* Add your music file to public folder and update src */}
        {/* <source src="/music/soft-instrumental.mp3" type="audio/mpeg" /> */}
      </audio>

      {/* All Sections */}
      <LandingPage onEnterGarden={handleEnterGarden} />
      <FlowerComparison />
      <MemoryVideos />
      <PhotoGallery />
      <LetterGenerator />
      <BirthdayWishes />
      <ForeverBesties />

      {/* Surprise Popup */}
      <SurprisePopup
        isOpen={showPopup}
        onClose={() => {
          setShowPopup(false);
          setPopupDismissed(true); // Permanently dismissed
        }}
      />
    </div>
  );
}

export default App;
