import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Volume2, VolumeX, Music, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

export interface AudioPreferences {
  masterVolume: number;
  voiceoverVolume: number;
  soundEffectsVolume: number;
  backgroundMusicVolume: number;
  autoPlayVoiceovers: boolean;
  enableSoundEffects: boolean;
  enableBackgroundMusic: boolean;
  voiceoverSpeed: 'slow' | 'normal' | 'fast';
}

interface AudioSettingsProps {
  onPreferencesChange?: (preferences: AudioPreferences) => void;
}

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

export default function AudioSettings({ onPreferencesChange }: AudioSettingsProps) {
  const [preferences, setPreferences] = useState<AudioPreferences>(() => {
    // Load from localStorage if available
    const saved = localStorage.getItem('audioPreferences');
    return saved ? JSON.parse(saved) : DEFAULT_PREFERENCES;
  });

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('audioPreferences', JSON.stringify(preferences));
    onPreferencesChange?.(preferences);
  }, [preferences, onPreferencesChange]);

  const handleMasterVolumeChange = (value: number) => {
    setPreferences(prev => ({
      ...prev,
      masterVolume: value,
      voiceoverVolume: Math.min(prev.voiceoverVolume, value),
      soundEffectsVolume: Math.min(prev.soundEffectsVolume, value),
      backgroundMusicVolume: Math.min(prev.backgroundMusicVolume, value),
    }));
  };

  const handleVoiceoverVolumeChange = (value: number) => {
    setPreferences(prev => ({
      ...prev,
      voiceoverVolume: Math.min(value, prev.masterVolume),
    }));
  };

  const handleSoundEffectsVolumeChange = (value: number) => {
    setPreferences(prev => ({
      ...prev,
      soundEffectsVolume: Math.min(value, prev.masterVolume),
    }));
  };

  const handleBackgroundMusicVolumeChange = (value: number) => {
    setPreferences(prev => ({
      ...prev,
      backgroundMusicVolume: Math.min(value, prev.masterVolume),
    }));
  };

  const toggleAutoPlayVoiceovers = () => {
    setPreferences(prev => ({
      ...prev,
      autoPlayVoiceovers: !prev.autoPlayVoiceovers,
    }));
  };

  const toggleSoundEffects = () => {
    setPreferences(prev => ({
      ...prev,
      enableSoundEffects: !prev.enableSoundEffects,
    }));
  };

  const toggleBackgroundMusic = () => {
    setPreferences(prev => ({
      ...prev,
      enableBackgroundMusic: !prev.enableBackgroundMusic,
    }));
  };

  const handleVoiceoverSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setPreferences(prev => ({
      ...prev,
      voiceoverSpeed: speed,
    }));
  };

  const resetToDefaults = () => {
    setPreferences(DEFAULT_PREFERENCES);
  };

  return (
    <div className="space-y-6">
      {/* Master Volume Control */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Volume2 className="text-blue-500" size={24} />
          <h3 className="text-lg font-bold text-gray-800">Master Volume</h3>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="100"
            value={preferences.masterVolume * 100}
            onChange={(e) => handleMasterVolumeChange(parseInt(e.target.value) / 100)}
            className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
          />
          <div className="text-sm text-gray-600">
            Volume: {Math.round(preferences.masterVolume * 100)}%
          </div>
        </div>
      </Card>

      {/* Voiceover Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Zap className="text-purple-500" size={24} />
            <h3 className="text-lg font-bold text-gray-800">Voiceovers</h3>
          </div>
          <Button
            onClick={toggleAutoPlayVoiceovers}
            variant={preferences.autoPlayVoiceovers ? 'default' : 'outline'}
            size="sm"
          >
            {preferences.autoPlayVoiceovers ? 'Auto-Play On' : 'Auto-Play Off'}
          </Button>
        </div>

        <div className="space-y-4">
          {/* Voiceover Volume */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Voiceover Volume
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.voiceoverVolume * 100}
              onChange={(e) => handleVoiceoverVolumeChange(parseInt(e.target.value) / 100)}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-sm text-gray-600">
              {Math.round(preferences.voiceoverVolume * 100)}%
            </div>
          </div>

          {/* Voiceover Speed */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Voiceover Speed
            </label>
            <div className="flex gap-2">
              {(['slow', 'normal', 'fast'] as const).map(speed => (
                <Button
                  key={speed}
                  onClick={() => handleVoiceoverSpeedChange(speed)}
                  variant={preferences.voiceoverSpeed === speed ? 'default' : 'outline'}
                  size="sm"
                  className="flex-1"
                >
                  {speed.charAt(0).toUpperCase() + speed.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Sound Effects Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Zap className="text-yellow-500" size={24} />
            <h3 className="text-lg font-bold text-gray-800">Sound Effects</h3>
          </div>
          <Button
            onClick={toggleSoundEffects}
            variant={preferences.enableSoundEffects ? 'default' : 'outline'}
            size="sm"
          >
            {preferences.enableSoundEffects ? 'Enabled' : 'Disabled'}
          </Button>
        </div>

        {preferences.enableSoundEffects && (
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Sound Effects Volume
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.soundEffectsVolume * 100}
              onChange={(e) => handleSoundEffectsVolumeChange(parseInt(e.target.value) / 100)}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-sm text-gray-600">
              {Math.round(preferences.soundEffectsVolume * 100)}%
            </div>
          </div>
        )}
      </Card>

      {/* Background Music Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Music className="text-green-500" size={24} />
            <h3 className="text-lg font-bold text-gray-800">Background Music</h3>
          </div>
          <Button
            onClick={toggleBackgroundMusic}
            variant={preferences.enableBackgroundMusic ? 'default' : 'outline'}
            size="sm"
          >
            {preferences.enableBackgroundMusic ? 'Enabled' : 'Disabled'}
          </Button>
        </div>

        {preferences.enableBackgroundMusic && (
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Background Music Volume
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.backgroundMusicVolume * 100}
              onChange={(e) => handleBackgroundMusicVolumeChange(parseInt(e.target.value) / 100)}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-sm text-gray-600">
              {Math.round(preferences.backgroundMusicVolume * 100)}%
            </div>
          </div>
        )}
      </Card>

      {/* Reset Button */}
      <Button
        onClick={resetToDefaults}
        variant="outline"
        className="w-full"
      >
        Reset to Defaults
      </Button>
    </div>
  );
}
