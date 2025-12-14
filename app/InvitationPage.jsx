'use client'
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Mempelai from './components/Mempelai';
import Acara from './components/Acara';
import Gallery from './components/Gallery';
import LoveStory from './components/LoveStory';
import Rsvp from './components/Rsvp';
import BottomNav from './components/BottomNav';
import AudioPlayer from './components/AudioPlayer';

const Cover = ({ guestName, onOpen, isFading }) => (
  <div className={`fixed top-0 left-0 w-full h-full bg-black bg-opacity-70 flex flex-col justify-center items-center text-white z-50 text-center p-4 transition-opacity duration-1000 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
    <h2 className="font-serif text-4xl mb-4">Heri & Risca</h2>
    <p className="mb-2">Kepada Yth.</p>
    <p className="font-bold text-xl mb-8">{guestName}</p>
    <button 
      onClick={onOpen}
      className="bg-gold text-white font-poppins py-2 px-6 rounded-lg transition-transform hover:scale-105"
    >
      Buka Undangan
    </button>
  </div>
);

// --- Halaman Utama (sekarang sebagai komponen) ---
export default function InvitationPage() {
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const [isCoverFading, setIsCoverFading] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const searchParams = useSearchParams();
  const guestName = searchParams.get('to') || 'Tamu Undangan';

  // State for JS-based scrolling
  const sectionIds = ['home', 'mempelai', 'acara', 'gallery', 'love-story', 'rsvp'];
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  }

  const handleOpenInvitation = () => {
    setIsCoverFading(true);
    setIsMusicPlaying(true); // Start playing music
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
    setTimeout(() => {
      setIsContentLoaded(true);
    }, 1000); 
  };

  // Effect for initializing AOS and Intersection Observer
  useEffect(() => {
    if (isContentLoaded) {
      AOS.init({ duration: 1200, once: true });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
              const newIndex = sectionIds.findIndex(id => id === entry.target.id);
              if (newIndex !== -1) {
                  setCurrentSectionIndex(newIndex);
              }
            }
          });
        },
        { root: null, rootMargin: '0px', threshold: 0.5 }
      );
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
        }
      });
      return () => {
        sectionIds.forEach((id) => {
          const element = document.getElementById(id);
          if (element) {
            observer.unobserve(element);
          }
        });
      };
    }
  }, [isContentLoaded]);

  // Effect for handling scroll logic
  useEffect(() => {
    if (!isContentLoaded) return;

    const scrollToSection = (index) => {
        const element = document.getElementById(sectionIds[index]);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    const handleScroll = (deltaY) => {
        if (isScrolling) return;

        let nextIndex = currentSectionIndex;
        if (deltaY > 0) { // Scrolling down
            nextIndex = Math.min(sectionIds.length - 1, currentSectionIndex + 1);
        } else { // Scrolling up
            nextIndex = Math.max(0, currentSectionIndex - 1);
        }

        if (nextIndex !== currentSectionIndex) {
            setIsScrolling(true);
            scrollToSection(nextIndex);
            setCurrentSectionIndex(nextIndex);
            setTimeout(() => setIsScrolling(false), 1000);
        }
    };

    const handleWheel = (e) => handleScroll(e.deltaY);
    const handleTouchStart = (e) => setTouchStartY(e.touches[0].clientY);
    const handleTouchMove = (e) => {
        if (!touchStartY) return;
        const currentTouchY = e.touches[0].clientY;
        const deltaY = touchStartY - currentTouchY;
        if (Math.abs(deltaY) > 50) {
            handleScroll(deltaY);
            setTouchStartY(0);
        }
    };

    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
        window.removeEventListener('wheel', handleWheel);
        window.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchmove', handleTouchMove);
    };

  }, [isContentLoaded, isScrolling, currentSectionIndex, touchStartY]);


  return (
    <main className="font-poppins">
      {!isContentLoaded && <Cover guestName={guestName} onOpen={handleOpenInvitation} isFading={isCoverFading} />}
      
      {isContentLoaded && (
        <>
          <AudioPlayer isPlaying={isMusicPlaying} onTogglePlay={toggleMusic} />
          <BottomNav activeSection={activeSection} />
          
          <div className="transition-opacity duration-1000 opacity-100">
              <header id="home" className="h-screen flex items-center justify-center snap-start">
                <h1 className="font-serif text-6xl text-gold">Save the Date</h1>
              </header>
              <Mempelai />
              <Acara />
              <Gallery />
              <LoveStory />
              <Rsvp />
          </div>
        </>
      )}
    </main>
  );
}
