export interface TrainingPrompt {
  id: string;
  sureth: string;
  english: string;
  phonetic: string;
  script: string;
  focus: string;
}

export interface IdiomPrompt {
  id: string;
  kind: 'idiom' | 'story';
  title: string;
  promptQuestion: string;
  hintSureth?: string;
  hintMeaning?: string;
}

/**
 * 40+ phonetically rich everyday spoken Chaldean (Sureth) sentences designed
 * for training a custom F5-TTS voice model. Covers every Chaldean consonant,
 * vowel length, masculine/feminine ending, and natural household cadence.
 */
export const surethTrainingPrompts: TrainingPrompt[] = [
  {
    id: 'train-001',
    sureth: 'Shlamalokh, dakhiwit? Bshina w-shlama l-bethan.',
    english: 'Hello (to a man), how are you? Welcome in peace to our home.',
    phonetic: 'Shla · ma · lokh, da · khi · wit? B-shi · na w-shla · ma l-be · than.',
    script: 'ܫܠܡܐ ܠܘܟ ܕܐܟ݂ܝ ܘܬ ܒܫܝܢܐ ܘܫܠܡܐ ܠܒܝܬܢ',
    focus: 'Greeting (to a man)',
  },
  {
    id: 'train-002',
    sureth: 'Shlamalakh, dakhiwat? Spay iwan, tawdi l-Alaha.',
    english: 'Hello (to a woman), how are you? I am good, thank God.',
    phonetic: 'Shla · ma · lakh, da · khi · wat? Spay i · wan, taw · di l-A · la · ha.',
    script: 'ܫܠܡܐ ܠܟ ܕܐܟ݂ܝ ܘܬܝ ܣܦܝ ܝܘܢ ܬܘܕܝ ܠܐܠܗܐ',
    focus: 'Greeting (to a woman)',
  },
  {
    id: 'train-003',
    sureth: 'Brikh sipra! Shimsha raba shapirta ila idyo.',
    english: 'Good morning! The sun is very beautiful today.',
    phonetic: 'Brikh sip · ra! Shim · sha ra · ba sha · pir · ta i · la id · yo.',
    script: 'ܒܪܝܟ ܨܦܪܐ ܫܡܫܐ ܪܒܐ ܫܦܝܪܬܐ ܝܠܗ ܐܕܝܘܡ',
    focus: 'Morning & Weather',
  },
  {
    id: 'train-004',
    sureth: 'B-ayit kha istikan d-chai aw qahwa?',
    english: 'Would you like a glass of tea or coffee?',
    phonetic: 'B-a · yit kha is · ti · kan d-chai aw qah · wa?',
    script: 'ܒܥܝܬ ܚܕ ܐܣܬܟܢ ܕܟܐܝ ܐܘ ܩܗܘܐ',
    focus: 'Hospitality',
  },
  {
    id: 'train-005',
    sureth: 'Basime idathakh, khwara raba basima ileh!',
    english: 'Bless your hands, the food is very delicious!',
    phonetic: 'Ba · si · me i · da · thakh, khwa · ra ra · ba ba · si · ma i · leh!',
    script: 'ܒܣܝܡܐ ܐܝܕܬܟ ܡܐܟܠܐ ܪܒܐ ܒܣܝܡܐ ܝܠܗ',
    focus: 'Dinner Table',
  },
  {
    id: 'train-006',
    sureth: 'Baba w-Yima, akhona w-khatha, kullokhon bshina.',
    english: 'Father and Mother, brother and sister, welcome to all of you.',
    phonetic: 'Ba · ba w-Yi · ma, a · kho · na w-kha · tha, kul · lo · khon b-shi · na.',
    script: 'ܒܒܐ ܘܝܡܐ ܐܚܘܢܐ ܘܚܬܐ ܟܠܘܟܘܢ ܒܫܝܢܐ',
    focus: 'Family',
  },
  {
    id: 'train-007',
    sureth: 'Sawa w-Sawtha k-mahki Sureth raba spay.',
    english: 'Grandfather and Grandmother speak Sureth very well.',
    phonetic: 'Sa · wa w-Saw · tha k-mah · ki Su · reth ra · ba spay.',
    script: 'ܣܒܐ ܘܣܒܬܐ ܟܡܚܟܝ ܣܘܪܝܬ ܪܒܐ ܣܦܝ',
    focus: 'Elders & Language',
  },
  {
    id: 'train-008',
    sureth: 'Kha, tre, tlatha, arba, khamsha, ishta, shwa, tmanya, tisha, asar.',
    english: 'One, two, three, four, five, six, seven, eight, nine, ten.',
    phonetic: 'Kha, tre, tla · tha, ar · ba, kham · sha, ish · ta, shwa, tman · ya, ti · sha, a · sar.',
    script: 'ܚܕ ܬܪܝܢ ܬܠܬܐ ܐܪܒܥܐ ܚܡܫܐ ܐܫܬܐ ܫܒܥܐ ܬܡܢܝܐ ܬܫܥܐ ܥܣܪܐ',
    focus: 'Counting 1–10',
  },
  {
    id: 'train-009',
    sureth: 'Ana k-yalpin Sureth metul d-k-bayin lishaneh d-awahan.',
    english: 'I am learning Sureth because I love the language of our ancestors.',
    phonetic: 'A · na k-yal · pin Su · reth me · tul d-k-ba · yin li · sha · neh d-a · wa · han.',
    script: 'ܐܢܐ ܟܝܠܦܢ ܣܘܪܝܬ ܡܛܘܠ ܕܟܒܥܝܢ ܠܫܢܐ ܕܐܒܗܢ',
    focus: 'Heritage',
  },
  {
    id: 'train-010',
    sureth: 'Alaha mnatirukh w-yawi-lokh khaye yarikhe.',
    english: 'May God protect you and grant you a long life.',
    phonetic: 'A · la · ha m-na · ti · rukh w-ya · wi-lokh kha · ye ya · ri · khe.',
    script: 'ܐܠܗܐ ܡܢܛܪܘܟ ܘܝܗܒܠܘܟ ܚܝܐ ܝܪܝܟܐ',
    focus: 'Blessing',
  },
  {
    id: 'train-011',
    sureth: 'Hali mya qarta w-lakhma khatha, min d-yokh.',
    english: 'Give me cold water and fresh bread, please.',
    phonetic: 'Ha · li m-ya qar · ta w-lakh · ma kha · tha, min d-yokh.',
    script: 'ܗܒܠܝ ܡܝܐ ܩܪܝܪܬܐ ܘܠܚܡܐ ܚܕܬܐ ܡܢ ܕܝܘܟ',
    focus: 'At the Table',
  },
  {
    id: 'train-012',
    sureth: 'B-ramsha k-jamikh kullokhon gaw betha d-sawa.',
    english: 'In the evening we all gather inside grandfather’s house.',
    phonetic: 'B-ram · sha k-ja · mikh kul · lo · khon gaw be · tha d-sa · wa.',
    script: 'ܒܪܡܫܐ ܟܓܡܥܝܟ ܟܠܘܟܘܢ ܓܘ ܒܝܬܐ ܕܣܒܐ',
    focus: 'Family Gathering',
  },
  {
    id: 'train-013',
    sureth: 'Nahra d-Diglat w-ture d-Nineveh raba shapire ina.',
    english: 'The Tigris river and the mountains of Nineveh are very beautiful.',
    phonetic: 'Nah · ra d-Dig · lat w-tu · re d-Ni · ne · veh ra · ba sha · pi · re i · na.',
    script: 'ܢܗܪܐ ܕܕܩܠܬ ܘܛܘܪܐ ܕܢܝܢܘܐ ܪܒܐ ܫܦܝܪܐ ܝܢܐ',
    focus: 'Homeland',
  },
  {
    id: 'train-014',
    sureth: 'Brikh ramsha! Dakhi ina nashwatha w-yale?',
    english: 'Good evening! How are the relatives and the children?',
    phonetic: 'Brikh ram · sha! Da · khi i · na nash · wa · tha w-ya · le?',
    script: 'ܒܪܝܟ ܪܡܫܐ ܕܐܟ݂ܝ ܝܢܐ ܢܫܘܬܐ ܘܝܠܐ',
    focus: 'Evening Check-in',
  },
  {
    id: 'train-015',
    sureth: 'Smoqa, khawra, yaruka, spera, khwara w-ukma.',
    english: 'Red, blue, green, yellow, white, and black.',
    phonetic: 'Smo · qa, khaw · ra, ya · ru · ka, spe · ra, khwa · ra w-uk · ma.',
    script: 'ܣܡܘܩܐ ܟܘܪܐ ܝܪܘܩܐ ܣܦܝܪܐ ܚܘܪܐ ܘܐܘܟܡܐ',
    focus: 'Colors',
  },
  {
    id: 'train-016',
    sureth: 'Mahki b-nikha, min d-yakh—ana k-pahmin kull mindi.',
    english: 'Speak slowly, please—I understand everything.',
    phonetic: 'Mah · ki b-ni · kha, min d-yakh—a · na k-pah · min kull min · di.',
    script: 'ܡܚܟܝ ܒܢܝܚܐ ܡܢ ܕܝܟ ܐܢܐ ܟܦܗܡܢ ܟܠ ܡܢܕܝ',
    focus: 'Conversation',
  },
  {
    id: 'train-017',
    sureth: 'K-bayinokh raba, posh b-shlama w-Alaha amokh.',
    english: 'I love you very much, stay in peace and God be with you.',
    phonetic: 'K-ba · yi · nokh ra · ba, posh b-shla · ma w-A · la · ha a · mokh.',
    script: 'ܟܒܥܝܢܘܟ ܪܒܐ ܦܘܫ ܒܫܠܡܐ ܘܐܠܗܐ ܥܡܘܟ',
    focus: 'Farewell',
  },
  {
    id: 'train-018',
    sureth: 'Lelyokh brikha, ghanokh b-shina hata sipra.',
    english: 'Good night, sleep peacefully until morning.',
    phonetic: 'Lel · yokh bri · kha, gha · nokh b-shi · na ha · ta sip · ra.',
    script: 'ܠܠܝܘܟ ܒܪܝܟܐ ܓܢܘܟ ܒܫܝܢܐ ܗܬܐ ܨܦܪܐ',
    focus: 'Bedtime',
  },
  {
    id: 'train-019',
    sureth: 'Ikhul w-shti, betha bethokh ileh!',
    english: 'Eat and drink, our home is your home!',
    phonetic: 'I · khul w-shti, be · tha be · thokh i · leh!',
    script: 'ܐܟܘܠ ܘܫܬܝ ܒܝܬܐ ܒܝܬܘܟ ܝܠܗ',
    focus: 'Chaldean Hospitality',
  },
  {
    id: 'train-020',
    sureth: 'Taw l-akha, tiw amman w-mahkikh kha khabra.',
    english: 'Come over here, sit with us and let us have a chat.',
    phonetic: 'Taw l-a · kha, tiw am · man w-mah · kikh kha khab · ra.',
    script: 'ܬܐ ܠܐܟܐ ܬܝܒ ܥܡܢ ܘܡܚܟܝܟ ܚܕ ܚܒܪܐ',
    focus: 'Inviting Guests',
  },
  {
    id: 'train-021',
    sureth: 'Idyo yoma d-Khushaba ileh, k-azikh l-ita.',
    english: 'Today is Sunday, we are going to church.',
    phonetic: 'Id · yo yo · ma d-Khu · sha · ba i · leh, k-a · zikh l-i · ta.',
    script: 'ܐܕܝܘܡ ܝܘܡܐ ܕܚܕܒܫܒܐ ܝܠܗ ܟܐܙܝܟ ܠܥܕܬܐ',
    focus: 'Days & Community',
  },
  {
    id: 'train-022',
    sureth: 'Yima bishla rizza, bisra w-masta l-kull betha.',
    english: 'Mom cooked rice, meat, and yogurt for the whole house.',
    phonetic: 'Yi · ma bish · la riz · za, bis · ra w-mas · ta l-kull be · tha.',
    script: 'ܝܡܐ ܒܫܠܐ ܪܙܐ ܒܣܪܐ ܘܡܣܬܐ ܠܟܠ ܒܝܬܐ',
    focus: 'Cooking',
  },
  {
    id: 'train-023',
    sureth: 'Kpina iwin raba! Ma ithan l-ikhala?',
    english: 'I am very hungry! What is there to eat?',
    phonetic: 'Kpi · na i · win ra · ba! Ma i · than l-i · kha · la?',
    script: 'ܟܦܝܢܐ ܝܘܢ ܪܒܐ ܡܐ ܐܝܬ ܠܡܐܟܠܐ',
    focus: 'Everyday Question',
  },
  {
    id: 'train-024',
    sureth: 'Sahya iwin, mali li kha kasa d-mya.',
    english: 'I am thirsty, fill me a cup of water.',
    phonetic: 'Sah · ya i · win, ma · li li kha ka · sa d-m-ya.',
    script: 'ܨܗܝܐ ܝܘܢ ܡܠܝ ܠܝ ܚܕ ܟܣܐ ܕܡܝܐ',
    focus: 'Thirst & Water',
  },
  {
    id: 'train-025',
    sureth: 'Sahra w-kawkwe k-bahri b-shmaya b-lelya.',
    english: 'The moon and stars shine in the sky at night.',
    phonetic: 'Sah · ra w-kawk · we k-bah · ri b-shma · ya b-lel · ya.',
    script: 'ܣܗܪܐ ܘܟܘܟܒܐ ܟܒܗܪܝ ܒܫܡܝܐ ܒܠܠܝܐ',
    focus: 'Nature & Night',
  },
  {
    id: 'train-026',
    sureth: 'Qarta ila b-sitwa, w-khamima ila b-qayta.',
    english: 'It is cold in winter, and it is hot in summer.',
    phonetic: 'Qar · ta i · la b-sit · wa, w-kha · mi · ma i · la b-qay · ta.',
    script: 'ܩܪܝܪܬܐ ܝܠܗ ܒܣܬܘܐ ܘܚܡܝܡܐ ܝܠܗ ܒܩܝܛܐ',
    focus: 'Seasons',
  },
  {
    id: 'train-027',
    sureth: 'Aykha izilokh itmal? Izili l-shuqa am baba.',
    english: 'Where did you go yesterday? I went to the market with dad.',
    phonetic: 'Ay · kha i · zi · lokh it · mal? I · zi · li l-shu · qa am ba · ba.',
    script: 'ܐܝܟܐ ܐܙܠܘܟ ܐܬܡܠ ܐܙܠܝ ܠܫܘܩܐ ܥܡ ܒܒܐ',
    focus: 'Past Tense',
  },
  {
    id: 'train-028',
    sureth: 'Qamtha k-aymin jalde w-k-shatin qahwa.',
    english: 'Tomorrow I wake up early and drink coffee.',
    phonetic: 'Qam · tha k-ay · min jal · de w-k-sha · tin qah · wa.',
    script: 'ܩܕܡܬܐ ܟܩܝܡܢ ܓܠܕܐ ܘܟܫܬܢ ܩܗܘܐ',
    focus: 'Daily Routine',
  },
  {
    id: 'train-029',
    sureth: 'Yale zore k-tali b-gana qam tara.',
    english: 'The little children are playing in the garden in front of the door.',
    phonetic: 'Ya · le zo · re k-ta · li b-ga · na qam ta · ra.',
    script: 'ܝܠܐ ܙܥܘܪܐ ܟܛܥܠܝ ܒܓܢܬܐ ܩܕܡ ܬܪܥܐ',
    focus: 'Children & Home',
  },
  {
    id: 'train-030',
    sureth: 'K-bayin d-yali nashwathi kullon b-khadutha w-shlama.',
    english: 'I wish for all my family to live in joy and peace.',
    phonetic: 'K-ba · yin d-ya · li nash · wa · thi kul · lon b-kha · du · tha w-shla · ma.',
    script: 'ܟܒܥܝܢ ܕܚܝܝ ܢܫܘܬܝ ܟܠܗܘܢ ܒܚܕܘܬܐ ܘܫܠܡܐ',
    focus: 'Heartfelt Wish',
  },
  {
    id: 'train-031',
    sureth: 'Pthokh tara, atha arkhay l-bethan!',
    english: 'Open the door, guests have arrived at our house!',
    phonetic: 'P-thokh ta · ra, a · tha ar · khay l-be · than!',
    script: 'ܦܬܘܚ ܬܪܥܐ ܐܬܘ ܐܪܚܐ ܠܒܝܬܢ',
    focus: 'Imperative + Guests',
  },
  {
    id: 'train-032',
    sureth: 'Kama shahate ila hasa? Hasa shwa d-ramsha ila.',
    english: 'What time is it right now? Right now it is seven in the evening.',
    phonetic: 'Ka · ma sha · ha · te i · la ha · sa? Ha · sa shwa d-ram · sha i · la.',
    script: 'ܟܡܐ ܫܥܬܐ ܝܠܗ ܗܣܐ ܗܣܐ ܫܒܥܐ ܕܪܡܫܐ ܝܠܗ',
    focus: 'Telling Time',
  },
  {
    id: 'train-033',
    sureth: 'Khriq li illokh raba, b-shlama thelokh!',
    english: 'I missed you so much, welcome back safely!',
    phonetic: 'Khriq li il · lokh ra · ba, b-shla · ma the · lokh!',
    script: 'ܚܪܝܩ ܠܝ ܥܠܘܟ ܪܒܐ ܒܫܠܡܐ ܐܬܝܠܘܟ',
    focus: 'Reunion & Emotion',
  },
  {
    id: 'train-034',
    sureth: 'Alaha yawi khayla w-saghutha l-kullokhon.',
    english: 'May God give strength and good health to all of you.',
    phonetic: 'A · la · ha ya · wi khay · la w-sa · ghu · tha l-kul · lo · khon.',
    script: 'ܐܠܗܐ ܝܗܒ ܚܝܠܐ ܘܚܘܠܡܢܐ ܠܟܠܘܟܘܢ',
    focus: 'Health Blessing',
  },
  {
    id: 'train-035',
    sureth: 'Edokhon brikha! Shata khatha brikhta l-kullokhon.',
    english: 'Blessed holiday! Happy New Year to all of you.',
    phonetic: 'E · do · khon bri · kha! Sha · ta kha · tha brikh · ta l-kul · lo · khon.',
    script: 'ܥܐܕܘܟܘܢ ܒܪܝܟܐ ܫܢܬܐ ܚܕܬܐ ܒܪܝܟܬܐ ܠܟܠܘܟܘܢ',
    focus: 'Holidays & Celebrations',
  },
];

/**
 * Prompts specifically crafted to capture Dad's & Mom's old Chaldean sayings,
 * idioms (Mathle / ܡܬܠܐ), figures of speech, and living village memories.
 */
export const idiomAndHeritagePrompts: IdiomPrompt[] = [
  {
    id: 'idiom-hospitality',
    kind: 'idiom',
    title: 'Hospitality & Guests Saying',
    promptQuestion:
      'What old Chaldean saying do elders use when welcoming guests, offering food, or insisting someone eat more?',
    hintSureth: 'e.g., sayings about bread & salt (lakhma w-melkha) or a guest being a blessing from God',
    hintMeaning: 'Say it in Sureth first, then explain what it means in your own words!',
  },
  {
    id: 'idiom-patience',
    kind: 'idiom',
    title: 'Patience, Hard Work & Wisdom',
    promptQuestion:
      'What proverb does your family say about being patient, working hard, or not rushing into trouble?',
    hintSureth: 'Any classic mathla (proverb) your parents or grandparents used to repeat',
    hintMeaning: 'Even if it does not translate literally into English—those are the best ones!',
  },
  {
    id: 'idiom-funny',
    kind: 'idiom',
    title: 'Funny Saying or Teasing Expression',
    promptQuestion:
      'What funny Sureth figure of speech or playful teasing phrase do people say when someone is stubborn, dramatic, or talks too much?',
    hintMeaning: 'Share the Sureth expression AND the funny situation when you use it.',
  },
  {
    id: 'idiom-family',
    kind: 'idiom',
    title: 'Family, Parents & Respect',
    promptQuestion:
      'What old saying or blessing do elders say about honoring Baba & Yima, raising kids, or sticking together as family?',
    hintMeaning: 'Say the blessing or proverb naturally in your village dialect.',
  },
  {
    id: 'idiom-luck-god',
    kind: 'idiom',
    title: 'Faith, Luck & Protection',
    promptQuestion:
      'What everyday Sureth sayings mention God (Alaha), protecting loved ones from bad luck, or thanking God in tough times?',
    hintSureth: 'e.g., Alaha raba ileh, Alaha mnatirukh, or village sayings of trust',
  },
  {
    id: 'idiom-food-bread',
    kind: 'idiom',
    title: 'Sayings About Food, Bread & Animals',
    promptQuestion:
      'Do you remember any old sayings using animals (wolf, fox, donkey, rooster) or food (bread, onion, salt, honey)?',
    hintMeaning: 'Old village metaphors are pure gold for preserving authentic Sureth!',
  },
  {
    id: 'story-village',
    kind: 'story',
    title: 'Memories of Your Village / Hometown',
    promptQuestion:
      'Speak freely in Sureth for 15–60 seconds about growing up in your village or city—the streets, neighbors, church bells, or summer nights on the roof.',
    hintMeaning: 'Natural storytelling gives the AI model authentic Chaldean flow and rhythm!',
  },
  {
    id: 'story-holidays',
    kind: 'story',
    title: 'Easter, Christmas & Wedding Traditions',
    promptQuestion:
      'Describe in Sureth how your family celebrated Easter (Eda Raba), Christmas, or a big Chaldean wedding back home.',
    hintMeaning: 'Take your time—speak just like you are telling your grandchildren.',
  },
  {
    id: 'story-cooking',
    kind: 'story',
    title: 'Traditional Chaldean Food & Kitchen',
    promptQuestion:
      'Tell us in Sureth how your family makes a favorite dish—like kubba, dolma/yapragh, pacha, klecha, fresh bread (lakhma), or cardamom tea.',
    hintMeaning: 'Great for capturing authentic everyday household verbs and nouns.',
  },
];
