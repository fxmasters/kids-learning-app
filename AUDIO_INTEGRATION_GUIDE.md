# Audio Integration Guide - Kids Learning App

## Overview

This guide explains how audio assets (voiceovers and sound effects) are integrated into the 3D Kids Learning App. The audio system provides a complete learning experience with pronunciation guidance, interactive feedback, and engaging sound design.

## Audio Components

### 1. Voiceovers

**Purpose**: Teach correct pronunciation and provide educational content

**Coverage**:
- 26 Alphabet Animals - Each with a voiceover describing the animal and its characteristics
- 20+ Fruits - Each with pronunciation and description
- Quiz Narration - Question reading and feedback
- Tutorial Guidance - Step-by-step instructions

**Specifications**:
- Speaker: Female child voice (friendly and engaging)
- Language: English
- Pace: Normal (adjustable)
- Format: MP3, WAV, or OGG
- Duration: 3-8 seconds per item

### 2. Sound Effects

**Purpose**: Provide interactive feedback and enhance user engagement

**Sound Effects Library**:

| Sound | Use Case | Duration |
|-------|----------|----------|
| Button Click | UI interaction | 0.2s |
| Correct Answer | Quiz/game feedback | 0.8s |
| Wrong Answer | Quiz/game feedback | 0.6s |
| Level Complete | Achievement | 1.2s |
| Achievement Unlock | Badge earned | 1.0s |
| Coin Collect | Points earned | 0.3s |
| Card Flip | Flashcard interaction | 0.4s |
| Page Turn | Navigation | 0.5s |
| Sparkle | Magic/special moments | 0.3s |
| Pop | Bubble/success | 0.2s |

### 3. Background Music

**Purpose**: Create immersive learning atmosphere

**Music Tracks**:
- Main Menu Music - Upbeat, welcoming
- Learning Music - Calm, focused
- Quiz Music - Engaging, slightly challenging
- Victory Music - Celebratory

## File Structure

```
client/src/
├── lib/
│   └── audioData.ts          # Audio asset definitions and data
├── hooks/
│   └── useAudio.ts           # Audio management hooks
├── components/
│   ├── AudioPlayer.tsx       # Audio player component
│   └── CharacterCardWithAudio.tsx  # Character card with audio
└── public/
    └── audio/
        ├── voiceovers/
        │   ├── alphabets/
        │   ├── fruits/
        │   └── animals/
        ├── sound_effects/
        └── music/
```

## Audio Data Structure

### Voiceover Script

```typescript
interface VoiceoverScript {
  id: string;                    // Unique identifier
  itemId: string;                // Reference to learning item
  itemType: 'alphabet' | 'fruit' | 'animal';
  text: string;                  // Voiceover text
  speaker: 'female_child' | 'male_child' | 'narrator';
  language: string;              // Language code (e.g., 'en')
  pace: 'slow' | 'normal' | 'fast';
}
```

### Audio Asset

```typescript
interface AudioAsset {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  type: 'voiceover' | 'sound_effect' | 'music';
  language: string;              // Language code
  speaker?: string;              // Speaker name (for voiceovers)
  duration: number;              // Duration in seconds
  url: string;                   // Audio file URL
  format: 'mp3' | 'wav' | 'ogg';
  description: string;           // Description
}
```

## Audio Hooks

### useAudio Hook

Manages single audio track playback:

```typescript
const { 
  audioRef,           // Reference to audio element
  playbackState,      // Current playback state
  play,               // Play audio from URL
  pause,              // Pause playback
  resume,             // Resume playback
  stop,               // Stop and reset
  setVolume,          // Set volume (0-1)
  toggleMute,         // Toggle mute
  seek                // Seek to position
} = useAudio();
```

**Example Usage**:

```typescript
const { play, playbackState } = useAudio();

// Play a voiceover
play('https://example.com/audio/alphabet-a.mp3');

// Check if playing
if (playbackState.isPlaying) {
  console.log('Audio is playing');
}
```

### useAudioMixer Hook

Manages multiple audio tracks (voiceover + background music):

```typescript
const {
  voiceoverAudio,     // Voiceover track
  backgroundAudio,    // Background music track
  playVoiceover,      // Play voiceover
  playBackground,     // Play background music
  stopAll,            // Stop all audio
  setMasterVolume     // Set master volume
} = useAudioMixer();
```

### useSoundEffects Hook

Manages sound effects with audio pooling:

```typescript
const {
  playEffect,         // Play sound effect
  stopAllEffects      // Stop all effects
} = useSoundEffects();
```

## Audio Components

### AudioPlayer Component

Full-featured audio player with controls:

```typescript
<AudioPlayer
  url="https://example.com/audio.mp3"
  autoPlay={false}
  showControls={true}
  onPlay={() => console.log('Playing')}
  onPause={() => console.log('Paused')}
  onEnd={() => console.log('Finished')}
/>
```

**Features**:
- Play/pause controls
- Progress bar with seeking
- Time display
- Volume control
- Mute toggle

### QuickAudioButton Component

Simple one-click audio playback:

```typescript
<QuickAudioButton
  url="https://example.com/audio.mp3"
  label="Play"
  onComplete={() => console.log('Done')}
/>
```

### CharacterCardWithAudio Component

Learning item card with integrated audio:

```typescript
<CharacterCardWithAudio
  item={alphabetAnimals[0]}
  isSelected={false}
  onClick={handleSelect}
  showSound={true}
/>
```

## Integration Examples

### Playing Voiceover for Learning Item

```typescript
import { getVoiceoversForItem } from '@/lib/audioData';
import { useAudio } from '@/hooks/useAudio';

function AlphabetLearning() {
  const { play } = useAudio();
  const voiceovers = getVoiceoversForItem('a', 'alphabet');
  
  const handlePlayVoiceover = () => {
    if (voiceovers.length > 0) {
      // In production, use actual audio URL
      play('https://example.com/audio/alphabet-a.mp3');
    }
  };

  return (
    <button onClick={handlePlayVoiceover}>
      🔊 Hear Pronunciation
    </button>
  );
}
```

### Playing Sound Effects on Quiz Answer

```typescript
import { getSoundEffectById } from '@/lib/audioData';
import { useSoundEffects } from '@/hooks/useAudio';

function QuizGame() {
  const { playEffect } = useSoundEffects();
  const correctSfx = getSoundEffectById('sfx_correct_answer');
  const wrongSfx = getSoundEffectById('sfx_wrong_answer');

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect && correctSfx) {
      playEffect(correctSfx.url);
    } else if (!isCorrect && wrongSfx) {
      playEffect(wrongSfx.url);
    }
  };

  return (
    <button onClick={() => handleAnswer(true)}>
      Submit Answer
    </button>
  );
}
```

### Managing Background Music

```typescript
import { getBackgroundMusicById } from '@/lib/audioData';
import { useAudioMixer } from '@/hooks/useAudio';

function HomePage() {
  const { playBackground, setMasterVolume } = useAudioMixer();
  const bgm = getBackgroundMusicById('bgm_main_menu');

  useEffect(() => {
    if (bgm) {
      playBackground(bgm.url);
      setMasterVolume(0.5); // 50% volume
    }
  }, []);

  return <div>Home Page with Background Music</div>;
}
```

## Audio File Management

### Hosting Audio Files

**Options**:

1. **CDN (Recommended)**
   - Fast delivery
   - Global distribution
   - Reduced server load
   - Example: Cloudinary, AWS S3, Bunny CDN

2. **Local Storage**
   - Included in app bundle
   - No external dependencies
   - Larger app size
   - Better for offline support

3. **Hybrid Approach**
   - Small effects locally
   - Large voiceovers on CDN

### Audio File Formats

| Format | Pros | Cons | Use Case |
|--------|------|------|----------|
| MP3 | Widely supported, small size | Patent issues | General use |
| WAV | Lossless, high quality | Large file size | High-quality voiceovers |
| OGG | Open format, good compression | Less support | Web optimization |
| WebM | Modern, efficient | Limited support | Progressive web apps |

**Recommendation**: Use MP3 for maximum compatibility

### Audio Optimization

**Compression Settings**:
- Bitrate: 128 kbps (voiceovers), 192 kbps (music)
- Sample Rate: 44.1 kHz
- Channels: Mono (voiceovers), Stereo (music)

**File Size Targets**:
- Voiceover: 50-200 KB per item
- Sound Effect: 10-50 KB
- Background Music: 500 KB - 2 MB

## Audio Settings & Preferences

### User Preferences

```typescript
interface AudioPreferences {
  masterVolume: number;           // 0-1
  voiceoverVolume: number;        // 0-1
  soundEffectsVolume: number;     // 0-1
  backgroundMusicVolume: number;  // 0-1
  autoPlayVoiceovers: boolean;
  enableSoundEffects: boolean;
  enableBackgroundMusic: boolean;
  voiceoverSpeed: 'slow' | 'normal' | 'fast';
  preferredLanguage: string;
}
```

### Settings Component

```typescript
function AudioSettings() {
  const [preferences, setPreferences] = useState<AudioPreferences>({
    masterVolume: 0.8,
    voiceoverVolume: 1.0,
    soundEffectsVolume: 0.8,
    backgroundMusicVolume: 0.5,
    autoPlayVoiceovers: true,
    enableSoundEffects: true,
    enableBackgroundMusic: true,
    voiceoverSpeed: 'normal',
    preferredLanguage: 'en',
  });

  return (
    <div className="audio-settings">
      <label>
        Master Volume: {Math.round(preferences.masterVolume * 100)}%
        <input
          type="range"
          min="0"
          max="100"
          value={preferences.masterVolume * 100}
          onChange={(e) => setPreferences({
            ...preferences,
            masterVolume: parseInt(e.target.value) / 100
          })}
        />
      </label>
      {/* More settings... */}
    </div>
  );
}
```

## Accessibility Features

### Audio Descriptions

Provide text alternatives for all audio content:

```typescript
<AudioPlayer
  url="voiceover.mp3"
  aria-label="Pronunciation of the word 'Apple'"
  role="region"
/>
```

### Captions & Transcripts

Display text alongside audio:

```typescript
function VoiceoverWithTranscript() {
  const voiceover = getVoiceoversForItem('apple', 'fruit');
  
  return (
    <div>
      <AudioPlayer url="apple-voiceover.mp3" />
      <div className="transcript">
        <p>{voiceover[0]?.text}</p>
      </div>
    </div>
  );
}
```

### Volume Normalization

Ensure consistent volume across all audio:

```typescript
const normalizeAudio = (audioElement: HTMLAudioElement) => {
  // Apply audio context normalization
  const audioContext = new AudioContext();
  const source = audioContext.createMediaElementAudioSource(audioElement);
  const compressor = audioContext.createDynamicsCompressor();
  
  compressor.threshold.value = -50;
  compressor.knee.value = 40;
  compressor.ratio.value = 12;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.25;
  
  source.connect(compressor);
  compressor.connect(audioContext.destination);
};
```

## Performance Optimization

### Audio Preloading

```typescript
function preloadAudio(urls: string[]) {
  urls.forEach(url => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = url;
  });
}

// Preload common sounds
preloadAudio([
  'sfx_correct_answer.mp3',
  'sfx_wrong_answer.mp3',
  'bgm_learning.mp3',
]);
```

### Lazy Loading

```typescript
const loadAudioOnDemand = async (url: string) => {
  const response = await fetch(url);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
```

### Audio Caching

```typescript
const audioCache = new Map<string, string>();

async function getCachedAudio(url: string) {
  if (audioCache.has(url)) {
    return audioCache.get(url)!;
  }
  
  const objectUrl = await loadAudioOnDemand(url);
  audioCache.set(url, objectUrl);
  return objectUrl;
}
```

## Testing Audio

### Unit Tests

```typescript
describe('useAudio Hook', () => {
  test('should play audio', () => {
    const { play, playbackState } = useAudio();
    play('test.mp3');
    expect(playbackState.isPlaying).toBe(true);
  });

  test('should pause audio', () => {
    const { play, pause, playbackState } = useAudio();
    play('test.mp3');
    pause();
    expect(playbackState.isPlaying).toBe(false);
  });
});
```

### Manual Testing Checklist

- [ ] Voiceovers play correctly
- [ ] Sound effects trigger on actions
- [ ] Background music loops properly
- [ ] Volume controls work
- [ ] Mute toggle functions
- [ ] Audio stops when navigating away
- [ ] No audio conflicts (multiple playing simultaneously)
- [ ] Works on different devices
- [ ] Works with different browsers

## Troubleshooting

### Audio Not Playing

**Causes**:
- Incorrect URL
- CORS issues
- Browser autoplay policy
- Audio format not supported

**Solutions**:
```typescript
// Check browser support
const audio = new Audio();
console.log(audio.canPlayType('audio/mpeg')); // "maybe" or "probably"

// Handle CORS
const audioUrl = 'https://example.com/audio.mp3';
// Ensure server has CORS headers

// Request user interaction first (for autoplay)
document.addEventListener('click', () => {
  playAudio();
});
```

### Audio Delays

**Causes**:
- Large file size
- Slow network
- Device performance

**Solutions**:
- Preload audio
- Use smaller file sizes
- Implement progressive loading
- Use audio pooling for effects

### Audio Sync Issues

**Causes**:
- Variable playback speed
- Network latency
- Device performance

**Solutions**:
```typescript
// Sync voiceover with animation
const syncAudioWithAnimation = (audioElement: HTMLAudioElement, animationDuration: number) => {
  const startTime = Date.now();
  
  const checkSync = () => {
    const elapsed = Date.now() - startTime;
    const expectedTime = (elapsed / animationDuration) * audioElement.duration;
    
    if (Math.abs(audioElement.currentTime - expectedTime) > 0.5) {
      audioElement.currentTime = expectedTime;
    }
    
    if (!audioElement.paused) {
      requestAnimationFrame(checkSync);
    }
  };
  
  checkSync();
};
```

## Future Enhancements

### Planned Features

1. **Multi-Language Support**
   - Spanish, French, German, Mandarin
   - Language-specific voiceovers

2. **Advanced Audio Effects**
   - Spatial audio for immersion
   - 3D audio positioning
   - Audio visualization

3. **Voice Recognition**
   - Pronunciation checking
   - Speech-to-text learning

4. **Personalized Audio**
   - Adjustable voiceover speed
   - Custom voice selection
   - Audio preferences per user

5. **Audio Analytics**
   - Track audio engagement
   - Measure pronunciation improvement
   - Audio preference insights

## Resources

- [Web Audio API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [HTML Audio Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)
- [Audio Codec Comparison](https://en.wikipedia.org/wiki/Audio_codec)
- [CORS and Audio Files](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## Support

For audio integration issues:
- Check browser console for errors
- Verify audio file URLs
- Test with different browsers
- Check CORS headers
- Review audio permissions

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready ✅
