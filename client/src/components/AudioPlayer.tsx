import { Button } from '@/components/ui/button';
import { useAudio } from '@/hooks/useAudio';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect } from 'react';

interface AudioPlayerProps {
  url: string;
  autoPlay?: boolean;
  showControls?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onEnd?: () => void;
  className?: string;
}

export default function AudioPlayer({
  url,
  autoPlay = false,
  showControls = true,
  onPlay,
  onPause,
  onEnd,
  className = '',
}: AudioPlayerProps) {
  const { audioRef, playbackState, play, pause, resume, stop, setVolume, toggleMute } = useAudio();

  useEffect(() => {
    if (autoPlay && url) {
      play(url);
    }
  }, [url, autoPlay, play]);

  useEffect(() => {
    if (!audioRef.current) return;

    const handlePlay = () => onPlay?.();
    const handlePause = () => onPause?.();
    const handleEnded = () => onEnd?.();

    audioRef.current.addEventListener('play', handlePlay);
    audioRef.current.addEventListener('pause', handlePause);
    audioRef.current.addEventListener('ended', handleEnded);

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('play', handlePlay);
        audioRef.current.removeEventListener('pause', handlePause);
        audioRef.current.removeEventListener('ended', handleEnded);
      }
    };
  }, [onPlay, onPause, onEnd, audioRef]);

  const handlePlayPause = () => {
    if (playbackState.isPlaying) {
      pause();
    } else if (playbackState.currentTime > 0) {
      resume();
    } else {
      play(url);
    }
  };

  const progressPercentage = playbackState.duration
    ? (playbackState.currentTime / playbackState.duration) * 100
    : 0;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!showControls) {
    return (
      <div className={className}>
        <button
          onClick={handlePlayPause}
          className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition"
        >
          {playbackState.isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {/* Main Controls */}
      <div className="flex items-center gap-3">
        <Button
          onClick={handlePlayPause}
          className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white"
        >
          {playbackState.isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </Button>

        {/* Progress Bar */}
        <div className="flex-1">
          <div className="relative h-2 bg-gray-300 rounded-full overflow-hidden cursor-pointer">
            <div
              className="h-full bg-blue-500 transition-all"
              style={{ width: `${progressPercentage}%` }}
              onClick={(e) => {
                const rect = e.currentTarget.parentElement?.getBoundingClientRect();
                if (rect) {
                  const percentage = (e.clientX - rect.left) / rect.width;
                  const newTime = percentage * playbackState.duration;
                  const audio = audioRef.current;
                  if (audio) {
                    audio.currentTime = newTime;
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Time Display */}
        <div className="text-xs text-gray-600 min-w-12">
          {formatTime(playbackState.currentTime)} / {formatTime(playbackState.duration)}
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-2">
        <Button
          onClick={toggleMute}
          variant="ghost"
          size="sm"
          className="p-1"
        >
          {playbackState.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </Button>

        <input
          type="range"
          min="0"
          max="100"
          value={playbackState.isMuted ? 0 : playbackState.volume * 100}
          onChange={(e) => setVolume(parseInt(e.target.value) / 100)}
          className="w-24 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
        />

        <span className="text-xs text-gray-600 min-w-8">
          {Math.round(playbackState.volume * 100)}%
        </span>
      </div>
    </div>
  );
}

// Simple inline audio player for quick playback
export function QuickAudioButton({
  url,
  label = 'Play',
  icon = <Play size={16} />,
  onComplete,
}: {
  url: string;
  label?: string;
  icon?: React.ReactNode;
  onComplete?: () => void;
}) {
  const { play, playbackState } = useAudio();

  const handleClick = () => {
    play(url);
  };

  return (
    <Button
      onClick={handleClick}
      disabled={playbackState.isPlaying}
      className={`flex items-center gap-2 ${
        playbackState.isPlaying
          ? 'bg-blue-600 text-white'
          : 'bg-blue-500 hover:bg-blue-600 text-white'
      }`}
    >
      {playbackState.isPlaying ? <Pause size={16} /> : icon}
      {label}
    </Button>
  );
}
