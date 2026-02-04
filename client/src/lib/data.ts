// Learning content data structure for the Kids Learning App

export interface LearningItem {
  id: string;
  name: string;
  displayName: string;
  description: string;
  imageUrl: string;
  soundUrl?: string;
  type: 'alphabet' | 'fruit' | 'animal';
  letter?: string;
  funFact?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl?: string;
}

// Alphabet Animals Data
export const alphabetAnimals: LearningItem[] = [
  { id: 'a', name: 'Ant', displayName: 'A - Ant', letter: 'A', description: 'A tiny insect that works in colonies', imageUrl: 'https://via.placeholder.com/300?text=Ant', type: 'alphabet', funFact: 'Ants can lift 50 times their body weight!' },
  { id: 'b', name: 'Bear', displayName: 'B - Bear', letter: 'B', description: 'A large furry animal', imageUrl: 'https://via.placeholder.com/300?text=Bear', type: 'alphabet', funFact: 'Bears can run up to 35 mph!' },
  { id: 'c', name: 'Cat', displayName: 'C - Cat', letter: 'C', description: 'A cute domestic pet', imageUrl: 'https://via.placeholder.com/300?text=Cat', type: 'alphabet', funFact: 'Cats have over 20 different sounds!' },
  { id: 'd', name: 'Dog', displayName: 'D - Dog', letter: 'D', description: 'A loyal furry friend', imageUrl: 'https://via.placeholder.com/300?text=Dog', type: 'alphabet', funFact: 'Dogs can hear frequencies up to 65,000 Hz!' },
  { id: 'e', name: 'Elephant', displayName: 'E - Elephant', letter: 'E', description: 'The largest land animal', imageUrl: 'https://via.placeholder.com/300?text=Elephant', type: 'alphabet', funFact: 'Elephants have excellent memory!' },
  { id: 'f', name: 'Fox', displayName: 'F - Fox', letter: 'F', description: 'A clever red animal', imageUrl: 'https://via.placeholder.com/300?text=Fox', type: 'alphabet', funFact: 'Foxes use Earth\'s magnetic field to hunt!' },
  { id: 'g', name: 'Giraffe', displayName: 'G - Giraffe', letter: 'G', description: 'The tallest land animal', imageUrl: 'https://via.placeholder.com/300?text=Giraffe', type: 'alphabet', funFact: 'Giraffes can reach leaves up to 18 feet high!' },
  { id: 'h', name: 'Hedgehog', displayName: 'H - Hedgehog', letter: 'H', description: 'A small spiky animal', imageUrl: 'https://via.placeholder.com/300?text=Hedgehog', type: 'alphabet', funFact: 'Hedgehogs have about 5,000 spines!' },
  { id: 'i', name: 'Iguana', displayName: 'I - Iguana', letter: 'I', description: 'A colorful reptile', imageUrl: 'https://via.placeholder.com/300?text=Iguana', type: 'alphabet', funFact: 'Iguanas can change colors!' },
  { id: 'j', name: 'Jellyfish', displayName: 'J - Jellyfish', letter: 'J', description: 'A sea creature', imageUrl: 'https://via.placeholder.com/300?text=Jellyfish', type: 'alphabet', funFact: 'Jellyfish have been around for 500 million years!' },
  { id: 'k', name: 'Kangaroo', displayName: 'K - Kangaroo', letter: 'K', description: 'A jumping animal from Australia', imageUrl: 'https://via.placeholder.com/300?text=Kangaroo', type: 'alphabet', funFact: 'Kangaroos can jump 30 feet in one leap!' },
  { id: 'l', name: 'Lion', displayName: 'L - Lion', letter: 'L', description: 'The king of the jungle', imageUrl: 'https://via.placeholder.com/300?text=Lion', type: 'alphabet', funFact: 'A lion\'s roar can be heard from 5 miles away!' },
  { id: 'm', name: 'Monkey', displayName: 'M - Monkey', letter: 'M', description: 'A playful primate', imageUrl: 'https://via.placeholder.com/300?text=Monkey', type: 'alphabet', funFact: 'Monkeys can recognize themselves in mirrors!' },
  { id: 'n', name: 'Narwhal', displayName: 'N - Narwhal', letter: 'N', description: 'A whale with a long tusk', imageUrl: 'https://via.placeholder.com/300?text=Narwhal', type: 'alphabet', funFact: 'Narwhals have a 10-foot long tusk!' },
  { id: 'o', name: 'Owl', displayName: 'O - Owl', letter: 'O', description: 'A wise night bird', imageUrl: 'https://via.placeholder.com/300?text=Owl', type: 'alphabet', funFact: 'Owls can turn their heads 270 degrees!' },
  { id: 'p', name: 'Penguin', displayName: 'P - Penguin', letter: 'P', description: 'A bird that swims', imageUrl: 'https://via.placeholder.com/300?text=Penguin', type: 'alphabet', funFact: 'Penguins can swim up to 22 mph!' },
  { id: 'q', name: 'Quail', displayName: 'Q - Quail', letter: 'Q', description: 'A small game bird', imageUrl: 'https://via.placeholder.com/300?text=Quail', type: 'alphabet', funFact: 'Quails have excellent eyesight!' },
  { id: 'r', name: 'Rabbit', displayName: 'R - Rabbit', letter: 'R', description: 'A fluffy hopping animal', imageUrl: 'https://via.placeholder.com/300?text=Rabbit', type: 'alphabet', funFact: 'Rabbits can jump 10 feet high!' },
  { id: 's', name: 'Snake', displayName: 'S - Snake', letter: 'S', description: 'A long reptile', imageUrl: 'https://via.placeholder.com/300?text=Snake', type: 'alphabet', funFact: 'Snakes shed their skin several times a year!' },
  { id: 't', name: 'Tiger', displayName: 'T - Tiger', letter: 'T', description: 'A striped big cat', imageUrl: 'https://via.placeholder.com/300?text=Tiger', type: 'alphabet', funFact: 'Each tiger has unique stripe patterns!' },
  { id: 'u', name: 'Unicorn', displayName: 'U - Unicorn', letter: 'U', description: 'A magical horse with a horn', imageUrl: 'https://via.placeholder.com/300?text=Unicorn', type: 'alphabet', funFact: 'Unicorns are symbols of magic and wonder!' },
  { id: 'v', name: 'Vulture', displayName: 'V - Vulture', letter: 'V', description: 'A large bird of prey', imageUrl: 'https://via.placeholder.com/300?text=Vulture', type: 'alphabet', funFact: 'Vultures can fly for hours without flapping!' },
  { id: 'w', name: 'Whale', displayName: 'W - Whale', letter: 'W', description: 'The largest animal on Earth', imageUrl: 'https://via.placeholder.com/300?text=Whale', type: 'alphabet', funFact: 'Blue whales can weigh 200 tons!' },
  { id: 'x', name: 'X-ray Fish', displayName: 'X - X-ray Fish', letter: 'X', description: 'A transparent fish', imageUrl: 'https://via.placeholder.com/300?text=X-ray+Fish', type: 'alphabet', funFact: 'X-ray fish have see-through bodies!' },
  { id: 'y', name: 'Yak', displayName: 'Y - Yak', letter: 'Y', description: 'A hairy mountain animal', imageUrl: 'https://via.placeholder.com/300?text=Yak', type: 'alphabet', funFact: 'Yaks have thick fur to stay warm!' },
  { id: 'z', name: 'Zebra', displayName: 'Z - Zebra', letter: 'Z', description: 'A striped horse', imageUrl: 'https://via.placeholder.com/300?text=Zebra', type: 'alphabet', funFact: 'No two zebras have the same stripe pattern!' },
];

// Fruits Data
export const fruits: LearningItem[] = [
  { id: 'apple', name: 'Apple', displayName: 'Apple', description: 'A red, crispy fruit', imageUrl: 'https://via.placeholder.com/300?text=Apple', type: 'fruit', funFact: 'Apples float because they are 25% air!' },
  { id: 'banana', name: 'Banana', displayName: 'Banana', description: 'A yellow tropical fruit', imageUrl: 'https://via.placeholder.com/300?text=Banana', type: 'fruit', funFact: 'Bananas are berries, but strawberries are not!' },
  { id: 'cherry', name: 'Cherry', displayName: 'Cherry', description: 'A small red fruit', imageUrl: 'https://via.placeholder.com/300?text=Cherry', type: 'fruit', funFact: 'Cherries have been around for thousands of years!' },
  { id: 'dragonfruit', name: 'Dragon Fruit', displayName: 'Dragon Fruit', description: 'A pink exotic fruit', imageUrl: 'https://via.placeholder.com/300?text=Dragon+Fruit', type: 'fruit', funFact: 'Dragon fruit looks like it came from a fantasy world!' },
  { id: 'elderberry', name: 'Elderberry', displayName: 'Elderberry', description: 'A small purple berry', imageUrl: 'https://via.placeholder.com/300?text=Elderberry', type: 'fruit', funFact: 'Elderberries are full of vitamin C!' },
  { id: 'fig', name: 'Fig', displayName: 'Fig', description: 'A sweet purple fruit', imageUrl: 'https://via.placeholder.com/300?text=Fig', type: 'fruit', funFact: 'Figs are one of the oldest cultivated fruits!' },
  { id: 'grape', name: 'Grape', displayName: 'Grape', description: 'A small round fruit', imageUrl: 'https://via.placeholder.com/300?text=Grape', type: 'fruit', funFact: 'Grapes grow in bunches on vines!' },
  { id: 'honeydew', name: 'Honeydew', displayName: 'Honeydew', description: 'A sweet green melon', imageUrl: 'https://via.placeholder.com/300?text=Honeydew', type: 'fruit', funFact: 'Honeydew melons are very juicy!' },
  { id: 'kiwi', name: 'Kiwi', displayName: 'Kiwi', description: 'A green fruit with tiny seeds', imageUrl: 'https://via.placeholder.com/300?text=Kiwi', type: 'fruit', funFact: 'Kiwis are named after a New Zealand bird!' },
  { id: 'lemon', name: 'Lemon', displayName: 'Lemon', description: 'A sour yellow fruit', imageUrl: 'https://via.placeholder.com/300?text=Lemon', type: 'fruit', funFact: 'Lemons have more vitamin C than oranges!' },
  { id: 'mango', name: 'Mango', displayName: 'Mango', description: 'A sweet orange tropical fruit', imageUrl: 'https://via.placeholder.com/300?text=Mango', type: 'fruit', funFact: 'Mangoes are called the king of fruits!' },
  { id: 'nectarine', name: 'Nectarine', displayName: 'Nectarine', description: 'A smooth peach-like fruit', imageUrl: 'https://via.placeholder.com/300?text=Nectarine', type: 'fruit', funFact: 'Nectarines are just peaches without fuzz!' },
  { id: 'orange', name: 'Orange', displayName: 'Orange', description: 'A citrus fruit', imageUrl: 'https://via.placeholder.com/300?text=Orange', type: 'fruit', funFact: 'Oranges are full of vitamin C!' },
  { id: 'papaya', name: 'Papaya', displayName: 'Papaya', description: 'A tropical orange fruit', imageUrl: 'https://via.placeholder.com/300?text=Papaya', type: 'fruit', funFact: 'Papayas have black seeds inside!' },
  { id: 'pineapple', name: 'Pineapple', displayName: 'Pineapple', description: 'A spiky tropical fruit', imageUrl: 'https://via.placeholder.com/300?text=Pineapple', type: 'fruit', funFact: 'Pineapples take 2-3 years to grow!' },
  { id: 'quince', name: 'Quince', displayName: 'Quince', description: 'A yellow hard fruit', imageUrl: 'https://via.placeholder.com/300?text=Quince', type: 'fruit', funFact: 'Quinces must be cooked before eating!' },
  { id: 'raspberry', name: 'Raspberry', displayName: 'Raspberry', description: 'A red berry', imageUrl: 'https://via.placeholder.com/300?text=Raspberry', type: 'fruit', funFact: 'Raspberries are made of many tiny drupelets!' },
  { id: 'strawberry', name: 'Strawberry', displayName: 'Strawberry', description: 'A sweet red berry', imageUrl: 'https://via.placeholder.com/300?text=Strawberry', type: 'fruit', funFact: 'Strawberry seeds are on the outside!' },
  { id: 'tangerine', name: 'Tangerine', displayName: 'Tangerine', description: 'A small orange citrus', imageUrl: 'https://via.placeholder.com/300?text=Tangerine', type: 'fruit', funFact: 'Tangerines are easy to peel!' },
  { id: 'ugli', name: 'Ugli Fruit', displayName: 'Ugli Fruit', description: 'A bumpy citrus fruit', imageUrl: 'https://via.placeholder.com/300?text=Ugli+Fruit', type: 'fruit', funFact: 'Ugli fruits are sweet despite their appearance!' },
];

// Animals Data
export const animals: LearningItem[] = [
  { id: 'alligator', name: 'Alligator', displayName: 'Alligator', description: 'A large reptile with sharp teeth', imageUrl: 'https://via.placeholder.com/300?text=Alligator', type: 'animal', funFact: 'Alligators can live over 50 years!' },
  { id: 'bear', name: 'Bear', displayName: 'Bear', description: 'A large furry mammal', imageUrl: 'https://via.placeholder.com/300?text=Bear', type: 'animal', funFact: 'Bears can run up to 35 mph!' },
  { id: 'cheetah', name: 'Cheetah', displayName: 'Cheetah', description: 'The fastest land animal', imageUrl: 'https://via.placeholder.com/300?text=Cheetah', type: 'animal', funFact: 'Cheetahs can reach 70 mph!' },
  { id: 'dolphin', name: 'Dolphin', displayName: 'Dolphin', description: 'A smart marine mammal', imageUrl: 'https://via.placeholder.com/300?text=Dolphin', type: 'animal', funFact: 'Dolphins use echolocation to navigate!' },
  { id: 'elephant', name: 'Elephant', displayName: 'Elephant', description: 'The largest land animal', imageUrl: 'https://via.placeholder.com/300?text=Elephant', type: 'animal', funFact: 'Elephants have excellent memory!' },
  { id: 'flamingo', name: 'Flamingo', displayName: 'Flamingo', description: 'A pink wading bird', imageUrl: 'https://via.placeholder.com/300?text=Flamingo', type: 'animal', funFact: 'Flamingos get their pink color from their food!' },
  { id: 'giraffe', name: 'Giraffe', displayName: 'Giraffe', description: 'The tallest land animal', imageUrl: 'https://via.placeholder.com/300?text=Giraffe', type: 'animal', funFact: 'Giraffes can reach leaves up to 18 feet high!' },
  { id: 'hippopotamus', name: 'Hippopotamus', displayName: 'Hippopotamus', description: 'A large water mammal', imageUrl: 'https://via.placeholder.com/300?text=Hippopotamus', type: 'animal', funFact: 'Hippos can hold their breath for 5 minutes!' },
  { id: 'iguana', name: 'Iguana', displayName: 'Iguana', description: 'A large lizard', imageUrl: 'https://via.placeholder.com/300?text=Iguana', type: 'animal', funFact: 'Iguanas can change colors!' },
  { id: 'jaguar', name: 'Jaguar', displayName: 'Jaguar', description: 'A spotted big cat', imageUrl: 'https://via.placeholder.com/300?text=Jaguar', type: 'animal', funFact: 'Jaguars are excellent swimmers!' },
  { id: 'kangaroo', name: 'Kangaroo', displayName: 'Kangaroo', description: 'A jumping marsupial', imageUrl: 'https://via.placeholder.com/300?text=Kangaroo', type: 'animal', funFact: 'Kangaroos can jump 30 feet in one leap!' },
  { id: 'lion', name: 'Lion', displayName: 'Lion', description: 'The king of the jungle', imageUrl: 'https://via.placeholder.com/300?text=Lion', type: 'animal', funFact: 'A lion\'s roar can be heard from 5 miles away!' },
  { id: 'monkey', name: 'Monkey', displayName: 'Monkey', description: 'A playful primate', imageUrl: 'https://via.placeholder.com/300?text=Monkey', type: 'animal', funFact: 'Monkeys can recognize themselves in mirrors!' },
  { id: 'narwhal', name: 'Narwhal', displayName: 'Narwhal', description: 'A whale with a long tusk', imageUrl: 'https://via.placeholder.com/300?text=Narwhal', type: 'animal', funFact: 'Narwhals have a 10-foot long tusk!' },
  { id: 'ostrich', name: 'Ostrich', displayName: 'Ostrich', description: 'The largest bird', imageUrl: 'https://via.placeholder.com/300?text=Ostrich', type: 'animal', funFact: 'Ostriches can run 45 mph!' },
  { id: 'panda', name: 'Panda', displayName: 'Panda', description: 'A cute black and white bear', imageUrl: 'https://via.placeholder.com/300?text=Panda', type: 'animal', funFact: 'Pandas eat bamboo most of the day!' },
  { id: 'quokka', name: 'Quokka', displayName: 'Quokka', description: 'A smiling marsupial', imageUrl: 'https://via.placeholder.com/300?text=Quokka', type: 'animal', funFact: 'Quokkas are known as the happiest animals!' },
  { id: 'rhinoceros', name: 'Rhinoceros', displayName: 'Rhinoceros', description: 'A large horned mammal', imageUrl: 'https://via.placeholder.com/300?text=Rhinoceros', type: 'animal', funFact: 'Rhinos have been around for 50 million years!' },
  { id: 'sloth', name: 'Sloth', displayName: 'Sloth', description: 'A slow tree-dwelling mammal', imageUrl: 'https://via.placeholder.com/300?text=Sloth', type: 'animal', funFact: 'Sloths only come down from trees once a week!' },
  { id: 'tiger', name: 'Tiger', displayName: 'Tiger', description: 'A striped big cat', imageUrl: 'https://via.placeholder.com/300?text=Tiger', type: 'animal', funFact: 'Each tiger has unique stripe patterns!' },
];

// Sample Quiz Questions
export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which animal starts with the letter A?',
    options: ['Apple', 'Ant', 'Arrow', 'Anchor'],
    correctAnswer: 'Ant',
    explanation: 'Ant is an animal that starts with A. Ants are tiny insects that work in colonies.',
    difficulty: 'easy',
  },
  {
    id: 'q2',
    question: 'What color is a banana?',
    options: ['Red', 'Green', 'Yellow', 'Purple'],
    correctAnswer: 'Yellow',
    explanation: 'Bananas are yellow when they are ripe and ready to eat!',
    difficulty: 'easy',
  },
  {
    id: 'q3',
    question: 'Which animal is the tallest?',
    options: ['Elephant', 'Giraffe', 'Lion', 'Zebra'],
    correctAnswer: 'Giraffe',
    explanation: 'Giraffes are the tallest land animals and can reach leaves up to 18 feet high!',
    difficulty: 'medium',
  },
  {
    id: 'q4',
    question: 'What fruit is orange in color?',
    options: ['Banana', 'Apple', 'Orange', 'Grape'],
    correctAnswer: 'Orange',
    explanation: 'Oranges are a citrus fruit that are orange in color and full of vitamin C!',
    difficulty: 'easy',
  },
  {
    id: 'q5',
    question: 'Which animal can run the fastest?',
    options: ['Lion', 'Cheetah', 'Horse', 'Gazelle'],
    correctAnswer: 'Cheetah',
    explanation: 'Cheetahs are the fastest land animals and can reach speeds of 70 mph!',
    difficulty: 'medium',
  },
];

// Helper functions
export function getItemById(id: string, type: 'alphabet' | 'fruit' | 'animal'): LearningItem | undefined {
  switch (type) {
    case 'alphabet':
      return alphabetAnimals.find(item => item.id === id);
    case 'fruit':
      return fruits.find(item => item.id === id);
    case 'animal':
      return animals.find(item => item.id === id);
  }
}

export function getRandomQuestion(): QuizQuestion {
  return quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
}

export function getQuestionsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): QuizQuestion[] {
  return quizQuestions.filter(q => q.difficulty === difficulty);
}
