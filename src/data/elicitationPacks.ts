export interface ElicitationPrompt {
  id: string;
  englishPrompt: string;
  contextTag?: string; // e.g. "Speaking to a MAN", "Speaking to a WOMAN", "To a GROUP", "At the table"
  helpTip?: string;
}

export interface ElicitationPack {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  emoji: string;
  prompts: ElicitationPrompt[];
}

export const ELICITATION_PACKS: ElicitationPack[] = [
  {
    id: 'pack-greetings',
    number: 1,
    title: 'Greetings & Warmth',
    subtitle: 'Everyday hellos, goodbyes, and warm wishes',
    emoji: '👋',
    prompts: [
      {
        id: 'greet-hello-male',
        englishPrompt: 'Hello / Peace be upon you',
        contextTag: 'Speaking to a MAN',
        helpTip: 'Say how you naturally greet a man or boy in your village dialect.',
      },
      {
        id: 'greet-hello-female',
        englishPrompt: 'Hello / Peace be upon you',
        contextTag: 'Speaking to a WOMAN',
        helpTip: 'Say how you greet a woman or girl.',
      },
      {
        id: 'greet-hello-group',
        englishPrompt: 'Hello / Peace be upon you',
        contextTag: 'Speaking to a GROUP',
        helpTip: 'Say how you greet two or more people arriving.',
      },
      {
        id: 'greet-how-are-you-male',
        englishPrompt: 'How are you?',
        contextTag: 'Asking a MAN',
      },
      {
        id: 'greet-how-are-you-female',
        englishPrompt: 'How are you?',
        contextTag: 'Asking a WOMAN',
      },
      {
        id: 'greet-im-good',
        englishPrompt: 'I am good, thank God',
        contextTag: 'Replying to someone asking how you are',
      },
      {
        id: 'greet-welcome',
        englishPrompt: 'Welcome to our home!',
        contextTag: 'Welcoming guests at your door',
      },
      {
        id: 'greet-morning',
        englishPrompt: 'Good morning',
        contextTag: 'Greeting in the morning',
      },
      {
        id: 'greet-evening',
        englishPrompt: 'Good evening',
        contextTag: 'Greeting in the evening',
      },
      {
        id: 'greet-goodbye',
        englishPrompt: 'Goodbye / Stay in peace',
        contextTag: 'Saying farewell when leaving',
      },
    ],
  },
  {
    id: 'pack-family',
    number: 2,
    title: 'Family & Loved Ones',
    subtitle: 'Baba, Yima, siblings, and family blessings',
    emoji: '👨‍👩‍👧‍👦',
    prompts: [
      {
        id: 'fam-father-mother',
        englishPrompt: 'Father and Mother',
        helpTip: 'Say the words you use at home for dad and mom.',
      },
      {
        id: 'fam-brother-sister',
        englishPrompt: 'Brother and Sister',
      },
      {
        id: 'fam-grandparents',
        englishPrompt: 'Grandfather and Grandmother',
        helpTip: 'The terms you use for your grandparents.',
      },
      {
        id: 'fam-son-daughter',
        englishPrompt: 'Son and Daughter',
      },
      {
        id: 'fam-children-playing',
        englishPrompt: 'The children are playing outside',
      },
      {
        id: 'fam-how-is-family',
        englishPrompt: 'How is your family doing?',
        contextTag: 'Asking a friend about their household',
      },
      {
        id: 'fam-love-you-male',
        englishPrompt: 'I love you very much',
        contextTag: 'Speaking to a MAN or son',
      },
      {
        id: 'fam-love-you-female',
        englishPrompt: 'I love you very much',
        contextTag: 'Speaking to a WOMAN or daughter',
      },
      {
        id: 'fam-missed-you',
        englishPrompt: 'I missed you so much!',
      },
      {
        id: 'fam-god-protect',
        englishPrompt: 'May God protect you and grant you long life',
        contextTag: 'Family blessing to a loved one',
      },
    ],
  },
  {
    id: 'pack-hospitality',
    number: 3,
    title: 'Food, Tea & Hospitality',
    subtitle: 'Table talk, kitchen requests, and blessing the cook',
    emoji: '🫖',
    prompts: [
      {
        id: 'food-water-please',
        englishPrompt: 'Please give me a glass of water',
        contextTag: 'Polite request at the table',
      },
      {
        id: 'food-bread-meat',
        englishPrompt: 'Bread, meat, and rice',
      },
      {
        id: 'food-tea-coffee',
        englishPrompt: 'Would you like a cup of tea or coffee?',
        contextTag: 'Offering a hot drink to a guest',
      },
      {
        id: 'food-bless-hands',
        englishPrompt: 'Bless your hands, the food is very delicious!',
        contextTag: 'Complimenting the person who cooked the meal',
        helpTip: 'The traditional compliment elders say after eating.',
      },
      {
        id: 'food-eat-more',
        englishPrompt: 'Eat and drink, make yourself at home!',
        contextTag: 'Insisting a guest eat more',
      },
      {
        id: 'food-hungry',
        englishPrompt: 'I am very hungry, what is there to eat?',
      },
      {
        id: 'food-thirsty',
        englishPrompt: 'I am very thirsty',
      },
      {
        id: 'food-thank-you-male',
        englishPrompt: 'Thank you very much',
        contextTag: 'Thanking a MAN',
      },
      {
        id: 'food-thank-you-female',
        englishPrompt: 'Thank you very much',
        contextTag: 'Thanking a WOMAN',
      },
      {
        id: 'food-sit-down',
        englishPrompt: 'Come sit down with us and rest',
        contextTag: 'Welcoming someone to sit',
      },
    ],
  },
  {
    id: 'pack-everyday',
    number: 4,
    title: 'Everyday Essentials & Time',
    subtitle: 'Numbers, weather, days of the week, and daily routine',
    emoji: '⏰',
    prompts: [
      {
        id: 'day-count-1-5',
        englishPrompt: 'One, two, three, four, five',
        helpTip: 'Count from 1 to 5 naturally in your dialect.',
      },
      {
        id: 'day-count-6-10',
        englishPrompt: 'Six, seven, eight, nine, ten',
        helpTip: 'Count from 6 to 10.',
      },
      {
        id: 'day-yes-no',
        englishPrompt: 'Yes / No',
      },
      {
        id: 'day-what-time',
        englishPrompt: 'What time is it right now?',
      },
      {
        id: 'day-today-sunday',
        englishPrompt: 'Today is Sunday, we are going to church',
      },
      {
        id: 'day-morning-sun',
        englishPrompt: 'The sun is shining and it is hot today',
      },
      {
        id: 'day-winter-cold',
        englishPrompt: 'It is very cold in winter',
      },
      {
        id: 'day-open-door',
        englishPrompt: 'Open the door, someone is outside',
      },
      {
        id: 'day-early-wake',
        englishPrompt: 'Tomorrow morning I will wake up early',
      },
      {
        id: 'day-goodnight',
        englishPrompt: 'Good night, sleep peacefully until morning',
      },
    ],
  },
  {
    id: 'pack-conversations',
    number: 5,
    title: 'Natural Conversations',
    subtitle: 'Where are you from, work, questions, and feelings',
    emoji: '💬',
    prompts: [
      {
        id: 'conv-name-male',
        englishPrompt: 'What is your name?',
        contextTag: 'Asking a MAN',
      },
      {
        id: 'conv-name-female',
        englishPrompt: 'What is your name?',
        contextTag: 'Asking a WOMAN',
      },
      {
        id: 'conv-where-from',
        englishPrompt: 'Which village or town are you from?',
      },
      {
        id: 'conv-speak-sureth',
        englishPrompt: 'Do you speak Chaldean (Sureth)?',
      },
      {
        id: 'conv-speak-slowly',
        englishPrompt: 'Please speak slowly, I am learning',
      },
      {
        id: 'conv-i-understand',
        englishPrompt: 'I understand what you are saying',
      },
      {
        id: 'conv-i-dont-understand',
        englishPrompt: 'I did not understand, please say it again',
      },
      {
        id: 'conv-where-going',
        englishPrompt: 'Where are you going right now?',
      },
      {
        id: 'conv-very-happy',
        englishPrompt: 'I am so happy to see you today!',
      },
      {
        id: 'conv-congratulations',
        englishPrompt: 'Congratulations / May it be blessed!',
        contextTag: 'Celebrating a wedding, birth, or good news',
      },
    ],
  },
  {
    id: 'pack-idioms',
    number: 6,
    title: 'Old Sayings & Proverbs',
    subtitle: 'Mathle (ܡܬܠܐ), village idioms, and figures of speech',
    emoji: '📜',
    prompts: [
      {
        id: 'idiom-guest-blessing',
        englishPrompt: 'Share a saying about guests, welcoming visitors, or sharing bread & salt',
        helpTip: 'Say the proverb in Sureth first, then explain what elders meant by it.',
      },
      {
        id: 'idiom-patience-work',
        englishPrompt: 'Share an old proverb about patience, hard work, or not rushing',
        helpTip: 'A classic saying your parents or grandparents used to repeat.',
      },
      {
        id: 'idiom-funny-stubborn',
        englishPrompt: 'Share a funny expression elders say when someone is stubborn or talks too much',
        helpTip: 'Playful teasing sayings that don’t translate word-for-word into English!',
      },
      {
        id: 'idiom-bread-animals',
        englishPrompt: 'Share any saying that mentions animals (wolf, donkey, fox) or bread/onions/honey',
        helpTip: 'Village metaphors give the AI authentic native character.',
      },
      {
        id: 'idiom-family-kids',
        englishPrompt: 'Share a traditional saying or blessing about raising children and family unity',
      },
      {
        id: 'idiom-god-faith',
        englishPrompt: 'Share an everyday saying about trusting God in difficult times',
      },
      {
        id: 'idiom-village-story',
        englishPrompt: 'Tell a 20–40 second memory of growing up back home',
        helpTip: 'The streets, family gatherings, summer nights on the roof, or church bells.',
      },
      {
        id: 'idiom-holiday-tradition',
        englishPrompt: 'Describe in Sureth how your family celebrated Easter (Eda Raba) or a wedding',
      },
      {
        id: 'idiom-cooking-memory',
        englishPrompt: 'Describe in Sureth how to prepare your favorite traditional dish or fresh bread',
      },
      {
        id: 'idiom-favorite-saying',
        englishPrompt: 'Share your favorite old Chaldean saying that you want your grandchildren to remember',
        helpTip: 'Say the words in Sureth and what they mean to you.',
      },
    ],
  },
];
