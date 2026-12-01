import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningScreen from './components/OpeningScreen';
import MusicControl from './components/MusicControl';
import Home from './pages/Home';
import { weddingConfig } from './config/weddingConfig';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);

  const audioRef = useRef(null);

  // Safely check if the configured audio file exists and is actually an audio asset
  useEffect(() => {
    let cancelled = false;
    const audioPath = weddingConfig.music?.src;
    if (!audioPath) return;

    fetch(audioPath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.startsWith('audio/')) {
          const audio = new Audio(audioPath);
          audio.loop = true;
          audio.volume = 0.35;
          audio.addEventListener('error', () => {
            setHasAudio(false);
            setIsPlaying(false);
          });
          audioRef.current = audio;
          setHasAudio(true);
        }
      })
      .catch(() => {
        // Missing audio file should never break the invitation
        if (!cancelled) setHasAudio(false);
      });

    return () => {
      cancelled = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleOpenInvitation = useCallback(() => {
    setIsOpened(true);

    if (weddingConfig.music?.autoplayOnOpen && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Graceful fallback if browser blocks autoplay
          setIsPlaying(false);
        });
    }
  }, []);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isPlaying]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  }, [isMuted]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!isOpened && <OpeningScreen onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      {isOpened && (
        <>
          <Home />
          <MusicControl
            isPlaying={isPlaying}
            isMuted={isMuted}
            hasAudio={hasAudio}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
          />
        </>
      )}
    </>
  );
}
