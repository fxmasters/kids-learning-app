import { useCallback, useRef, useState } from 'react';

export interface AudioPlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
}

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playbackState, setPlaybackState] = useState<AudioPlaybackState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isMuted: false,
  });

  // Initialize audio element
  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('play', () => {
        setPlaybackState(prev => ({ ...prev, isPlaying: true }));
      });
      audioRef.current.addEventListener('pause', () => {
        setPlaybackState(prev => ({ ...prev, isPlaying: false }));
      });
      audioRef.current.addEventListener('timeupdate', () => {
        setPlaybackState(prev => ({
          ...prev,
          currentTime: audioRef.current?.currentTime || 0,
        }));
      });
      audioRef.current.addEventListener('loadedmetadata', () => {
        setPlaybackState(prev => ({
          ...prev,
          duration: audioRef.current?.duration || 0,
        }));
      });
      audioRef.current.addEventListener('ended', () => {
        setPlaybackState(prev => ({ ...prev, isPlaying: false }));
      });
    }
  }, []);

  // Play audio
  const play = useCallback((url: string) => {
    initAudio();
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(err => console.error('Audio play error:', err));
    }
  }, [initAudio]);

  // Pause audio
  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  // Resume audio
  const resume = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.error('Audio play error:', err));
    }
  }, []);

  // Stop audio
  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  // Set volume
  const setVolume = useCallback((volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume;
    }
    setPlaybackState(prev => ({ ...prev, volume: clampedVolume }));
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setPlaybackState(prev => ({ ...prev, isMuted: !prev.isMuted }));
    }
  }, []);

  // Seek to position
  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  }, []);

  return {
    audioRef,
    playbackState,
    play,
    pause,
    resume,
    stop,
    setVolume,
    toggleMute,
    seek,
  };
}

// Hook for managing multiple audio tracks (voiceover + background music)
export function useAudioMixer() {
  const voiceoverAudio = useAudio();
  const backgroundAudio = useAudio();

  const playVoiceover = useCallback((url: string) => {
    voiceoverAudio.play(url);
  }, [voiceoverAudio]);

  const playBackground = useCallback((url: string) => {
    backgroundAudio.play(url);
  }, [backgroundAudio]);

  const stopAll = useCallback(() => {
    voiceoverAudio.stop();
    backgroundAudio.stop();
  }, [voiceoverAudio, backgroundAudio]);

  const setMasterVolume = useCallback((volume: number) => {
    voiceoverAudio.setVolume(volume);
    backgroundAudio.setVolume(volume * 0.5); // Background at 50% of master
  }, [voiceoverAudio, backgroundAudio]);

  return {
    voiceoverAudio,
    backgroundAudio,
    playVoiceover,
    playBackground,
    stopAll,
    setMasterVolume,
  };
}

// Hook for sound effects with pooling
export function useSoundEffects() {
  const audioPool = useRef<HTMLAudioElement[]>([]);
  const [poolSize] = useState(5); // Pool of 5 audio elements for simultaneous effects

  const initPool = useCallback(() => {
    if (audioPool.current.length === 0) {
      for (let i = 0; i < poolSize; i++) {
        audioPool.current.push(new Audio());
      }
    }
  }, [poolSize]);

  const playEffect = useCallback((url: string) => {
    initPool();
    const availableAudio = audioPool.current.find(
      audio => audio.paused || audio.ended
    );
    if (availableAudio) {
      availableAudio.src = url;
      availableAudio.play().catch(err => console.error('Sound effect error:', err));
    }
  }, [initPool]);

  const stopAllEffects = useCallback(() => {
    audioPool.current.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
  }, []);

  return {
    playEffect,
    stopAllEffects,
  };
}
