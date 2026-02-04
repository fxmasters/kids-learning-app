// Audio data structure for voiceovers and sound effects

export interface AudioAsset {
  id: string;
  name: string;
  type: 'voiceover' | 'sound_effect' | 'music';
  language: string;
  speaker?: string; // For voiceovers
  duration: number; // in seconds
  url: string;
  format: 'mp3' | 'wav' | 'ogg';
  description: string;
}

export interface VoiceoverScript {
  id: string;
  itemId: string;
  itemType: 'alphabet' | 'fruit' | 'animal';
  text: string;
  speaker: 'female_child' | 'male_child' | 'narrator';
  language: string;
  pace: 'slow' | 'normal' | 'fast';
}

// Alphabet Voiceovers
export const alphabetVoiceovers: VoiceoverScript[] = [
  { id: 'vo_a', itemId: 'a', itemType: 'alphabet', text: 'A is for Ant. Ants are tiny insects that work together in colonies.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_b', itemId: 'b', itemType: 'alphabet', text: 'B is for Bear. Bears are large furry animals that are very strong.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_c', itemId: 'c', itemType: 'alphabet', text: 'C is for Cat. Cats are cute domestic pets that love to play.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_d', itemId: 'd', itemType: 'alphabet', text: 'D is for Dog. Dogs are loyal furry friends that love their owners.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_e', itemId: 'e', itemType: 'alphabet', text: 'E is for Elephant. Elephants are the largest land animals on Earth.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_f', itemId: 'f', itemType: 'alphabet', text: 'F is for Fox. Foxes are clever red animals with bushy tails.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_g', itemId: 'g', itemType: 'alphabet', text: 'G is for Giraffe. Giraffes are the tallest land animals in the world.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_h', itemId: 'h', itemType: 'alphabet', text: 'H is for Hedgehog. Hedgehogs are small spiky animals that curl into balls.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_i', itemId: 'i', itemType: 'alphabet', text: 'I is for Iguana. Iguanas are colorful reptiles that can change colors.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_j', itemId: 'j', itemType: 'alphabet', text: 'J is for Jellyfish. Jellyfish are sea creatures that have been around for millions of years.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_k', itemId: 'k', itemType: 'alphabet', text: 'K is for Kangaroo. Kangaroos are jumping animals from Australia.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_l', itemId: 'l', itemType: 'alphabet', text: 'L is for Lion. Lions are the kings of the jungle with big manes.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_m', itemId: 'm', itemType: 'alphabet', text: 'M is for Monkey. Monkeys are playful primates that love to swing.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_n', itemId: 'n', itemType: 'alphabet', text: 'N is for Narwhal. Narwhals are whales with long magical tusks.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_o', itemId: 'o', itemType: 'alphabet', text: 'O is for Owl. Owls are wise night birds that can turn their heads around.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_p', itemId: 'p', itemType: 'alphabet', text: 'P is for Penguin. Penguins are birds that swim in the cold ocean.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_q', itemId: 'q', itemType: 'alphabet', text: 'Q is for Quail. Quails are small game birds with excellent eyesight.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_r', itemId: 'r', itemType: 'alphabet', text: 'R is for Rabbit. Rabbits are fluffy hopping animals that love carrots.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_s', itemId: 's', itemType: 'alphabet', text: 'S is for Snake. Snakes are long reptiles that slither on the ground.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_t', itemId: 't', itemType: 'alphabet', text: 'T is for Tiger. Tigers are striped big cats that are very powerful.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_u', itemId: 'u', itemType: 'alphabet', text: 'U is for Unicorn. Unicorns are magical horses with a special horn.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_v', itemId: 'v', itemType: 'alphabet', text: 'V is for Vulture. Vultures are large birds of prey that fly very high.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_w', itemId: 'w', itemType: 'alphabet', text: 'W is for Whale. Whales are the largest animals on Earth living in the ocean.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_x', itemId: 'x', itemType: 'alphabet', text: 'X is for X-ray Fish. X-ray fish have transparent bodies you can see through.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_y', itemId: 'y', itemType: 'alphabet', text: 'Y is for Yak. Yaks are hairy mountain animals that live in cold places.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_z', itemId: 'z', itemType: 'alphabet', text: 'Z is for Zebra. Zebras are striped horses with beautiful black and white patterns.', speaker: 'female_child', language: 'en', pace: 'normal' },
];

// Fruit Voiceovers
export const fruitVoiceovers: VoiceoverScript[] = [
  { id: 'vo_apple', itemId: 'apple', itemType: 'fruit', text: 'Apple. A red, crispy fruit that is sweet and healthy.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_banana', itemId: 'banana', itemType: 'fruit', text: 'Banana. A yellow tropical fruit that is soft and delicious.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_cherry', itemId: 'cherry', itemType: 'fruit', text: 'Cherry. A small red fruit that is sweet and juicy.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_dragonfruit', itemId: 'dragonfruit', itemType: 'fruit', text: 'Dragon Fruit. A pink exotic fruit with black seeds inside.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_elderberry', itemId: 'elderberry', itemType: 'fruit', text: 'Elderberry. A small purple berry that is full of vitamins.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_fig', itemId: 'fig', itemType: 'fruit', text: 'Fig. A sweet purple fruit that is one of the oldest fruits.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_grape', itemId: 'grape', itemType: 'fruit', text: 'Grape. A small round fruit that grows in bunches on vines.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_honeydew', itemId: 'honeydew', itemType: 'fruit', text: 'Honeydew. A sweet green melon that is very juicy.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_kiwi', itemId: 'kiwi', itemType: 'fruit', text: 'Kiwi. A green fruit with tiny seeds named after a bird.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_lemon', itemId: 'lemon', itemType: 'fruit', text: 'Lemon. A sour yellow fruit with lots of vitamin C.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_mango', itemId: 'mango', itemType: 'fruit', text: 'Mango. A sweet orange tropical fruit called the king of fruits.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_nectarine', itemId: 'nectarine', itemType: 'fruit', text: 'Nectarine. A smooth peach-like fruit without fuzz.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_orange', itemId: 'orange', itemType: 'fruit', text: 'Orange. A citrus fruit that is full of vitamin C.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_papaya', itemId: 'papaya', itemType: 'fruit', text: 'Papaya. A tropical orange fruit with black seeds inside.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_pineapple', itemId: 'pineapple', itemType: 'fruit', text: 'Pineapple. A spiky tropical fruit that takes years to grow.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_quince', itemId: 'quince', itemType: 'fruit', text: 'Quince. A yellow hard fruit that must be cooked before eating.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_raspberry', itemId: 'raspberry', itemType: 'fruit', text: 'Raspberry. A red berry made of many tiny drupelets.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_strawberry', itemId: 'strawberry', itemType: 'fruit', text: 'Strawberry. A sweet red berry with seeds on the outside.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_tangerine', itemId: 'tangerine', itemType: 'fruit', text: 'Tangerine. A small orange citrus fruit that is easy to peel.', speaker: 'female_child', language: 'en', pace: 'normal' },
  { id: 'vo_ugli', itemId: 'ugli', itemType: 'fruit', text: 'Ugli Fruit. A bumpy citrus fruit that is sweet inside.', speaker: 'female_child', language: 'en', pace: 'normal' },
];

// Sound Effects Library
export const soundEffects: AudioAsset[] = [
  // UI Sounds
  { id: 'sfx_button_click', name: 'Button Click', type: 'sound_effect', language: 'universal', duration: 0.2, url: 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3', format: 'mp3', description: 'Soft button click sound' },
  { id: 'sfx_correct_answer', name: 'Correct Answer', type: 'sound_effect', language: 'universal', duration: 0.8, url: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3', format: 'mp3', description: 'Cheerful correct answer chime' },
  { id: 'sfx_wrong_answer', name: 'Wrong Answer', type: 'sound_effect', language: 'universal', duration: 0.6, url: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3', format: 'mp3', description: 'Buzzer sound for wrong answer' },
  { id: 'sfx_level_complete', name: 'Level Complete', type: 'sound_effect', language: 'universal', duration: 1.2, url: 'https://assets.mixkit.co/active_storage/sfx/2020/2020-preview.mp3', format: 'mp3', description: 'Triumphant level complete fanfare' },
  { id: 'sfx_achievement_unlock', name: 'Achievement Unlock', type: 'sound_effect', language: 'universal', duration: 1.0, url: 'https://assets.mixkit.co/active_storage/sfx/2021/2021-preview.mp3', format: 'mp3', description: 'Badge/achievement unlock sound' },
  { id: 'sfx_coin_collect', name: 'Coin Collect', type: 'sound_effect', language: 'universal', duration: 0.3, url: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3', format: 'mp3', description: 'Coin collection sound' },
  { id: 'sfx_card_flip', name: 'Card Flip', type: 'sound_effect', language: 'universal', duration: 0.4, url: 'https://assets.mixkit.co/active_storage/sfx/2022/2022-preview.mp3', format: 'mp3', description: 'Flashcard flip sound' },
  { id: 'sfx_page_turn', name: 'Page Turn', type: 'sound_effect', language: 'universal', duration: 0.5, url: 'https://assets.mixkit.co/active_storage/sfx/2023/2023-preview.mp3', format: 'mp3', description: 'Page turning sound' },
  { id: 'sfx_sparkle', name: 'Sparkle', type: 'sound_effect', language: 'universal', duration: 0.3, url: 'https://assets.mixkit.co/active_storage/sfx/2024/2024-preview.mp3', format: 'mp3', description: 'Magical sparkle sound' },
  { id: 'sfx_pop', name: 'Pop', type: 'sound_effect', language: 'universal', duration: 0.2, url: 'https://assets.mixkit.co/active_storage/sfx/2025/2025-preview.mp3', format: 'mp3', description: 'Bubble pop sound' },
];

// Background Music
export const backgroundMusic: AudioAsset[] = [
  { id: 'bgm_main_menu', name: 'Main Menu Music', type: 'music', language: 'universal', duration: 60, url: 'https://assets.mixkit.co/active_storage/music/2026/2026-preview.mp3', format: 'mp3', description: 'Upbeat main menu background music' },
  { id: 'bgm_learning', name: 'Learning Music', type: 'music', language: 'universal', duration: 120, url: 'https://assets.mixkit.co/active_storage/music/2027/2027-preview.mp3', format: 'mp3', description: 'Calm learning background music' },
  { id: 'bgm_quiz', name: 'Quiz Music', type: 'music', language: 'universal', duration: 90, url: 'https://assets.mixkit.co/active_storage/music/2028/2028-preview.mp3', format: 'mp3', description: 'Engaging quiz background music' },
  { id: 'bgm_victory', name: 'Victory Music', type: 'music', language: 'universal', duration: 45, url: 'https://assets.mixkit.co/active_storage/music/2029/2029-preview.mp3', format: 'mp3', description: 'Victory/celebration music' },
];

// Helper functions
export function getVoiceoverById(id: string): VoiceoverScript | undefined {
  return [...alphabetVoiceovers, ...fruitVoiceovers].find(vo => vo.id === id);
}

export function getVoiceoversForItem(itemId: string, itemType: 'alphabet' | 'fruit' | 'animal'): VoiceoverScript[] {
  return [...alphabetVoiceovers, ...fruitVoiceovers].filter(
    vo => vo.itemId === itemId && vo.itemType === itemType
  );
}

export function getSoundEffectById(id: string): AudioAsset | undefined {
  return soundEffects.find(sfx => sfx.id === id);
}

export function getBackgroundMusicById(id: string): AudioAsset | undefined {
  return backgroundMusic.find(bgm => bgm.id === id);
}

export function getAllSoundEffects(): AudioAsset[] {
  return soundEffects;
}

export function getAllBackgroundMusic(): AudioAsset[] {
  return backgroundMusic;
}
