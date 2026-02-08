import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AudioPreferences } from '@/components/AudioSettings';

interface AudioContextType {
  preferences: AudioPreferences;
  updatePreferences: (preferences: Partial<AudioPreferences>) => void;
  playSound: (url: string, type: 'voiceover' | 'effect' | 'music') => void;
  stopSound: () => void;
  isMuted: boolean;
  setMuted: (muted: boolean) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const DEFAULT_PREFERENCES: AudioPreferences = {
  masterVolume: 0.8,
  voiceoverVolume: 1.0,
  soundEffectsVolume: 0.8,
  backgroundMusicVolume: 0.5,
  autoPlayVoiceovers: true,
  enableSoundEffects: true,
  enableBackgroundMusic: true,
  voiceoverSpeed: 'normal',
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<AudioPreferences>(() => {
    const saved = localStorage.getItem('audioPreferences');
    return saved ? JSON.parse(saved) : DEFAULT_PREFERENCES;
  });

  const [isMuted, setMuted] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('audioPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const updatePreferences = useCallback((newPreferences: Partial<AudioPreferences>) => {
    setPreferences(prev => ({ ...prev, ...newPreferences }));
  }, []);

  const playSound = useCallback((url: string, type: 'voiceover' | 'effect' | 'music') => {
    if (!audioRef.current || isMuted) return;

    // Determine volume based on type and preferences
    let volume = preferences.masterVolume;
    
    if (type === 'voiceover' && preferences.enableSoundEffects) {
      volume *= preferences.voiceoverVolume;
    } else if (type === 'effect' && preferences.enableSoundEffects) {
      volume *= preferences.soundEffectsVolume;
    } else if (type === 'music' && preferences.enableBackgroundMusic) {
      volume *= preferences.backgroundMusicVolume;
    } else {
      return;
    }

    audioRef.current.volume = Math.max(0, Math.min(1, volume));
    audioRef.current.src = url;
    audioRef.current.play().catch(err => console.error('Audio play error:', err));
  }, [preferences, isMuted]);

  const stopSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  return (
    <AudioContext.Provider value={{
      preferences,
      updatePreferences,
      playSound,
      stopSound,
      isMuted,
      setMuted,
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioContext() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudioContext must be used within AudioProvider');
  }
  return context;
}
