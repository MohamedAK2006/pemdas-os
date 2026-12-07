import { useRef } from 'react';
import Footer from './components/Footer';
import HeroVideoShowcase from './components/HeroVideoShowcase';
import Navbar from './components/Navbar';
import OsTreeAndLinuxSection from './components/OsTreeAndLinuxSection';
import PemdasPhilosophySection from './components/PemdasPhilosophySection';
import ScreenshotsSection from './components/ScreenshotsSection';
import TeamSection from './components/TeamSection';

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleSeekToTimestamp = (timestamp: number) => {
    const heroEl = document.getElementById('hero-video');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const video = videoRef.current;
    if (video) {
      video.currentTime = timestamp;
      video.play().catch(() => {
        // Autoplay restriction fallback handled silently
      });
    }
  };

  const handleJumpToGallery = () => {
    const galleryEl = document.getElementById('screenshots');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F1D16]" dir="rtl">
      <Navbar onJumpToGallery={handleJumpToGallery} />
      <main>
        <HeroVideoShowcase
          videoRef={videoRef}
          onSeekToChapter={handleSeekToTimestamp}
        />
        <TeamSection />
        <PemdasPhilosophySection />
        <ScreenshotsSection onWatchTimestamp={handleSeekToTimestamp} />
        <OsTreeAndLinuxSection />
      </main>
      <Footer />
    </div>
  );
}
