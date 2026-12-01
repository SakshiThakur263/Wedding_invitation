import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function MusicControl({
  isPlaying,
  isMuted,
  hasAudio,
  onTogglePlay,
  onToggleMute,
}) {
  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory/90 p-1.5 shadow-[0_10px_30px_-8px_rgba(58,46,40,0.22)] backdrop-blur-md"
      role="region"
      aria-label="Background music controls"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        title={
          hasAudio
            ? isPlaying
              ? 'Pause music'
              : 'Play music'
            : 'Add wedding-music.mp3 in public/music/ to enable audio'
        }
        className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-ivory hover:bg-gold-dark transition-colors cursor-pointer"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
        title={isMuted ? 'Unmute' : 'Mute'}
        className="flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:bg-cream transition-colors cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-taupe" />
        ) : (
          <Volume2 className="h-4 w-4 text-gold-dark" />
        )}
      </button>
    </div>
  );
}
