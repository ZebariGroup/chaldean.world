import type { DictionaryWord } from "../types";

export type DictionaryEntry = DictionaryWord;

export const dictionaryData: DictionaryWord[] = [
  {
    "id": "shlama-greeting",
    "word": "Shlama",
    "translation": "Hello / Peace",
    "phonetic": "Shla-ma",
    "script": "ܫܠܡܐ",
    "category": "greeting",
    "culturalNote": "The timeless Aramaic greeting meaning both peace and hello—used across generations at every gathering."
  },
  {
    "id": "shlamalokh-greeting",
    "word": "Shlamalokh",
    "translation": "Hello (to a male)",
    "phonetic": "Shla-ma-lokh",
    "script": "ܫܠܡܐ ܠܘܟ",
    "category": "greeting",
    "gender": "to-male",
    "culturalNote": "Literally \"peace upon you\" when speaking to a man or boy. The -okh ending marks masculine singular \"your\"."
  },
  {
    "id": "shlamalakh-greeting",
    "word": "Shlamalakh",
    "translation": "Hello (to a female)",
    "phonetic": "Shla-ma-lakh",
    "script": "ܫܠܡܐ ܠܟ",
    "category": "greeting",
    "gender": "to-female",
    "culturalNote": "Literally \"peace upon you\" when speaking to a woman or girl. The -akh ending marks feminine singular \"your\"."
  },
  {
    "id": "bshina-greeting",
    "word": "Bshina",
    "translation": "Welcome",
    "phonetic": "B-shi-na",
    "script": "ܒܫܝܢܐ",
    "category": "greeting",
    "culturalNote": "Warm welcome—often replied with \"B-shina w-shlama\" (in peace and welcome) when guests enter a Chaldean home."
  },
  {
    "id": "dakhiwit-greeting",
    "word": "Dakhiwit",
    "translation": "How are you?",
    "phonetic": "Da-khi-wit",
    "script": "ܕܐܟ݂ܝ ܘܬ",
    "category": "greeting",
    "culturalNote": "Everyday \"How are you?\" when speaking to a male. To a female, say Dakhiwat; to a group, Dakhiwiton."
  },
  {
    "id": "aykha-question",
    "word": "Aykha",
    "translation": "Where",
    "phonetic": "Ay-kha",
    "script": "ܐܝܟܐ",
    "category": "question"
  },
  {
    "id": "mana-question",
    "word": "Mana",
    "translation": "What",
    "phonetic": "Ma-na",
    "script": "ܡܢܐ",
    "category": "question"
  },
  {
    "id": "mana-who",
    "word": "Mana",
    "translation": "Who",
    "phonetic": "Ma-na",
    "script": "ܡܢܐ",
    "category": "question"
  },
  {
    "id": "aymat-question",
    "word": "Aymat",
    "translation": "When",
    "phonetic": "Ay-mat",
    "script": "ܐܝܡܬ",
    "category": "question"
  },
  {
    "id": "lamana-question",
    "word": "Lamana",
    "translation": "Why",
    "phonetic": "La-ma-na",
    "script": "ܠܡܢܐ",
    "category": "question"
  },
  {
    "id": "aykana-question",
    "word": "Aykana",
    "translation": "How",
    "phonetic": "Ay-ka-na",
    "script": "ܐܝܟܢܐ",
    "category": "question"
  },
  {
    "id": "kama-question",
    "word": "Kama",
    "translation": "How many/How much",
    "phonetic": "Ka-ma",
    "script": "ܟܡܐ",
    "category": "question"
  },
  {
    "id": "ayna-question",
    "word": "Ayna",
    "translation": "Which",
    "phonetic": "Ay-na",
    "script": "ܐܝܢܐ",
    "category": "question"
  },
  {
    "id": "b-preposition",
    "word": "B-",
    "translation": "In/At/With",
    "phonetic": "B-",
    "script": "ܒ",
    "category": "preposition"
  },
  {
    "id": "min-preposition",
    "word": "Min",
    "translation": "From",
    "phonetic": "Min",
    "script": "ܡܢ",
    "category": "preposition"
  },
  {
    "id": "l-preposition",
    "word": "L-",
    "translation": "To/For",
    "phonetic": "L-",
    "script": "ܠ",
    "category": "preposition"
  },
  {
    "id": "al-preposition",
    "word": "Al",
    "translation": "On/Upon",
    "phonetic": "Al",
    "script": "ܥܠ",
    "category": "preposition"
  },
  {
    "id": "takh-preposition",
    "word": "Takh",
    "translation": "Under/Below",
    "phonetic": "Takh",
    "script": "ܬܚܬ",
    "category": "preposition"
  },
  {
    "id": "bathar-preposition",
    "word": "Bathar",
    "translation": "After/Behind",
    "phonetic": "Ba-thar",
    "script": "ܒܬܪ",
    "category": "preposition"
  },
  {
    "id": "qam-preposition",
    "word": "Qam",
    "translation": "Before/In front of",
    "phonetic": "Qam",
    "script": "ܩܕܡ",
    "category": "preposition"
  },
  {
    "id": "gaw-preposition",
    "word": "Gaw",
    "translation": "Inside",
    "phonetic": "Gaw",
    "script": "ܓܘ",
    "category": "preposition"
  },
  {
    "id": "bar-preposition",
    "word": "Bar",
    "translation": "Outside",
    "phonetic": "Bar",
    "script": "ܒܪ",
    "category": "preposition"
  },
  {
    "id": "gaw-between",
    "word": "Gaw",
    "translation": "Between/Among",
    "phonetic": "Gaw",
    "script": "ܒܝܢ",
    "category": "preposition"
  },
  {
    "id": "am-preposition",
    "word": "Am",
    "translation": "With",
    "phonetic": "Am",
    "script": "ܥܡ",
    "category": "preposition"
  },
  {
    "id": "dil-preposition",
    "word": "Dil",
    "translation": "Of/Belonging to",
    "phonetic": "Dil",
    "script": "ܕܝܠ",
    "category": "preposition"
  },
  {
    "id": "w-conjunction",
    "word": "W-",
    "translation": "And",
    "phonetic": "W-",
    "script": "ܘ",
    "category": "conjunction"
  },
  {
    "id": "amma-conjunction",
    "word": "Amma",
    "translation": "But",
    "phonetic": "Am-ma",
    "script": "ܐܡܡܐ",
    "category": "conjunction"
  },
  {
    "id": "aw-conjunction",
    "word": "Aw",
    "translation": "Or",
    "phonetic": "Aw",
    "script": "ܐܘ",
    "category": "conjunction"
  },
  {
    "id": "metul-d-conjunction",
    "word": "Metul d-",
    "translation": "Because",
    "phonetic": "Me-tul d-",
    "script": "ܡܛܘܠ ܕ",
    "category": "conjunction"
  },
  {
    "id": "kad-conjunction",
    "word": "Kad",
    "translation": "When/As",
    "phonetic": "Kad",
    "script": "ܟܕ",
    "category": "conjunction"
  },
  {
    "id": "idan-conjunction",
    "word": "Idan",
    "translation": "If",
    "phonetic": "I-dan",
    "script": "ܐܝܕܢ",
    "category": "conjunction"
  },
  {
    "id": "basima-phrase",
    "word": "Basima",
    "translation": "Thank you (to a male) / Good (masc)",
    "phonetic": "Ba-si-ma",
    "script": "ܒܣܝܡܐ",
    "category": "phrase",
    "gender": "to-male",
    "culturalNote": "Means both \"delicious/good\" and \"thank you\" when addressing a male (short for Basima raba / Alaha mbasimlokh)."
  },
  {
    "id": "basimta-phrase",
    "word": "Basimta",
    "translation": "Thank you (to a female) / Good (fem)",
    "phonetic": "Ba-sim-ta",
    "script": "ܒܣܝܡܬܐ",
    "category": "phrase",
    "gender": "to-female",
    "culturalNote": "Feminine form used when thanking a woman or describing a feminine noun as good or pleasant."
  },
  {
    "id": "min-d-yokh-phrase",
    "word": "Min d'yokh",
    "translation": "Please (lit. from your hand)",
    "phonetic": "Min d-yokh",
    "script": "ܡܢ ܕܝܘܟ",
    "category": "phrase"
  },
  {
    "id": "tawdi-phrase",
    "word": "Tawdi",
    "translation": "Thank you",
    "phonetic": "Taw-di",
    "script": "ܬܘܕܝ",
    "category": "phrase",
    "culturalNote": "Classic polite \"thank you\" understood across Eastern and Western Syriac-Aramaic communities."
  },
  {
    "id": "eo-phrase",
    "word": "Eo",
    "translation": "Yes",
    "phonetic": "Eo",
    "script": "ܐܝܢ",
    "category": "phrase"
  },
  {
    "id": "la-phrase",
    "word": "La",
    "translation": "No",
    "phonetic": "La",
    "script": "ܠܐ",
    "category": "phrase"
  },
  {
    "id": "shlama-lokh-phrase",
    "word": "Shlama lokh",
    "translation": "Goodbye (to male)",
    "phonetic": "Shla-ma lokh",
    "script": "ܫܠܡܐ ܠܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "shlama-lakh-phrase",
    "word": "Shlama lakh",
    "translation": "Goodbye (to female)",
    "phonetic": "Shla-ma lakh",
    "script": "ܫܠܡܐ ܠܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "brikh-phrase",
    "word": "Brikh",
    "translation": "Blessed",
    "phonetic": "Brikh",
    "script": "ܒܪܝܟ",
    "category": "phrase",
    "culturalNote": "Blessed—the root of many Chaldean greetings like Brikh sipra (Good morning) and Brikh ramsha (Good evening)."
  },
  {
    "id": "shlama-d-alaha-phrase",
    "word": "Shlama d'Alaha",
    "translation": "Peace of God",
    "phonetic": "Shla-ma d-A-la-ha",
    "script": "ܫܠܡܐ ܕܐܠܗܐ",
    "category": "phrase"
  },
  {
    "id": "spay-adjective",
    "word": "Spay",
    "translation": "Good",
    "phonetic": "Spay",
    "script": "ܣܦܝ",
    "category": "adjective"
  },
  {
    "id": "raba-adjective",
    "word": "Raba",
    "translation": "Much / Very",
    "phonetic": "Ra-ba",
    "script": "ܪܒܐ",
    "category": "adjective"
  },
  {
    "id": "shapira-adjective",
    "word": "Shapira",
    "translation": "Beautiful (masc)",
    "phonetic": "Sha-pi-ra",
    "script": "ܫܦܝܪܐ",
    "category": "adjective",
    "gender": "masculine"
  },
  {
    "id": "shapirta-adjective",
    "word": "Shapirta",
    "translation": "Beautiful (fem)",
    "phonetic": "Sha-pir-ta",
    "script": "ܫܦܝܪܬܐ",
    "category": "adjective",
    "gender": "feminine"
  },
  {
    "id": "raba-big",
    "word": "Raba",
    "translation": "Big",
    "phonetic": "Ra-ba",
    "script": "ܪܒܐ",
    "category": "adjective"
  },
  {
    "id": "zora-adjective",
    "word": "Zora",
    "translation": "Small",
    "phonetic": "Zo-ra",
    "script": "ܙܥܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "yarikha-adjective",
    "word": "Yarikha",
    "translation": "Long",
    "phonetic": "Ya-ri-kha",
    "script": "ܝܪܝܟ݂ܐ",
    "category": "adjective"
  },
  {
    "id": "krya-adjective",
    "word": "Krya",
    "translation": "Short",
    "phonetic": "Kry-a",
    "script": "ܟܪܝܐ",
    "category": "adjective"
  },
  {
    "id": "khatha-adjective",
    "word": "Khatha",
    "translation": "New",
    "phonetic": "Kha-tha",
    "script": "ܚܕܬܐ",
    "category": "adjective"
  },
  {
    "id": "atiqa-adjective",
    "word": "Atiqa",
    "translation": "Old",
    "phonetic": "A-ti-qa",
    "script": "ܥܬܝܩܐ",
    "category": "adjective"
  },
  {
    "id": "khidiya-adjective",
    "word": "Khidiya",
    "translation": "Happy",
    "phonetic": "Khi-di-ya",
    "script": "ܚܕܝܐ",
    "category": "adjective"
  },
  {
    "id": "kriwa-adjective",
    "word": "Kriwa",
    "translation": "Sad",
    "phonetic": "Kri-wa",
    "script": "ܟܪܝܒܐ",
    "category": "adjective"
  },
  {
    "id": "chilya-adjective",
    "word": "Chilya",
    "translation": "Tired",
    "phonetic": "Chil-ya",
    "script": "ܟܗܝܐ",
    "category": "adjective"
  },
  {
    "id": "kpina-adjective",
    "word": "Kpina",
    "translation": "Hungry",
    "phonetic": "Kpi-na",
    "script": "ܟܦܝܢܐ",
    "category": "adjective"
  },
  {
    "id": "sahya-adjective",
    "word": "Sahya",
    "translation": "Thirsty",
    "phonetic": "Sah-ya",
    "script": "ܨܗܝܐ",
    "category": "adjective"
  },
  {
    "id": "mrisha-adjective",
    "word": "Mrisha",
    "translation": "Sick",
    "phonetic": "Mri-sha",
    "script": "ܡܪܥܐ",
    "category": "adjective"
  },
  {
    "id": "hayla-adjective",
    "word": "Hayla",
    "translation": "Strong",
    "phonetic": "Hay-la",
    "script": "ܚܝܠܢܐ",
    "category": "adjective"
  },
  {
    "id": "basora-adjective",
    "word": "Basora",
    "translation": "Weak",
    "phonetic": "Ba-so-ra",
    "script": "ܒܨܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "qalula-adjective",
    "word": "Qalula",
    "translation": "Fast",
    "phonetic": "Qa-lu-la",
    "script": "ܩܠܘܠܐ",
    "category": "adjective"
  },
  {
    "id": "yaqura-adjective",
    "word": "Yaqura",
    "translation": "Heavy/Slow",
    "phonetic": "Ya-qu-ra",
    "script": "ܝܩܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "rama-adjective",
    "word": "Rama",
    "translation": "High",
    "phonetic": "Ra-ma",
    "script": "ܪܡܐ",
    "category": "adjective"
  },
  {
    "id": "kupa-adjective",
    "word": "Kupa",
    "translation": "Low",
    "phonetic": "Ku-pa",
    "script": "ܟܘܦܐ",
    "category": "adjective"
  },
  {
    "id": "smoqa-color",
    "word": "Smoqa",
    "translation": "Red",
    "phonetic": "Smo-qa",
    "script": "ܣܡܘܩܐ",
    "category": "color"
  },
  {
    "id": "khawra-color",
    "word": "Khawra",
    "translation": "Blue",
    "phonetic": "Khaw-ra",
    "script": "ܟܘܪܐ",
    "category": "color"
  },
  {
    "id": "yaruka-color",
    "word": "Yaruka",
    "translation": "Green",
    "phonetic": "Ya-ru-ka",
    "script": "ܝܪܘܩܐ",
    "category": "color"
  },
  {
    "id": "spera-color",
    "word": "Spera",
    "translation": "Yellow",
    "phonetic": "Spe-ra",
    "script": "ܣܦܝܪܐ",
    "category": "color"
  },
  {
    "id": "ukma-color",
    "word": "Ukma",
    "translation": "Black",
    "phonetic": "Uk-ma",
    "script": "ܐܘܟܡܐ",
    "category": "color"
  },
  {
    "id": "khwara-color",
    "word": "Khwara",
    "translation": "White",
    "phonetic": "Khwa-ra",
    "script": "ܚܘܪܐ",
    "category": "color"
  },
  {
    "id": "portuqala-color",
    "word": "Portuqala",
    "translation": "Orange",
    "phonetic": "Por-tu-qa-la",
    "script": "ܦܘܪܬܩܠܐ",
    "category": "color"
  },
  {
    "id": "banafsha-color",
    "word": "Banafsha",
    "translation": "Purple",
    "phonetic": "Ba-naf-sha",
    "script": "ܒܢܦܫܐ",
    "category": "color"
  },
  {
    "id": "warda-color",
    "word": "Warda",
    "translation": "Pink",
    "phonetic": "War-da",
    "script": "ܘܪܕܐ",
    "category": "color"
  },
  {
    "id": "qahwaya-color",
    "word": "Qahwaya",
    "translation": "Brown",
    "phonetic": "Qah-wa-ya",
    "script": "ܩܗܘܝܐ",
    "category": "color"
  },
  {
    "id": "rasasa-color",
    "word": "Rasasa",
    "translation": "Grey",
    "phonetic": "Ra-sa-sa",
    "script": "ܪܨܨܐ",
    "category": "color"
  },
  {
    "id": "dahba-color",
    "word": "Dahba",
    "translation": "Gold",
    "phonetic": "Dah-ba",
    "script": "ܕܗܒܐ",
    "category": "color"
  },
  {
    "id": "sipa-color",
    "word": "Sipa",
    "translation": "Silver",
    "phonetic": "Si-pa",
    "script": "ܣܐܡܐ",
    "category": "color"
  },
  {
    "id": "bahra-color",
    "word": "Bahra",
    "translation": "Light (Color)",
    "phonetic": "Bah-ra",
    "script": "ܒܗܪܐ",
    "category": "color"
  },
  {
    "id": "khekha-color",
    "word": "Khekha",
    "translation": "Dark (Color)",
    "phonetic": "Khe-kha",
    "script": "ܚܘܟ݂ܐ",
    "category": "color"
  },
  {
    "id": "baba-family",
    "word": "Baba",
    "translation": "Father",
    "phonetic": "Ba-ba",
    "script": "ܒܒܐ",
    "category": "family",
    "culturalNote": "Warm, everyday word for Father used across almost all Chaldean families."
  },
  {
    "id": "abba-family",
    "word": "Abba",
    "translation": "Father (Formal)",
    "phonetic": "Ab-ba",
    "script": "ܐܒܐ",
    "category": "family"
  },
  {
    "id": "yima-family",
    "word": "Yima",
    "translation": "Mother",
    "phonetic": "Yi-ma",
    "script": "ܝܡܐ",
    "category": "family",
    "culturalNote": "Affectionate everyday word for Mother in spoken Chaldean (Sureth)."
  },
  {
    "id": "imma-family",
    "word": "Imma",
    "translation": "Mother (Formal)",
    "phonetic": "Im-ma",
    "script": "ܐܡܐ",
    "category": "family"
  },
  {
    "id": "akhona-family",
    "word": "Akhona",
    "translation": "Brother",
    "phonetic": "A-kho-na",
    "script": "ܐܚܘܢܐ",
    "category": "family"
  },
  {
    "id": "akh-family",
    "word": "Akh",
    "translation": "Brother",
    "phonetic": "Akh",
    "script": "ܐܚܐ",
    "category": "family"
  },
  {
    "id": "khatha-family",
    "word": "Khatha",
    "translation": "Sister",
    "phonetic": "Kha-tha",
    "script": "ܚܬܐ",
    "category": "family"
  },
  {
    "id": "sawa-family",
    "word": "Sawa",
    "translation": "Grandfather",
    "phonetic": "Sa-wa",
    "script": "ܣܒܐ",
    "category": "family",
    "culturalNote": "Grandfather—elders hold immense honor in Chaldean family life and are often the keepers of village dialects."
  },
  {
    "id": "sawtha-family",
    "word": "Sawtha",
    "translation": "Grandmother",
    "phonetic": "Saw-tha",
    "script": "ܣܒܬܐ",
    "category": "family",
    "culturalNote": "Grandmother—often lovingly called Nana or Bebe in household speech alongside Sawtha."
  },
  {
    "id": "amma-family",
    "word": "Amma",
    "translation": "Uncle (Paternal)",
    "phonetic": "Am-ma",
    "script": "ܥܡܐ",
    "category": "family"
  },
  {
    "id": "khala-family",
    "word": "Khala",
    "translation": "Uncle (Maternal)",
    "phonetic": "Kha-la",
    "script": "ܚܠܐ",
    "category": "family"
  },
  {
    "id": "bra-family",
    "word": "Bra",
    "translation": "Son",
    "phonetic": "Bra",
    "script": "ܒܪܐ",
    "category": "family"
  },
  {
    "id": "brata-family",
    "word": "Brata",
    "translation": "Daughter",
    "phonetic": "Bra-ta",
    "script": "ܒܪܬܐ",
    "category": "family"
  },
  {
    "id": "gawra-family",
    "word": "Gawra",
    "translation": "Husband",
    "phonetic": "Gaw-ra",
    "script": "ܓܒܪܐ",
    "category": "family"
  },
  {
    "id": "bakhta-family",
    "word": "Bakhta",
    "translation": "Wife",
    "phonetic": "Bakh-ta",
    "script": "ܒܟ݂ܬܐ",
    "category": "family"
  },
  {
    "id": "nashwatha-family",
    "word": "Nashwatha",
    "translation": "Relatives/Family",
    "phonetic": "Nash-wa-tha",
    "script": "ܢܫܘܬܐ",
    "category": "family"
  },
  {
    "id": "yala-family",
    "word": "Yala",
    "translation": "Child/Boy",
    "phonetic": "Ya-la",
    "script": "ܝܠܐ",
    "category": "family"
  },
  {
    "id": "brata-girl",
    "word": "Brata",
    "translation": "Girl",
    "phonetic": "Bra-ta",
    "script": "ܒܪܬܐ",
    "category": "family"
  },
  {
    "id": "gawra-man",
    "word": "Gawra",
    "translation": "Man",
    "phonetic": "Gaw-ra",
    "script": "ܓܒܪܐ",
    "category": "family"
  },
  {
    "id": "bakhta-woman",
    "word": "Bakhta",
    "translation": "Woman",
    "phonetic": "Bakh-ta",
    "script": "ܒܟ݂ܬܐ",
    "category": "family"
  },
  {
    "id": "nasha-family",
    "word": "Nasha",
    "translation": "Person",
    "phonetic": "Na-sha",
    "script": "ܢܫܐ",
    "category": "family"
  },
  {
    "id": "nashe-family",
    "word": "Nashe",
    "translation": "People",
    "phonetic": "Na-she",
    "script": "ܢܫܐ",
    "category": "family"
  },
  {
    "id": "mya-food",
    "word": "Mya",
    "translation": "Water",
    "phonetic": "M-ya",
    "script": "ܡܝܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "lakhma-food",
    "word": "Lakhma",
    "translation": "Bread",
    "phonetic": "Lakh-ma",
    "script": "ܠܚܡܐ",
    "category": "food",
    "culturalNote": "Bread holds deep cultural and spiritual respect in Chaldean households—traditionally shared at the center of the table.",
    "image": "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "bisra-food",
    "word": "Bisra",
    "translation": "Meat",
    "phonetic": "Bis-ra",
    "script": "ܒܣܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "guptha-food",
    "word": "Guptha",
    "translation": "Cheese",
    "phonetic": "Gup-tha",
    "script": "ܓܘܒܬܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "be-ay-food",
    "word": "Be'ay",
    "translation": "Eggs",
    "phonetic": "Be-ay",
    "script": "ܒܝܥܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "chai-food",
    "word": "Chai",
    "translation": "Tea",
    "phonetic": "Chai",
    "script": "ܟܐܝ",
    "category": "food",
    "culturalNote": "Black tea (often brewed with cardamom/hel) is the cornerstone of Chaldean hospitality—expect a cup the moment you sit down!",
    "image": "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "qahwa-food",
    "word": "Qahwa",
    "translation": "Coffee",
    "phonetic": "Qah-wa",
    "script": "ܩܗܘܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tapukha-food",
    "word": "Tapukha",
    "translation": "Apple",
    "phonetic": "Ta-pu-kha",
    "script": "ܬܦܘܚܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "pishra-food",
    "word": "Pishra",
    "translation": "Fish",
    "phonetic": "Pish-ra",
    "script": "ܦܫܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1544551763-46a8723ba3f9?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "khala-food",
    "word": "Khala",
    "translation": "Milk",
    "phonetic": "Kha-la",
    "script": "ܚܠܒܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "kthayta-food",
    "word": "Kthayta",
    "translation": "Chicken",
    "phonetic": "Kthay-ta",
    "script": "ܟܬܝܬܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "yaraqa-food",
    "word": "Yaraqa",
    "translation": "Vegetables",
    "phonetic": "Ya-ra-qa",
    "script": "ܝܪܩܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "pera-food",
    "word": "Pera",
    "translation": "Fruit",
    "phonetic": "Pe-ra",
    "script": "ܦܐܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "khamra-food",
    "word": "Khamra",
    "translation": "Wine",
    "phonetic": "Kham-ra",
    "script": "ܚܡܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "melkha-food",
    "word": "Melkha",
    "translation": "Salt",
    "phonetic": "Mel-kha",
    "script": "ܡܠܚܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1518110925495-59b16184de6c?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "shekar-food",
    "word": "Shekar",
    "translation": "Sugar",
    "phonetic": "She-kar",
    "script": "ܫܟܪ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "mishkha-food",
    "word": "Mishkha",
    "translation": "Oil",
    "phonetic": "Mish-kha",
    "script": "ܡܫܚܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1474979266404-7cadd2592543?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "kare-food",
    "word": "Kare",
    "translation": "Butter",
    "phonetic": "Ka-re",
    "script": "ܟܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "masta-food",
    "word": "Masta",
    "translation": "Yogurt",
    "phonetic": "Mas-ta",
    "script": "ܡܣܬܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1563914982977-28254880095f?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "qare-food",
    "word": "Qare",
    "translation": "Cucumber",
    "phonetic": "Qa-re",
    "script": "ܩܪܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1449300079323-02e209d9d8a6?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tamata-food",
    "word": "Tamata",
    "translation": "Tomato",
    "phonetic": "Ta-ma-ta",
    "script": "ܛܡܐܛܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "basla-food",
    "word": "Basla",
    "translation": "Onion",
    "phonetic": "Bas-la",
    "script": "ܒܨܠܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "patata-food",
    "word": "Patata",
    "translation": "Potato",
    "phonetic": "Pa-ta-ta",
    "script": "ܦܛܐܛܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "inwe-food",
    "word": "Inwe",
    "translation": "Grapes",
    "phonetic": "In-we",
    "script": "ܥܢܒܐ",
    "category": "food",
    "image": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "alaha-noun",
    "word": "Alaha",
    "translation": "God",
    "phonetic": "A-la-ha",
    "script": "ܐܠܗܐ",
    "category": "noun",
    "culturalNote": "God—appears in dozens of everyday Chaldean blessings and warm wishes (e.g., Alaha mnatirukh)."
  },
  {
    "id": "bayta-noun",
    "word": "Bayta",
    "translation": "House",
    "phonetic": "Bay-ta",
    "script": "ܒܝܬܐ",
    "category": "noun"
  },
  {
    "id": "sayara-noun",
    "word": "Sayara",
    "translation": "Car",
    "phonetic": "Sa-ya-ra",
    "script": "ܣܝܪܐ",
    "category": "noun"
  },
  {
    "id": "ktawa-noun",
    "word": "Ktawa",
    "translation": "Book",
    "phonetic": "Kta-wa",
    "script": "ܟܬܒܐ",
    "category": "noun"
  },
  {
    "id": "qalama-noun",
    "word": "Qalama",
    "translation": "Pen",
    "phonetic": "Qa-la-ma",
    "script": "ܩܠܡܐ",
    "category": "noun"
  },
  {
    "id": "pata-noun",
    "word": "Pata",
    "translation": "Table/Face",
    "phonetic": "Pa-ta",
    "script": "ܦܬܐ",
    "category": "noun"
  },
  {
    "id": "kursa-noun",
    "word": "Kursa",
    "translation": "Chair",
    "phonetic": "Kur-sa",
    "script": "ܟܘܪܣܝܐ",
    "category": "noun"
  },
  {
    "id": "itha-noun",
    "word": "Itha",
    "translation": "Hand",
    "phonetic": "I-tha",
    "script": "ܐܝܕܐ",
    "category": "noun"
  },
  {
    "id": "reesha-noun",
    "word": "Reesha",
    "translation": "Head",
    "phonetic": "Ree-sha",
    "script": "ܪܝܫܐ",
    "category": "noun"
  },
  {
    "id": "libba-noun",
    "word": "Libba",
    "translation": "Heart",
    "phonetic": "Lib-ba",
    "script": "ܠܒܐ",
    "category": "noun"
  },
  {
    "id": "akhal-verb",
    "word": "Akhal",
    "translation": "To Eat",
    "phonetic": "A-khal",
    "script": "ܐܟܠ",
    "category": "verb"
  },
  {
    "id": "shtay-verb",
    "word": "Shtay",
    "translation": "To Drink",
    "phonetic": "Sh-tay",
    "script": "ܫܬܐ",
    "category": "verb"
  },
  {
    "id": "dmikh-verb",
    "word": "Dmikh",
    "translation": "To Sleep",
    "phonetic": "D-mikh",
    "script": "ܕܡܟ",
    "category": "verb"
  },
  {
    "id": "yithib-verb",
    "word": "Yithib",
    "translation": "To Sit",
    "phonetic": "Yi-thib",
    "script": "ܝܬܒ",
    "category": "verb"
  },
  {
    "id": "qim-verb",
    "word": "Qim",
    "translation": "To Rise/Stand",
    "phonetic": "Qim",
    "script": "ܩܡ",
    "category": "verb"
  },
  {
    "id": "khazi-verb",
    "word": "Khazi",
    "translation": "To See",
    "phonetic": "Kha-zi",
    "script": "ܚܙܐ",
    "category": "verb"
  },
  {
    "id": "sheme-verb",
    "word": "Sheme",
    "translation": "To Hear",
    "phonetic": "She-me",
    "script": "ܫܡܥ",
    "category": "verb"
  },
  {
    "id": "azil-verb",
    "word": "Azil",
    "translation": "To Go",
    "phonetic": "A-zil",
    "script": "ܐܙܠ",
    "category": "verb"
  },
  {
    "id": "athi-verb",
    "word": "Athi",
    "translation": "To Come",
    "phonetic": "A-thi",
    "script": "ܐܬܐ",
    "category": "verb"
  },
  {
    "id": "ktiv-verb",
    "word": "Ktiv",
    "translation": "To Write",
    "phonetic": "K-tiv",
    "script": "ܟܬܒ",
    "category": "verb"
  },
  {
    "id": "qari-verb",
    "word": "Qari",
    "translation": "To Read",
    "phonetic": "Qa-ri",
    "script": "ܩܪܐ",
    "category": "verb"
  },
  {
    "id": "pthakh-verb",
    "word": "Pthakh",
    "translation": "To Open",
    "phonetic": "Pthakh",
    "script": "ܦܬܚ",
    "category": "verb"
  },
  {
    "id": "dwiq-verb",
    "word": "Dwiq",
    "translation": "To Close/Hold",
    "phonetic": "Dwiq",
    "script": "ܕܒܩ",
    "category": "verb"
  },
  {
    "id": "shqil-verb",
    "word": "Shqil",
    "translation": "To Take/Buy",
    "phonetic": "Shqil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "hiw-verb",
    "word": "Hiw",
    "translation": "To Give",
    "phonetic": "Hiw",
    "script": "ܝܗܒ",
    "category": "verb"
  },
  {
    "id": "ba-ay-verb",
    "word": "Ba'ay",
    "translation": "To Want/Love",
    "phonetic": "Ba-ay",
    "script": "ܒܥܐ",
    "category": "verb"
  },
  {
    "id": "yadi-verb",
    "word": "Yadi",
    "translation": "To Know",
    "phonetic": "Ya-di",
    "script": "ܝܕܥ",
    "category": "verb"
  },
  {
    "id": "pol-verb",
    "word": "Pol",
    "translation": "To Work",
    "phonetic": "Pol",
    "script": "ܦܠܚ",
    "category": "verb"
  },
  {
    "id": "mtal-verb",
    "word": "Mtal",
    "translation": "To Play",
    "phonetic": "Mtal",
    "script": "ܡܛܠ",
    "category": "verb"
  },
  {
    "id": "mahki-verb",
    "word": "Mahki",
    "translation": "To Speak",
    "phonetic": "Mah-ki",
    "script": "ܡܚܟܐ",
    "category": "verb"
  },
  {
    "id": "rkhosh-verb",
    "word": "Rkhosh",
    "translation": "To Walk",
    "phonetic": "Rkhosh",
    "script": "ܪܚܫ",
    "category": "verb"
  },
  {
    "id": "rhit-verb",
    "word": "Rhit",
    "translation": "To Run",
    "phonetic": "Rhit",
    "script": "ܪܗܛ",
    "category": "verb"
  },
  {
    "id": "gkhikh-verb",
    "word": "Gkhikh",
    "translation": "To Laugh",
    "phonetic": "Gkhikh",
    "script": "ܓܚܟ",
    "category": "verb"
  },
  {
    "id": "bkhe-verb",
    "word": "Bkhe",
    "translation": "To Cry",
    "phonetic": "Bkhe",
    "script": "ܒܟܐ",
    "category": "verb"
  },
  {
    "id": "kha-number",
    "word": "Kha",
    "translation": "One",
    "phonetic": "Kha",
    "script": "ܚܕ",
    "category": "number"
  },
  {
    "id": "tre-number",
    "word": "Tre",
    "translation": "Two",
    "phonetic": "Tre",
    "script": "ܬܪܝܢ",
    "category": "number"
  },
  {
    "id": "tlatha-number",
    "word": "Tlatha",
    "translation": "Three",
    "phonetic": "Tla-tha",
    "script": "ܬܠܬܐ",
    "category": "number"
  },
  {
    "id": "arba-number",
    "word": "Arba",
    "translation": "Four",
    "phonetic": "Ar-ba",
    "script": "ܐܪܒܥܐ",
    "category": "number"
  },
  {
    "id": "khamsha-number",
    "word": "Khamsha",
    "translation": "Five",
    "phonetic": "Kham-sha",
    "script": "ܚܡܫܐ",
    "category": "number"
  },
  {
    "id": "ishta-number",
    "word": "Ishta",
    "translation": "Six",
    "phonetic": "Ish-ta",
    "script": "ܐܫܬܐ",
    "category": "number"
  },
  {
    "id": "shwa-number",
    "word": "Shwa",
    "translation": "Seven",
    "phonetic": "Shwa",
    "script": "ܫܒܥܐ",
    "category": "number"
  },
  {
    "id": "tmanya-number",
    "word": "Tmanya",
    "translation": "Eight",
    "phonetic": "Tman-ya",
    "script": "ܬܡܢܝܐ",
    "category": "number"
  },
  {
    "id": "tisha-number",
    "word": "Tisha",
    "translation": "Nine",
    "phonetic": "Ti-sha",
    "script": "ܬܫܥܐ",
    "category": "number"
  },
  {
    "id": "asar-number",
    "word": "Asar",
    "translation": "Ten",
    "phonetic": "A-sar",
    "script": "ܥܣܪܐ",
    "category": "number"
  },
  {
    "id": "yoma-time",
    "word": "Yoma",
    "translation": "Day",
    "phonetic": "Yo-ma",
    "script": "ܝܘܡܐ",
    "category": "time"
  },
  {
    "id": "lelya-time",
    "word": "Lelya",
    "translation": "Night",
    "phonetic": "Lel-ya",
    "script": "ܠܠܝܐ",
    "category": "time"
  },
  {
    "id": "idyo-time",
    "word": "Idyo",
    "translation": "Today",
    "phonetic": "Id-yo",
    "script": "ܐܕܝܘ",
    "category": "time"
  },
  {
    "id": "timmal-time",
    "word": "Timmal",
    "translation": "Yesterday",
    "phonetic": "Tim-mal",
    "script": "ܬܡܠ",
    "category": "time"
  },
  {
    "id": "qam-time",
    "word": "Qam",
    "translation": "Tomorrow",
    "phonetic": "Qam",
    "script": "ܩܐܡ",
    "category": "time"
  },
  {
    "id": "shabta-time",
    "word": "Shabta",
    "translation": "Saturday / Week",
    "phonetic": "Shab-ta",
    "script": "ܫܒܬܐ",
    "category": "time"
  },
  {
    "id": "kalba-animal",
    "word": "Kalba",
    "translation": "Dog",
    "phonetic": "Kal-ba",
    "script": "ܟܠܒܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "qato-animal",
    "word": "Qato",
    "translation": "Cat",
    "phonetic": "Qa-to",
    "script": "ܩܛܘ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "susya-animal",
    "word": "Susya",
    "translation": "Horse",
    "phonetic": "Sus-ya",
    "script": "ܣܘܣܝܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1534759846116-5799c33ce22a?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tawra-animal",
    "word": "Tawra",
    "translation": "Bull/Ox",
    "phonetic": "Taw-ra",
    "script": "ܬܘܪܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1559449927-41787c188b36?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "khmara-animal",
    "word": "Khmara",
    "translation": "Donkey",
    "phonetic": "Khma-ra",
    "script": "ܚܡܪܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "arya-animal",
    "word": "Arya",
    "translation": "Lion",
    "phonetic": "Ar-ya",
    "script": "ܐܪܝܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "arva-animal",
    "word": "Arva",
    "translation": "Sheep",
    "phonetic": "Ar-va",
    "script": "ܐܪܒܐ",
    "category": "animal",
    "image": "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "shimsha-nature",
    "word": "Shimsha",
    "translation": "Sun",
    "phonetic": "Shim-sha",
    "script": "ܫܡܫܐ",
    "category": "nature"
  },
  {
    "id": "sahra-nature",
    "word": "Sahra",
    "translation": "Moon",
    "phonetic": "Sah-ra",
    "script": "ܣܗܪܐ",
    "category": "nature"
  },
  {
    "id": "kokhva-nature",
    "word": "Kokhva",
    "translation": "Star",
    "phonetic": "Kokh-va",
    "script": "ܟܘܟܒܐ",
    "category": "nature"
  },
  {
    "id": "matra-nature",
    "word": "Matra",
    "translation": "Rain",
    "phonetic": "Mat-ra",
    "script": "ܡܛܪܐ",
    "category": "nature"
  },
  {
    "id": "talga-nature",
    "word": "Talga",
    "translation": "Snow",
    "phonetic": "Tal-ga",
    "script": "ܬܠܓܐ",
    "category": "nature"
  },
  {
    "id": "nura-nature",
    "word": "Nura",
    "translation": "Fire",
    "phonetic": "Nu-ra",
    "script": "ܢܘܪܐ",
    "category": "nature"
  },
  {
    "id": "opra-nature",
    "word": "Opra",
    "translation": "Earth/Dust",
    "phonetic": "Op-ra",
    "script": "ܥܦܪܐ",
    "category": "nature"
  },
  {
    "id": "ilana-nature",
    "word": "Ilana",
    "translation": "Tree",
    "phonetic": "I-la-na",
    "script": "ܐܝܠܢܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1513836279014-a89f7a760af0?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "warda-nature",
    "word": "Warda",
    "translation": "Flower",
    "phonetic": "War-da",
    "script": "ܘܪܕܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1490750967868-58cb75065ed4?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "nahra-nature",
    "word": "Nahra",
    "translation": "River",
    "phonetic": "Nah-ra",
    "script": "ܢܗܪܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "yama-nature",
    "word": "Yama",
    "translation": "Sea/Lake",
    "phonetic": "Ya-ma",
    "script": "ܝܡܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tura-nature",
    "word": "Tura",
    "translation": "Mountain",
    "phonetic": "Tu-ra",
    "script": "ܛܘܪܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "genta-nature",
    "word": "Genta",
    "translation": "Garden",
    "phonetic": "Gen-ta",
    "script": "ܓܢܬܐ",
    "category": "nature",
    "image": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "aywa-nature",
    "word": "Aywa",
    "translation": "Cloud",
    "phonetic": "Ay-wa",
    "script": "ܥܝܒܐ",
    "category": "nature"
  },
  {
    "id": "powkha-nature",
    "word": "Powkha",
    "translation": "Wind/Air",
    "phonetic": "Pow-kha",
    "script": "ܦܘܚܐ",
    "category": "nature"
  },
  {
    "id": "qarira-nature",
    "word": "Qarira",
    "translation": "Cold",
    "phonetic": "Qa-ri-ra",
    "script": "ܩܪܝܪܐ",
    "category": "nature"
  },
  {
    "id": "khamima-nature",
    "word": "Khamima",
    "translation": "Hot",
    "phonetic": "Kha-mi-ma",
    "script": "ܚܡܝܡܐ",
    "category": "nature"
  },
  {
    "id": "ena-body",
    "word": "Ena",
    "translation": "Eye",
    "phonetic": "E-na",
    "script": "ܥܝܢܐ",
    "category": "body"
  },
  {
    "id": "nakhira-body",
    "word": "Nakhira",
    "translation": "Nose",
    "phonetic": "Na-khi-ra",
    "script": "ܢܚܝܪܐ",
    "category": "body"
  },
  {
    "id": "puma-body",
    "word": "Puma",
    "translation": "Mouth",
    "phonetic": "Pu-ma",
    "script": "ܦܘܡܐ",
    "category": "body"
  },
  {
    "id": "odna-body",
    "word": "Odna",
    "translation": "Ear",
    "phonetic": "Od-na",
    "script": "ܐܕܢܐ",
    "category": "body"
  },
  {
    "id": "regla-body",
    "word": "Regla",
    "translation": "Foot/Leg",
    "phonetic": "Reg-la",
    "script": "ܪܓܠܐ",
    "category": "body"
  },
  {
    "id": "lishana-body",
    "word": "Lishana",
    "translation": "Tongue/Language",
    "phonetic": "Li-sha-na",
    "script": "ܠܫܢܐ",
    "category": "body"
  },
  {
    "id": "shina-body",
    "word": "Shina",
    "translation": "Tooth",
    "phonetic": "Shi-na",
    "script": "ܫܢܐ",
    "category": "body"
  },
  {
    "id": "sa-ra-body",
    "word": "Sa'ra",
    "translation": "Hair",
    "phonetic": "Sa-ra",
    "script": "ܣܥܪܐ",
    "category": "body"
  },
  {
    "id": "pata-body",
    "word": "Pata",
    "translation": "Face",
    "phonetic": "Pa-ta",
    "script": "ܦܬܐ",
    "category": "body"
  },
  {
    "id": "khade-body",
    "word": "Khade",
    "translation": "Chest",
    "phonetic": "Kha-de",
    "script": "ܚܕܝܐ",
    "category": "body"
  },
  {
    "id": "kasa-body",
    "word": "Kasa",
    "translation": "Stomach/Belly",
    "phonetic": "Ka-sa",
    "script": "ܟܪܣܐ",
    "category": "body"
  },
  {
    "id": "khasa-body",
    "word": "Khasa",
    "translation": "Back",
    "phonetic": "Kha-sa",
    "script": "ܚܨܐ",
    "category": "body"
  },
  {
    "id": "dra-a-body",
    "word": "Dra'a",
    "translation": "Arm",
    "phonetic": "Dra-a",
    "script": "ܕܪܥܐ",
    "category": "body"
  },
  {
    "id": "siv-a-body",
    "word": "Siv'a",
    "translation": "Finger",
    "phonetic": "Siv-a",
    "script": "ܨܒܥܐ",
    "category": "body"
  },
  {
    "id": "burka-body",
    "word": "Burka",
    "translation": "Knee",
    "phonetic": "Bur-ka",
    "script": "ܒܘܪܟܐ",
    "category": "body"
  },
  {
    "id": "tarra-home",
    "word": "Tarra",
    "translation": "Door",
    "phonetic": "Tar-ra",
    "script": "ܬܪܥܐ",
    "category": "home"
  },
  {
    "id": "kawtha-home",
    "word": "Kawtha",
    "translation": "Window",
    "phonetic": "Kaw-tha",
    "script": "ܟܘܬܐ",
    "category": "home"
  },
  {
    "id": "igara-home",
    "word": "Igara",
    "translation": "Roof",
    "phonetic": "I-ga-ra",
    "script": "ܐܓܪܐ",
    "category": "home"
  },
  {
    "id": "shwitha-home",
    "word": "Shwitha",
    "translation": "Bed",
    "phonetic": "Shwi-tha",
    "script": "ܫܘܝܬܐ",
    "category": "home"
  },
  {
    "id": "matbakh-home",
    "word": "Matbakh",
    "translation": "Kitchen",
    "phonetic": "Mat-bakh",
    "script": "ܡܛܒܟ݂",
    "category": "home"
  },
  {
    "id": "khamama-home",
    "word": "Khamama",
    "translation": "Bathroom",
    "phonetic": "Kha-ma-ma",
    "script": "ܚܡܐܡܐ",
    "category": "home"
  },
  {
    "id": "oda-home",
    "word": "Oda",
    "translation": "Room/Bedroom",
    "phonetic": "O-da",
    "script": "ܐܘܕܐ",
    "category": "home"
  },
  {
    "id": "igara-wall",
    "word": "Igara",
    "translation": "Wall",
    "phonetic": "I-ga-ra",
    "script": "ܐܓܪܐ",
    "category": "home"
  },
  {
    "id": "ar-a-home",
    "word": "Ar'a",
    "translation": "Floor/Ground",
    "phonetic": "Ar-a",
    "script": "ܐܪܥܐ",
    "category": "home"
  },
  {
    "id": "qleeda-home",
    "word": "Qleeda",
    "translation": "Key",
    "phonetic": "Qlee-da",
    "script": "ܩܠܝܕܐ",
    "category": "home"
  },
  {
    "id": "bahra-home",
    "word": "Bahra",
    "translation": "Light",
    "phonetic": "Bah-ra",
    "script": "ܒܗܪܐ",
    "category": "home"
  },
  {
    "id": "sahna-home",
    "word": "Sahna",
    "translation": "Plate",
    "phonetic": "Sah-na",
    "script": "ܨܚܢܐ",
    "category": "home"
  },
  {
    "id": "kchamcha-home",
    "word": "Kchamcha",
    "translation": "Spoon",
    "phonetic": "Kcham-cha",
    "script": "ܟܡܟܐ",
    "category": "home"
  },
  {
    "id": "changala-home",
    "word": "Changala",
    "translation": "Fork",
    "phonetic": "Chan-ga-la",
    "script": "ܟܢܓܠܐ",
    "category": "home"
  },
  {
    "id": "sakina-home",
    "word": "Sakina",
    "translation": "Knife",
    "phonetic": "Sa-ki-na",
    "script": "ܣܟܝܢܐ",
    "category": "home"
  },
  {
    "id": "stikana-home",
    "word": "Stikana",
    "translation": "Cup (Tea)",
    "phonetic": "Sti-ka-na",
    "script": "ܐܣܬܟܢܐ",
    "category": "home"
  },
  {
    "id": "glasa-home",
    "word": "Glasa",
    "translation": "Glass",
    "phonetic": "Gla-sa",
    "script": "ܓܠܣܐ",
    "category": "home"
  },
  {
    "id": "sudra-clothing",
    "word": "Sudra",
    "translation": "Shirt",
    "phonetic": "Sud-ra",
    "script": "ܨܘܕܪܐ",
    "category": "clothing"
  },
  {
    "id": "sharwala-clothing",
    "word": "Sharwala",
    "translation": "Pants",
    "phonetic": "Shar-wa-la",
    "script": "ܫܪܘܠܐ",
    "category": "clothing"
  },
  {
    "id": "soltha-clothing",
    "word": "Soltha",
    "translation": "Shoe",
    "phonetic": "Sol-tha",
    "script": "ܣܘܠܬܐ",
    "category": "clothing"
  },
  {
    "id": "kusitha-clothing",
    "word": "Kusitha",
    "translation": "Hat/Cap",
    "phonetic": "Ku-si-tha",
    "script": "ܟܘܣܝܬܐ",
    "category": "clothing"
  },
  {
    "id": "madrasa-place",
    "word": "Madrasa",
    "translation": "School",
    "phonetic": "Mad-ra-sa",
    "script": "ܡܕܪܫܬܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "knishta-place",
    "word": "Knishta",
    "translation": "Church",
    "phonetic": "Knish-ta",
    "script": "ܟܢܘܫܬܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "shuqa-place",
    "word": "Shuqa",
    "translation": "Market",
    "phonetic": "Shu-qa",
    "script": "ܫܘܩܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "matha-place",
    "word": "Matha",
    "translation": "Village/Town",
    "phonetic": "Ma-tha",
    "script": "ܡܬܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1596423734564-354b1314984c?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "medina-place",
    "word": "Medina",
    "translation": "City",
    "phonetic": "Me-di-na",
    "script": "ܡܕܝܢܬܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "bayta-d-asye-place",
    "word": "Bayta d-Asye",
    "translation": "Hospital",
    "phonetic": "Bay-ta d-As-ye",
    "script": "ܒܝܬ ܐܣܝܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1587351021759-3e566b9a44fd?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "dukana-place",
    "word": "Dukana",
    "translation": "Store/Shop",
    "phonetic": "Du-ka-na",
    "script": "ܕܘܟܢܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "be-sawa-place",
    "word": "Be-Sawa",
    "translation": "Grandfather's House",
    "phonetic": "Be-Sa-wa",
    "script": "ܒܝܬ ܣܒܐ",
    "category": "place"
  },
  {
    "id": "khakla-place",
    "word": "Khakla",
    "translation": "Field/Farm",
    "phonetic": "Khak-la",
    "script": "ܚܩܠܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "parqa-place",
    "word": "Parqa",
    "translation": "Park",
    "phonetic": "Par-qa",
    "script": "ܦܪܩܐ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1496070242169-b672c576566b?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "mat-am-place",
    "word": "Mat'am",
    "translation": "Restaurant",
    "phonetic": "Mat-am",
    "script": "ܡܛܥܡ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "maktab-place",
    "word": "Maktab",
    "translation": "Office",
    "phonetic": "Mak-tab",
    "script": "ܡܟܬܒ",
    "category": "place",
    "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "malpana-profession",
    "word": "Malpana",
    "translation": "Teacher (Masc)",
    "phonetic": "Mal-pa-na",
    "script": "ܡܠܦܢܐ",
    "category": "profession",
    "gender": "masculine",
    "image": "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "malpantha-profession",
    "word": "Malpantha",
    "translation": "Teacher (Fem)",
    "phonetic": "Mal-pan-tha",
    "script": "ܡܠܦܢܬܐ",
    "category": "profession",
    "gender": "feminine",
    "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "asya-profession",
    "word": "Asya",
    "translation": "Doctor",
    "phonetic": "As-ya",
    "script": "ܐܣܝܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "nakhopa-profession",
    "word": "Nakhopa",
    "translation": "Baker",
    "phonetic": "Na-kho-pa",
    "script": "ܢܚܘܦܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1583338917451-face2751d8d5?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "sayuqa-profession",
    "word": "Sayuqa",
    "translation": "Driver",
    "phonetic": "Sa-yu-qa",
    "script": "ܣܝܘܩܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "shurta-profession",
    "word": "Shurta",
    "translation": "Police",
    "phonetic": "Shur-ta",
    "script": "ܫܘܪܛܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1453873419063-ad7fb1e252bc?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "khatota-profession",
    "word": "Khatota",
    "translation": "Tailor/Seamstress",
    "phonetic": "Kha-to-ta",
    "script": "ܚܝܛܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1596356453261-03465289427d?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "ranya-profession",
    "word": "Ranya",
    "translation": "Singer",
    "phonetic": "Ran-ya",
    "script": "ܪܢܝܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tabakha-profession",
    "word": "Tabakha",
    "translation": "Cook/Chef",
    "phonetic": "Ta-ba-kha",
    "script": "ܛܒܟ݂ܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "benaya-profession",
    "word": "Benaya",
    "translation": "Builder",
    "phonetic": "Be-na-ya",
    "script": "ܒܢܝܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "falaha-profession",
    "word": "Falaha",
    "translation": "Farmer",
    "phonetic": "Fa-la-ha",
    "script": "ܦܠܚܐ",
    "category": "profession",
    "image": "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "khidiya-emotion",
    "word": "Khidiya",
    "translation": "Happy (masc)",
    "phonetic": "Khi-di-ya",
    "script": "ܚܕܝܐ",
    "category": "emotion",
    "gender": "masculine"
  },
  {
    "id": "khiditha-emotion",
    "word": "Khiditha",
    "translation": "Happy (fem)",
    "phonetic": "Khi-di-tha",
    "script": "ܚܕܝܬܐ",
    "category": "emotion",
    "gender": "feminine"
  },
  {
    "id": "kriwa-emotion",
    "word": "Kriwa",
    "translation": "Sad (masc)",
    "phonetic": "Kri-wa",
    "script": "ܟܪܝܒܐ",
    "category": "emotion",
    "gender": "masculine"
  },
  {
    "id": "krivta-emotion",
    "word": "Krivta",
    "translation": "Sad (fem)",
    "phonetic": "Kriv-ta",
    "script": "ܟܪܝܒܬܐ",
    "category": "emotion",
    "gender": "feminine"
  },
  {
    "id": "karpana-emotion",
    "word": "Karpana",
    "translation": "Angry",
    "phonetic": "Kar-pa-na",
    "script": "ܟܪܦܢܐ",
    "category": "emotion"
  },
  {
    "id": "zdi-a-emotion",
    "word": "Zdi'a",
    "translation": "Scared",
    "phonetic": "Zdi-a",
    "script": "ܙܕܝܥܐ",
    "category": "emotion"
  },
  {
    "id": "orkha-travel",
    "word": "Orkha",
    "translation": "Road/Way",
    "phonetic": "Or-kha",
    "script": "ܐܘܪܚܐ",
    "category": "travel",
    "image": "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "tayara-travel",
    "word": "Tayara",
    "translation": "Airplane",
    "phonetic": "Ta-ya-ra",
    "script": "ܛܝܪܐ",
    "category": "travel",
    "image": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "bosta-travel",
    "word": "Bosta",
    "translation": "Bus",
    "phonetic": "Bos-ta",
    "script": "ܒܐܨ",
    "category": "travel",
    "image": "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&auto=format&fit=crop&q=60"
  },
  {
    "id": "pasport-travel",
    "word": "Pasport",
    "translation": "Passport",
    "phonetic": "Pas-port",
    "script": "ܦܣܦܘܪܬ",
    "category": "travel"
  },
  {
    "id": "tiket-travel",
    "word": "Tiket",
    "translation": "Ticket",
    "phonetic": "Ti-ket",
    "script": "ܬܝܟܬ",
    "category": "travel"
  },
  {
    "id": "mata-travel",
    "word": "Mata",
    "translation": "Luggage/Things",
    "phonetic": "Ma-ta",
    "script": "ܡܐܬܐ",
    "category": "travel"
  },
  {
    "id": "sa-at-time",
    "word": "Sa'at",
    "translation": "Hour/Clock",
    "phonetic": "Sa-at",
    "script": "ܣܥܬ",
    "category": "time"
  },
  {
    "id": "daqiqa-time",
    "word": "Daqiqa",
    "translation": "Minute",
    "phonetic": "Da-qi-qa",
    "script": "ܕܩܝܩܐ",
    "category": "time"
  },
  {
    "id": "shita-time",
    "word": "Shita",
    "translation": "Year",
    "phonetic": "Shi-ta",
    "script": "ܫܢܬܐ",
    "category": "time"
  },
  {
    "id": "yargha-time",
    "word": "Yargha",
    "translation": "Month",
    "phonetic": "Yar-gha",
    "script": "ܝܪܚܐ",
    "category": "time"
  },
  {
    "id": "hasa-time",
    "word": "Hasa",
    "translation": "Now",
    "phonetic": "Ha-sa",
    "script": "ܗܣܐ",
    "category": "time"
  },
  {
    "id": "bathar-time",
    "word": "Bathar",
    "translation": "Later/After",
    "phonetic": "Ba-thar",
    "script": "ܒܬܪ",
    "category": "time"
  },
  {
    "id": "qam-before",
    "word": "Qam",
    "translation": "Before",
    "phonetic": "Qam",
    "script": "ܩܡ",
    "category": "time"
  },
  {
    "id": "sipra-time",
    "word": "Sipra",
    "translation": "Morning",
    "phonetic": "Sip-ra",
    "script": "ܨܦܪܐ",
    "category": "time"
  },
  {
    "id": "ramsha-time",
    "word": "Ramsha",
    "translation": "Evening",
    "phonetic": "Ram-sha",
    "script": "ܪܡܫܐ",
    "category": "time"
  },
  {
    "id": "khadassar-number",
    "word": "Khadassar",
    "translation": "Eleven",
    "phonetic": "Kha-das-sar",
    "script": "ܚܕܥܣܪ",
    "category": "number"
  },
  {
    "id": "treissar-number",
    "word": "Treissar",
    "translation": "Twelve",
    "phonetic": "Treis-sar",
    "script": "ܬܪܥܣܪ",
    "category": "number"
  },
  {
    "id": "esrin-number",
    "word": "Esrin",
    "translation": "Twenty",
    "phonetic": "Es-rin",
    "script": "ܥܣܪܝܢ",
    "category": "number"
  },
  {
    "id": "tlaa-number",
    "word": "Tlaa",
    "translation": "Thirty",
    "phonetic": "Tla-a",
    "script": "ܬܠܬܝܢ",
    "category": "number"
  },
  {
    "id": "arba-forty",
    "word": "Arba",
    "translation": "Forty",
    "phonetic": "Ar-ba",
    "script": "ܐܪܒܥܝܢ",
    "category": "number"
  },
  {
    "id": "khamshi-number",
    "word": "Khamshi",
    "translation": "Fifty",
    "phonetic": "Kham-shi",
    "script": "ܚܡܫܝܢ",
    "category": "number"
  },
  {
    "id": "imma-number",
    "word": "Imma",
    "translation": "One Hundred",
    "phonetic": "Im-ma",
    "script": "ܐܡܐ",
    "category": "number"
  },
  {
    "id": "alpa-number",
    "word": "Alpa",
    "translation": "One Thousand",
    "phonetic": "Al-pa",
    "script": "ܐܠܦܐ",
    "category": "number"
  },
  {
    "id": "bshina-b-atayokh-phrase",
    "word": "Bshina b-atayokh",
    "translation": "Welcome (to male)",
    "phonetic": "B-shi-na b-a-ta-yokh",
    "script": "ܒܫܝܢܐ ܒܐܬܝܘܟ݂",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "bshina-b-atayakh-phrase",
    "word": "Bshina b-atayakh",
    "translation": "Welcome (to female)",
    "phonetic": "B-shi-na b-a-ta-yakh",
    "script": "ܒܫܝܢܐ ܒܐܬܝܟ݂",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "brikh-sipra-phrase",
    "word": "Brikh sipra",
    "translation": "Good morning",
    "phonetic": "Brikh sip-ra",
    "script": "ܒܪܝܟ݂ ܨܦܪܐ",
    "category": "phrase"
  },
  {
    "id": "brikh-ramsha-phrase",
    "word": "Brikh ramsha",
    "translation": "Good evening",
    "phonetic": "Brikh ram-sha",
    "script": "ܒܪܝܟ݂ ܪܡܫܐ",
    "category": "phrase"
  },
  {
    "id": "ghanokh-b-shina-phrase",
    "word": "Ghanokh b-shina",
    "translation": "Good night",
    "phonetic": "Gha-nokh b-shi-na",
    "script": "ܓܢܘܟ݂ ܒܫܝܢܐ",
    "category": "phrase"
  },
  {
    "id": "mahbila-phrase",
    "word": "Mahbila",
    "translation": "Excuse me",
    "phonetic": "Mah-bi-la",
    "script": "ܡܚܒܠܐ",
    "category": "phrase"
  },
  {
    "id": "la-yadin-phrase",
    "word": "La yadin",
    "translation": "I don't know",
    "phonetic": "La ya-din",
    "script": "ܠܐ ܝܕܥܢ",
    "category": "phrase"
  },
  {
    "id": "brikh-d-ati-phrase",
    "word": "Brikh d'Ati",
    "translation": "God bless you",
    "phonetic": "Brikh d-A-ti",
    "script": "ܒܪܝܟ ܕܐܬܝ",
    "category": "phrase"
  },
  {
    "id": "brikh-d-atokh-phrase",
    "word": "Brikh d'Atokh",
    "translation": "God bless you (to male)",
    "phonetic": "Brikh d-A-tokh",
    "script": "ܒܪܝܟ ܕܐܬܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "brikh-d-atakh-phrase",
    "word": "Brikh d'Atakh",
    "translation": "God bless you (to female)",
    "phonetic": "Brikh d-A-takh",
    "script": "ܒܪܝܟ ܕܐܬܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "shlama-d-alaha-b-atokh-phrase",
    "word": "Shlama d'Alaha b'Atokh",
    "translation": "Peace of God be with you (to male)",
    "phonetic": "Shla-ma d-A-la-ha b-A-tokh",
    "script": "ܫܠܡܐ ܕܐܠܗܐ ܒܐܬܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "shlama-d-alaha-b-atakh-phrase",
    "word": "Shlama d'Alaha b'Atakh",
    "translation": "Peace of God be with you (to female)",
    "phonetic": "Shla-ma d-A-la-ha b-A-takh",
    "script": "ܫܠܡܐ ܕܐܠܗܐ ܒܐܬܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "brikh-d-atokh-blessed-be-you",
    "word": "Brikh d'Atokh",
    "translation": "Blessed be you (to male)",
    "phonetic": "Brikh d-A-tokh",
    "script": "ܒܪܝܟ ܕܐܬܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "brikh-d-atakh-blessed-be-you",
    "word": "Brikh d'Atakh",
    "translation": "Blessed be you (to female)",
    "phonetic": "Brikh d-A-takh",
    "script": "ܒܪܝܟ ܕܐܬܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "sakh-verb",
    "word": "Sakh",
    "translation": "To Wash",
    "phonetic": "Sakh",
    "script": "ܣܚ",
    "category": "verb"
  },
  {
    "id": "nashakh-verb",
    "word": "Nashakh",
    "translation": "To Clean",
    "phonetic": "Na-shakh",
    "script": "ܢܫܚ",
    "category": "verb"
  },
  {
    "id": "qatil-verb",
    "word": "Qatil",
    "translation": "To Kill",
    "phonetic": "Qa-til",
    "script": "ܩܛܠ",
    "category": "verb"
  },
  {
    "id": "qayim-verb",
    "word": "Qayim",
    "translation": "To Stand/Stay",
    "phonetic": "Qa-yim",
    "script": "ܩܐܡ",
    "category": "verb"
  },
  {
    "id": "shakil-verb",
    "word": "Shakil",
    "translation": "To Carry/Lift",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-verb",
    "word": "Rakhim",
    "translation": "To Throw/Put",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-take",
    "word": "Shakil",
    "translation": "To Take",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-place",
    "word": "Rakhim",
    "translation": "To Place",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-buy",
    "word": "Shakil",
    "translation": "To Buy",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-sell",
    "word": "Rakhim",
    "translation": "To Sell",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-bring",
    "word": "Shakil",
    "translation": "To Bring",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-send",
    "word": "Rakhim",
    "translation": "To Send",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-find",
    "word": "Shakil",
    "translation": "To Find",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-lose",
    "word": "Rakhim",
    "translation": "To Lose",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-look",
    "word": "Shakil",
    "translation": "To Look",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-show",
    "word": "Rakhim",
    "translation": "To Show",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-ask",
    "word": "Shakil",
    "translation": "To Ask",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-answer",
    "word": "Rakhim",
    "translation": "To Answer",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "shakil-to-call",
    "word": "Shakil",
    "translation": "To Call",
    "phonetic": "Sha-kil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "rakhim-to-name",
    "word": "Rakhim",
    "translation": "To Name",
    "phonetic": "Ra-khim",
    "script": "ܪܟܡ",
    "category": "verb"
  },
  {
    "id": "khamisa-time",
    "word": "Khamiša",
    "translation": "Thursday",
    "phonetic": "Kha-mi-ša",
    "script": "ܚܡܝܫܐ",
    "category": "time"
  },
  {
    "id": "iroha-time",
    "word": "Iroha",
    "translation": "Sunday",
    "phonetic": "I-ro-ha",
    "script": "ܝܪܘܚܐ",
    "category": "time"
  },
  {
    "id": "trinbsaba-time",
    "word": "Trinbšaba",
    "translation": "Monday",
    "phonetic": "Trin-b-ša-ba",
    "script": "ܬܪܝܢܒܫܒܐ",
    "category": "time"
  },
  {
    "id": "tlitbsaba-time",
    "word": "Tlitbšaba",
    "translation": "Tuesday",
    "phonetic": "Tlit-b-ša-ba",
    "script": "ܬܠܝܬܒܫܒܐ",
    "category": "time"
  },
  {
    "id": "arbibsaba-time",
    "word": "Arbibšaba",
    "translation": "Wednesday",
    "phonetic": "Ar-bib-ša-ba",
    "script": "ܐܪܒܥܒܫܒܐ",
    "category": "time"
  },
  {
    "id": "khamsibsaba-time",
    "word": "Khamšibšaba",
    "translation": "Friday",
    "phonetic": "Kham-ši-b-ša-ba",
    "script": "ܚܡܫܒܫܒܐ",
    "category": "time"
  },
  {
    "id": "kanun-qadmaya-time",
    "word": "Kanun Qadmaya",
    "translation": "January",
    "phonetic": "Ka-nun Qad-ma-ya",
    "script": "ܟܢܘܢ ܩܕܡܝܐ",
    "category": "time"
  },
  {
    "id": "sbat-time",
    "word": "Šbat",
    "translation": "February",
    "phonetic": "Šbat",
    "script": "ܫܒܛ",
    "category": "time"
  },
  {
    "id": "adar-time",
    "word": "Adar",
    "translation": "March",
    "phonetic": "A-dar",
    "script": "ܐܕܪ",
    "category": "time"
  },
  {
    "id": "nisan-time",
    "word": "Nisan",
    "translation": "April",
    "phonetic": "Ni-san",
    "script": "ܢܝܣܢ",
    "category": "time"
  },
  {
    "id": "iyyar-time",
    "word": "Iyyar",
    "translation": "May",
    "phonetic": "Iy-yar",
    "script": "ܐܝܪ",
    "category": "time"
  },
  {
    "id": "hziran-time",
    "word": "Ḥziran",
    "translation": "June",
    "phonetic": "Ḥzi-ran",
    "script": "ܚܙܝܪܢ",
    "category": "time"
  },
  {
    "id": "tammuz-time",
    "word": "Tammuz",
    "translation": "July",
    "phonetic": "Tam-muz",
    "script": "ܬܡܘܙ",
    "category": "time"
  },
  {
    "id": "ab-time",
    "word": "Ab",
    "translation": "August",
    "phonetic": "Ab",
    "script": "ܐܒ",
    "category": "time"
  },
  {
    "id": "ilul-time",
    "word": "Ilul",
    "translation": "September",
    "phonetic": "I-lul",
    "script": "ܐܝܠܘܠ",
    "category": "time"
  },
  {
    "id": "tisrin-qadmaya-time",
    "word": "Tišrin Qadmaya",
    "translation": "October",
    "phonetic": "Tiš-rin Qad-ma-ya",
    "script": "ܬܫܪܝܢ ܩܕܡܝܐ",
    "category": "time"
  },
  {
    "id": "tisrin-hraya-time",
    "word": "Tišrin Ḥraya",
    "translation": "November",
    "phonetic": "Tiš-rin Ḥra-ya",
    "script": "ܬܫܪܝܢ ܚܪܝܐ",
    "category": "time"
  },
  {
    "id": "kanun-hraya-time",
    "word": "Kanun Ḥraya",
    "translation": "December",
    "phonetic": "Ka-nun Ḥra-ya",
    "script": "ܟܢܘܢ ܚܪܝܐ",
    "category": "time"
  },
  {
    "id": "kharta-time",
    "word": "Kharta",
    "translation": "Spring",
    "phonetic": "Khar-ta",
    "script": "ܟܪܬܐ",
    "category": "time"
  },
  {
    "id": "qayta-time",
    "word": "Qayṭa",
    "translation": "Summer",
    "phonetic": "Qay-ṭa",
    "script": "ܩܝܛܐ",
    "category": "time"
  },
  {
    "id": "tarpa-time",
    "word": "Ṭarpa",
    "translation": "Autumn/Fall",
    "phonetic": "Ṭar-pa",
    "script": "ܛܪܦܐ",
    "category": "time"
  },
  {
    "id": "sitwa-time",
    "word": "Sitwa",
    "translation": "Winter",
    "phonetic": "Sit-wa",
    "script": "ܣܬܘܐ",
    "category": "time"
  },
  {
    "id": "tina-food",
    "word": "Tīna",
    "translation": "Fig",
    "phonetic": "Tī-na",
    "script": "ܬܐܢܐ",
    "category": "food"
  },
  {
    "id": "rummana-food",
    "word": "Rummana",
    "translation": "Pomegranate",
    "phonetic": "Rum-ma-na",
    "script": "ܪܘܡܢܐ",
    "category": "food"
  },
  {
    "id": "khawkha-food",
    "word": "Khawkha",
    "translation": "Peach",
    "phonetic": "Khaw-kha",
    "script": "ܚܘܟܐ",
    "category": "food"
  },
  {
    "id": "mesmesa-food",
    "word": "Mešmeša",
    "translation": "Apricot",
    "phonetic": "Meš-me-ša",
    "script": "ܡܫܡܫܐ",
    "category": "food"
  },
  {
    "id": "kummatra-food",
    "word": "Kummatra",
    "translation": "Pear",
    "phonetic": "Kum-mat-ra",
    "script": "ܟܘܡܬܪܐ",
    "category": "food"
  },
  {
    "id": "talyana-food",
    "word": "Talyana",
    "translation": "Watermelon",
    "phonetic": "Tal-ya-na",
    "script": "ܛܠܝܢܐ",
    "category": "food"
  },
  {
    "id": "btikha-food",
    "word": "Bṭikha",
    "translation": "Melon",
    "phonetic": "Bṭi-kha",
    "script": "ܒܛܝܟܐ",
    "category": "food"
  },
  {
    "id": "limuna-food",
    "word": "Limuna",
    "translation": "Lemon",
    "phonetic": "Li-mu-na",
    "script": "ܠܝܡܘܢܐ",
    "category": "food"
  },
  {
    "id": "burtuqala-food",
    "word": "Burtuqala",
    "translation": "Orange (fruit)",
    "phonetic": "Bur-tu-qa-la",
    "script": "ܒܘܪܬܘܩܠܐ",
    "category": "food"
  },
  {
    "id": "sona-food",
    "word": "Ṣōna",
    "translation": "Dates (fruit)",
    "phonetic": "Ṣō-na",
    "script": "ܨܘܢܐ",
    "category": "food"
  },
  {
    "id": "gozta-food",
    "word": "Gōzta",
    "translation": "Walnut",
    "phonetic": "Gōz-ta",
    "script": "ܓܘܙܬܐ",
    "category": "food"
  },
  {
    "id": "loza-food",
    "word": "Lōza",
    "translation": "Almond",
    "phonetic": "Lō-za",
    "script": "ܠܘܙܐ",
    "category": "food"
  },
  {
    "id": "fistoqa-food",
    "word": "Fistōqa",
    "translation": "Pistachio",
    "phonetic": "Fis-tō-qa",
    "script": "ܦܣܬܩܐ",
    "category": "food"
  },
  {
    "id": "tuma-food",
    "word": "Tuma",
    "translation": "Garlic",
    "phonetic": "Tu-ma",
    "script": "ܬܘܡܐ",
    "category": "food"
  },
  {
    "id": "pilpila-food",
    "word": "Pilpila",
    "translation": "Pepper",
    "phonetic": "Pil-pi-la",
    "script": "ܦܠܦܠܐ",
    "category": "food"
  },
  {
    "id": "karat-food",
    "word": "Karāt",
    "translation": "Leek",
    "phonetic": "Ka-rāt",
    "script": "ܟܪܬ",
    "category": "food"
  },
  {
    "id": "khassa-food",
    "word": "Khassa",
    "translation": "Lettuce",
    "phonetic": "Khas-sa",
    "script": "ܚܣܐ",
    "category": "food"
  },
  {
    "id": "shilpa-food",
    "word": "Shilpa",
    "translation": "Eggplant",
    "phonetic": "Shil-pa",
    "script": "ܫܠܦܐ",
    "category": "food"
  },
  {
    "id": "kosa-food",
    "word": "Kōsa",
    "translation": "Zucchini",
    "phonetic": "Kō-sa",
    "script": "ܟܘܣܐ",
    "category": "food"
  },
  {
    "id": "lifta-food",
    "word": "Lifta",
    "translation": "Turnip",
    "phonetic": "Lif-ta",
    "script": "ܠܦܬܐ",
    "category": "food"
  },
  {
    "id": "gzara-food",
    "word": "Gzara",
    "translation": "Carrot",
    "phonetic": "Gza-ra",
    "script": "ܓܙܪܐ",
    "category": "food"
  },
  {
    "id": "salgam-food",
    "word": "Šalgam",
    "translation": "Radish",
    "phonetic": "Šal-gam",
    "script": "ܫܠܓܡ",
    "category": "food"
  },
  {
    "id": "luhma-d-khmara-food",
    "word": "Luḥma d-Khmara",
    "translation": "Beef",
    "phonetic": "Luḥ-ma d-Khma-ra",
    "script": "ܠܘܚܡܐ ܕܚܡܪܐ",
    "category": "food"
  },
  {
    "id": "luhma-d-arva-food",
    "word": "Luḥma d-Arva",
    "translation": "Lamb",
    "phonetic": "Luḥ-ma d-Ar-va",
    "script": "ܠܘܚܡܐ ܕܐܪܒܐ",
    "category": "food"
  },
  {
    "id": "luhma-d-khanzira-food",
    "word": "Luḥma d-Khanzira",
    "translation": "Pork",
    "phonetic": "Luḥ-ma d-Khan-zi-ra",
    "script": "ܠܘܚܡܐ ܕܚܢܙܝܪܐ",
    "category": "food"
  },
  {
    "id": "samka-food",
    "word": "Šamka",
    "translation": "Fish (general)",
    "phonetic": "Šam-ka",
    "script": "ܫܡܟܐ",
    "category": "food"
  },
  {
    "id": "qrusta-food",
    "word": "Qrusta",
    "translation": "Shrimp",
    "phonetic": "Qrus-ta",
    "script": "ܩܪܘܣܬܐ",
    "category": "food"
  },
  {
    "id": "sanduqa-home",
    "word": "Sanduqa",
    "translation": "Pot",
    "phonetic": "San-du-qa",
    "script": "ܣܢܕܘܩܐ",
    "category": "home"
  },
  {
    "id": "qarora-home",
    "word": "Qarora",
    "translation": "Kettle",
    "phonetic": "Qa-ro-ra",
    "script": "ܩܪܘܪܐ",
    "category": "home"
  },
  {
    "id": "piala-home",
    "word": "Piala",
    "translation": "Bowl",
    "phonetic": "Pia-la",
    "script": "ܦܝܠܐ",
    "category": "home"
  },
  {
    "id": "tannura-home",
    "word": "Tannura",
    "translation": "Oven",
    "phonetic": "Tan-nu-ra",
    "script": "ܬܢܘܪܐ",
    "category": "home"
  },
  {
    "id": "maqliya-home",
    "word": "Maqliya",
    "translation": "Frying Pan",
    "phonetic": "Maq-li-ya",
    "script": "ܡܩܠܝܐ",
    "category": "home"
  },
  {
    "id": "zangila-home",
    "word": "Zangīla",
    "translation": "Basket",
    "phonetic": "Zan-gī-la",
    "script": "ܙܢܓܝܠܐ",
    "category": "home"
  },
  {
    "id": "tasla-home",
    "word": "Ṭasla",
    "translation": "Tray",
    "phonetic": "Ṭas-la",
    "script": "ܛܣܠܐ",
    "category": "home"
  },
  {
    "id": "qadha-home",
    "word": "Qadḥa",
    "translation": "Pitcher",
    "phonetic": "Qad-ḥa",
    "script": "ܩܕܚܐ",
    "category": "home"
  },
  {
    "id": "mahbasta-home",
    "word": "Maḥbašta",
    "translation": "Broom",
    "phonetic": "Maḥ-baš-ta",
    "script": "ܡܚܒܫܬܐ",
    "category": "home"
  },
  {
    "id": "mapuhta-home",
    "word": "Mapuḥta",
    "translation": "Fan",
    "phonetic": "Ma-puḥ-ta",
    "script": "ܡܦܘܚܬܐ",
    "category": "home"
  },
  {
    "id": "marpita-home",
    "word": "Marpita",
    "translation": "Blanket",
    "phonetic": "Mar-pi-ta",
    "script": "ܡܪܦܝܬܐ",
    "category": "home"
  },
  {
    "id": "bestha-home",
    "word": "Bēstha",
    "translation": "Pillow",
    "phonetic": "Bēs-tha",
    "script": "ܒܝܣܬܐ",
    "category": "home"
  },
  {
    "id": "simla-home",
    "word": "Simlā",
    "translation": "Ladder",
    "phonetic": "Sim-lā",
    "script": "ܣܝܡܠܐ",
    "category": "home"
  },
  {
    "id": "gara-home",
    "word": "Gāra",
    "translation": "Roof",
    "phonetic": "Gā-ra",
    "script": "ܓܪܐ",
    "category": "home"
  },
  {
    "id": "daraga-home",
    "word": "Daraga",
    "translation": "Stairs",
    "phonetic": "Da-ra-ga",
    "script": "ܕܪܓܐ",
    "category": "home"
  },
  {
    "id": "hli-verb",
    "word": "Ḥli",
    "translation": "To Wash",
    "phonetic": "Ḥli",
    "script": "ܚܠܝ",
    "category": "verb"
  },
  {
    "id": "tbi-verb",
    "word": "Tbi",
    "translation": "To Cook",
    "phonetic": "Tbi",
    "script": "ܛܒܝ",
    "category": "verb"
  },
  {
    "id": "qli-verb",
    "word": "Qli",
    "translation": "To Fry",
    "phonetic": "Qli",
    "script": "ܩܠܝ",
    "category": "verb"
  },
  {
    "id": "ble-verb",
    "word": "Blē",
    "translation": "To Mix/Stir",
    "phonetic": "Blē",
    "script": "ܒܠܝ",
    "category": "verb"
  },
  {
    "id": "pas-verb",
    "word": "Paš",
    "translation": "To Stay/Remain",
    "phonetic": "Paš",
    "script": "ܦܫ",
    "category": "verb"
  },
  {
    "id": "npil-verb",
    "word": "Npil",
    "translation": "To Fall",
    "phonetic": "Npil",
    "script": "ܢܦܠ",
    "category": "verb"
  },
  {
    "id": "nhit-verb",
    "word": "Nḥit",
    "translation": "To Descend/Go down",
    "phonetic": "Nḥit",
    "script": "ܢܚܬ",
    "category": "verb"
  },
  {
    "id": "sliq-verb",
    "word": "Sliq",
    "translation": "To Ascend/Go up",
    "phonetic": "Sliq",
    "script": "ܣܠܩ",
    "category": "verb"
  },
  {
    "id": "pnia-verb",
    "word": "Pniā",
    "translation": "To Turn",
    "phonetic": "Pni-ā",
    "script": "ܦܢܝܐ",
    "category": "verb"
  },
  {
    "id": "gdil-verb",
    "word": "Gdil",
    "translation": "To Grow",
    "phonetic": "Gdil",
    "script": "ܓܕܠ",
    "category": "verb"
  },
  {
    "id": "qtil-verb",
    "word": "Qtil",
    "translation": "To Kill",
    "phonetic": "Qtil",
    "script": "ܩܛܠ",
    "category": "verb"
  },
  {
    "id": "hyi-verb",
    "word": "Ḥyi",
    "translation": "To Live",
    "phonetic": "Ḥyi",
    "script": "ܚܝܝ",
    "category": "verb"
  },
  {
    "id": "myi-verb",
    "word": "Myi",
    "translation": "To Die",
    "phonetic": "Myi",
    "script": "ܡܝܬ",
    "category": "verb"
  },
  {
    "id": "tli-verb",
    "word": "Tli",
    "translation": "To Hang",
    "phonetic": "Tli",
    "script": "ܬܠܝ",
    "category": "verb"
  },
  {
    "id": "bni-verb",
    "word": "Bni",
    "translation": "To Build",
    "phonetic": "Bni",
    "script": "ܒܢܝ",
    "category": "verb"
  },
  {
    "id": "hrib-verb",
    "word": "Ḥrib",
    "translation": "To Destroy",
    "phonetic": "Ḥrib",
    "script": "ܚܪܒ",
    "category": "verb"
  },
  {
    "id": "pli-verb",
    "word": "Pli",
    "translation": "To Work/Plow",
    "phonetic": "Pli",
    "script": "ܦܠܚ",
    "category": "verb"
  },
  {
    "id": "zri-verb",
    "word": "Zri",
    "translation": "To Plant/Sow",
    "phonetic": "Zri",
    "script": "ܙܪܥ",
    "category": "verb"
  },
  {
    "id": "hsid-verb",
    "word": "Ḥṣid",
    "translation": "To Harvest",
    "phonetic": "Ḥṣid",
    "script": "ܚܨܕ",
    "category": "verb"
  },
  {
    "id": "nsi-verb",
    "word": "Nši",
    "translation": "To Forget",
    "phonetic": "Nši",
    "script": "ܢܫܝ",
    "category": "verb"
  },
  {
    "id": "dkhir-verb",
    "word": "Dkhir",
    "translation": "To Remember",
    "phonetic": "Dkhir",
    "script": "ܕܟܪ",
    "category": "verb"
  },
  {
    "id": "hsib-verb",
    "word": "Ḥšib",
    "translation": "To Think",
    "phonetic": "Ḥšib",
    "script": "ܚܫܒ",
    "category": "verb"
  },
  {
    "id": "mlil-verb",
    "word": "Mlil",
    "translation": "To Speak/Talk",
    "phonetic": "Mlil",
    "script": "ܡܠܠ",
    "category": "verb"
  },
  {
    "id": "sqi-verb",
    "word": "Šqi",
    "translation": "To Be Silent",
    "phonetic": "Šqi",
    "script": "ܫܩܝ",
    "category": "verb"
  },
  {
    "id": "q-a-verb",
    "word": "Q'ā",
    "translation": "To Cry/Shout",
    "phonetic": "Q'ā",
    "script": "ܩܥܐ",
    "category": "verb"
  },
  {
    "id": "zmer-verb",
    "word": "Zmēr",
    "translation": "To Sing",
    "phonetic": "Zmēr",
    "script": "ܙܡܪ",
    "category": "verb"
  },
  {
    "id": "rqid-verb",
    "word": "Rqiḏ",
    "translation": "To Dance",
    "phonetic": "Rqi-ḏ",
    "script": "ܪܩܕ",
    "category": "verb"
  },
  {
    "id": "ylib-verb",
    "word": "Ylib",
    "translation": "To Study/Learn",
    "phonetic": "Ylib",
    "script": "ܝܠܦ",
    "category": "verb"
  },
  {
    "id": "qle-verb",
    "word": "Qlē",
    "translation": "To Teach",
    "phonetic": "Qlē",
    "script": "ܩܠܐ",
    "category": "verb"
  },
  {
    "id": "sbi-verb",
    "word": "Sbi",
    "translation": "To Satisfy/Be full",
    "phonetic": "Sbi",
    "script": "ܣܒܥ",
    "category": "verb"
  },
  {
    "id": "kpin-verb",
    "word": "Kpin",
    "translation": "To Be hungry",
    "phonetic": "Kpin",
    "script": "ܟܦܢ",
    "category": "verb"
  },
  {
    "id": "shi-verb",
    "word": "Ṣhi",
    "translation": "To Be thirsty",
    "phonetic": "Ṣhi",
    "script": "ܨܗܝ",
    "category": "verb"
  },
  {
    "id": "lbis-verb",
    "word": "Lbiš",
    "translation": "To Wear/Dress",
    "phonetic": "Lbiš",
    "script": "ܠܒܫ",
    "category": "verb"
  },
  {
    "id": "slih-verb",
    "word": "Šliḥ",
    "translation": "To Undress",
    "phonetic": "Šliḥ",
    "script": "ܫܠܚ",
    "category": "verb"
  },
  {
    "id": "rkiv-verb",
    "word": "Rkiv",
    "translation": "To Ride",
    "phonetic": "Rkiv",
    "script": "ܪܟܒ",
    "category": "verb"
  },
  {
    "id": "nhit-to-get-down",
    "word": "Nḥit",
    "translation": "To Get down/Descend",
    "phonetic": "Nḥit",
    "script": "ܢܚܬ",
    "category": "verb"
  },
  {
    "id": "pqid-verb",
    "word": "Pqiḏ",
    "translation": "To Order/Command",
    "phonetic": "Pqi-ḏ",
    "script": "ܦܩܕ",
    "category": "verb"
  },
  {
    "id": "smi-verb",
    "word": "Šmi",
    "translation": "To Obey",
    "phonetic": "Šmi",
    "script": "ܫܡܥ",
    "category": "verb"
  },
  {
    "id": "sni-verb",
    "word": "Sni",
    "translation": "To Hate",
    "phonetic": "Sni",
    "script": "ܣܢܐ",
    "category": "verb"
  },
  {
    "id": "hib-verb",
    "word": "Ḥib",
    "translation": "To Love",
    "phonetic": "Ḥib",
    "script": "ܚܒ",
    "category": "verb"
  },
  {
    "id": "nsi-to-kiss",
    "word": "Nši",
    "translation": "To Kiss",
    "phonetic": "Nši",
    "script": "ܢܫܩ",
    "category": "verb"
  },
  {
    "id": "hbiq-verb",
    "word": "Ḥbiq",
    "translation": "To Hug/Embrace",
    "phonetic": "Ḥbiq",
    "script": "ܚܒܩ",
    "category": "verb"
  },
  {
    "id": "para-animal",
    "word": "Para",
    "translation": "Cow",
    "phonetic": "Pa-ra",
    "script": "ܦܪܐ",
    "category": "animal"
  },
  {
    "id": "tarpa-animal",
    "word": "Ṭarpa",
    "translation": "Goat",
    "phonetic": "Ṭar-pa",
    "script": "ܛܪܦܐ",
    "category": "animal"
  },
  {
    "id": "khanzira-animal",
    "word": "Khanzira",
    "translation": "Pig",
    "phonetic": "Khan-zi-ra",
    "script": "ܚܢܙܝܪܐ",
    "category": "animal"
  },
  {
    "id": "dabba-animal",
    "word": "Dabba",
    "translation": "Bear",
    "phonetic": "Dab-ba",
    "script": "ܕܒܐ",
    "category": "animal"
  },
  {
    "id": "diba-animal",
    "word": "Dība",
    "translation": "Wolf",
    "phonetic": "Dī-ba",
    "script": "ܕܝܒܐ",
    "category": "animal"
  },
  {
    "id": "talpa-animal",
    "word": "Talpa",
    "translation": "Fox",
    "phonetic": "Tal-pa",
    "script": "ܬܠܦܐ",
    "category": "animal"
  },
  {
    "id": "arnava-animal",
    "word": "Arnava",
    "translation": "Rabbit",
    "phonetic": "Ar-na-va",
    "script": "ܐܪܢܒܐ",
    "category": "animal"
  },
  {
    "id": "para-mouse",
    "word": "Pāra",
    "translation": "Mouse/Rat",
    "phonetic": "Pā-ra",
    "script": "ܦܪܐ",
    "category": "animal"
  },
  {
    "id": "namla-animal",
    "word": "Namla",
    "translation": "Ant",
    "phonetic": "Nam-la",
    "script": "ܢܡܠܐ",
    "category": "animal"
  },
  {
    "id": "dborta-animal",
    "word": "Dbōrta",
    "translation": "Bee",
    "phonetic": "Dbōr-ta",
    "script": "ܕܒܘܪܬܐ",
    "category": "animal"
  },
  {
    "id": "tayra-animal",
    "word": "Ṭayra",
    "translation": "Bird",
    "phonetic": "Ṭay-ra",
    "script": "ܛܝܪܐ",
    "category": "animal"
  },
  {
    "id": "nisra-animal",
    "word": "Nišra",
    "translation": "Eagle",
    "phonetic": "Niš-ra",
    "script": "ܢܫܪܐ",
    "category": "animal"
  },
  {
    "id": "tarnagolta-animal",
    "word": "Tarnagōlta",
    "translation": "Rooster/Hen",
    "phonetic": "Tar-na-gōl-ta",
    "script": "ܬܪܢܓܘܠܬܐ",
    "category": "animal"
  },
  {
    "id": "baroza-animal",
    "word": "Barōza",
    "translation": "Duck",
    "phonetic": "Ba-rō-za",
    "script": "ܒܪܘܙܐ",
    "category": "animal"
  },
  {
    "id": "wazza-animal",
    "word": "Wazza",
    "translation": "Goose",
    "phonetic": "Waz-za",
    "script": "ܘܙܐ",
    "category": "animal"
  },
  {
    "id": "yona-animal",
    "word": "Yōna",
    "translation": "Dove/Pigeon",
    "phonetic": "Yō-na",
    "script": "ܝܘܢܐ",
    "category": "animal"
  },
  {
    "id": "hiwya-animal",
    "word": "Ḥiwya",
    "translation": "Snake/Serpent",
    "phonetic": "Ḥiw-ya",
    "script": "ܚܘܝܐ",
    "category": "animal"
  },
  {
    "id": "kurpada-animal",
    "word": "Kurpada",
    "translation": "Frog",
    "phonetic": "Kur-pa-da",
    "script": "ܟܘܪܦܕܐ",
    "category": "animal"
  },
  {
    "id": "sona-animal",
    "word": "Šōna",
    "translation": "Lizard",
    "phonetic": "Šō-na",
    "script": "ܫܘܢܐ",
    "category": "animal"
  },
  {
    "id": "parpasa-animal",
    "word": "Parpāša",
    "translation": "Butterfly",
    "phonetic": "Par-pā-ša",
    "script": "ܦܪܦܫܐ",
    "category": "animal"
  },
  {
    "id": "daduna-animal",
    "word": "Dadūna",
    "translation": "Fly",
    "phonetic": "Da-dū-na",
    "script": "ܕܕܘܢܐ",
    "category": "animal"
  },
  {
    "id": "qarda-animal",
    "word": "Qarda",
    "translation": "Mosquito",
    "phonetic": "Qar-da",
    "script": "ܩܪܕܐ",
    "category": "animal"
  },
  {
    "id": "gamal-animal",
    "word": "Gamal",
    "translation": "Camel",
    "phonetic": "Ga-mal",
    "script": "ܓܡܠ",
    "category": "animal"
  },
  {
    "id": "pila-animal",
    "word": "Pīla",
    "translation": "Elephant",
    "phonetic": "Pī-la",
    "script": "ܦܝܠܐ",
    "category": "animal"
  },
  {
    "id": "qopa-animal",
    "word": "Qōpa",
    "translation": "Monkey",
    "phonetic": "Qō-pa",
    "script": "ܩܘܦܐ",
    "category": "animal"
  },
  {
    "id": "smaya-nature",
    "word": "Šmaya",
    "translation": "Sky/Heaven",
    "phonetic": "Šma-ya",
    "script": "ܫܡܝܐ",
    "category": "nature"
  },
  {
    "id": "ar-a-nature",
    "word": "Ar'a",
    "translation": "Earth/Ground",
    "phonetic": "Ar-'a",
    "script": "ܐܪܥܐ",
    "category": "nature"
  },
  {
    "id": "shuna-nature",
    "word": "Shuna",
    "translation": "Stone/Rock",
    "phonetic": "Shu-na",
    "script": "ܫܘܢܐ",
    "category": "nature"
  },
  {
    "id": "khala-nature",
    "word": "Khala",
    "translation": "Sand",
    "phonetic": "Kha-la",
    "script": "ܚܠܐ",
    "category": "nature"
  },
  {
    "id": "tina-nature",
    "word": "Ṭīna",
    "translation": "Mud/Clay",
    "phonetic": "Ṭī-na",
    "script": "ܛܝܢܐ",
    "category": "nature"
  },
  {
    "id": "maya-nature",
    "word": "Mayā",
    "translation": "Water (plural)",
    "phonetic": "Ma-yā",
    "script": "ܡܝܐ",
    "category": "nature"
  },
  {
    "id": "rama-nature",
    "word": "Rāma",
    "translation": "Thunder",
    "phonetic": "Rā-ma",
    "script": "ܪܥܡܐ",
    "category": "nature"
  },
  {
    "id": "barqa-nature",
    "word": "Barqa",
    "translation": "Lightning",
    "phonetic": "Bar-qa",
    "script": "ܒܪܩܐ",
    "category": "nature"
  },
  {
    "id": "qesta-nature",
    "word": "Qešta",
    "translation": "Rainbow",
    "phonetic": "Qeš-ta",
    "script": "ܩܫܬܐ",
    "category": "nature"
  },
  {
    "id": "bre-nature",
    "word": "Brē",
    "translation": "Desert",
    "phonetic": "Brē",
    "script": "ܒܪܐ",
    "category": "nature"
  },
  {
    "id": "midbra-nature",
    "word": "Midbrā",
    "translation": "Wilderness",
    "phonetic": "Mid-brā",
    "script": "ܡܕܒܪܐ",
    "category": "nature"
  },
  {
    "id": "garra-nature",
    "word": "Garra",
    "translation": "Cave",
    "phonetic": "Gar-ra",
    "script": "ܓܪܐ",
    "category": "nature"
  },
  {
    "id": "dasta-nature",
    "word": "Dašta",
    "translation": "Plain/Field",
    "phonetic": "Daš-ta",
    "script": "ܕܫܬܐ",
    "category": "nature"
  },
  {
    "id": "gazarta-nature",
    "word": "Gāzarta",
    "translation": "Island",
    "phonetic": "Gā-zar-ta",
    "script": "ܓܙܪܬܐ",
    "category": "nature"
  },
  {
    "id": "qesa-nature",
    "word": "Qešā",
    "translation": "Forest/Woods",
    "phonetic": "Qe-šā",
    "script": "ܩܫܐ",
    "category": "nature"
  },
  {
    "id": "re-uta-nature",
    "word": "Rē'uta",
    "translation": "Pasture",
    "phonetic": "Rē-'u-ta",
    "script": "ܪܥܘܬܐ",
    "category": "nature"
  },
  {
    "id": "yabal-nature",
    "word": "Yabal",
    "translation": "Hill",
    "phonetic": "Ya-bal",
    "script": "ܝܒܠ",
    "category": "nature"
  },
  {
    "id": "goba-nature",
    "word": "Gōba",
    "translation": "Valley",
    "phonetic": "Gō-ba",
    "script": "ܓܘܒܐ",
    "category": "nature"
  },
  {
    "id": "gaba-body",
    "word": "Gaba",
    "translation": "Shoulder",
    "phonetic": "Ga-ba",
    "script": "ܓܒܐ",
    "category": "body"
  },
  {
    "id": "khada-body",
    "word": "Khada",
    "translation": "Breast/Chest",
    "phonetic": "Kha-da",
    "script": "ܚܕܐ",
    "category": "body"
  },
  {
    "id": "sila-body",
    "word": "Ṣilā",
    "translation": "Rib",
    "phonetic": "Ṣi-lā",
    "script": "ܨܠܥܐ",
    "category": "body"
  },
  {
    "id": "kasa-belly",
    "word": "Kasā",
    "translation": "Belly/Abdomen",
    "phonetic": "Ka-sā",
    "script": "ܟܣܐ",
    "category": "body"
  },
  {
    "id": "hasa-body",
    "word": "Ḥaṣā",
    "translation": "Waist/Lower back",
    "phonetic": "Ḥa-ṣā",
    "script": "ܚܨܐ",
    "category": "body"
  },
  {
    "id": "pakhda-body",
    "word": "Pakhda",
    "translation": "Thigh",
    "phonetic": "Pakh-da",
    "script": "ܦܟܕܐ",
    "category": "body"
  },
  {
    "id": "saqa-body",
    "word": "Šāqa",
    "translation": "Leg",
    "phonetic": "Šā-qa",
    "script": "ܫܩܐ",
    "category": "body"
  },
  {
    "id": "aqla-body",
    "word": "Aqla",
    "translation": "Ankle",
    "phonetic": "Aq-la",
    "script": "ܥܩܠܐ",
    "category": "body"
  },
  {
    "id": "siv-a-toe",
    "word": "Ṣiv'a",
    "translation": "Toe",
    "phonetic": "Ṣiv-'a",
    "script": "ܨܒܥܐ",
    "category": "body"
  },
  {
    "id": "tipra-body",
    "word": "Ṭipra",
    "translation": "Nail/Fingernail",
    "phonetic": "Ṭip-ra",
    "script": "ܛܦܪܐ",
    "category": "body"
  },
  {
    "id": "karsa-body",
    "word": "Karsa",
    "translation": "Bone",
    "phonetic": "Kar-sa",
    "script": "ܟܪܣܐ",
    "category": "body"
  },
  {
    "id": "dma-body",
    "word": "Dma",
    "translation": "Blood",
    "phonetic": "Dma",
    "script": "ܕܡܐ",
    "category": "body"
  },
  {
    "id": "nasma-body",
    "word": "Našma",
    "translation": "Breath/Soul",
    "phonetic": "Naš-ma",
    "script": "ܢܫܡܐ",
    "category": "body"
  },
  {
    "id": "napsa-body",
    "word": "Napša",
    "translation": "Soul/Life",
    "phonetic": "Nap-ša",
    "script": "ܢܦܫܐ",
    "category": "body"
  },
  {
    "id": "reha-body",
    "word": "Rēha",
    "translation": "Smell/Scent",
    "phonetic": "Rē-ha",
    "script": "ܪܝܚܐ",
    "category": "body"
  },
  {
    "id": "ta-ma-body",
    "word": "Ṭa'ma",
    "translation": "Taste",
    "phonetic": "Ṭa-'ma",
    "script": "ܛܥܡܐ",
    "category": "body"
  },
  {
    "id": "qala-body",
    "word": "Qāla",
    "translation": "Voice",
    "phonetic": "Qā-la",
    "script": "ܩܠܐ",
    "category": "body"
  },
  {
    "id": "dme-body",
    "word": "Dmē",
    "translation": "Tears",
    "phonetic": "Dmē",
    "script": "ܕܡܥܐ",
    "category": "body"
  },
  {
    "id": "rukha-body",
    "word": "Rukha",
    "translation": "Saliva/Spit",
    "phonetic": "Ru-kha",
    "script": "ܪܘܟܐ",
    "category": "body"
  },
  {
    "id": "saptha-body",
    "word": "Šaptha",
    "translation": "Lip",
    "phonetic": "Šap-tha",
    "script": "ܫܦܬܐ",
    "category": "body"
  },
  {
    "id": "gavina-body",
    "word": "Gavīna",
    "translation": "Eyebrow",
    "phonetic": "Ga-vī-na",
    "script": "ܓܒܝܢܐ",
    "category": "body"
  },
  {
    "id": "sep-a-body",
    "word": "Šep'a",
    "translation": "Eyelash",
    "phonetic": "Šep-'a",
    "script": "ܫܦܥܐ",
    "category": "body"
  },
  {
    "id": "daqna-body",
    "word": "Daqna",
    "translation": "Beard",
    "phonetic": "Daq-na",
    "script": "ܕܩܢܐ",
    "category": "body"
  },
  {
    "id": "sbarta-body",
    "word": "Sbarta",
    "translation": "Mustache",
    "phonetic": "Sbar-ta",
    "script": "ܣܒܪܬܐ",
    "category": "body"
  },
  {
    "id": "qadla-body",
    "word": "Qādla",
    "translation": "Neck",
    "phonetic": "Qād-la",
    "script": "ܩܕܠܐ",
    "category": "body"
  },
  {
    "id": "gargartha-body",
    "word": "Gargartha",
    "translation": "Throat",
    "phonetic": "Gar-gar-tha",
    "script": "ܓܪܓܪܬܐ",
    "category": "body"
  },
  {
    "id": "nakhta-clothing",
    "word": "Nakhta",
    "translation": "Dress",
    "phonetic": "Nakh-ta",
    "script": "ܢܚܬܐ",
    "category": "clothing"
  },
  {
    "id": "taylasa-clothing",
    "word": "Ṭaylasa",
    "translation": "Veil/Scarf",
    "phonetic": "Ṭay-la-sa",
    "script": "ܛܝܠܣܐ",
    "category": "clothing"
  },
  {
    "id": "zunara-clothing",
    "word": "Zunara",
    "translation": "Belt",
    "phonetic": "Zu-na-ra",
    "script": "ܙܢܪܐ",
    "category": "clothing"
  },
  {
    "id": "sarwala-clothing",
    "word": "Sarwāla",
    "translation": "Trousers",
    "phonetic": "Sar-wā-la",
    "script": "ܣܪܘܠܐ",
    "category": "clothing"
  },
  {
    "id": "quptha-clothing",
    "word": "Quptha",
    "translation": "Coat",
    "phonetic": "Qup-tha",
    "script": "ܩܘܦܬܐ",
    "category": "clothing"
  },
  {
    "id": "jubba-clothing",
    "word": "Jubba",
    "translation": "Robe",
    "phonetic": "Jub-ba",
    "script": "ܓܘܒܐ",
    "category": "clothing"
  },
  {
    "id": "idara-clothing",
    "word": "Idara",
    "translation": "Sleeve",
    "phonetic": "I-da-ra",
    "script": "ܐܝܕܪܐ",
    "category": "clothing"
  },
  {
    "id": "geba-clothing",
    "word": "Gēba",
    "translation": "Pocket",
    "phonetic": "Gē-ba",
    "script": "ܓܝܒܐ",
    "category": "clothing"
  },
  {
    "id": "qnata-clothing",
    "word": "Qnāta",
    "translation": "Button",
    "phonetic": "Qnā-ta",
    "script": "ܩܢܬܐ",
    "category": "clothing"
  },
  {
    "id": "khayta-clothing",
    "word": "Khayṭa",
    "translation": "Thread",
    "phonetic": "Khay-ṭa",
    "script": "ܚܝܛܐ",
    "category": "clothing"
  },
  {
    "id": "makhta-clothing",
    "word": "Makhṭa",
    "translation": "Needle",
    "phonetic": "Makh-ṭa",
    "script": "ܡܟܬܐ",
    "category": "clothing"
  },
  {
    "id": "qasa-clothing",
    "word": "Qaṣa",
    "translation": "Scissors",
    "phonetic": "Qa-ṣa",
    "script": "ܩܨܐ",
    "category": "clothing"
  },
  {
    "id": "ana-noun",
    "word": "Ana",
    "translation": "I",
    "phonetic": "A-na",
    "script": "ܐܢܐ",
    "category": "noun"
  },
  {
    "id": "at-noun",
    "word": "At",
    "translation": "You (masc. sing.)",
    "phonetic": "At",
    "script": "ܐܢܬ",
    "category": "noun"
  },
  {
    "id": "ati-noun",
    "word": "Ati",
    "translation": "You (fem. sing.)",
    "phonetic": "A-ti",
    "script": "ܐܢܬܝ",
    "category": "noun"
  },
  {
    "id": "awa-noun",
    "word": "Awa",
    "translation": "He",
    "phonetic": "A-wa",
    "script": "ܗܘ",
    "category": "noun"
  },
  {
    "id": "aya-noun",
    "word": "Aya",
    "translation": "She",
    "phonetic": "A-ya",
    "script": "ܗܝ",
    "category": "noun"
  },
  {
    "id": "akhnan-noun",
    "word": "Akhnan",
    "translation": "We",
    "phonetic": "Akh-nan",
    "script": "ܐܚܢܢ",
    "category": "noun"
  },
  {
    "id": "atwon-noun",
    "word": "Atwon",
    "translation": "You (masc. pl.)",
    "phonetic": "At-won",
    "script": "ܐܢܬܘܢ",
    "category": "noun"
  },
  {
    "id": "aten-noun",
    "word": "Atēn",
    "translation": "You (fem. pl.)",
    "phonetic": "A-tēn",
    "script": "ܐܢܬܝܢ",
    "category": "noun"
  },
  {
    "id": "ane-noun",
    "word": "Anē",
    "translation": "They (masc.)",
    "phonetic": "A-nē",
    "script": "ܐܢܝ",
    "category": "noun"
  },
  {
    "id": "anen-noun",
    "word": "Anēn",
    "translation": "They (fem.)",
    "phonetic": "A-nēn",
    "script": "ܐܢܝܢ",
    "category": "noun"
  },
  {
    "id": "kul-adjective",
    "word": "Kul",
    "translation": "All/Every",
    "phonetic": "Kul",
    "script": "ܟܠ",
    "category": "adjective"
  },
  {
    "id": "kule-noun",
    "word": "Kūlē",
    "translation": "Everyone",
    "phonetic": "Kū-lē",
    "script": "ܟܠܗ",
    "category": "noun"
  },
  {
    "id": "meddem-noun",
    "word": "Meddem",
    "translation": "Something",
    "phonetic": "Med-dem",
    "script": "ܡܕܡ",
    "category": "noun"
  },
  {
    "id": "la-khit-noun",
    "word": "La Khit",
    "translation": "Nothing",
    "phonetic": "La Khit",
    "script": "ܠܐ ܚܬ",
    "category": "noun"
  },
  {
    "id": "hada-noun",
    "word": "Haḏā",
    "translation": "This (masc.)",
    "phonetic": "Ha-ḏā",
    "script": "ܗܕܐ",
    "category": "noun"
  },
  {
    "id": "hade-noun",
    "word": "Haḏē",
    "translation": "This (fem.)",
    "phonetic": "Ha-ḏē",
    "script": "ܗܕܐ",
    "category": "noun"
  },
  {
    "id": "haw-noun",
    "word": "Haw",
    "translation": "That (masc.)",
    "phonetic": "Haw",
    "script": "ܗܘ",
    "category": "noun"
  },
  {
    "id": "haye-noun",
    "word": "Hayē",
    "translation": "That (fem.)",
    "phonetic": "Ha-yē",
    "script": "ܗܝ",
    "category": "noun"
  },
  {
    "id": "halen-noun",
    "word": "Hālen",
    "translation": "These",
    "phonetic": "Hā-len",
    "script": "ܗܠܝܢ",
    "category": "noun"
  },
  {
    "id": "hanon-noun",
    "word": "Hānōn",
    "translation": "Those",
    "phonetic": "Hā-nōn",
    "script": "ܗܢܘܢ",
    "category": "noun"
  },
  {
    "id": "raba-many",
    "word": "Raba",
    "translation": "Many/Much",
    "phonetic": "Ra-ba",
    "script": "ܪܒܐ",
    "category": "adjective"
  },
  {
    "id": "zo-a-adjective",
    "word": "Zō'a",
    "translation": "Few/Little",
    "phonetic": "Zō-'a",
    "script": "ܙܥܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "sapira-adjective",
    "word": "Šapirā",
    "translation": "Beautiful/Good",
    "phonetic": "Ša-pi-rā",
    "script": "ܫܦܝܪܐ",
    "category": "adjective"
  },
  {
    "id": "bisa-adjective",
    "word": "Bīša",
    "translation": "Bad/Evil",
    "phonetic": "Bī-ša",
    "script": "ܒܝܫܐ",
    "category": "adjective"
  },
  {
    "id": "hadta-adjective",
    "word": "Ḥadṯa",
    "translation": "New",
    "phonetic": "Ḥad-ṯa",
    "script": "ܚܕܬܐ",
    "category": "adjective"
  },
  {
    "id": "atiqa-old",
    "word": "'Atiqa",
    "translation": "Old/Ancient",
    "phonetic": "'A-ti-qa",
    "script": "ܥܬܝܩܐ",
    "category": "adjective"
  },
  {
    "id": "yaqura-precious",
    "word": "Yaqurā",
    "translation": "Precious/Heavy",
    "phonetic": "Ya-qu-rā",
    "script": "ܝܩܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "qalila-adjective",
    "word": "Qalīlā",
    "translation": "Light/Easy",
    "phonetic": "Qa-lī-lā",
    "script": "ܩܠܝܠܐ",
    "category": "adjective"
  },
  {
    "id": "khwara-adjective",
    "word": "Khwārā",
    "translation": "White/Pure",
    "phonetic": "Khwā-rā",
    "script": "ܚܘܪܐ",
    "category": "adjective"
  },
  {
    "id": "tuvra-adjective",
    "word": "Ṭuvrā",
    "translation": "Clean/Pure",
    "phonetic": "Ṭuv-rā",
    "script": "ܛܘܒܪܐ",
    "category": "adjective"
  },
  {
    "id": "tanpa-adjective",
    "word": "Ṭanpā",
    "translation": "Dirty/Unclean",
    "phonetic": "Ṭan-pā",
    "script": "ܛܢܦܐ",
    "category": "adjective"
  },
  {
    "id": "halya-adjective",
    "word": "Halyā",
    "translation": "Sweet",
    "phonetic": "Hal-yā",
    "script": "ܚܠܝܐ",
    "category": "adjective"
  },
  {
    "id": "marira-adjective",
    "word": "Marirā",
    "translation": "Bitter",
    "phonetic": "Ma-ri-rā",
    "script": "ܡܪܝܪܐ",
    "category": "adjective"
  },
  {
    "id": "melya-adjective",
    "word": "Melyā",
    "translation": "Full",
    "phonetic": "Mel-yā",
    "script": "ܡܠܝܐ",
    "category": "adjective"
  },
  {
    "id": "sriqa-adjective",
    "word": "Sriqa",
    "translation": "Empty",
    "phonetic": "Sri-qa",
    "script": "ܣܪܝܩܐ",
    "category": "adjective"
  },
  {
    "id": "ana-itwan-phrase",
    "word": "Ana Itwan",
    "translation": "I am here",
    "phonetic": "A-na It-wan",
    "script": "ܐܢܐ ܐܝܬܘܢ",
    "category": "phrase"
  },
  {
    "id": "la-yadin-ana-phrase",
    "word": "La Yadin ana",
    "translation": "I don't know",
    "phonetic": "La Ya-din a-na",
    "script": "ܠܐ ܝܕܥ ܐܢܐ",
    "category": "phrase"
  },
  {
    "id": "yadin-ana-phrase",
    "word": "Yadin ana",
    "translation": "I know",
    "phonetic": "Ya-din a-na",
    "script": "ܝܕܥ ܐܢܐ",
    "category": "phrase"
  },
  {
    "id": "ba-en-ana-phrase",
    "word": "Ba'en ana",
    "translation": "I want",
    "phonetic": "Ba-'en a-na",
    "script": "ܒܥܐ ܐܢܐ",
    "category": "phrase"
  },
  {
    "id": "la-ba-en-phrase",
    "word": "La Ba'en",
    "translation": "I don't want",
    "phonetic": "La Ba-'en",
    "script": "ܠܐ ܒܥܐ",
    "category": "phrase"
  },
  {
    "id": "kamen-khit-phrase",
    "word": "Kamen Khit",
    "translation": "One more time",
    "phonetic": "Ka-men Khit",
    "script": "ܟܡܢ ܚܕܐ",
    "category": "phrase"
  },
  {
    "id": "min-fadhlokh-phrase",
    "word": "Min Fadhlokh",
    "translation": "Please (to male)",
    "phonetic": "Min Fadh-lokh",
    "script": "ܡܢ ܦܕܠܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "min-fadhlakh-phrase",
    "word": "Min Fadhlakh",
    "translation": "Please (to female)",
    "phonetic": "Min Fadh-lakh",
    "script": "ܡܢ ܦܕܠܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "la-marri-phrase",
    "word": "La Marri",
    "translation": "Don't worry",
    "phonetic": "La Mar-ri",
    "script": "ܠܐ ܡܪܝ",
    "category": "phrase"
  },
  {
    "id": "kheena-adjective",
    "word": "Kheena",
    "translation": "Slowly",
    "phonetic": "Khee-na",
    "script": "ܟܝܢܐ",
    "category": "adjective"
  },
  {
    "id": "qalula-quickly",
    "word": "Qalula",
    "translation": "Quickly",
    "phonetic": "Qa-lu-la",
    "script": "ܩܠܘܠܐ",
    "category": "adjective"
  },
  {
    "id": "sapir-adjective",
    "word": "Šapir",
    "translation": "Well/Good",
    "phonetic": "Ša-pir",
    "script": "ܫܦܝܪ",
    "category": "adjective"
  },
  {
    "id": "amin-phrase",
    "word": "Amin",
    "translation": "Amen/Truly",
    "phonetic": "A-min",
    "script": "ܐܡܝܢ",
    "category": "phrase"
  },
  {
    "id": "barikh-mor-phrase",
    "word": "Barikh Mor",
    "translation": "Bless us, Lord",
    "phonetic": "Ba-rikh Mor",
    "script": "ܒܪܝܟ ܡܪܝ",
    "category": "phrase"
  },
  {
    "id": "safa-time",
    "word": "Safa",
    "translation": "Morning",
    "phonetic": "Sa-fa",
    "script": "ܨܦܪܐ",
    "category": "time"
  },
  {
    "id": "tsafra-taba-greeting",
    "word": "Tsafra Taba",
    "translation": "Good morning",
    "phonetic": "Tsaf-ra Ta-ba",
    "script": "ܨܦܪܐ ܛܒܐ",
    "category": "greeting"
  },
  {
    "id": "ramsha-taba-greeting",
    "word": "Ramsha Taba",
    "translation": "Good evening",
    "phonetic": "Ram-sha Ta-ba",
    "script": "ܪܡܫܐ ܛܒܐ",
    "category": "greeting"
  },
  {
    "id": "lele-taba-greeting",
    "word": "Lele Taba",
    "translation": "Good night",
    "phonetic": "Le-le Ta-ba",
    "script": "ܠܠܝܐ ܛܒܐ",
    "category": "greeting"
  },
  {
    "id": "brakhta-noun",
    "word": "Brakhta",
    "translation": "Blessing",
    "phonetic": "Brakh-ta",
    "script": "ܒܪܟܬܐ",
    "category": "noun"
  },
  {
    "id": "khaya-taba-phrase",
    "word": "Khaya Taba",
    "translation": "Long life / Good health",
    "phonetic": "Kha-ya Ta-ba",
    "script": "ܚܝܐ ܛܒܐ",
    "category": "phrase"
  },
  {
    "id": "mabrukha-phrase",
    "word": "Mabrukha",
    "translation": "Congratulations",
    "phonetic": "Mab-ru-kha",
    "script": "ܡܒܪܘܟܐ",
    "category": "phrase"
  },
  {
    "id": "eda-breekha-phrase",
    "word": "Eda Breekha",
    "translation": "Merry Christmas",
    "phonetic": "E-da Bree-kha",
    "script": "ܥܐܕܐ ܒܪܝܟܐ",
    "category": "phrase"
  },
  {
    "id": "shatta-breekha-phrase",
    "word": "Shatta Breekha",
    "translation": "Happy New Year",
    "phonetic": "Shat-ta Bree-kha",
    "script": "ܫܢܬܐ ܒܪܝܟܬܐ",
    "category": "phrase"
  },
  {
    "id": "shata-d-khaye-phrase",
    "word": "Shata d'Khaye",
    "translation": "Year of life (birthday wish)",
    "phonetic": "Sha-ta d-Kha-ye",
    "script": "ܫܢܬܐ ܕܚܝܐ",
    "category": "phrase"
  },
  {
    "id": "khat-bokh-phrase",
    "word": "Khat Bokh",
    "translation": "I love you (to male)",
    "phonetic": "Khat Bo-kh",
    "script": "ܟܬ ܒܘܟ",
    "category": "phrase",
    "gender": "to-male"
  },
  {
    "id": "khat-bakh-phrase",
    "word": "Khat Bakh",
    "translation": "I love you (to female)",
    "phonetic": "Khat Ba-kh",
    "script": "ܟܬ ܒܟ",
    "category": "phrase",
    "gender": "to-female"
  },
  {
    "id": "khuba-emotion",
    "word": "Khuba",
    "translation": "Love",
    "phonetic": "Khu-ba",
    "script": "ܚܘܒܐ",
    "category": "emotion"
  },
  {
    "id": "khwab-noun",
    "word": "Khwab",
    "translation": "Friend (male)",
    "phonetic": "Khwab",
    "script": "ܚܒܪܐ",
    "category": "noun"
  },
  {
    "id": "khwarta-noun",
    "word": "Khwarta",
    "translation": "Friend (female)",
    "phonetic": "Khwar-ta",
    "script": "ܚܒܪܬܐ",
    "category": "noun"
  },
  {
    "id": "ate-verb",
    "word": "Ate",
    "translation": "Come / Coming",
    "phonetic": "A-te",
    "script": "ܐܬܐ",
    "category": "verb"
  },
  {
    "id": "yatib-verb",
    "word": "Yatib",
    "translation": "Sit / Sitting",
    "phonetic": "Ya-tib",
    "script": "ܝܬܒ",
    "category": "verb"
  },
  {
    "id": "qaym-verb",
    "word": "Qaym",
    "translation": "Stand / Standing",
    "phonetic": "Qaym",
    "script": "ܩܝܡ",
    "category": "verb"
  },
  {
    "id": "rakhitz-verb",
    "word": "Rakhitz",
    "translation": "Run / Running",
    "phonetic": "Ra-khitz",
    "script": "ܪܚܨ",
    "category": "verb"
  },
  {
    "id": "mhalikh-verb",
    "word": "Mhalikh",
    "translation": "Walk / Walking",
    "phonetic": "Mha-likh",
    "script": "ܡܗܠܟ",
    "category": "verb"
  },
  {
    "id": "pateakh-verb",
    "word": "Pateakh",
    "translation": "Open / Opening",
    "phonetic": "Pa-te-akh",
    "script": "ܦܬܚ",
    "category": "verb"
  },
  {
    "id": "sakir-verb",
    "word": "Sakir",
    "translation": "Close / Closing",
    "phonetic": "Sa-kir",
    "script": "ܣܟܪ",
    "category": "verb"
  },
  {
    "id": "shami-verb",
    "word": "Shami",
    "translation": "Hear / Listening",
    "phonetic": "Sha-mi",
    "script": "ܫܡܥ",
    "category": "verb"
  },
  {
    "id": "amir-verb",
    "word": "Amir",
    "translation": "Say / Saying",
    "phonetic": "A-mir",
    "script": "ܐܡܪ",
    "category": "verb"
  },
  {
    "id": "mmalil-verb",
    "word": "Mmalil",
    "translation": "Speak / Speaking",
    "phonetic": "Mma-lil",
    "script": "ܡܠܠ",
    "category": "verb"
  },
  {
    "id": "khatib-verb",
    "word": "Khatib",
    "translation": "Write / Writing",
    "phonetic": "Kha-tib",
    "script": "ܟܬܒ",
    "category": "verb"
  },
  {
    "id": "yalip-verb",
    "word": "Yalip",
    "translation": "Learn / Learning",
    "phonetic": "Ya-lip",
    "script": "ܝܠܦ",
    "category": "verb"
  },
  {
    "id": "malip-verb",
    "word": "Malip",
    "translation": "Teach / Teaching",
    "phonetic": "Ma-lip",
    "script": "ܡܠܦ",
    "category": "verb"
  },
  {
    "id": "shayil-verb",
    "word": "Shayil",
    "translation": "Ask / Asking",
    "phonetic": "Sha-yil",
    "script": "ܫܐܠ",
    "category": "verb"
  },
  {
    "id": "mkhapir-verb",
    "word": "Mkhapir",
    "translation": "Search / Searching",
    "phonetic": "Mkha-pir",
    "script": "ܡܚܦܪ",
    "category": "verb"
  },
  {
    "id": "yatwa-verb",
    "word": "Yatwa",
    "translation": "Gave / Give",
    "phonetic": "Yat-wa",
    "script": "ܝܗܒ",
    "category": "verb"
  },
  {
    "id": "saqil-verb",
    "word": "Saqil",
    "translation": "Take / Taking",
    "phonetic": "Sa-qil",
    "script": "ܫܩܠ",
    "category": "verb"
  },
  {
    "id": "shadir-verb",
    "word": "Shadir",
    "translation": "Send / Sending",
    "phonetic": "Sha-dir",
    "script": "ܫܕܪ",
    "category": "verb"
  },
  {
    "id": "mbasim-verb",
    "word": "Mbasim",
    "translation": "Fix / Fixing",
    "phonetic": "Mba-sim",
    "script": "ܡܒܣܡ",
    "category": "verb"
  },
  {
    "id": "khawib-verb",
    "word": "Khawib",
    "translation": "Think / Thinking",
    "phonetic": "Kha-wib",
    "script": "ܚܫܒ",
    "category": "verb"
  },
  {
    "id": "bayi-verb",
    "word": "Bayi",
    "translation": "Want / Wanting",
    "phonetic": "Ba-yi",
    "script": "ܒܥܐ",
    "category": "verb"
  },
  {
    "id": "mkhayil-verb",
    "word": "Mkhayil",
    "translation": "Can / Able to",
    "phonetic": "Mkha-yil",
    "script": "ܡܟܝܠ",
    "category": "verb"
  },
  {
    "id": "msalli-verb",
    "word": "Msalli",
    "translation": "Pray / Praying",
    "phonetic": "Msal-li",
    "script": "ܡܨܠܐ",
    "category": "verb"
  },
  {
    "id": "mbarikh-verb",
    "word": "Mbarikh",
    "translation": "Bless / Blessing",
    "phonetic": "Mba-rikh",
    "script": "ܡܒܪܟ",
    "category": "verb"
  },
  {
    "id": "mshadir-verb",
    "word": "Mshadir",
    "translation": "Help / Helping",
    "phonetic": "Msha-dir",
    "script": "ܡܫܕܪ",
    "category": "verb"
  },
  {
    "id": "mqayim-verb",
    "word": "Mqayim",
    "translation": "Stay / Staying",
    "phonetic": "Mqa-yim",
    "script": "ܡܩܝܡ",
    "category": "verb"
  },
  {
    "id": "shapil-verb",
    "word": "Shapil",
    "translation": "Pull / Pulling",
    "phonetic": "Sha-pil",
    "script": "ܫܦܠ",
    "category": "verb"
  },
  {
    "id": "daqi-verb",
    "word": "Daqi",
    "translation": "Push / Pushing",
    "phonetic": "Da-qi",
    "script": "ܕܩܐ",
    "category": "verb"
  },
  {
    "id": "tali-verb",
    "word": "Tali",
    "translation": "Hang / Hanging",
    "phonetic": "Ta-li",
    "script": "ܬܠܐ",
    "category": "verb"
  },
  {
    "id": "nakhit-verb",
    "word": "Nakhit",
    "translation": "Fall / Falling",
    "phonetic": "Na-khit",
    "script": "ܢܚܬ",
    "category": "verb"
  },
  {
    "id": "sliq-climb",
    "word": "Sliq",
    "translation": "Climb / Go up",
    "phonetic": "Sliq",
    "script": "ܣܠܩ",
    "category": "verb"
  },
  {
    "id": "tara-home",
    "word": "Tara",
    "translation": "Door",
    "phonetic": "Ta-ra",
    "script": "ܬܪܥܐ",
    "category": "home"
  },
  {
    "id": "kawta-home",
    "word": "Kawta",
    "translation": "Window",
    "phonetic": "Kaw-ta",
    "script": "ܟܘܬܐ",
    "category": "home"
  },
  {
    "id": "shqapa-home",
    "word": "Shqapa",
    "translation": "Ceiling",
    "phonetic": "Shqa-pa",
    "script": "ܫܩܦܐ",
    "category": "home"
  },
  {
    "id": "araa-home",
    "word": "Araa",
    "translation": "Floor/Ground",
    "phonetic": "Ar-aa",
    "script": "ܐܪܥܐ",
    "category": "home"
  },
  {
    "id": "gayra-home",
    "word": "Gayra",
    "translation": "Wall",
    "phonetic": "Gay-ra",
    "script": "ܓܕܪܐ",
    "category": "home"
  },
  {
    "id": "nuhra-home",
    "word": "Nuhra",
    "translation": "Light/Lamp",
    "phonetic": "Nuh-ra",
    "script": "ܢܘܗܪܐ",
    "category": "home"
  },
  {
    "id": "madkhna-home",
    "word": "Madkhna",
    "translation": "Kitchen",
    "phonetic": "Mad-khna",
    "script": "ܡܕܟܢܐ",
    "category": "home"
  },
  {
    "id": "khawshekha-home",
    "word": "Khawshekha",
    "translation": "Bathroom",
    "phonetic": "Khaw-she-kha",
    "script": "ܚܘܫܟܐ",
    "category": "home"
  },
  {
    "id": "madrasha-home",
    "word": "Madrasha",
    "translation": "Bedroom",
    "phonetic": "Mad-ra-sha",
    "script": "ܡܕܪܫܐ",
    "category": "home"
  },
  {
    "id": "gardina-home",
    "word": "Gardina",
    "translation": "Garden",
    "phonetic": "Gar-di-na",
    "script": "ܓܪܕܝܢܐ",
    "category": "home"
  },
  {
    "id": "saqpa-home",
    "word": "Saqpa",
    "translation": "Roof",
    "phonetic": "Saq-pa",
    "script": "ܣܩܦܐ",
    "category": "home"
  },
  {
    "id": "daraja-home",
    "word": "Daraja",
    "translation": "Stairs",
    "phonetic": "Da-ra-ja",
    "script": "ܕܪܓܐ",
    "category": "home"
  },
  {
    "id": "tanura-home",
    "word": "Tanura",
    "translation": "Oven",
    "phonetic": "Ta-nu-ra",
    "script": "ܬܢܘܪܐ",
    "category": "home"
  },
  {
    "id": "makhla-food",
    "word": "Makhla",
    "translation": "Food/Meal",
    "phonetic": "Makh-la",
    "script": "ܡܐܟܠܐ",
    "category": "food"
  },
  {
    "id": "shaqta-food",
    "word": "Shaqta",
    "translation": "Drink",
    "phonetic": "Shaq-ta",
    "script": "ܫܩܝܬܐ",
    "category": "food"
  },
  {
    "id": "sayna-home",
    "word": "Sayna",
    "translation": "Plate",
    "phonetic": "Say-na",
    "script": "ܨܝܢܐ",
    "category": "home"
  },
  {
    "id": "kasa-home",
    "word": "Kasa",
    "translation": "Cup/Glass",
    "phonetic": "Ka-sa",
    "script": "ܟܣܐ",
    "category": "home"
  },
  {
    "id": "purshana-home",
    "word": "Purshana",
    "translation": "Spoon",
    "phonetic": "Pur-sha-na",
    "script": "ܦܘܪܫܢܐ",
    "category": "home"
  },
  {
    "id": "qawra-home",
    "word": "Qawra",
    "translation": "Fork",
    "phonetic": "Qaw-ra",
    "script": "ܩܘܪܐ",
    "category": "home"
  },
  {
    "id": "tarpisa-home",
    "word": "Tarpisa",
    "translation": "Table",
    "phonetic": "Tar-pi-sa",
    "script": "ܛܪܦܝܣܐ",
    "category": "home"
  },
  {
    "id": "sapla-home",
    "word": "Sapla",
    "translation": "Bowl",
    "phonetic": "Sap-la",
    "script": "ܣܦܠܐ",
    "category": "home"
  },
  {
    "id": "tanjara-home",
    "word": "Tanjara",
    "translation": "Pot",
    "phonetic": "Tan-ja-ra",
    "script": "ܬܢܓܪܐ",
    "category": "home"
  },
  {
    "id": "nakhtana-home",
    "word": "Nakhtana",
    "translation": "Towel",
    "phonetic": "Nakh-ta-na",
    "script": "ܢܟܬܢܐ",
    "category": "home"
  },
  {
    "id": "sabuna-home",
    "word": "Sabuna",
    "translation": "Soap",
    "phonetic": "Sa-bu-na",
    "script": "ܣܒܘܢܐ",
    "category": "home"
  },
  {
    "id": "mushkha-food",
    "word": "Mushkha",
    "translation": "Oil",
    "phonetic": "Mush-kha",
    "script": "ܡܫܚܐ",
    "category": "food"
  },
  {
    "id": "milkha-food",
    "word": "Milkha",
    "translation": "Salt",
    "phonetic": "Mil-kha",
    "script": "ܡܠܚܐ",
    "category": "food"
  },
  {
    "id": "khala-vinegar",
    "word": "Khala",
    "translation": "Vinegar",
    "phonetic": "Kha-la",
    "script": "ܚܠܐ",
    "category": "food"
  },
  {
    "id": "dubsha-food",
    "word": "Dubsha",
    "translation": "Honey",
    "phonetic": "Dub-sha",
    "script": "ܕܒܫܐ",
    "category": "food"
  },
  {
    "id": "kheshla-food",
    "word": "Kheshla",
    "translation": "Fruit",
    "phonetic": "Khesh-la",
    "script": "ܚܫܠܐ",
    "category": "food"
  },
  {
    "id": "yarqa-food",
    "word": "Yarqa",
    "translation": "Vegetable",
    "phonetic": "Yar-qa",
    "script": "ܝܪܩܐ",
    "category": "food"
  },
  {
    "id": "yawma-time",
    "word": "Yawma",
    "translation": "Day",
    "phonetic": "Yaw-ma",
    "script": "ܝܘܡܐ",
    "category": "time"
  },
  {
    "id": "lele-time",
    "word": "Lele",
    "translation": "Night",
    "phonetic": "Le-le",
    "script": "ܠܠܝܐ",
    "category": "time"
  },
  {
    "id": "shata-time",
    "word": "Shata",
    "translation": "Year",
    "phonetic": "Sha-ta",
    "script": "ܫܢܬܐ",
    "category": "time"
  },
  {
    "id": "yarha-time",
    "word": "Yarha",
    "translation": "Month",
    "phonetic": "Yar-ha",
    "script": "ܝܪܚܐ",
    "category": "time"
  },
  {
    "id": "shabta-week",
    "word": "Shabta",
    "translation": "Week",
    "phonetic": "Shab-ta",
    "script": "ܫܒܬܐ",
    "category": "time"
  },
  {
    "id": "sha-ta-time",
    "word": "Sha'ta",
    "translation": "Hour",
    "phonetic": "Sha'-ta",
    "script": "ܫܥܬܐ",
    "category": "time"
  },
  {
    "id": "regha-time",
    "word": "Regha",
    "translation": "Minute/Moment",
    "phonetic": "Reg-ha",
    "script": "ܪܓܥܐ",
    "category": "time"
  },
  {
    "id": "hasha-time",
    "word": "Hashâ",
    "translation": "Now",
    "phonetic": "Ha-shâ",
    "script": "ܗܫܐ",
    "category": "time"
  },
  {
    "id": "qadam-time",
    "word": "Qadam",
    "translation": "Before/Earlier",
    "phonetic": "Qa-dam",
    "script": "ܩܕܡ",
    "category": "time"
  },
  {
    "id": "bathar-after",
    "word": "Bathar",
    "translation": "After/Later",
    "phonetic": "Ba-thar",
    "script": "ܒܬܪ",
    "category": "time"
  },
  {
    "id": "yawma-akhrin-time",
    "word": "Yawma Akhrin",
    "translation": "Tomorrow",
    "phonetic": "Yaw-ma Akh-rin",
    "script": "ܝܘܡܐ ܐܚܪܝܢ",
    "category": "time"
  },
  {
    "id": "etmali-time",
    "word": "Etmali",
    "translation": "Yesterday",
    "phonetic": "Et-ma-li",
    "script": "ܐܬܡܠܝ",
    "category": "time"
  },
  {
    "id": "awdana-time",
    "word": "Awdana",
    "translation": "Always",
    "phonetic": "Aw-da-na",
    "script": "ܐܘܕܢܐ",
    "category": "time"
  },
  {
    "id": "mitumt-time",
    "word": "Mitumt",
    "translation": "Never",
    "phonetic": "Mi-tumt",
    "script": "ܡܬܘܡܬ",
    "category": "time"
  },
  {
    "id": "qalil-time",
    "word": "Qalil",
    "translation": "Sometimes",
    "phonetic": "Qa-lil",
    "script": "ܩܠܝܠ",
    "category": "time"
  },
  {
    "id": "tlathsar-number",
    "word": "Tlathsar",
    "translation": "Thirteen",
    "phonetic": "Tlath-sar",
    "script": "ܬܠܬܥܣܪ",
    "category": "number"
  },
  {
    "id": "arbassar-number",
    "word": "Arbassar",
    "translation": "Fourteen",
    "phonetic": "Arba-ssar",
    "script": "ܐܪܒܥܣܪ",
    "category": "number"
  },
  {
    "id": "khamshassar-number",
    "word": "Khamshassar",
    "translation": "Fifteen",
    "phonetic": "Khamsha-ssar",
    "script": "ܚܡܫܥܣܪ",
    "category": "number"
  },
  {
    "id": "eshtassar-number",
    "word": "Eshtassar",
    "translation": "Sixteen",
    "phonetic": "Eshta-ssar",
    "script": "ܫܬܥܣܪ",
    "category": "number"
  },
  {
    "id": "shwassar-number",
    "word": "Shwassar",
    "translation": "Seventeen",
    "phonetic": "Shwa-ssar",
    "script": "ܫܒܥܣܪ",
    "category": "number"
  },
  {
    "id": "tmanyassar-number",
    "word": "Tmanyassar",
    "translation": "Eighteen",
    "phonetic": "Tmanya-ssar",
    "script": "ܬܡܢܝܥܣܪ",
    "category": "number"
  },
  {
    "id": "tshassar-number",
    "word": "Tshassar",
    "translation": "Nineteen",
    "phonetic": "Tsha-ssar",
    "script": "ܬܫܥܣܪ",
    "category": "number"
  },
  {
    "id": "tlatin-number",
    "word": "Tlatin",
    "translation": "Thirty",
    "phonetic": "Tla-tin",
    "script": "ܬܠܬܝܢ",
    "category": "number"
  },
  {
    "id": "arbin-number",
    "word": "Arbin",
    "translation": "Forty",
    "phonetic": "Ar-bin",
    "script": "ܐܪܒܥܝܢ",
    "category": "number"
  },
  {
    "id": "khamshi-n-number",
    "word": "Khamshiـn",
    "translation": "Fifty",
    "phonetic": "Khamshi-n",
    "script": "ܚܡܫܝܢ",
    "category": "number"
  },
  {
    "id": "eshtin-number",
    "word": "Eshtin",
    "translation": "Sixty",
    "phonetic": "Esh-tin",
    "script": "ܫܬܝܢ",
    "category": "number"
  },
  {
    "id": "shwin-number",
    "word": "Shwin",
    "translation": "Seventy",
    "phonetic": "Shwin",
    "script": "ܫܒܥܝܢ",
    "category": "number"
  },
  {
    "id": "tmanin-number",
    "word": "Tmanin",
    "translation": "Eighty",
    "phonetic": "Tma-nin",
    "script": "ܬܡܢܝܢ",
    "category": "number"
  },
  {
    "id": "tshin-number",
    "word": "Tshin",
    "translation": "Ninety",
    "phonetic": "Tshin",
    "script": "ܬܫܥܝܢ",
    "category": "number"
  },
  {
    "id": "ima-number",
    "word": "Ima",
    "translation": "Hundred",
    "phonetic": "I-ma",
    "script": "ܡܐܐ",
    "category": "number"
  },
  {
    "id": "alpa-thousand",
    "word": "Alpa",
    "translation": "Thousand",
    "phonetic": "Al-pa",
    "script": "ܐܠܦܐ",
    "category": "number"
  },
  {
    "id": "shamsha-nature",
    "word": "Shamsha",
    "translation": "Sun",
    "phonetic": "Sham-sha",
    "script": "ܫܡܫܐ",
    "category": "nature"
  },
  {
    "id": "kawkwa-nature",
    "word": "Kawkwa",
    "translation": "Star",
    "phonetic": "Kaw-kwa",
    "script": "ܟܘܟܒܐ",
    "category": "nature"
  },
  {
    "id": "shmaya-nature",
    "word": "Shmaya",
    "translation": "Sky/Heaven",
    "phonetic": "Shma-ya",
    "script": "ܫܡܝܐ",
    "category": "nature"
  },
  {
    "id": "ara-nature",
    "word": "Ara",
    "translation": "Earth",
    "phonetic": "A-ra",
    "script": "ܐܪܥܐ",
    "category": "nature"
  },
  {
    "id": "mitra-nature",
    "word": "Mitra",
    "translation": "Rain",
    "phonetic": "Mit-ra",
    "script": "ܡܛܪܐ",
    "category": "nature"
  },
  {
    "id": "rukha-nature",
    "word": "Rukha",
    "translation": "Wind",
    "phonetic": "Ru-kha",
    "script": "ܪܘܚܐ",
    "category": "nature"
  },
  {
    "id": "anana-nature",
    "word": "Anana",
    "translation": "Cloud",
    "phonetic": "A-na-na",
    "script": "ܥܢܢܐ",
    "category": "nature"
  },
  {
    "id": "rama-thunder",
    "word": "Rama",
    "translation": "Thunder",
    "phonetic": "Ra-ma",
    "script": "ܪܥܡܐ",
    "category": "nature"
  },
  {
    "id": "shimsha-warm",
    "word": "Shimsha",
    "translation": "Warm/Heat",
    "phonetic": "Shim-sha",
    "script": "ܫܡܫܐ",
    "category": "nature"
  },
  {
    "id": "qarta-nature",
    "word": "Qarta",
    "translation": "Cold",
    "phonetic": "Qar-ta",
    "script": "ܩܪܬܐ",
    "category": "nature"
  },
  {
    "id": "habhaba-nature",
    "word": "Habhaba",
    "translation": "Flower",
    "phonetic": "Hab-ha-ba",
    "script": "ܗܒܗܒܐ",
    "category": "nature"
  },
  {
    "id": "yarqa-nature",
    "word": "Yarqa",
    "translation": "Leaf",
    "phonetic": "Yar-qa",
    "script": "ܛܪܦܐ",
    "category": "nature"
  },
  {
    "id": "shwila-nature",
    "word": "Shwila",
    "translation": "Root",
    "phonetic": "Shwi-la",
    "script": "ܫܪܫܐ",
    "category": "nature"
  },
  {
    "id": "darta-nature",
    "word": "Darta",
    "translation": "Garden",
    "phonetic": "Dar-ta",
    "script": "ܕܪܬܐ",
    "category": "nature"
  },
  {
    "id": "kippa-nature",
    "word": "Kippa",
    "translation": "Stone/Rock",
    "phonetic": "Kip-pa",
    "script": "ܟܐܦܐ",
    "category": "nature"
  },
  {
    "id": "urha-travel",
    "word": "Urha",
    "translation": "Road/Way",
    "phonetic": "Ur-ha",
    "script": "ܐܘܪܚܐ",
    "category": "travel"
  },
  {
    "id": "gishra-travel",
    "word": "Gishra",
    "translation": "Bridge",
    "phonetic": "Gish-ra",
    "script": "ܓܫܪܐ",
    "category": "travel"
  },
  {
    "id": "mdinta-place",
    "word": "Mdinta",
    "translation": "City/Town",
    "phonetic": "Mdin-ta",
    "script": "ܡܕܝܢܬܐ",
    "category": "place"
  },
  {
    "id": "qrita-place",
    "word": "Qrita",
    "translation": "Village",
    "phonetic": "Qri-ta",
    "script": "ܩܪܝܬܐ",
    "category": "place"
  },
  {
    "id": "makhsana-place",
    "word": "Makhsana",
    "translation": "Store/Shop",
    "phonetic": "Makh-sa-na",
    "script": "ܡܟܣܢܐ",
    "category": "place"
  },
  {
    "id": "beth-kaspe-place",
    "word": "Beth Kaspe",
    "translation": "Bank",
    "phonetic": "Beth Kas-pe",
    "script": "ܒܝܬ ܟܣܦܐ",
    "category": "place"
  },
  {
    "id": "beth-slota-place",
    "word": "Beth Slota",
    "translation": "Church",
    "phonetic": "Beth Slo-ta",
    "script": "ܒܝܬ ܨܠܘܬܐ",
    "category": "place"
  },
  {
    "id": "beth-sipre-place",
    "word": "Beth Sipre",
    "translation": "Library",
    "phonetic": "Beth Sip-re",
    "script": "ܒܝܬ ܣܦܪܐ",
    "category": "place"
  },
  {
    "id": "beth-mrisha-place",
    "word": "Beth Mrisha",
    "translation": "Hospital",
    "phonetic": "Beth Mri-sha",
    "script": "ܒܝܬ ܡܪܥܐ",
    "category": "place"
  },
  {
    "id": "beth-madrasha-place",
    "word": "Beth Madrasha",
    "translation": "School",
    "phonetic": "Beth Mad-ra-sha",
    "script": "ܒܝܬ ܡܕܪܫܐ",
    "category": "place"
  },
  {
    "id": "rakba-travel",
    "word": "Rakba",
    "translation": "Train",
    "phonetic": "Rak-ba",
    "script": "ܪܟܒܐ",
    "category": "travel"
  },
  {
    "id": "tayarta-travel",
    "word": "Tayarta",
    "translation": "Airplane",
    "phonetic": "Ta-yar-ta",
    "script": "ܛܝܪܬܐ",
    "category": "travel"
  },
  {
    "id": "sipinta-travel",
    "word": "Sipinta",
    "translation": "Boat/Ship",
    "phonetic": "Si-pin-ta",
    "script": "ܣܦܝܢܬܐ",
    "category": "travel"
  },
  {
    "id": "rukhba-travel",
    "word": "Rukhba",
    "translation": "Vehicle",
    "phonetic": "Rukh-ba",
    "script": "ܪܟܘܒܐ",
    "category": "travel"
  },
  {
    "id": "bayka-travel",
    "word": "Bayka",
    "translation": "Bicycle",
    "phonetic": "Bay-ka",
    "script": "ܒܝܟܐ",
    "category": "travel"
  },
  {
    "id": "khudta-emotion",
    "word": "Khudta",
    "translation": "Joy/Happiness",
    "phonetic": "Khud-ta",
    "script": "ܚܕܘܬܐ",
    "category": "emotion"
  },
  {
    "id": "kriuta-emotion",
    "word": "Kriuta",
    "translation": "Sadness/Sorrow",
    "phonetic": "Kriu-ta",
    "script": "ܟܪܝܘܬܐ",
    "category": "emotion"
  },
  {
    "id": "dekhla-emotion",
    "word": "Dekhla",
    "translation": "Fear",
    "phonetic": "Dekh-la",
    "script": "ܕܚܠܐ",
    "category": "emotion"
  },
  {
    "id": "ghuza-emotion",
    "word": "Ghuza",
    "translation": "Anger",
    "phonetic": "Ghu-za",
    "script": "ܪܘܓܙܐ",
    "category": "emotion"
  },
  {
    "id": "shurkha-emotion",
    "word": "Shurkha",
    "translation": "Hope",
    "phonetic": "Shur-kha",
    "script": "ܣܘܟܝܐ",
    "category": "emotion"
  },
  {
    "id": "tara-emotion",
    "word": "Tara",
    "translation": "Peace/Calm",
    "phonetic": "Ta-ra",
    "script": "ܫܠܡܐ",
    "category": "emotion"
  },
  {
    "id": "teghmurta-emotion",
    "word": "Teghmurta",
    "translation": "Surprise",
    "phonetic": "Tegh-mur-ta",
    "script": "ܬܕܡܘܪܬܐ",
    "category": "emotion"
  },
  {
    "id": "buhta-emotion",
    "word": "Buhta",
    "translation": "Shame",
    "phonetic": "Buh-ta",
    "script": "ܒܗܬܬܐ",
    "category": "emotion"
  },
  {
    "id": "tayruta-emotion",
    "word": "Tayruta",
    "translation": "Patience",
    "phonetic": "Tay-ru-ta",
    "script": "ܡܣܝܒܪܢܘܬܐ",
    "category": "emotion"
  }
];

export const dictionaryById: Record<string, DictionaryWord> = Object.fromEntries(
  dictionaryData.map((entry) => [entry.id, entry])
);

export function findDictionaryWord(wordText: string, category?: string): DictionaryWord | undefined {
  const normalized = wordText.trim().toLowerCase();
  if (category) {
    const exact = dictionaryData.find(
      (d) => d.word.toLowerCase() === normalized && d.category === category
    );
    if (exact) return exact;
  }
  return dictionaryData.find((d) => d.word.toLowerCase() === normalized);
}

export function resolveWordByLegacyOrId(idOrLegacy: string): DictionaryWord | undefined {
  if (dictionaryById[idOrLegacy]) return dictionaryById[idOrLegacy];
  // Backwards compatibility with v1 "Word-category" keys
  const lower = idOrLegacy.toLowerCase();
  const bySlug = dictionaryById[lower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")];
  if (bySlug) return bySlug;
  const wordPart = idOrLegacy.replace(/-[a-z]+$/i, "").toLowerCase();
  return dictionaryData.find((d) => d.word.toLowerCase() === wordPart);
}
