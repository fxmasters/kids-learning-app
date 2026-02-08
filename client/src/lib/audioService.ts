import { AudioPreferences } from '@/components/AudioSettings';
import { getVoiceoversForItem, getSoundEffectById, getBackgroundMusicById } from './audioData';

export class AudioService {
  private audioElements: Map<string, HTMLAudioElement> = new Map();
  private preferences: AudioPreferences;
  private isMuted: boolean = false;

  constructor(preferences: AudioPreferences) {
    this.preferences = preferences;
    this.initializeAudioPool();
  }

  private initializeAudioPool() {
    // Create a pool of audio elements for different purposes
    this.audioElements.set('voiceover', new Audio());
    this.audioElements.set('effect', new Audio());
    this.audioElements.set('music', new Audio());
  }

  updatePreferences(preferences: AudioPreferences) {
    this.preferences = preferences;
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    this.audioElements.forEach(audio => {
      audio.muted = muted;
    });
  }

  /**
   * Play a voiceover for a learning item
   */
  playVoiceover(itemId: string, itemType: 'alphabet' | 'fruit' | 'animal') {
    if (!this.preferences.autoPlayVoiceovers || this.isMuted) return;

    const voiceovers = getVoiceoversForItem(itemId, itemType);
    if (voiceovers.length === 0) return;

    // In production, use actual audio URLs
    const audioUrl = `https://example.com/audio/voiceovers/${itemType}/${itemId}.mp3`;
    this.playAudio(audioUrl, 'voiceover');
  }

  /**
   * Play a sound effect
   */
  playSoundEffect(effectId: string) {
    if (!this.preferences.enableSoundEffects || this.isMuted) return;

    const effect = getSoundEffectById(effectId);
    if (!effect) return;

    this.playAudio(effect.url, 'effect');
  }

  /**
   * Play background music
   */
  playBackgroundMusic(musicId: string, loop: boolean = true) {
    if (!this.preferences.enableBackgroundMusic || this.isMuted) return;

    const music = getBackgroundMusicById(musicId);
    if (!music) return;

    const audio = this.audioElements.get('music');
    if (audio) {
      audio.src = music.url;
      audio.loop = loop;
      audio.volume = this.getAdjustedVolume('music');
      audio.play().catch(err => console.error('Music play error:', err));
    }
  }

  /**
   * Stop background music
   */
  stopBackgroundMusic() {
    const audio = this.audioElements.get('music');
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }

  /**
   * Play audio with appropriate volume
   */
  private playAudio(url: string, type: 'voiceover' | 'effect' | 'music') {
    const audio = this.audioElements.get(type);
    if (!audio) return;

    audio.src = url;
    audio.volume = this.getAdjustedVolume(type);
    audio.play().catch(err => console.error(`${type} play error:`, err));
  }

  /**
   * Calculate adjusted volume based on preferences
   */
  private getAdjustedVolume(type: 'voiceover' | 'effect' | 'music'): number {
    let volume = this.preferences.masterVolume;

    switch (type) {
      case 'voiceover':
        volume *= this.preferences.voiceoverVolume;
        break;
      case 'effect':
        volume *= this.preferences.soundEffectsVolume;
        break;
      case 'music':
        volume *= this.preferences.backgroundMusicVolume;
        break;
    }

    return Math.max(0, Math.min(1, volume));
  }

  /**
   * Stop all audio
   */
  stopAll() {
    this.audioElements.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
  }

  /**
   * Pause all audio
   */
  pauseAll() {
    this.audioElements.forEach(audio => {
      audio.pause();
    });
  }

  /**
   * Resume all audio
   */
  resumeAll() {
    this.audioElements.forEach(audio => {
      if (audio.src) {
        audio.play().catch(err => console.error('Resume error:', err));
      }
    });
  }

  /**
   * Get current playback state
   */
  getPlaybackState(type: 'voiceover' | 'effect' | 'music') {
    const audio = this.audioElements.get(type);
    if (!audio) return null;

    return {
      isPlaying: !audio.paused,
      currentTime: audio.currentTime,
      duration: audio.duration,
      volume: audio.volume,
    };
  }

  /**
   * Preload audio files for faster playback
   */
  preloadAudio(urls: string[]) {
    urls.forEach(url => {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = url;
    });
  }

  /**
   * Clear all audio elements
   */
  dispose() {
    this.audioElements.forEach(audio => {
      audio.pause();
      audio.src = '';
    });
    this.audioElements.clear();
  }
}

// Singleton instance
let audioService: AudioService | null = null;

export function initializeAudioService(preferences: AudioPreferences): AudioService {
  if (!audioService) {
    audioService = new AudioService(preferences);
  }
  return audioService;
}

export function getAudioService(): AudioService {
  if (!audioService) {
    const defaultPreferences: AudioPreferences = {
      masterVolume: 0.8,
      voiceoverVolume: 1.0,
      soundEffectsVolume: 0.8,
      backgroundMusicVolume: 0.5,
      autoPlayVoiceovers: true,
      enableSoundEffects: true,
      enableBackgroundMusic: true,
      voiceoverSpeed: 'normal',
    };
    audioService = new AudioService(defaultPreferences);
  }
  return audioService;
}
