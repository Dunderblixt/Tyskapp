const chapterNames = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  phonology: "Phonology",
  speaking: "Speaking",
  listening: "Listening",
  writing: "Writing"
};

const levelOrder = ["beginner", "intermediate", "advanced", "expert"];
const PASS_PERCENT = 70;
const REQUIRED_PASSED_VARIANTS = 2;
const VARIANT_COUNT = 10;

const GERMAN_TRANSLITERATION_MAP = {
  abschnittsuebergreifend: "abschnittsübergreifend",
  aendert: "ändert",
  beruecksichtigen: "berücksichtigen",
  bezueglich: "bezüglich",
  brueder: "brüder",
  erklaerung: "erklärung",
  erhoehung: "erhöhung",
  faehrt: "fährt",
  frueh: "früh",
  frueher: "früher",
  fuer: "für",
  gefuehle: "gefühle",
  geraet: "gerät",
  haelt: "hält",
  haette: "hätte",
  koennen: "können",
  koennten: "könnten",
  komplexitaet: "komplexität",
  laesst: "lässt",
  loesung: "lösung",
  moechte: "möchte",
  moeglicherweise: "möglicherweise",
  muessten: "müssten",
  naechste: "nächste",
  nebensaechlich: "nebensächlich",
  praemisse: "prämisse",
  praezise: "präzise",
  praezisieren: "präzisieren",
  pruefung: "prüfung",
  rueckmeldung: "rückmeldung",
  schoen: "schön",
  sorgfaeltige: "sorgfältige",
  spaeter: "später",
  staerkere: "stärkere",
  tatsaechlich: "tatsächlich",
  traegt: "trägt",
  tragfaehig: "tragfähig",
  ueber: "über",
  ueberarbeiten: "überarbeiten",
  ueberarbeitete: "überarbeitete",
  ueberhoert: "überhört",
  ueberzeugend: "überzeugend",
  ungefaehr: "ungefähr",
  ungeklaert: "ungeklärt",
  unvollstaendig: "unvollständig",
  verspaetung: "verspätung",
  verstaendlichkeit: "verständlichkeit",
  vollstaendig: "vollständig",
  waehrend: "während",
  waere: "wäre",
  waeren: "wären",
  wuerde: "würde",
  wuerden: "würden",
  zufaellig: "zufällig",
  zunaechst: "zunächst",
  zusaetzliche: "zusätzliche",
  zutraefe: "zuträfe"
};

const WEAK_ENGLISH_ALIGNMENT = new Set([
  "the", "a", "an", "is", "are", "am", "was", "were", "be", "been", "being",
  "has", "have", "had", "do", "does", "did", "to", "of", "in", "on", "at", "for",
  "from", "with", "and", "or", "that", "this", "these", "those"
]);

const WEAK_GERMAN_ALIGNMENT = new Set([
  "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines",
  "ist", "sind", "bin", "war", "waren", "hat", "haben", "hatte", "zu", "in", "an", "auf", "mit",
  "und", "oder", "das", "dieser", "diese", "dieses", "diesen", "dem"
]);

const PARTICLE_LEXICON = [
  { en: ["i"], de: ["ich"] },
  { en: ["you"], de: ["du", "sie", "ihr"] },
  { en: ["we"], de: ["wir"] },
  { en: ["he", "she"], de: ["er", "sie"] },
  { en: ["am", "is", "are"], de: ["bin", "ist", "sind"] },
  { en: ["have", "has"], de: ["habe", "hast", "hat", "haben"] },
  { en: ["the"], de: ["der", "die", "das", "den", "dem", "des"] },
  { en: ["a", "an"], de: ["ein", "eine", "einen", "einem", "einer", "eines"] },
  { en: ["and"], de: ["und"] },
  { en: ["or"], de: ["oder"] },
  { en: ["not"], de: ["nicht", "kein", "keine"] },
  { en: ["with"], de: ["mit"] },
  { en: ["for"], de: ["fuer", "für"] },
  { en: ["from"], de: ["von"] },
  { en: ["to", "at"], de: ["zu"] },
  { en: ["home"], de: ["hause"] },
  { en: ["in"], de: ["in"] },
  { en: ["on"], de: ["an", "auf"] },
  { en: ["today"], de: ["heute"] },
  { en: ["now"], de: ["jetzt"] },
  { en: ["please"], de: ["bitte"] },
  { en: ["good"], de: ["guten", "gut"] },
  { en: ["morning"], de: ["morgen"] },
  { en: ["station"], de: ["bahnhof"] },
  { en: ["coffee"], de: ["kaffee"] },
  { en: ["thank", "thanks"], de: ["danke"] },
  { en: ["very"], de: ["sehr", "vielen"] },
  { en: ["where"], de: ["wo"] },
  { en: ["if"], de: ["wenn"] },
  { en: ["would"], de: ["wuerde", "würde", "wuerden", "würden"] },
  { en: ["my"], de: ["mein", "meiner"] },
  { en: ["student"], de: ["student"] },
  { en: ["book"], de: ["buch"] },
  { en: ["speak"], de: ["sprichst", "sprechen"] },
  { en: ["english"], de: ["englisch"] },
  { en: ["giving", "give"], de: ["gebe", "geben"] },
  { en: ["child"], de: ["kind"] },
  { en: ["gift"], de: ["geschenk"] },
  { en: ["should"], de: ["sollten", "soll"] },
  { en: ["leave"], de: ["gehen"] },
  { en: ["arrived"], de: ["angekommen"] },
  { en: ["yesterday"], de: ["gestern"] },
  { en: ["turns"], de: ["macht"] },
  { en: ["light"], de: ["licht"] },
  { en: ["repeat"], de: ["wiederholen"] },
  { en: ["that"], de: ["das"] },
  { en: ["living"], de: ["wohne", "wohnen"] },
  { en: ["here"], de: ["hier"] },
  { en: ["years"], de: ["jahren"] },
  { en: ["two"], de: ["zwei"] },
  { en: ["interested"], de: ["interessiere"] },
  { en: ["german"], de: ["deutsch", "deutsche"] },
  { en: ["culture"], de: ["kultur"] },
  { en: ["deadline"], de: ["frist"] },
  { en: ["next"], de: ["naechste", "nächste"] },
  { en: ["week"], de: ["woche"] },
  { en: ["had"], de: ["hätte", "haette"] },
  { en: ["known"], de: ["gewusst"] },
  { en: ["earlier"], de: ["früher", "frueher"] },
  { en: ["acted"], de: ["gehandelt"] },
  { en: ["differently"], de: ["anders"] },
  { en: ["this"], de: ["dieser", "diesen", "diese", "das"] },
  { en: ["true"], de: ["zuträfe", "zutraefe"] },
  { en: ["need"], de: ["müssten", "muessten"] },
  { en: ["revise"], de: ["überarbeiten", "ueberarbeiten"] },
  { en: ["our"], de: ["unseren"] },
  { en: ["plan"], de: ["plan"] },
  { en: ["issue"], de: ["thema"] },
  { en: ["requires"], de: ["erfordert"] },
  { en: ["analysis"], de: ["analyse"] },
  { en: ["despite"], de: ["trotz"] },
  { en: ["criticism"], de: ["kritik"] },
  { en: ["proposal"], de: ["vorschlag"] },
  { en: ["remains"], de: ["bleibt"] },
  { en: ["convincing"], de: ["überzeugend", "ueberzeugend"] },
  { en: ["perspective"], de: ["ansicht"] },
  { en: ["approach"], de: ["ansatz"] },
  { en: ["sustainable"], de: ["nachhaltig"] },
  { en: ["data"], de: ["daten"] },
  { en: ["provide"], de: ["lassen"] },
  { en: ["clear"], de: ["eindeutigen"] },
  { en: ["conclusion"], de: ["schluss"] },
  { en: ["measure"], de: ["maßnahme", "massnahme"] },
  { en: ["long-term"], de: ["langfristige"] },
  { en: ["implications"], de: ["auswirkungen"] },
  { en: ["methodologically"], de: ["methodisch"] },
  { en: ["weak"], de: ["schwach"] },
  { en: ["precisely"], de: ["genau"] },
  { en: ["point"], de: ["punkt"] },
  { en: ["emphasize"], de: ["hervorheben"] },
  { en: ["central"], de: ["zentrale"] },
  { en: ["question"], de: ["frage"] },
  { en: ["unresolved"], de: ["ungeklärt", "ungeklaert"] },
  { en: ["evidence"], de: ["evidenz"] },
  { en: ["mixed"], de: ["gemischt"] },
  { en: ["briefly"], de: ["kurz"] },
  { en: ["counterargument"], de: ["gegenargument"] },
  { en: ["could"], de: ["können", "koennen"] },
  { en: ["also"], de: ["auch"] },
  { en: ["beautiful"], de: ["schön", "schoen"] },
  { en: ["brothers"], de: ["brüder", "brueder"] },

  // Higher-coverage mappings for speaking, listening, and writing chapters.
  { en: ["hello"], de: ["hallo"] },
  { en: ["name"], de: ["name", "heisse", "heiße"] },
  { en: ["help"], de: ["helfen"] },
  { en: ["me"], de: ["mir", "mich"] },
  { en: ["come"], de: ["komme"] },
  { en: ["would", "like"], de: ["möchte", "moechte"] },
  { en: ["water"], de: ["wasser"] },
  { en: ["hotel"], de: ["hotel"] },
  { en: ["leaves"], de: ["fährt", "faehrt"] },
  { en: ["slowly"], de: ["langsam"] },
  { en: ["understand"], de: ["verstehe", "verstehen"] },
  { en: ["little"], de: ["bisschen"] },
  { en: ["live"], de: ["wohne", "wohnen"] },
  { en: ["learn"], de: ["lernen"] },
  { en: ["time"], de: ["zeit"] },
  { en: ["opinion"], de: ["meinung"] },
  { en: ["practical"], de: ["praktisch"] },
  { en: ["discuss"], de: ["besprechen"] },
  { en: ["tomorrow"], de: ["morgen"] },
  { en: ["agree"], de: ["stimme"] },
  { en: ["more"], de: ["mehr"] },
  { en: ["think"], de: ["denken"] },
  { en: ["about"], de: ["über", "ueber"] },
  { en: ["idea"], de: ["idee"] },
  { en: ["meeting"], de: ["treffen"] },
  { en: ["moved"], de: ["verschoben", "wurde"] },
  { en: ["friday"], de: ["freitag"] },
  { en: ["mind"], de: ["beachten"] },
  { en: ["gap"], de: ["abstand"] },
  { en: ["platform"], de: ["gleis"] },
  { en: ["three"], de: ["drei"] },
  { en: ["doctor"], de: ["arzt"] },
  { en: ["twenty"], de: ["zwanzig"] },
  { en: ["minutes"], de: ["minuten"] },
  { en: ["late"], de: ["verspätung", "verspaetung"] },
  { en: ["last"], de: ["letzten", "letzte"] },
  { en: ["part"], de: ["teil"] },
  { en: ["writing"], de: ["schreibe"] },
  { en: ["regarding"], de: ["bezüglich", "bezueglich"] },
  { en: ["your"], de: ["ihrer", "ihre", "ihren", "ihr"] },
  { en: ["message"], de: ["nachricht"] },
  { en: ["unfortunately"], de: ["leider"] },
  { en: ["cannot"], de: ["nicht"] },
  { en: ["attend"], de: ["teilnehmen"] },
  { en: ["let"], de: ["teilen"] },
  { en: ["know"], de: ["mit", "wissen"] },
  { en: ["works"], de: ["passt"] },
  { en: ["advance"], de: ["voraus"] },
  { en: ["reply"], de: ["rückmeldung", "rueckmeldung"] },
  { en: ["see"], de: ["verstehe"] },
  { en: ["interpret"], de: ["deute"] },
  { en: ["differently"], de: ["anders"] },
  { en: ["consider"], de: ["berücksichtigen", "beruecksichtigen"] },
  { en: ["effects"], de: ["folgen"] },
  { en: ["changes"], de: ["ändert", "aendert"] },
  { en: ["challenge"], de: ["hinterfragen"] },
  { en: ["assumption"], de: ["annahme"] },
  { en: ["methodological"], de: ["methodischer", "methodisch"] },
  { en: ["while", "although"], de: ["obwohl"] },
  { en: ["several"], de: ["mehrere"] },
  { en: ["untested"], de: ["ungetestet"] },
  { en: ["speaker"], de: ["sprecher"] },
  { en: ["implies"], de: ["signalisiert"] },
  { en: ["agreement"], de: ["zustimmung"] },
  { en: ["only"], de: ["nur"] },
  { en: ["under"], de: ["unter"] },
  { en: ["strict"], de: ["strengen"] },
  { en: ["conditions"], de: ["bedingungen"] },
  { en: ["according"], de: ["laut"] },
  { en: ["report"], de: ["bericht"] },
  { en: ["demand"], de: ["nachfrage"] },
  { en: ["stabilizing"], de: ["stabilisiert"] },
  { en: ["clarify"], de: ["präzisieren", "praezisieren"] },
  { en: ["mean"], de: ["meinen"] },
  { en: ["evidence"], de: ["evidenz"] },
  { en: ["appears"], de: ["wirkt", "erscheint"] },
  { en: ["robust"], de: ["belastbar"] },
  { en: ["yet"], de: ["doch"] },
  { en: ["sample"], de: ["stichprobe"] },
  { en: ["limited"], de: ["begrenzt"] },
  { en: ["argument"], de: ["argument"] },
  { en: ["plausible"], de: ["plausibel"] },
  { en: ["insufficiently"], de: ["unzureichend"] },
  { en: ["supported"], de: ["belegt"] },
  { en: ["model"], de: ["modell"] },
  { en: ["revision"], de: ["überarbeitung", "ueberarbeitung"] },
  { en: ["following"], de: ["folgende"] },
  { en: ["section"], de: ["abschnitt"] },
  { en: ["outlines"], de: ["skizziert"] },
  { en: ["main"], de: ["zentralen"] },
  { en: ["implications"], de: ["implikationen", "auswirkungen"] }
];

const particleGroups = buildParticleGroups(PARTICLE_LEXICON);

const curriculum = {
  beginner: {
    levelName: "Beginner",
    difficulty: "A1",
    chapters: {
      grammar: {
        title: "Core Sentence Building",
        description:
          "Learn articles, pronouns, and verb placement to make your first correct German sentences.",
        lessons: [
          "Personal pronouns and present tense of sein/haben",
          "Noun gender with der, die, das",
          "Basic word order in statements and yes/no questions"
        ],
        phrases: [
          { english: "I am a student", german: "Ich bin Student" },
          { english: "She has a book", german: "Sie hat ein Buch" },
          { english: "Do you speak English?", german: "Sprichst du Englisch?" },
          { english: "Today I am at home", german: "Heute bin ich zu Hause" }
        ],
        quiz: [
          {
            question: 'How do you say "I am" in German?',
            options: ["Ich bin", "Ich habe", "Du bist", "Wir sind"],
            answer: 0
          },
          {
            question: 'Choose the correct article for "Buch".',
            options: ["die", "das", "der", "den"],
            answer: 1
          },
          {
            question: 'Correct word order for "Today I learn German"?',
            options: [
              "Lerne ich heute Deutsch",
              "Heute ich lerne Deutsch",
              "Heute lerne ich Deutsch",
              "Ich heute Deutsch lerne"
            ],
            answer: 2
          },
          {
            question: 'Choose the correct article for "Haus".',
            options: ["das", "die", "der", "den"],
            answer: 0
          },
          {
            question: 'How do you say "she is"?',
            options: ["Sie ist", "Sie sind", "Sie habe", "Sie bist"],
            answer: 0
          },
          {
            question: 'Pick the correct question form for "you speak" (informal singular).',
            options: ["Spreche du", "Sprichst du", "Sprechen du", "Sprichst ihr"],
            answer: 1
          },
          {
            question: 'Best translation of "We have time".',
            options: ["Wir sind Zeit", "Wir haben Zeit", "Wir habt Zeit", "Wir hat Zeit"],
            answer: 1
          },
          {
            question: 'Choose the correct sentence: "Today she is here."',
            options: ["Heute sie ist hier", "Sie ist heute hier", "Heute ist sie hier", "Ist heute sie hier"],
            answer: 2
          },
          {
            question: 'Which sentence is grammatically correct?',
            options: ["Ich bin müde", "Ich müde bin", "Bin ich müde.", "Ich sind müde"],
            answer: 0
          },
          {
            question: 'Choose the correct article for "Tisch".',
            options: ["die", "der", "das", "den"],
            answer: 1
          },
          {
            question: 'Which is the correct order for "I have a car"?',
            options: ["Ich ein Auto habe", "Ich habe ein Auto", "Habe ich ein Auto", "Ich habe Auto ein"],
            answer: 1
          }
        ]
      },
      vocabulary: {
        title: "Everyday Word Bank",
        description:
          "Build practical vocabulary for greetings, places, food, and daily interactions.",
        lessons: [
          "Greetings and polite expressions",
          "Family, home, and common objects",
          "Food and drink essentials"
        ],
        phrases: [
          { english: "Good morning", german: "Guten Morgen" },
          { english: "I would like a coffee", german: "Ich möchte einen Kaffee" },
          { english: "Where is the train station?", german: "Wo ist der Bahnhof?" },
          { english: "Thank you very much", german: "Vielen Dank" }
        ],
        quiz: [
          {
            question: 'What does "Bahnhof" mean?',
            options: ["Airport", "Bus stop", "Train station", "Hotel"],
            answer: 2
          },
          {
            question: 'Best translation of "coffee"?',
            options: ["das Wasser", "der Kaffee", "der Tee", "das Brot"],
            answer: 1
          },
          {
            question: 'What does "Danke" mean?',
            options: ["Please", "Sorry", "Goodbye", "Thank you"],
            answer: 3
          },
          {
            question: 'What does "Wasser" mean?',
            options: ["Water", "Juice", "Bread", "Milk"],
            answer: 0
          },
          {
            question: 'Best translation of "Brot"?',
            options: ["Cheese", "Bread", "Butter", "Soup"],
            answer: 1
          },
          {
            question: 'What does "Guten Abend" mean?',
            options: ["Good morning", "Good night", "Good evening", "Goodbye"],
            answer: 2
          },
          {
            question: 'What does "Entschuldigung" mean in common use?',
            options: ["Thank you", "Excuse me", "Please", "See you"],
            answer: 1
          },
          {
            question: 'Which word means "family"?',
            options: ["die Familie", "das Fenster", "die Schule", "der Stuhl"],
            answer: 0
          },
          {
            question: 'Best translation of "Apfel"?',
            options: ["Orange", "Banana", "Apple", "Grape"],
            answer: 2
          },
          {
            question: 'What does "Straße" mean?',
            options: ["Street", "Station", "Store", "Bridge"],
            answer: 0
          },
          {
            question: 'Which phrase means "See you later"?',
            options: ["Bitte schön", "Bis später", "Gute Nacht", "Viel Glück"],
            answer: 1
          }
        ]
      },
      phonology: {
        title: "Sound and Pronunciation Basics",
        description:
          "Train your ear and mouth for German vowels, consonant clusters, and stress patterns.",
        lessons: [
          "Umlaut vowels ä/ö/ü and mouth position",
          "ch sounds in ich and ach",
          "Word stress in two-syllable high-frequency words"
        ],
        phrases: [
          { english: "I", german: "ich" },
          { english: "also", german: "auch" },
          { english: "beautiful", german: "schön" },
          { english: "brothers", german: "Brüder" }
        ],
        quiz: [
          {
            question: 'Which word has the "ich" sound?',
            options: ["Bach", "Buch", "ich", "Nacht"],
            answer: 2
          },
          {
            question: 'Which pair practices umlauts?',
            options: ["Haus/Baum", "schön/Brüder", "Kind/Tisch", "rot/schwarz"],
            answer: 1
          },
          {
            question: 'In "Hotel", where is the stress in German?',
            options: ["First syllable", "Second syllable", "Both equally", "No stress"],
            answer: 1
          },
          {
            question: 'Which word typically uses the "ach" sound?',
            options: ["ich", "Milch", "Bach", "nicht"],
            answer: 2
          },
          {
            question: 'Which word includes an umlaut?',
            options: ["Brot", "Mutter", "schön", "Tag"],
            answer: 2
          },
          {
            question: 'Which word starts with the same sound as "zwei"?',
            options: ["Zoo", "Zeit", "Suppe", "Haus"],
            answer: 1
          },
          {
            question: 'Which pair contrasts ich-Laut and ach-Laut?',
            options: ["ich / Bach", "Tag / Brot", "Haus / Maus", "rot / groß"],
            answer: 0
          },
          {
            question: 'In German, "w" is usually pronounced like...',
            options: ["English w", "English v", "English f", "English b"],
            answer: 1
          },
          {
            question: 'In German, "v" in many common words is often pronounced like...',
            options: ["English w", "English v", "English f", "English z"],
            answer: 2
          },
          {
            question: 'Which word has final devoicing (final consonant sounds harder)?',
            options: ["Tag", "Tage", "geben", "lieben"],
            answer: 0
          },
          {
            question: 'Which option has primary stress on the second syllable in German?',
            options: ["Mutter", "Bruder", "Hotel", "Wasser"],
            answer: 2
          }
        ]
      }
    }
  },
  intermediate: {
    levelName: "Intermediate",
    difficulty: "B1",
    chapters: {
      grammar: {
        title: "Cases and Verb Systems",
        description:
          "Use cases accurately and control separable, modal, and past tense verbs in conversation.",
        lessons: [
          "Nominative, accusative, and dative in realistic contexts",
          "Separable verbs in main clauses",
          "Perfekt with haben and sein"
        ],
        phrases: [
          { english: "I am giving the child a gift", german: "Ich gebe dem Kind ein Geschenk" },
          { english: "We should leave now", german: "Wir sollten jetzt gehen" },
          { english: "I arrived yesterday", german: "Ich bin gestern angekommen" },
          { english: "He turns on the light", german: "Er macht das Licht an" }
        ],
        quiz: [
          {
            question: 'Which case follows "mit"?',
            options: ["Nominative", "Accusative", "Dative", "Genitive"],
            answer: 2
          },
          {
            question: 'Pick the correct separable verb sentence.',
            options: [
              "Ich einkaufe heute",
              "Ich kaufe heute ein",
              "Ich ein heute kaufe",
              "Heute ich kaufeein"
            ],
            answer: 1
          },
          {
            question: 'Correct Perfekt form of "gehen" (ich)...',
            options: ["ich habe gegangen", "ich bin gegangen", "ich war gegangen", "ich gehe gegangen"],
            answer: 1
          },
          {
            question: 'Choose the correct dative article for masculine singular.',
            options: ["dem", "den", "des", "der"],
            answer: 0
          },
          {
            question: 'Which sentence uses a modal verb correctly?',
            options: ["Ich kann schwimme", "Ich kann schwimmen", "Ich kann zu schwimmen", "Ich kann schwimmt"],
            answer: 1
          },
          {
            question: 'Pick the correct Perfekt auxiliary for "ankommen" (ich).',
            options: ["habe", "bin", "werde", "war"],
            answer: 1
          },
          {
            question: 'Which sentence is correct with accusative object?',
            options: ["Ich sehe der Mann", "Ich sehe den Mann", "Ich sehe dem Mann", "Ich sehe des Mann"],
            answer: 1
          },
          {
            question: 'Choose the correct separable verb position.',
            options: ["Wir aufstehen frueh", "Wir stehen frueh auf", "Wir auf frueh stehen", "Stehen wir auf frueh"],
            answer: 1
          },
          {
            question: 'Pick the correct sentence with dative after "helfen".',
            options: ["Ich helfe den Freund", "Ich helfe dem Freund", "Ich helfe der Freund", "Ich helfe des Freundes"],
            answer: 1
          },
          {
            question: 'Which sentence correctly forms Perfekt of "machen"?',
            options: ["Ich bin gemacht", "Ich habe gemacht", "Ich werde gemacht", "Ich war machen"],
            answer: 1
          },
          {
            question: 'Which word order is correct in a main clause with time first?',
            options: ["Heute wir gehen ins Kino", "Heute gehen wir ins Kino", "Heute ins Kino wir gehen", "Gehen heute wir ins Kino"],
            answer: 1
          }
        ]
      },
      vocabulary: {
        title: "Topic Vocabulary Expansion",
        description:
          "Grow vocabulary for work, travel, health, and opinion-based discussions.",
        lessons: [
          "Workplace and study terminology",
          "Appointments, transport, and administration",
          "Abstract words for opinions and arguments"
        ],
        phrases: [
          { english: "Could you repeat that, please?", german: "Können Sie das bitte wiederholen?" },
          { english: "I have been living here for two years", german: "Ich wohne seit zwei Jahren hier" },
          { english: "I am interested in German culture", german: "Ich interessiere mich für deutsche Kultur" },
          { english: "The deadline is next week", german: "Die Frist ist nächste Woche" }
        ],
        quiz: [
          {
            question: 'Best translation of "deadline"?',
            options: ["die Reise", "die Frist", "die Sprache", "die Meinung"],
            answer: 1
          },
          {
            question: '"Kultur" in English is...',
            options: ["culture", "agriculture", "future", "lecture"],
            answer: 0
          },
          {
            question: 'Which phrase asks for repetition politely?',
            options: [
              "Ich komme später",
              "Können Sie das bitte wiederholen?",
              "Ich bin einverstanden",
              "Das ist unmöglich"
            ],
            answer: 1
          },
          {
            question: 'Best translation of "appointment"?',
            options: ["der Termin", "der Urlaub", "der Vertrag", "der Bericht"],
            answer: 0
          },
          {
            question: 'Which word means "application" (for a job)?',
            options: ["die Bewerbung", "die Bewegung", "die Entscheidung", "die Erfahrung"],
            answer: 0
          },
          {
            question: 'Best translation of "public transport"?',
            options: ["der Verkehr", "die Oeffnungszeiten", "der Nahverkehr", "die Strecke"],
            answer: 2
          },
          {
            question: 'Which word means "opinion"?',
            options: ["die Meinung", "die Meldung", "die Rechnung", "die Loesung"],
            answer: 0
          },
          {
            question: 'Best translation of "health insurance"?',
            options: ["die Haftpflicht", "die Krankenversicherung", "die Anmeldung", "die Sicherheit"],
            answer: 1
          },
          {
            question: 'Which phrase means "I agree"?',
            options: ["Ich bezweifle das", "Ich bin einverstanden", "Ich lehne das ab", "Ich komme spaeter"],
            answer: 1
          },
          {
            question: 'Best translation of "environment"?',
            options: ["die Umgebung", "die Verbindung", "die Bedingung", "die Verantwortung"],
            answer: 0
          },
          {
            question: 'Which word means "experience"?',
            options: ["die Erklaerung", "die Erfahrung", "die Erhoehung", "die Erholung"],
            answer: 1
          }
        ]
      },
      phonology: {
        title: "Rhythm and Intonation",
        description:
          "Improve intelligibility with sentence melody, reduced vowels, and connected speech.",
        lessons: [
          "Statement vs. question intonation",
          "Reduced schwa in frequent endings",
          "Consonant linking in natural speed"
        ],
        phrases: [
          { english: "Could you repeat that?", german: "Können Sie das bitte wiederholen?" },
          { english: "We should leave now", german: "Wir sollten jetzt gehen" },
          { english: "I understand that", german: "Ich verstehe das" },
          { english: "That sounds interesting", german: "Das klingt interessant" }
        ],
        quiz: [
          {
            question: 'In neutral statements, German intonation usually...',
            options: ["rises strongly", "falls at the end", "stays flat always", "disappears"],
            answer: 1
          },
          {
            question: 'Which ending commonly contains a reduced schwa?',
            options: ["-ung", "-en", "-keit", "-bar"],
            answer: 1
          },
          {
            question: 'Best goal of connected speech practice?',
            options: ["Speak louder only", "Perfect accent imitation", "Natural rhythm and clarity", "No pauses ever"],
            answer: 2
          },
          {
            question: 'In yes/no questions, German intonation often...',
            options: ["falls sharply", "rises near the end", "stays monotone", "disappears"],
            answer: 1
          },
          {
            question: 'Which ending is often reduced in fast speech?',
            options: ["-chen", "-heit", "-en", "-lich"],
            answer: 2
          },
          {
            question: 'Connected speech helps mostly with...',
            options: ["random speed", "clear grouping and flow", "removing all pauses", "ignoring stress"],
            answer: 1
          },
          {
            question: 'Which practice best improves intonation?',
            options: ["Reading silently", "Shadowing native audio", "Only grammar drills", "Memorizing word lists"],
            answer: 1
          },
          {
            question: 'Sentence stress in German often falls on...',
            options: ["function words only", "content words", "articles only", "prefixes only"],
            answer: 1
          },
          {
            question: 'Which option describes good rhythm control?',
            options: ["Equal stress on all words", "Meaning-based stress pattern", "No stress changes", "Fastest possible pace"],
            answer: 1
          },
          {
            question: 'What is a useful pause strategy for clarity?',
            options: ["Pause randomly", "Pause at phrase boundaries", "Never pause", "Pause every word"],
            answer: 1
          },
          {
            question: 'Pitch movement in statements is usually...',
            options: ["overall falling", "always rising", "fully flat", "completely random"],
            answer: 0
          }
        ]
      }
    }
  },
  advanced: {
    levelName: "Advanced",
    difficulty: "C1",
    chapters: {
      grammar: {
        title: "Nuanced Structures",
        description:
          "Use Konjunktiv, embedded clauses, and advanced connectors for precise expression.",
        lessons: [
          "Konjunktiv II for hypotheticals and diplomacy",
          "Nominalization and compact formal style",
          "Complex subordinate clauses with multiple connectors"
        ],
        phrases: [
          { english: "Had I known that earlier, I would have acted differently", german: "Hätte ich das früher gewusst, hätte ich anders gehandelt" },
          { english: "If this were true, we would need to revise our plan", german: "Wenn das zuträfe, müssten wir unseren Plan überarbeiten" },
          { english: "The issue requires a differentiated analysis", german: "Das Thema erfordert eine differenzierte Analyse" },
          { english: "Despite criticism, the proposal remains convincing", german: "Trotz der Kritik bleibt der Vorschlag überzeugend" }
        ],
        quiz: [
          {
            question: 'Pick the sentence in Konjunktiv II.',
            options: [
              "Wenn ich Zeit habe, komme ich",
              "Ich komme morgen",
              "Wenn ich Zeit hätte, käme ich",
              "Ich bin gekommen"
            ],
            answer: 2
          },
          {
            question: 'Best formal connector for contrast?',
            options: ["deshalb", "allerdings", "na ja", "übrigens"],
            answer: 1
          },
          {
            question: 'Best translation of "The evidence is inconclusive"?',
            options: [
              "Die Beweise sind eindeutig",
              "Die Belege sind nicht schlüssig",
              "Die Beweise sind genug",
              "Die Belege sind geschlossen"
            ],
            answer: 1
          },
          {
            question: 'Choose the correct Konjunktiv II form of "sein" for ich.',
            options: ["bin", "war", "wäre", "sei"],
            answer: 2
          },
          {
            question: 'Which connector best expresses consequence?',
            options: ["obwohl", "deshalb", "waehrend", "falls"],
            answer: 1
          },
          {
            question: 'Pick the most formal clause opener for argumentation.',
            options: ["Naja", "Ehrlich gesagt", "Es laesst sich feststellen, dass", "Irgendwie"],
            answer: 2
          },
          {
            question: 'Which sentence uses a correct hypothetical structure?',
            options: [
              "Wenn ich Zeit habe, waere ich gekommen",
              "Wenn ich Zeit haette, wuerde ich kommen",
              "Wenn ich Zeit hatte, komme ich",
              "Wenn ich Zeit haette, ich komme"
            ],
            answer: 1
          },
          {
            question: 'Best formal equivalent of "but" in a written argument?',
            options: ["aber", "allerdings", "doch mal", "jedoch mal"],
            answer: 1
          },
          {
            question: 'Which option is grammatically correct?',
            options: [
              "Obwohl es regnet, gehen wir spazieren",
              "Obwohl es regnet, wir gehen spazieren",
              "Obwohl regnet es, gehen wir spazieren",
              "Obwohl es regnet gehen wir, spazieren"
            ],
            answer: 0
          },
          {
            question: 'Choose the correct formal phrase for uncertain evidence.',
            options: ["Das ist sicher", "Das bleibt offen", "Kein Zweifel", "Ganz eindeutig"],
            answer: 1
          },
          {
            question: 'Which sentence shows proper subordinate clause verb placement?',
            options: [
              "..., weil die Daten eindeutig sind",
              "..., weil sind die Daten eindeutig",
              "..., weil die Daten sind eindeutig",
              "..., weil eindeutig die Daten sind"
            ],
            answer: 0
          }
        ]
      },
      vocabulary: {
        title: "Academic and Professional Lexicon",
        description:
          "Master high-value vocabulary for argumentation, analysis, and formal communication.",
        lessons: [
          "Argument markers for essays and debate",
          "Precision words for evaluation and causality",
          "Register-aware synonym selection"
        ],
        phrases: [
          { english: "From my perspective, this approach is not sustainable", german: "Meiner Ansicht nach ist dieser Ansatz nicht nachhaltig" },
          { english: "The data does not provide a clear conclusion", german: "Die Daten lassen keinen eindeutigen Schluss zu" },
          { english: "This measure has long-term implications", german: "Diese Maßnahme hat langfristige Auswirkungen" },
          { english: "The proposal is methodologically weak", german: "Der Vorschlag ist methodisch schwach" }
        ],
        quiz: [
          {
            question: 'Best German for "implications"?',
            options: ["die Auswirkungen", "die Augenblicke", "die Ausgaben", "die Außen"],
            answer: 0
          },
          {
            question: '"nachhaltig" means...',
            options: ["temporary", "sustainable", "incomplete", "unclear"],
            answer: 1
          },
          {
            question: 'Most formal choice for "in my opinion"?',
            options: ["Meiner Ansicht nach", "Ich denke mal", "Na ja", "Ich glaube halt"],
            answer: 0
          },
          {
            question: 'Best translation of "framework" in an academic context?',
            options: ["das Geraet", "der Rahmen", "die Mauer", "die Linie"],
            answer: 1
          },
          {
            question: 'Which term means "methodology"?',
            options: ["die Methode", "die Methodik", "die Motivation", "die Moderation"],
            answer: 1
          },
          {
            question: 'Best translation of "evidence" in formal writing?',
            options: ["die Belege", "die Gefuehle", "die Gedanken", "die Bilder"],
            answer: 0
          },
          {
            question: 'Which word best means "feasible"?',
            options: ["machbar", "sichtbar", "fassbar", "messbar"],
            answer: 0
          },
          {
            question: 'Best term for "assumption" in analysis?',
            options: ["die Anordnung", "die Annahme", "die Anfrage", "die Angabe"],
            answer: 1
          },
          {
            question: 'Which word means "significant" in formal reporting?',
            options: ["nebensaechlich", "bedeutsam", "zufaellig", "unsauber"],
            answer: 1
          },
          {
            question: 'Best translation of "to evaluate"?',
            options: ["bewerten", "bewegen", "beweisen", "beenden"],
            answer: 0
          },
          {
            question: 'Which expression means "on the other hand"?',
            options: ["einerseits", "andererseits", "insgesamt", "folglich"],
            answer: 1
          }
        ]
      },
      phonology: {
        title: "Advanced Prosody",
        description:
          "Refine stress timing, discourse-level intonation, and formal speech delivery.",
        lessons: [
          "Contrastive stress for argument focus",
          "Intonation in long subordinate clauses",
          "Pacing and chunking in presentations"
        ],
        phrases: [
          { english: "This is precisely the point I would emphasize", german: "Genau diesen Punkt würde ich hervorheben" },
          { english: "The central question remains unresolved", german: "Die zentrale Frage bleibt ungeklärt" },
          { english: "In conclusion, the evidence is mixed", german: "Zusammenfassend ist die Evidenz gemischt" },
          { english: "Could I briefly add a counterargument?", german: "Darf ich kurz ein Gegenargument anführen?" }
        ],
        quiz: [
          {
            question: 'Contrastive stress is used to...',
            options: ["speak faster", "highlight key meaning", "avoid pauses", "sound louder only"],
            answer: 1
          },
          {
            question: 'Good pacing in formal speech means...',
            options: ["no breathing breaks", "random pauses", "clear chunking by idea", "constant monotone"],
            answer: 2
          },
          {
            question: 'In long clauses, intelligibility improves with...',
            options: ["faster articulation", "careful stress and phrasing", "dropping endings", "flat pitch"],
            answer: 1
          },
          {
            question: 'In formal presentations, pacing should generally be...',
            options: ["very fast", "steady and segmented", "random", "as fast as possible"],
            answer: 1
          },
          {
            question: 'Contrastive stress primarily helps the listener...',
            options: ["hear louder volume", "track key distinctions", "ignore grammar", "focus on filler words"],
            answer: 1
          },
          {
            question: 'A useful strategy in long sentences is to...',
            options: ["remove all pauses", "chunk by meaning units", "stress every word", "speak monotonously"],
            answer: 1
          },
          {
            question: 'Which intonation pattern often marks non-final continuation?',
            options: ["slight rise", "strong terminal fall", "flat line only", "abrupt stop"],
            answer: 0
          },
          {
            question: 'Advanced clarity in debate depends most on...',
            options: ["speed", "prosodic control", "volume", "accent imitation"],
            answer: 1
          },
          {
            question: 'What helps listeners follow argument structure?',
            options: ["random emphasis", "consistent stress cues", "no intonation", "faster rate"],
            answer: 1
          },
          {
            question: 'For persuasive delivery, sentence-final contour should be...',
            options: ["always rising", "appropriate to intent", "always flat", "always falling sharply"],
            answer: 1
          },
          {
            question: 'Which is best for handling dense information?',
            options: ["one long breathless run", "planned pauses and reset points", "drop function words", "speak quietly"],
            answer: 1
          }
        ]
      }
    }
  },
  expert: {
    levelName: "Expert",
    difficulty: "C2",
    chapters: {
      grammar: {
        title: "Expert Structural Nuance",
        description:
          "Control layered clause architecture, stylistic inversion, and argument precision at C2 level.",
        lessons: [
          "Nested subordinate clauses without losing clarity",
          "Advanced concessive and adversative structures",
          "Register-sensitive syntax transformations"
        ],
        phrases: [
          { english: "Although the premise seems plausible, it does not hold under closer scrutiny", german: "Obwohl die Praemisse plausibel erscheint, haelt sie einer genaueren Pruefung nicht stand" },
          { english: "Had the variables been controlled more rigorously, the outcome might have differed", german: "Waeren die Variablen strenger kontrolliert worden, haette das Ergebnis abweichen koennen" },
          { english: "What ultimately matters is whether the argument remains internally coherent", german: "Entscheidend ist letztlich, ob das Argument in sich stimmig bleibt" },
          { english: "The claim is less false than methodologically incomplete", german: "Die Behauptung ist weniger falsch als methodisch unvollstaendig" }
        ],
        quiz: [
          {
            question: 'Which sentence shows correct inversion after a fronted adverbial?',
            options: [
              "Letztlich das Argument bleibt stimmig",
              "Letztlich bleibt das Argument stimmig",
              "Letztlich bleibt stimmig das Argument",
              "Letztlich das Argument stimmig bleibt"
            ],
            answer: 1
          },
          {
            question: 'Best completion: "..., obwohl die Daten ____"',
            options: ["widersprechen", "widersprechend", "widersprochen", "widerspricht"],
            answer: 0
          },
          {
            question: 'Choose the correct Konjunktiv II perfect construction.',
            options: [
              "haette kontrolliert",
              "waere kontrolliert worden",
              "waere kontrollieren",
              "hatte kontrolliert werden"
            ],
            answer: 1
          },
          {
            question: 'Which connector best introduces concession?',
            options: ["folglich", "obwohl", "deshalb", "somit"],
            answer: 1
          },
          {
            question: 'Pick the most precise formal contrast marker.',
            options: ["aber", "hingegen", "na ja", "halt"],
            answer: 1
          },
          {
            question: 'Which clause keeps subordinate verb-final order?',
            options: [
              "..., weil die Annahme tragfaehig ist",
              "..., weil ist die Annahme tragfaehig",
              "..., weil die Annahme ist tragfaehig",
              "..., weil tragfaehig ist die Annahme"
            ],
            answer: 0
          },
          {
            question: 'Best rephrasing of "not wrong but incomplete" in formal German?',
            options: [
              "nicht falsch, sondern unvollstaendig",
              "falsch und unvollstaendig",
              "nicht unvollstaendig",
              "vollstaendig und richtig"
            ],
            answer: 0
          },
          {
            question: 'Choose the grammatically correct relative clause.',
            options: [
              "das Modell, der robust ist",
              "das Modell, das robust ist",
              "das Modell, den robust ist",
              "das Modell, die robust ist"
            ],
            answer: 1
          },
          {
            question: 'Which option best preserves formal register?',
            options: ["Das klappt halt", "Das ist irgendwie so", "Dies erweist sich als tragfaehig", "Das passt schon"],
            answer: 2
          },
          {
            question: 'Best sentence for internal coherence statement?',
            options: [
              "Entscheidend ist, ob das Argument in sich stimmig bleibt",
              "Entscheidend ob bleibt das Argument stimmig",
              "Entscheidend ist das Argument bleibt stimmig",
              "Entscheidend bleibt ob das Argument"
            ],
            answer: 0
          }
        ]
      },
      vocabulary: {
        title: "Expert Lexical Precision",
        description:
          "Differentiate near-synonyms, tone, and discipline-specific terms with high semantic precision.",
        lessons: [
          "Fine-grained distinctions between academic near-synonyms",
          "Discourse verbs for argument framing",
          "Hedging and certainty calibration"
        ],
        phrases: [
          { english: "The distinction is subtle yet conceptually decisive", german: "Die Unterscheidung ist subtil, aber konzeptionell entscheidend" },
          { english: "At first glance the interpretation appears compelling", german: "Auf den ersten Blick wirkt die Interpretation ueberzeugend" },
          { english: "The terminology should remain consistent across sections", german: "Die Terminologie sollte abschnittsuebergreifend konsistent bleiben" },
          { english: "This inference is plausible, though not conclusively established", german: "Diese Schlussfolgerung ist plausibel, aber nicht abschliessend belegt" }
        ],
        quiz: [
          {
            question: 'Best German for "subtle" in formal analysis?',
            options: ["subtil", "laut", "offen", "scharf"],
            answer: 0
          },
          {
            question: 'Best translation of "compelling" in argument context?',
            options: ["ueberzeugend", "zufaellig", "beliebig", "unsauber"],
            answer: 0
          },
          {
            question: 'Which term best means "inference"?',
            options: ["die Schlussfolgerung", "die Grundlage", "die Ausrede", "die Spekulation"],
            answer: 0
          },
          {
            question: 'Most suitable equivalent for "conclusively established"?',
            options: ["abschliessend belegt", "vage beschrieben", "locker gemeint", "halb erkannt"],
            answer: 0
          },
          {
            question: 'Best choice for "consistent terminology"?',
            options: ["konsistente Terminologie", "freie Terminologie", "zufaellige Terminologie", "gemischte Terminologie"],
            answer: 0
          },
          {
            question: 'Which option is strongest hedge?',
            options: ["zweifellos", "offenbar", "moeglicherweise", "eindeutig"],
            answer: 2
          },
          {
            question: 'Best translation of "conceptually decisive"?',
            options: ["konzeptionell entscheidend", "inhaltlich optional", "methodisch beliebig", "formal zufaellig"],
            answer: 0
          },
          {
            question: 'Most formal equivalent of "at first glance"?',
            options: ["zunaechst mal", "auf den ersten Blick", "so gesehen", "irgendwie"],
            answer: 1
          },
          {
            question: 'Which word best signals lexical precision?',
            options: ["ungefaehr", "praezise", "locker", "vielleicht"],
            answer: 1
          },
          {
            question: 'Best German for "distinction" in academic prose?',
            options: ["die Unterscheidung", "die Spaltung", "die Trennung", "die Ausnahme"],
            answer: 0
          }
        ]
      },
      phonology: {
        title: "Expert Speech Control",
        description:
          "Refine persuasive delivery, nuanced stress hierarchies, and discourse-level prosodic framing.",
        lessons: [
          "Hierarchical stress planning in complex arguments",
          "Rhetorical pitch shaping for stance and contrast",
          "Tempo control for high-density information"
        ],
        phrases: [
          { english: "What appears marginal is, in fact, structurally central", german: "Was marginal erscheint, ist tatsaechlich strukturell zentral" },
          { english: "The emphasis should fall on methodological transparency", german: "Die Betonung sollte auf methodischer Transparenz liegen" },
          { english: "Without careful phrasing, nuance is quickly lost", german: "Ohne sorgfaeltige Phrasierung geht Nuance schnell verloren" },
          { english: "A measured cadence improves intelligibility under complexity", german: "Ein dosierter Sprechrhythmus verbessert die Verstaendlichkeit bei hoher Komplexitaet" }
        ],
        quiz: [
          {
            question: 'In expert delivery, primary stress should track...',
            options: ["random words", "argument structure", "sentence length only", "speaker mood"],
            answer: 1
          },
          {
            question: 'Best strategy for dense clauses?',
            options: ["maximum speed", "planned prosodic chunking", "flat intonation", "no pauses"],
            answer: 1
          },
          {
            question: 'What supports nuanced stance marking?',
            options: ["pitch contrast", "monotone delivery", "faster articulation", "word omission"],
            answer: 0
          },
          {
            question: 'Which rhythm pattern improves intelligibility?',
            options: ["uniform stress", "meaning-based cadence", "erratic pacing", "continuous rush"],
            answer: 1
          },
          {
            question: 'Prosodic framing mainly helps listeners...',
            options: ["hear louder sound", "follow discourse relations", "ignore syntax", "focus on fillers"],
            answer: 1
          },
          {
            question: 'Best cue for contrastive argument points?',
            options: ["lexical deletion", "stress shift", "random pauses", "pitch flattening"],
            answer: 1
          },
          {
            question: 'A measured cadence is especially useful when...',
            options: ["content is simple", "information density is high", "speech is informal only", "time is unlimited"],
            answer: 1
          },
          {
            question: 'Which option best describes expert phrase timing?',
            options: ["breathless flow", "controlled reset points", "equal pause after each word", "no phrase boundaries"],
            answer: 1
          },
          {
            question: 'What happens if phrasing is poor?',
            options: ["nuance is preserved", "nuance is lost", "grammar improves", "speed increases"],
            answer: 1
          },
          {
            question: 'Best prosodic goal in expert communication?',
            options: ["maximum speed", "clarity with rhetorical control", "accent imitation", "volume escalation"],
            answer: 1
          }
        ]
      }
    }
  }
};

const supplementalChapters = {
  beginner: {
    speaking: {
      title: "Speaking Foundations",
      description: "Practice short spoken turns for greetings, requests, and basic personal information.",
      lessons: [
        "Chunk-based speaking for high-frequency expressions",
        "Simple question and answer turn-taking",
        "Polite request patterns for everyday interactions"
      ],
      phrases: [
        { english: "Hello, my name is Anna", german: "Hallo, ich heisse Anna" },
        { english: "Can you help me, please?", german: "Koennen Sie mir bitte helfen?" },
        { english: "I come from England", german: "Ich komme aus England" },
        { english: "I would like water", german: "Ich moechte Wasser" }
      ]
    },
    listening: {
      title: "Listening Basics",
      description: "Train recognition of common words, numbers, and routine spoken phrases.",
      lessons: [
        "Recognize key words in short utterances",
        "Catch greetings, times, and simple requests",
        "Identify meaning from slow spoken input"
      ],
      phrases: [
        { english: "Where is the hotel?", german: "Wo ist das Hotel?" },
        { english: "The train leaves now", german: "Der Zug faehrt jetzt" },
        { english: "Please speak slowly", german: "Bitte sprechen Sie langsam" },
        { english: "I understand a little", german: "Ich verstehe ein bisschen" }
      ]
    },
    writing: {
      title: "Writing Starters",
      description: "Write short clear sentences with correct capitalization and basic word order.",
      lessons: [
        "Sentence framing with subject-verb-object",
        "Capitalization of German nouns",
        "Simple punctuation in statements and questions"
      ],
      phrases: [
        { english: "I live in Berlin", german: "Ich wohne in Berlin" },
        { english: "Today I work at home", german: "Heute arbeite ich zu Hause" },
        { english: "We learn German", german: "Wir lernen Deutsch" },
        { english: "Do you have time?", german: "Hast du Zeit?" }
      ]
    }
  },
  intermediate: {
    speaking: {
      title: "Interactive Speaking",
      description: "Sustain everyday conversations with follow-up questions and opinions.",
      lessons: [
        "Extending answers with reasons and examples",
        "Conversational repair and clarification",
        "Polite disagreement and preference language"
      ],
      phrases: [
        { english: "In my opinion, this is practical", german: "Meiner Meinung nach ist das praktisch" },
        { english: "Could we discuss this tomorrow?", german: "Koennten wir das morgen besprechen?" },
        { english: "I agree, but we need more time", german: "Ich stimme zu, aber wir brauchen mehr Zeit" },
        { english: "What do you think about this idea?", german: "Was denken Sie ueber diese Idee?" }
      ]
    },
    listening: {
      title: "Listening in Context",
      description: "Understand main points in natural-speed dialogues and announcements.",
      lessons: [
        "Extracting gist before details",
        "Listening for intent and attitude",
        "Tracking topic changes in dialogue"
      ],
      phrases: [
        { english: "The meeting has been moved to Friday", german: "Das Treffen wurde auf Freitag verschoben" },
        { english: "Please mind the gap at platform three", german: "Bitte beachten Sie den Abstand an Gleis drei" },
        { english: "The doctor is running twenty minutes late", german: "Der Arzt hat zwanzig Minuten Verspaetung" },
        { english: "Could you repeat the last part?", german: "Koennten Sie den letzten Teil wiederholen?" }
      ]
    },
    writing: {
      title: "Practical Writing",
      description: "Write coherent emails and short reports with connectors and tense control.",
      lessons: [
        "Paragraph flow using connectors",
        "Past and present tense consistency",
        "Formal and informal email conventions"
      ],
      phrases: [
        { english: "I am writing regarding your message", german: "Ich schreibe bezueglich Ihrer Nachricht" },
        { english: "Unfortunately, I cannot attend tomorrow", german: "Leider kann ich morgen nicht teilnehmen" },
        { english: "Please let me know if this works for you", german: "Bitte teilen Sie mir mit, ob das fuer Sie passt" },
        { english: "Thank you in advance for your reply", german: "Vielen Dank im Voraus fuer Ihre Rueckmeldung" }
      ]
    }
  },
  advanced: {
    speaking: {
      title: "Advanced Speaking Control",
      description: "Deliver structured arguments with nuance, hedging, and rhetorical cohesion.",
      lessons: [
        "Framing and signposting in spoken arguments",
        "Nuanced stance and hedging language",
        "Concise reformulation under pressure"
      ],
      phrases: [
        { english: "I see your point, though I interpret the data differently", german: "Ich verstehe Ihren Punkt, deute die Daten jedoch anders" },
        { english: "If we consider long-term effects, the conclusion changes", german: "Wenn wir die langfristigen Folgen beruecksichtigen, aendert sich die Schlussfolgerung" },
        { english: "Could I briefly challenge that assumption?", german: "Darf ich diese Annahme kurz hinterfragen?" },
        { english: "From a methodological perspective, this remains weak", german: "Aus methodischer Sicht bleibt das schwach" }
      ]
    },
    listening: {
      title: "Advanced Listening Accuracy",
      description: "Follow dense speech, infer stance, and detect subtle contrast in formal contexts.",
      lessons: [
        "Processing longer sentence chains",
        "Detecting implicit contrast and concession",
        "Inferring speaker confidence and stance"
      ],
      phrases: [
        { english: "While the proposal sounds convincing, several assumptions remain untested", german: "Obwohl der Vorschlag ueberzeugend klingt, bleiben mehrere Annahmen ungetestet" },
        { english: "The speaker implies agreement, but only under strict conditions", german: "Der Sprecher signalisiert Zustimmung, jedoch nur unter strengen Bedingungen" },
        { english: "According to the report, demand is stabilizing", german: "Laut Bericht stabilisiert sich die Nachfrage" },
        { english: "Could you clarify what you mean by sustainable?", german: "Koennten Sie praezisieren, was Sie mit nachhaltig meinen?" }
      ]
    },
    writing: {
      title: "Advanced Writing Style",
      description: "Write persuasive and coherent texts with register control and precise argumentation.",
      lessons: [
        "Thesis-driven paragraph architecture",
        "Register-appropriate lexical choice",
        "Concession, contrast, and synthesis moves"
      ],
      phrases: [
        { english: "The evidence appears robust, yet the sample remains limited", german: "Die Evidenz wirkt belastbar, doch die Stichprobe bleibt begrenzt" },
        { english: "This argument is plausible but insufficiently supported", german: "Dieses Argument ist plausibel, aber unzureichend belegt" },
        { english: "In conclusion, the current model requires revision", german: "Zusammenfassend bedarf das aktuelle Modell einer Ueberarbeitung" },
        { english: "The following section outlines the main implications", german: "Der folgende Abschnitt skizziert die zentralen Implikationen" }
      ]
    }
  },
  expert: {
    speaking: {
      title: "Expert Discourse Performance",
      description: "Navigate high-stakes discussion with precision, diplomacy, and strategic framing.",
      lessons: [
        "Real-time reframing in complex debate",
        "Balancing certainty, caution, and diplomacy",
        "Managing interruptions while preserving argument flow"
      ],
      phrases: [
        { english: "Your objection is valid, but it addresses a narrower claim", german: "Ihr Einwand ist berechtigt, betrifft jedoch eine engere These" },
        { english: "To avoid ambiguity, let me restate the core argument", german: "Um Mehrdeutigkeit zu vermeiden, formuliere ich das Kernargument neu" },
        { english: "I would distinguish methodological limits from conceptual limits", german: "Ich wuerde methodische Grenzen von konzeptionellen Grenzen unterscheiden" },
        { english: "Under that interpretation, the premise no longer holds", german: "Unter dieser Auslegung traegt die Praemisse nicht mehr" }
      ]
    },
    listening: {
      title: "Expert Listening Inference",
      description: "Decode implication, irony, and nuanced positioning in fast, abstract speech.",
      lessons: [
        "Listening for implied rather than explicit claims",
        "Recognizing rhetorical softeners and intensifiers",
        "Tracking layered argument structures in real time"
      ],
      phrases: [
        { english: "The panelist appears supportive, yet repeatedly avoids commitment", german: "Der Diskussionsteilnehmer wirkt zustimmend, vermeidet jedoch wiederholt eine Festlegung" },
        { english: "Her wording suggests caution rather than rejection", german: "Ihre Wortwahl signalisiert eher Vorsicht als Ablehnung" },
        { english: "The contrast is implied through intonation, not explicit wording", german: "Der Kontrast wird durch Intonation angedeutet, nicht durch explizite Formulierung" },
        { english: "I missed the final condition in that statement", german: "Ich habe die abschliessende Bedingung in dieser Aussage ueberhoert" }
      ]
    },
    writing: {
      title: "Expert Writing Precision",
      description: "Produce publication-grade prose with lexical economy and argument integrity.",
      lessons: [
        "Compressing complexity without loss of precision",
        "Maintaining coherence across abstract transitions",
        "Editing for ambiguity, bias, and overstatement"
      ],
      phrases: [
        { english: "The revised formulation improves clarity without reducing scope", german: "Die ueberarbeitete Formulierung verbessert die Klarheit, ohne den Umfang zu verringern" },
        { english: "This section differentiates evidence from interpretation", german: "Dieser Abschnitt trennt Evidenz von Interpretation" },
        { english: "A stronger claim would require additional longitudinal data", german: "Eine staerkere Behauptung wuerde zusaetzliche longitudinale Daten erfordern" },
        { english: "The final paragraph synthesizes the argument and its limits", german: "Der letzte Absatz synthetisiert das Argument und seine Grenzen" }
      ]
    }
  }
};

Object.entries(supplementalChapters).forEach(([levelKey, chapters]) => {
  Object.entries(chapters).forEach(([chapterKey, chapterData]) => {
    curriculum[levelKey].chapters[chapterKey] = {
      ...chapterData,
      quiz: buildAutoChapterQuiz(chapterData.phrases, chapterNames[chapterKey], chapterKey, levelKey)
    };
  });
});

normalizeGermanContent(curriculum);

const levelTabs = document.querySelectorAll(".level-tab");
const chapterTabs = document.querySelectorAll(".chapter-tab");
const lessonTitle = document.getElementById("lesson-title");
const lessonDifficulty = document.getElementById("lesson-difficulty");
const lessonDescription = document.getElementById("lesson-description");
const lessonList = document.getElementById("lesson-list");
const teachingTitle = document.getElementById("teaching-title");
const teachingContent = document.getElementById("teaching-content");
const phraseEnglish = document.getElementById("phrase-english");
const phraseGerman = document.getElementById("phrase-german");
const phrasesTitle = document.getElementById("phrases-title");
const syntaxInfoToggleBtn = document.getElementById("syntax-info-toggle");
const syntaxInfoCloseBtn = document.getElementById("syntax-info-close");
const syntaxInfoPanel = document.getElementById("syntax-info-panel");
const syntaxInfoTitle = document.getElementById("syntax-info-title");
const syntaxInfoList = document.getElementById("syntax-info-list");
const nextPhraseBtn = document.getElementById("next-phrase");
const speakPhraseBtn = document.getElementById("speak-phrase");
const completeLessonBtn = document.getElementById("complete-lesson");
const submitAnswerBtn = document.getElementById("submit-answer");
const nextQuestionBtn = document.getElementById("next-question");
const toggleVariantBtn = document.getElementById("toggle-variant");
const quizLevelLabel = document.getElementById("quiz-level-label");
const variantStatus = document.getElementById("variant-status");
const unlockStatus = document.getElementById("unlock-status");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizPromptExtras = document.createElement("div");
quizPromptExtras.className = "quiz-prompt-extras";
quizQuestion.insertAdjacentElement("afterend", quizPromptExtras);
const completedLessonsEl = document.getElementById("completed-lessons");
const quizAverageEl = document.getElementById("quiz-average");
const activeLevelEl = document.getElementById("active-level");
const roadmapGrid = document.getElementById("roadmap-grid");
const resumeLearningBtn = document.getElementById("resume-learning");
let activeSpeechRecognition = null;

const levelKeys = Object.keys(curriculum);
const chapterKeys = Object.keys(chapterNames);
const PROGRESS_KEY = "deutsch-ladder-progress";

initializeQuizVariants();
const phraseAlignmentCache = buildPhraseAlignmentCache();

const defaultProgress = {
  activeLevel: "beginner",
  activeChapter: "grammar",
  phraseIndex: createNestedNumberMap(0),
  lessonCompletions: createNestedNumberMap(0),
  quizStats: {
    attempts: 0,
    correct: 0
  },
  variantIndex: createNestedNumberMap(0),
  variantQuestionIndex: createNestedNumberMap(0),
  variantState: createVariantStateMap()
};

let progress = loadProgress();

renderRoadmap();
renderLevel(progress.activeLevel, progress.activeChapter);
updateMetrics();

levelTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const nextLevel = tab.dataset.level;
    const chapter = progress.activeChapter;

    if (!isLevelUnlocked(nextLevel, chapter)) {
      const requiredFrom = previousLevel(nextLevel);
      const passedCount = getPassedVariantCount(requiredFrom, chapter);
      quizFeedback.className = "quiz-feedback bad";
      quizFeedback.textContent = `Locked. Pass ${REQUIRED_PASSED_VARIANTS} variants in ${curriculum[requiredFrom].levelName} ${chapterNames[chapter]} (70%+) to unlock.`;
      unlockStatus.textContent = `${curriculum[requiredFrom].levelName} ${chapterNames[chapter]} passed variants: ${passedCount}/${REQUIRED_PASSED_VARIANTS}`;
      return;
    }

    renderLevel(nextLevel, chapter);
    saveProgress();
  });
});

chapterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const nextChapter = tab.dataset.chapter;
    const adjustedLevel = isLevelUnlocked(progress.activeLevel, nextChapter)
      ? progress.activeLevel
      : highestUnlockedLevel(nextChapter);

    renderLevel(adjustedLevel, nextChapter);
    saveProgress();
  });
});

completeLessonBtn.addEventListener("click", () => {
  const level = progress.activeLevel;
  const chapter = progress.activeChapter;
  progress.lessonCompletions[level][chapter] += 1;
  updateMetrics();
  saveProgress();

  completeLessonBtn.textContent = "Lesson Saved";
  setTimeout(() => {
    completeLessonBtn.textContent = "Mark Lesson Complete";
  }, 900);
});

nextPhraseBtn.addEventListener("click", () => {
  const level = progress.activeLevel;
  const chapter = progress.activeChapter;
  const phrases = getChapterData(level, chapter).phrases;

  progress.phraseIndex[level][chapter] = (progress.phraseIndex[level][chapter] + 1) % phrases.length;
  renderPhrase(level, chapter);
  saveProgress();
});

speakPhraseBtn.addEventListener("click", () => {
  const text = phraseGerman.textContent;
  speakText(text, "de-DE");
});

syntaxInfoToggleBtn.addEventListener("click", () => {
  const isOpen = !syntaxInfoPanel.hidden;
  setSyntaxInfoOpen(!isOpen);
});

syntaxInfoCloseBtn.addEventListener("click", () => {
  setSyntaxInfoOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !syntaxInfoPanel.hidden) {
    setSyntaxInfoOpen(false);
  }
});

toggleVariantBtn.addEventListener("click", () => {
  const level = progress.activeLevel;
  const chapter = progress.activeChapter;

  progress.variantIndex[level][chapter] = (progress.variantIndex[level][chapter] + 1) % VARIANT_COUNT;
  progress.variantQuestionIndex[level][chapter] = 0;
  progress.selectedOption = null;
  progress.selectedText = "";
  progress.selectedSpeechTranscript = "";

  renderQuiz(level, chapter);
  saveProgress();
});

submitAnswerBtn.addEventListener("click", () => {
  const level = progress.activeLevel;
  const chapter = progress.activeChapter;
  const variantIdx = progress.variantIndex[level][chapter];
  const questionIdx = progress.variantQuestionIndex[level][chapter];

  const variant = getVariant(level, chapter, variantIdx);
  const question = variant.questions[questionIdx];
  const isTextQuestion = question.type === "text";
  const isSpeechQuestion = question.type === "speech";
  const typedValue = (progress.selectedText || "").trim();
  const spokenValue = (progress.selectedSpeechTranscript || "").trim();

  if (!isTextQuestion && !isSpeechQuestion && progress.selectedOption === null) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = "Select an answer before submitting.";
    return;
  }

  if (isTextQuestion && typedValue.length === 0) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = "Type your answer before submitting.";
    return;
  }

  if (isSpeechQuestion && spokenValue.length === 0) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = "Use the microphone first, then submit your spoken answer.";
    return;
  }

  const state = progress.variantState[level][chapter][variantIdx];

  if (state.answers[questionIdx] !== null) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = "This question is already submitted. Use Next Question or Toggle Variant.";
    return;
  }

  const isCorrect = isTextQuestion
    ? isCorrectTextAnswer(question, typedValue)
    : isSpeechQuestion
      ? isCorrectSpeechAnswer(question, spokenValue)
      : progress.selectedOption === question.answer;
  state.answers[questionIdx] = isCorrect;

  progress.quizStats.attempts += 1;
  if (isCorrect) {
    progress.quizStats.correct += 1;
  }

  const correctText = getCorrectAnswerText(question);
  quizFeedback.className = isCorrect ? "quiz-feedback ok" : "quiz-feedback bad";
  quizFeedback.textContent = isCorrect
    ? "Correct. Great work."
    : `Not quite. Correct answer: ${correctText}`;

  if (isSpeechQuestion && !isCorrect) {
    quizFeedback.textContent += ` | We heard: "${spokenValue}"`;
  }

  maybeFinalizeVariant(level, chapter, variantIdx);
  updateMetrics();
  renderVariantStatus(level, chapter);
  saveProgress();
});

nextQuestionBtn.addEventListener("click", () => {
  const level = progress.activeLevel;
  const chapter = progress.activeChapter;
  const variantIdx = progress.variantIndex[level][chapter];
  const state = progress.variantState[level][chapter][variantIdx];
  const currentIdx = progress.variantQuestionIndex[level][chapter];

  if (state.answers[currentIdx] === null) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = "Submit the current question before moving on.";
    return;
  }

  const nextUnanswered = state.answers.findIndex((answer) => answer === null);

  if (nextUnanswered === -1) {
    quizFeedback.className = "quiz-feedback ok";
    quizFeedback.textContent = "Variant complete. Toggle to another variant or retake this one.";
    return;
  }

  progress.variantQuestionIndex[level][chapter] = nextUnanswered;
  progress.selectedOption = null;
  progress.selectedText = "";
  progress.selectedSpeechTranscript = "";
  renderQuiz(level, chapter);
  saveProgress();
});

resumeLearningBtn.addEventListener("click", () => {
  const adjustedLevel = isLevelUnlocked(progress.activeLevel, progress.activeChapter)
    ? progress.activeLevel
    : highestUnlockedLevel(progress.activeChapter);

  renderLevel(adjustedLevel, progress.activeChapter);
  document.getElementById("pathway").scrollIntoView({ behavior: "smooth", block: "start" });
});

function renderLevel(levelKey, chapterKey) {
  const safeChapter = chapterNames[chapterKey] ? chapterKey : defaultProgress.activeChapter;
  const requestedLevel = curriculum[levelKey] ? levelKey : defaultProgress.activeLevel;
  const safeLevel = isLevelUnlocked(requestedLevel, safeChapter)
    ? requestedLevel
    : highestUnlockedLevel(safeChapter);

  progress.activeLevel = safeLevel;
  progress.activeChapter = safeChapter;
  progress.selectedOption = null;
  progress.selectedText = "";
  progress.selectedSpeechTranscript = "";

  levelTabs.forEach((tab) => {
    const tabLevel = tab.dataset.level;
    const unlocked = isLevelUnlocked(tabLevel, safeChapter);
    const isActive = tabLevel === safeLevel;

    tab.disabled = !unlocked;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.title = unlocked ? "" : `Locked for ${chapterNames[safeChapter]} chapter`;
  });

  chapterTabs.forEach((tab) => {
    const isActive = tab.dataset.chapter === safeChapter;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  const levelData = curriculum[safeLevel];
  const chapterData = levelData.chapters[safeChapter];

  lessonTitle.textContent = `${chapterNames[safeChapter]}: ${chapterData.title}`;
  lessonDifficulty.textContent = levelData.difficulty;
  lessonDescription.textContent = chapterData.description;
  phrasesTitle.textContent = `${chapterNames[safeChapter]} Practice`;

  lessonList.innerHTML = "";
  chapterData.lessons.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    lessonList.appendChild(li);
  });
  renderTeachingNotes(safeLevel, safeChapter);

  renderPhrase(safeLevel, safeChapter);
  renderQuiz(safeLevel, safeChapter);
  renderUnlockStatus(safeLevel, safeChapter);
  updateMetrics();
}

function renderTeachingNotes(levelKey, chapterKey) {
  const sections = getTeachingSections(levelKey, chapterKey);
  teachingTitle.textContent = `${chapterNames[chapterKey]} Teaching Notes`;
  teachingContent.innerHTML = "";

  sections.forEach((section) => {
    const wrapper = document.createElement("section");
    wrapper.className = "teaching-section";

    const heading = document.createElement("p");
    heading.className = "teaching-section-title";
    heading.textContent = section.title;
    wrapper.appendChild(heading);

    const list = document.createElement("ul");
    section.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    wrapper.appendChild(list);
    teachingContent.appendChild(wrapper);
  });
}

function getTeachingSections(levelKey, chapterKey) {
  let baseSections;

  switch (chapterKey) {
    case "grammar":
      baseSections = getGrammarTeachingSections(levelKey);
      break;
    case "vocabulary":
      baseSections = getVocabularyTeachingSections(levelKey);
      break;
    case "phonology":
      baseSections = getPhonologyTeachingSections(levelKey);
      break;
    case "speaking":
      baseSections = getSpeakingTeachingSections(levelKey);
      break;
    case "listening":
      baseSections = getListeningTeachingSections(levelKey);
      break;
    case "writing":
      baseSections = getWritingTeachingSections(levelKey);
      break;
    default:
      baseSections = [
        {
          title: "Core strategy",
          items: ["Focus on one phrase pattern, then vary one element at a time."]
        }
      ];
      break;
  }

  return [...baseSections, getBilingualLineSection(levelKey, chapterKey)];
}

function getBilingualLineSection(levelKey, chapterKey) {
  const phrases = getChapterData(levelKey, chapterKey).phrases || [];
  const items = phrases.slice(0, 4).map((phrase) => `${phrase.english} = ${phrase.german}`);

  return {
    title: "Quick EN ↔ DE lines",
    items: items.length ? items : ["No phrase lines available for this chapter yet."]
  };
}

function getGrammarTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "sein (to be): English ↔ German",
        items: [
          "I am = ich bin",
          "you are (informal singular) = du bist",
          "he/she/it is = er/sie/es ist",
          "we are = wir sind",
          "you are (informal plural) = ihr seid",
          "they are / You are (formal) = sie sind / Sie sind"
        ]
      },
      {
        title: "haben (to have): English ↔ German",
        items: [
          "I have = ich habe",
          "you have (informal singular) = du hast",
          "he/she/it has = er/sie/es hat",
          "we have = wir haben",
          "you have (informal plural) = ihr habt",
          "they have / You have (formal) = sie haben / Sie haben"
        ]
      },
      {
        title: "Word-order logic",
        items: [
          "Main clause uses verb-second: Heute lerne ich Deutsch.",
          "Yes/no question moves verb to first position: Lernst du heute?",
          "Time-Manner-Place is a useful default for sentence expansion."
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Case and role marking",
        items: [
          "Subject is nominative; direct object is often accusative.",
          "Dative verbs/prepositions change article forms: mit dem, zu der/ zur."
        ]
      },
      {
        title: "Complex sentence order",
        items: [
          "Subordinate clauses send finite verb to the end: ..., weil ich heute arbeite.",
          "After a subordinate clause, main clause still keeps verb-second: Wenn ich Zeit habe, komme ich.",
          "In perfect tense, participle usually goes to clause end: Ich habe das Buch gelesen."
        ]
      },
      {
        title: "Modal + infinitive frame",
        items: [
          "I must work = ich muss arbeiten",
          "you can come (informal singular) = du kannst kommen",
          "we should leave = wir sollten gehen",
          "Finite modal sits in second position, infinitive goes to end: Ich muss heute arbeiten.",
          "Word-order frame helps scanning: [V2 modal] ... [infinitive-final]."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Konjunktiv and reported stance",
        items: [
          "Use würde + infinitive or hätte/wäre forms for hypothesis and distancing.",
          "Reported speech can use Konjunktiv I in formal registers."
        ]
      },
      {
        title: "Clause architecture",
        items: [
          "Relative clauses are verb-final: ..., die gestern angekommen ist.",
          "Multi-clause texts need clear connector logic (obwohl, während, sofern).",
          "Place heavy/new information near clause end for natural information flow."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert grammar control",
      items: [
        "Maintain precise scope across nested clauses and parenthetical inserts.",
        "Use connector choice to encode epistemic stance: obwohl vs. während vs. sofern.",
        "Prefer structurally explicit phrasing when ambiguity risk is high."
      ]
    }
  ];
}

function getVocabularyTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "High-frequency chunks",
        items: [
          "Learn phrases as chunks: Wie geht es Ihnen?, Ich hätte gern ...",
          "Store noun with article and plural: das Buch, die Bücher."
        ]
      },
      {
        title: "Word-family logic",
        items: [
          "Build families: lernen, der Lerner, das Lernen.",
          "Prefix patterns help prediction: verstehen, aufstehen, bestellen."
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Collocation and register",
        items: [
          "Prefer natural pairings: eine Entscheidung treffen, eine Frage stellen.",
          "Track formal vs informal alternatives: erhalten vs kriegen."
        ]
      },
      {
        title: "Precision over literal mapping",
        items: [
          "One English word may map to multiple German choices by context.",
          "Check preposition partners with verbs: warten auf, sprechen über."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Abstract lexical control",
        items: [
          "Differentiate near-synonyms by connotation and domain.",
          "Use nominalization strategically in academic prose, but avoid overload."
        ]
      },
      {
        title: "Argument vocabulary",
        items: [
          "Signal stance with discourse verbs: behaupten, einwenden, folgern.",
          "Use hedging vocabulary for calibrated certainty."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert lexical nuance",
      items: [
        "Optimize lexical economy: precise wording with minimal redundancy.",
        "Control rhetorical color through subtle synonym choice.",
        "Resolve ambiguity by selecting domain-specific terminology."
      ]
    }
  ];
}

function getPhonologyTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "Core sound contrasts",
        items: [
          "Distinguish ich-Laut [ç] vs ach-Laut [x].",
          "Practice umlaut contrasts: u vs ü, o vs ö, a vs ä.",
          "Keep final consonants crisp in careful speech."
        ]
      },
      {
        title: "Rhythm basics",
        items: [
          "Stress content words more than function words.",
          "Use short phrase chunks with clear pauses."
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Connected speech",
        items: [
          "Reduce over-articulation in unstressed syllables.",
          "Maintain stable rhythm across longer clauses."
        ]
      },
      {
        title: "Prosodic meaning",
        items: [
          "Use pitch movement to mark question vs statement intent.",
          "Nuclear stress should land on contrastive/new information."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Discourse-level prosody",
        items: [
          "Group clauses into intonation units to support listener parsing.",
          "Use prosodic contrast to signal concession, correction, and emphasis."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert prosodic control",
      items: [
        "Design stress hierarchy across full arguments, not single sentences.",
        "Control tempo and pause length to manage cognitive load.",
        "Use subtle pitch shaping to signal stance without sounding exaggerated."
      ]
    }
  ];
}

function getSpeakingTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "Conversation frames",
        items: [
          "Memorize opener-response pairs: Guten Tag. - Guten Tag.",
          "Use short safe frames: Ich komme aus ..., Ich möchte ..."
        ]
      },
      {
        title: "Turn-taking logic",
        items: [
          "Ask one clear question, then pause for answer.",
          "Use clarification prompts: Können Sie das bitte wiederholen?"
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Extended responses",
        items: [
          "Build 3-part turns: claim, reason, short example.",
          "Use connectors for flow: zuerst, dann, deshalb."
        ]
      },
      {
        title: "Interaction management",
        items: [
          "Signal partial agreement before disagreement for smoother dialogue.",
          "Repair quickly: Ich meine..., anders gesagt..."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Argument delivery",
        items: [
          "State thesis early, then mark transitions explicitly.",
          "Use hedging and confidence markers to calibrate stance.",
          "Reframe objections without losing your claim focus."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert discussion performance",
      items: [
        "Handle interruptions by acknowledging then reclaiming structure.",
        "Distinguish conceptual and methodological disagreement explicitly.",
        "Balance diplomacy with precision in high-stakes exchange."
      ]
    }
  ];
}

function getListeningTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "First-pass listening",
        items: [
          "Catch anchors first: who, where, when.",
          "Use known function words as structure cues: und, aber, weil."
        ]
      },
      {
        title: "Recognition strategy",
        items: [
          "Replay once for gist, once for detail.",
          "Do not pause on unknown words; keep tracking the main idea."
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Detail extraction",
        items: [
          "Track time/place markers and modality (muss, kann, sollte).",
          "Notice clause boundaries to avoid mis-grouping meaning."
        ]
      },
      {
        title: "Inference logic",
        items: [
          "Infer speaker intent from tone plus lexical choice.",
          "Contrastive markers often signal the real message after them."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Dense speech processing",
        items: [
          "Chunk long sentences by connectors and intonation breaks.",
          "Separate factual content from evaluation stance in real time.",
          "Track concession patterns: obwohl..., dennoch...."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert listening inference",
      items: [
        "Identify implied claims and what is intentionally left unsaid.",
        "Detect irony, mitigation, and strategic vagueness.",
        "Map multi-layer argument structure while preserving detail accuracy."
      ]
    }
  ];
}

function getWritingTeachingSections(levelKey) {
  if (levelKey === "beginner") {
    return [
      {
        title: "Sentence correctness",
        items: [
          "Capitalize all nouns: das Haus, die Zeit.",
          "Keep verb-second in main clauses and punctuation consistent."
        ]
      },
      {
        title: "Simple text logic",
        items: [
          "Write short linked sentences before attempting long clauses.",
          "Use one connector per sentence at first: und, aber, denn."
        ]
      }
    ];
  }

  if (levelKey === "intermediate") {
    return [
      {
        title: "Coherence and register",
        items: [
          "Pick formal or informal register and keep it consistent.",
          "Use connectors to signal logic: deshalb, trotzdem, ausserdem."
        ]
      },
      {
        title: "Complex sentence control",
        items: [
          "When subordinating, move finite verb to clause-final position.",
          "After fronted subordinate clause, keep V2 in main clause."
        ]
      }
    ];
  }

  if (levelKey === "advanced") {
    return [
      {
        title: "Argumentative writing",
        items: [
          "Structure paragraphs around claim-evidence-implication.",
          "Use concession and synthesis moves to avoid one-sided argument.",
          "Revise for lexical precision and redundancy removal."
        ]
      }
    ];
  }

  return [
    {
      title: "Expert prose quality",
      items: [
        "Maintain terminological consistency across long sections.",
        "Control nuance through hedging and explicit scope statements.",
        "Edit for ambiguity, bias, and unsupported inference."
      ]
    }
  ];
}

function renderPhrase(levelKey, chapterKey) {
  const phrases = getChapterData(levelKey, chapterKey).phrases;
  const idx = progress.phraseIndex[levelKey][chapterKey] % phrases.length;
  const phrase = phrases[idx];
  const alignment = getCachedPhraseAlignment(phrase);

  phraseEnglish.innerHTML = colorizeAlignedText(phrase.english, "en", alignment.enWordToPair);
  phraseGerman.innerHTML = colorizeAlignedText(phrase.german, "de", alignment.deWordToPair);
  renderPhraseSyntaxInfo(phrase, chapterKey, alignment);
}

function renderQuiz(levelKey, chapterKey) {
  const variantIdx = progress.variantIndex[levelKey][chapterKey];
  const questionIdx = progress.variantQuestionIndex[levelKey][chapterKey];
  const variant = getVariant(levelKey, chapterKey, variantIdx);
  const state = progress.variantState[levelKey][chapterKey][variantIdx];

  const safeQuestionIdx = Math.min(questionIdx, variant.questions.length - 1);
  progress.variantQuestionIndex[levelKey][chapterKey] = safeQuestionIdx;

  const current = variant.questions[safeQuestionIdx];

  quizLevelLabel.textContent = `${curriculum[levelKey].levelName} ${chapterNames[chapterKey]} Quiz`;
  quizQuestion.textContent = current.question;
  quizPromptExtras.innerHTML = "";

  if (current.promptHint) {
    const hint = document.createElement("p");
    hint.className = "quiz-meta";
    hint.textContent = current.promptHint;
    quizPromptExtras.appendChild(hint);
  }

  if (current.audioText) {
    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "btn btn-secondary audio-btn";
    playBtn.textContent = "Play Audio Prompt";
    playBtn.addEventListener("click", () => {
      const ok = speakText(current.audioText, current.audioLang || "de-DE");
      if (!ok) {
        quizFeedback.className = "quiz-feedback bad";
        quizFeedback.textContent = "Audio playback is not available in this browser.";
      }
    });
    quizPromptExtras.appendChild(playBtn);
  }

  quizOptions.innerHTML = "";

  const priorAnswer = state.answers[safeQuestionIdx];
  const isTextQuestion = current.type === "text";
  const isSpeechQuestion = current.type === "speech";

  if (isSpeechQuestion) {
    const wrap = document.createElement("div");
    wrap.className = "quiz-speech-wrap";

    const micBtn = document.createElement("button");
    micBtn.type = "button";
    micBtn.className = "btn btn-secondary audio-btn";
    micBtn.textContent = "Use Microphone";

    const transcript = document.createElement("p");
    transcript.className = "quiz-meta";
    transcript.textContent = progress.selectedSpeechTranscript
      ? `Heard: ${progress.selectedSpeechTranscript}`
      : "No speech captured yet.";

    if (priorAnswer !== null) {
      micBtn.disabled = true;
    } else {
      micBtn.addEventListener("click", () => {
        const started = startSpeechRecognition(
          current.audioLang || "de-DE",
          (spoken) => {
            progress.selectedSpeechTranscript = spoken;
            transcript.textContent = spoken ? `Heard: ${spoken}` : "No clear speech captured.";
          },
          (errorText) => {
            transcript.textContent = errorText;
          }
        );

        if (!started) {
          quizFeedback.className = "quiz-feedback bad";
          quizFeedback.textContent = "Speech recognition is not available in this browser.";
        }
      });
    }

    wrap.appendChild(micBtn);
    wrap.appendChild(transcript);
    quizOptions.appendChild(wrap);
  } else if (isTextQuestion) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "quiz-text-input";
    input.placeholder = current.placeholder || "Type your answer";
    input.autocomplete = "off";

    if (priorAnswer !== null) {
      input.disabled = true;
      input.value = "Submitted";
    } else {
      input.value = progress.selectedText || "";
      input.addEventListener("input", (event) => {
        progress.selectedText = event.target.value;
      });
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          submitAnswerBtn.click();
        }
      });
    }

    quizOptions.appendChild(input);
  } else {
    current.options.forEach((option, idx) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = option;

      if (priorAnswer !== null) {
        button.disabled = true;
        if (idx === current.answer) {
          button.classList.add("selected");
        }
      } else {
        button.addEventListener("click", () => {
          progress.selectedOption = idx;
          const allOptions = quizOptions.querySelectorAll(".quiz-option");
          allOptions.forEach((optionBtn, optionIdx) => {
            optionBtn.classList.toggle("selected", optionIdx === idx);
          });
        });
      }

      quizOptions.appendChild(button);
    });
  }

  if (priorAnswer !== null) {
    const solvedText = getCorrectAnswerText(current);
    quizFeedback.className = priorAnswer ? "quiz-feedback ok" : "quiz-feedback bad";
    quizFeedback.textContent = priorAnswer
      ? "Already answered correctly."
      : `Already answered. Correct answer: ${solvedText}`;
  } else {
    quizFeedback.className = "quiz-feedback";
    quizFeedback.textContent = "";
  }

  renderVariantStatus(levelKey, chapterKey);
}

function renderVariantStatus(levelKey, chapterKey) {
  const variantIdx = progress.variantIndex[levelKey][chapterKey];
  const questionIdx = progress.variantQuestionIndex[levelKey][chapterKey];
  const state = progress.variantState[levelKey][chapterKey][variantIdx];
  const questionCount = getQuestionCount(levelKey, chapterKey);
  const answeredCount = state.answers.filter((answer) => answer !== null).length;
  const passedCount = getPassedVariantCount(levelKey, chapterKey);

  const scoreText = state.completed ? ` | Score ${state.score}% (${state.passed ? "PASS" : "FAIL"})` : "";

  variantStatus.textContent = `Variant ${variantIdx + 1}/${VARIANT_COUNT} | Question ${questionIdx + 1}/${questionCount} | Answered ${answeredCount}/${questionCount}${scoreText}`;

  renderUnlockStatus(levelKey, chapterKey, passedCount);
}

function renderUnlockStatus(levelKey, chapterKey, passedCountOverride) {
  const currentPassed =
    typeof passedCountOverride === "number"
      ? passedCountOverride
      : getPassedVariantCount(levelKey, chapterKey);

  const next = nextLevel(levelKey);
  if (!next) {
    unlockStatus.textContent = `Completed variants in this track: ${currentPassed}/${VARIANT_COUNT}. You are at the highest level.`;
    return;
  }

  unlockStatus.textContent = `${curriculum[levelKey].levelName} ${chapterNames[chapterKey]} passed variants: ${currentPassed}/${REQUIRED_PASSED_VARIANTS} needed to unlock ${curriculum[next].levelName}.`;
}

function maybeFinalizeVariant(levelKey, chapterKey, variantIdx) {
  const state = progress.variantState[levelKey][chapterKey][variantIdx];
  const questionCount = getQuestionCount(levelKey, chapterKey);
  const answeredCount = state.answers.filter((answer) => answer !== null).length;

  if (answeredCount !== questionCount) {
    return;
  }

  const correctCount = state.answers.filter(Boolean).length;
  const score = Math.round((correctCount / questionCount) * 100);
  const wasPassed = state.passed;
  const justPassed = score >= PASS_PERCENT;

  state.completed = true;
  state.score = Math.max(state.score, score);
  state.passed = wasPassed || justPassed;

  if (justPassed && !wasPassed) {
    const passedCount = getPassedVariantCount(levelKey, chapterKey);
    quizFeedback.className = "quiz-feedback ok";
    quizFeedback.textContent = `Variant passed with ${score}%. Passed variants: ${passedCount}/${REQUIRED_PASSED_VARIANTS}.`;
  } else if (!state.passed) {
    quizFeedback.className = "quiz-feedback bad";
    quizFeedback.textContent = `Variant score ${score}%. You need ${PASS_PERCENT}% to pass this variant.`;
  } else {
    const passedCount = getPassedVariantCount(levelKey, chapterKey);
    quizFeedback.className = "quiz-feedback ok";
    quizFeedback.textContent = `Variant score ${score}%. This variant was already passed. Passed variants: ${passedCount}/${REQUIRED_PASSED_VARIANTS}.`;
  }
}

function updateMetrics() {
  let totalLessons = 0;

  levelKeys.forEach((level) => {
    chapterKeys.forEach((chapter) => {
      totalLessons += progress.lessonCompletions[level][chapter];
    });
  });

  const accuracy =
    progress.quizStats.attempts === 0
      ? 0
      : Math.round((progress.quizStats.correct / progress.quizStats.attempts) * 100);

  completedLessonsEl.textContent = String(totalLessons);
  quizAverageEl.textContent = `${accuracy}%`;
  activeLevelEl.textContent = `${curriculum[progress.activeLevel].levelName} - ${chapterNames[progress.activeChapter]}`;
}

function renderRoadmap() {
  const milestones = [
    {
      title: "A1 Starter",
      detail: "Pass 2 variants (70%+) in each chapter to move up."
    },
    {
      title: "B1 Builder",
      detail: "Keep progression separate across grammar, vocabulary, phonology, speaking, listening, and writing."
    },
    {
      title: "C1 Mastery",
      detail: "Complete variants across all chapters for full advanced coverage."
    },
    {
      title: "C2 Expert",
      detail: "Demonstrate near-native precision in syntax, vocabulary, and prosody."
    }
  ];

  roadmapGrid.innerHTML = "";
  milestones.forEach((milestone) => {
    const card = document.createElement("article");
    card.className = "milestone";
    card.innerHTML = `<h3>${milestone.title}</h3><p>${milestone.detail}</p>`;
    roadmapGrid.appendChild(card);
  });
}

function getChapterData(levelKey, chapterKey) {
  return curriculum[levelKey].chapters[chapterKey];
}

function getVariant(levelKey, chapterKey, variantIdx) {
  return getChapterData(levelKey, chapterKey).quizVariants[variantIdx];
}

function initializeQuizVariants() {
  levelKeys.forEach((level) => {
    chapterKeys.forEach((chapter) => {
      const chapterData = curriculum[level].chapters[chapter];
      chapterData.quizVariants = buildQuizVariants(chapterData.quiz);
    });
  });
}

function buildQuizVariants(baseQuestions) {
  const variants = [];
  const questionCount = baseQuestions.length;

  for (let variantIdx = 0; variantIdx < VARIANT_COUNT; variantIdx += 1) {
    const questions = [];

    for (let qIdx = 0; qIdx < questionCount; qIdx += 1) {
      const source = baseQuestions[(qIdx + variantIdx) % questionCount];

      if (source.type === "text" || source.type === "speech") {
        questions.push({ ...source });
        continue;
      }

      const shift = (variantIdx + qIdx) % source.options.length;
      questions.push(rotateOptions(source, shift));
    }

    variants.push({ questions });
  }

  return variants;
}

function rotateOptions(question, shift) {
  const len = question.options.length;
  const normalizedShift = ((shift % len) + len) % len;
  const options = question.options.map((_, idx) => question.options[(idx + normalizedShift) % len]);
  const answer = (question.answer - normalizedShift + len) % len;

  return {
    ...question,
    options,
    answer
  };
}

function buildAutoChapterQuiz(phrases, chapterLabel, chapterKey, levelKey) {
  if (chapterKey === "listening") {
    return buildListeningAutoQuiz(phrases, chapterLabel);
  }

  if (chapterKey === "speaking") {
    return buildSpeakingAutoQuiz(phrases, chapterLabel);
  }

  if (chapterKey === "writing") {
    return buildWritingAutoQuiz(phrases, chapterLabel, levelKey);
  }

  return buildGeneralAutoQuiz(phrases, chapterLabel);
}

function buildGeneralAutoQuiz(phrases, chapterLabel) {
  const questions = [];

  for (let i = 0; i < 10; i += 1) {
    const source = phrases[i % phrases.length];
    const distractorA = phrases[(i + 1) % phrases.length];
    const distractorB = phrases[(i + 2) % phrases.length];
    const distractorC = phrases[(i + 3) % phrases.length];

    if (i % 2 === 0) {
      const options = dedupeOptions([source.german, distractorA.german, distractorB.german, distractorC.german]);
      const fixed = padOptions(options, source.german);
      questions.push({
        question: `${chapterLabel} ${i + 1}/10: Choose the best German translation for "${source.english}".`,
        options: fixed,
        answer: fixed.indexOf(source.german)
      });
    } else {
      const options = dedupeOptions([source.english, distractorA.english, distractorB.english, distractorC.english]);
      const fixed = padOptions(options, source.english);
      questions.push({
        question: `${chapterLabel} ${i + 1}/10: Choose the best English meaning of "${source.german}".`,
        options: fixed,
        answer: fixed.indexOf(source.english)
      });
    }
  }

  return questions;
}

function buildListeningAutoQuiz(phrases, chapterLabel) {
  const questions = [];

  for (let i = 0; i < 10; i += 1) {
    const source = phrases[i % phrases.length];
    const distractorA = phrases[(i + 1) % phrases.length];
    const distractorB = phrases[(i + 2) % phrases.length];
    const distractorC = phrases[(i + 3) % phrases.length];

    if (i % 2 === 0) {
      const options = dedupeOptions([source.english, distractorA.english, distractorB.english, distractorC.english]);
      const fixed = padOptions(options, source.english);
      questions.push({
        question: `${chapterLabel} ${i + 1}/10: Listen and choose the best English meaning.`,
        promptHint: "Play the German audio, then choose the matching translation.",
        audioText: source.german,
        audioLang: "de-DE",
        options: fixed,
        answer: fixed.indexOf(source.english)
      });
      continue;
    }

    const options = dedupeOptions([source.german, distractorA.german, distractorB.german, distractorC.german]);
    const fixed = padOptions(options, source.german);
    questions.push({
      question: `${chapterLabel} ${i + 1}/10: Listen and choose the exact German phrase you hear.`,
      promptHint: "Play the audio and identify the spoken German phrase.",
      audioText: source.german,
      audioLang: "de-DE",
      options: fixed,
      answer: fixed.indexOf(source.german)
    });
  }

  return questions;
}

function buildSpeakingAutoQuiz(phrases, chapterLabel) {
  const questions = [];

  for (let i = 0; i < 10; i += 1) {
    const source = phrases[i % phrases.length];

    questions.push({
      type: "speech",
      question: `${chapterLabel} ${i + 1}/10: Speak the German translation for "${source.english}".`,
      promptHint: "Play the target audio, then use your microphone and submit when your spoken phrase matches.",
      audioText: source.german,
      audioLang: "de-DE",
      expectedSpeech: source.german
    });
  }

  return questions;
}

function buildWritingAutoQuiz(phrases, chapterLabel, levelKey) {
  if (levelKey === "advanced" || levelKey === "expert") {
    return buildWritingTextInputQuiz(phrases, chapterLabel, levelKey);
  }

  const questions = [];

  for (let i = 0; i < 10; i += 1) {
    const source = phrases[i % phrases.length];
    const distractorA = phrases[(i + 1) % phrases.length];
    const distractorB = phrases[(i + 2) % phrases.length];

    if (i % 2 === 0) {
      const options = dedupeOptions([
        source.german,
        introduceWritingError(source.german, i),
        introduceWritingError(distractorA.german, i + 1),
        distractorB.german
      ]);
      const fixed = padOptions(options, source.german);
      questions.push({
        question: `${chapterLabel} ${i + 1}/10: Which option is the best written German sentence for "${source.english}"?`,
        promptHint: "Focus on grammar, capitalization, and punctuation quality.",
        options: fixed,
        answer: fixed.indexOf(source.german)
      });
      continue;
    }

    const correct = source.german;
    const wrongA = introduceWritingError(source.german, i + 2);
    const wrongB = introduceWritingError(source.german, i + 3);
    const wrongC = introduceWritingError(distractorA.german, i + 4);
    const options = dedupeOptions([correct, wrongA, wrongB, wrongC]);
    const fixed = padOptions(options, correct);

    questions.push({
      question: `${chapterLabel} ${i + 1}/10: Choose the line with correct capitalization and punctuation.`,
      promptHint: "Pick the version that would be acceptable in clear written German.",
      options: fixed,
      answer: fixed.indexOf(correct)
    });
  }

  return questions;
}

function buildWritingTextInputQuiz(phrases, chapterLabel, levelKey) {
  const questions = [];

  for (let i = 0; i < 10; i += 1) {
    const source = phrases[i % phrases.length];
    const hint = levelKey === "expert"
      ? "Exact spelling, capitalization, and punctuation required."
      : "Exact spelling and capitalization required.";

    questions.push({
      type: "text",
      question: `${chapterLabel} ${i + 1}/10: Write the exact German translation for "${source.english}".`,
      promptHint: hint,
      placeholder: "Type the full German sentence",
      answerText: source.german,
      acceptAnswers: [source.german]
    });
  }

  return questions;
}

function normalizeAnswerText(value) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().replace(/\s+/g, " ");
}

function isCorrectTextAnswer(question, typedValue) {
  const normalizedTyped = normalizeAnswerText(typedValue);
  const accepted = Array.isArray(question.acceptAnswers) ? question.acceptAnswers : [question.answerText];

  return accepted.some((candidate) => normalizeAnswerText(candidate) === normalizedTyped);
}

function getCorrectAnswerText(question) {
  if (question.type === "text") {
    return question.answerText || (Array.isArray(question.acceptAnswers) ? question.acceptAnswers[0] : "");
  }

  if (question.type === "speech") {
    return question.expectedSpeech || "";
  }

  return question.options[question.answer];
}

function normalizeSpeechComparison(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .toLowerCase()
    .replace(/[.,!?;:()"']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrectSpeechAnswer(question, spokenValue) {
  const expected = normalizeSpeechComparison(question.expectedSpeech);
  const spoken = normalizeSpeechComparison(spokenValue);

  if (!expected || !spoken) {
    return false;
  }

  if (expected === spoken) {
    return true;
  }

  const expectedTokens = expected.split(" ");
  const spokenTokens = spoken.split(" ");
  const expectedSet = new Set(expectedTokens);
  const spokenSet = new Set(spokenTokens);
  let overlap = 0;

  expectedSet.forEach((token) => {
    if (spokenSet.has(token)) {
      overlap += 1;
    }
  });

  const coverage = overlap / Math.max(expectedSet.size, spokenSet.size, 1);
  return coverage >= 0.85;
}

function startSpeechRecognition(lang, onResult, onError) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    return false;
  }

  if (activeSpeechRecognition) {
    activeSpeechRecognition.stop();
    activeSpeechRecognition = null;
  }

  const recognition = new Recognition();
  recognition.lang = lang || "de-DE";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const spoken = event.results?.[0]?.[0]?.transcript?.trim() || "";
    onResult(spoken);
  };

  recognition.onerror = () => {
    onError("Microphone capture failed. Please try again and speak clearly.");
  };

  recognition.onend = () => {
    if (activeSpeechRecognition === recognition) {
      activeSpeechRecognition = null;
    }
  };

  activeSpeechRecognition = recognition;
  recognition.start();
  return true;
}

function introduceWritingError(text, seed) {
  if (typeof text !== "string" || text.length === 0) {
    return text;
  }

  const mode = seed % 3;
  let mutated = text;

  if (mode === 0) {
    mutated = text.replace(/\p{L}/u, (char) => char.toLowerCase());
  } else if (mode === 1) {
    if (text.trim().endsWith("?")) {
      mutated = text.replace(/\?\s*$/, ".");
    } else {
      mutated = `${text}?`;
    }
  } else {
    mutated = text.replace(/\bSie\b/g, "sie");
    if (mutated === text) {
      mutated = text.replace(/\p{L}/u, (char) => char.toLowerCase());
    }
  }

  if (mutated === text) {
    return `${text}.`;
  }

  return mutated;
}

function speakText(text, lang) {
  if (!("speechSynthesis" in window) || !text) {
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang || "de-DE";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}

function dedupeOptions(options) {
  return Array.from(new Set(options));
}

function padOptions(options, correctOption) {
  const fixed = [...options];
  if (!fixed.includes(correctOption)) {
    fixed.unshift(correctOption);
  }

  while (fixed.length < 4) {
    fixed.push(correctOption);
  }

  return fixed.slice(0, 4);
}

function createNestedNumberMap(initialValue) {
  const nested = {};
  levelKeys.forEach((level) => {
    nested[level] = {};
    chapterKeys.forEach((chapter) => {
      nested[level][chapter] = initialValue;
    });
  });
  return nested;
}

function createVariantStateMap() {
  const nested = {};
  levelKeys.forEach((level) => {
    nested[level] = {};
    chapterKeys.forEach((chapter) => {
      const questionCount = getQuestionCount(level, chapter);
      nested[level][chapter] = [];
      for (let idx = 0; idx < VARIANT_COUNT; idx += 1) {
        nested[level][chapter].push(createVariantState(questionCount));
      }
    });
  });
  return nested;
}

function createVariantState(questionCount) {
  return {
    answers: Array.from({ length: questionCount }, () => null),
    completed: false,
    passed: false,
    score: 0
  };
}

function mergeNestedNumbers(defaultNested, parsedNested) {
  const merged = createNestedNumberMap(0);

  levelKeys.forEach((level) => {
    const levelData = parsedNested?.[level];

    if (typeof levelData === "number") {
      merged[level].grammar = levelData;
      return;
    }

    chapterKeys.forEach((chapter) => {
      const value = levelData?.[chapter];
      merged[level][chapter] = Number.isFinite(value) ? value : defaultNested[level][chapter];
    });
  });

  return merged;
}

function mergeVariantState(parsedVariantState) {
  const merged = createVariantStateMap();

  levelKeys.forEach((level) => {
    chapterKeys.forEach((chapter) => {
      const parsedList = parsedVariantState?.[level]?.[chapter];

      for (let idx = 0; idx < VARIANT_COUNT; idx += 1) {
        const candidate = parsedList?.[idx];
        const questionCount = getQuestionCount(level, chapter);

        if (!candidate) {
          continue;
        }

        const answers = Array.from({ length: questionCount }, (_, qIdx) => {
          const value = candidate.answers?.[qIdx];
          if (value === true || value === false) {
            return value;
          }
          return null;
        });

        const answeredCount = answers.filter((answer) => answer !== null).length;
        const correctCount = answers.filter(Boolean).length;
        const computedScore = answeredCount === questionCount
          ? Math.round((correctCount / questionCount) * 100)
          : 0;
        const persistedScore = Number.isFinite(candidate.score) ? candidate.score : 0;
        const bestScore = Math.max(computedScore, persistedScore);
        const persistedPassed = candidate.passed === true || persistedScore >= PASS_PERCENT;

        merged[level][chapter][idx] = {
          answers,
          completed: answeredCount === questionCount,
          passed: persistedPassed || (answeredCount === questionCount && computedScore >= PASS_PERCENT),
          score: answeredCount === questionCount ? bestScore : persistedScore
        };
      }
    });
  });

  return merged;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      return structuredClone(defaultProgress);
    }

    const parsed = JSON.parse(raw);

    const next = {
      ...structuredClone(defaultProgress),
      ...parsed,
      activeLevel: curriculum[parsed.activeLevel] ? parsed.activeLevel : defaultProgress.activeLevel,
      activeChapter: chapterNames[parsed.activeChapter] ? parsed.activeChapter : defaultProgress.activeChapter,
      phraseIndex: mergeNestedNumbers(defaultProgress.phraseIndex, parsed.phraseIndex),
      lessonCompletions: mergeNestedNumbers(defaultProgress.lessonCompletions, parsed.lessonCompletions),
      quizStats: {
        attempts: Number.isFinite(parsed.quizStats?.attempts) ? parsed.quizStats.attempts : 0,
        correct: Number.isFinite(parsed.quizStats?.correct) ? parsed.quizStats.correct : 0
      },
      variantIndex: mergeNestedNumbers(defaultProgress.variantIndex, parsed.variantIndex),
      variantQuestionIndex: mergeNestedNumbers(defaultProgress.variantQuestionIndex, parsed.variantQuestionIndex),
      variantState: mergeVariantState(parsed.variantState),
      selectedOption: null
    };

    levelKeys.forEach((level) => {
      chapterKeys.forEach((chapter) => {
        const questionCount = getQuestionCount(level, chapter);
        next.variantIndex[level][chapter] = clampInt(next.variantIndex[level][chapter], 0, VARIANT_COUNT - 1);
        next.variantQuestionIndex[level][chapter] = clampInt(
          next.variantQuestionIndex[level][chapter],
          0,
          questionCount - 1
        );
      });
    });

    if (!isLevelUnlocked(next.activeLevel, next.activeChapter, next.variantState)) {
      next.activeLevel = highestUnlockedLevel(next.activeChapter, next.variantState);
    }

    return next;
  } catch {
    return structuredClone(defaultProgress);
  }
}

function saveProgress() {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function clampInt(value, min, max) {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.max(min, Math.min(max, Math.floor(value)));
}

function getPassedVariantCount(levelKey, chapterKey, sourceVariantState = progress.variantState) {
  return sourceVariantState[levelKey][chapterKey].reduce((count, variant) => {
    return count + (variant.passed ? 1 : 0);
  }, 0);
}

function previousLevel(levelKey) {
  const idx = levelOrder.indexOf(levelKey);
  if (idx <= 0) {
    return null;
  }
  return levelOrder[idx - 1];
}

function nextLevel(levelKey) {
  const idx = levelOrder.indexOf(levelKey);
  if (idx === -1 || idx === levelOrder.length - 1) {
    return null;
  }
  return levelOrder[idx + 1];
}

function isLevelUnlocked(levelKey, chapterKey, sourceVariantState = progress.variantState) {
  const levelIdx = levelOrder.indexOf(levelKey);
  if (levelIdx === -1) {
    return false;
  }

  if (levelIdx === 0) {
    return true;
  }

  const priorLevel = levelOrder[levelIdx - 1];
  return getPassedVariantCount(priorLevel, chapterKey, sourceVariantState) >= REQUIRED_PASSED_VARIANTS;
}

function highestUnlockedLevel(chapterKey, sourceVariantState = progress.variantState) {
  for (let idx = levelOrder.length - 1; idx >= 0; idx -= 1) {
    const candidate = levelOrder[idx];
    if (isLevelUnlocked(candidate, chapterKey, sourceVariantState)) {
      return candidate;
    }
  }

  return "beginner";
}

function getQuestionCount(levelKey, chapterKey) {
  return getChapterData(levelKey, chapterKey).quizVariants[0].questions.length;
}

function setSyntaxInfoOpen(isOpen) {
  syntaxInfoPanel.hidden = !isOpen;
  syntaxInfoToggleBtn.setAttribute("aria-expanded", String(isOpen));

  if (!isOpen) {
    syntaxInfoToggleBtn.focus();
  }
}

function renderPhraseSyntaxInfo(phrase, chapterKey, alignment) {
  const notes = getPhraseSyntaxNotes(phrase, chapterKey, alignment);
  syntaxInfoTitle.textContent = "Phrase Syntax Notes";
  syntaxInfoList.innerHTML = "";

  notes.forEach((note) => {
    const li = document.createElement("li");
    li.textContent = note;
    syntaxInfoList.appendChild(li);
  });
}

function getPhraseSyntaxNotes(phrase, chapterKey, alignment) {
  const english = phrase.english.toLowerCase();
  const german = phrase.german.toLowerCase();
  const notes = [];
  const seed = phraseSeed(phrase);

  const correspondenceNotes = buildCorrespondenceNotes(alignment);
  correspondenceNotes.forEach((note) => addUniqueNote(notes, note));

  addUniqueNote(
    notes,
    pickBySeed(
      [
        "German main clauses usually place the finite verb in position 2.",
        "In standard statements, German tends to keep the finite verb in second position.",
        "Base pattern reminder: German declarative clauses typically use verb-second order."
      ],
      seed,
      1
    )
  );

  if (german.includes("zu hause") && english.includes("at home")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "English 'at home' maps to German 'zu Hause'.",
          "Location nuance: English 'at home' is naturally rendered as 'zu Hause'.",
          "'zu Hause' corresponds to 'at home' here, not a literal one-word preposition match."
        ],
        seed,
        2
      )
    );
  }

  if (german.includes("wenn")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "After 'wenn', the finite verb moves to the end of that clause (verb-final pattern).",
          "Subordinate-clause rule: after 'wenn', German pushes the finite verb to clause-final position.",
          "'wenn' introduces a clause where German usually switches from verb-second to verb-final order."
        ],
        seed,
        3
      )
    );
  }

  if (german.includes(" bitte ") || german.endsWith("bitte") || german.includes("bitte")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "'bitte' can sit naturally in mid-sentence, often where English uses 'please'.",
          "Politeness marker: 'bitte' aligns with English 'please', but placement is often more flexible in German.",
          "Here 'bitte' carries a polite tone similar to 'please', without requiring identical word position."
        ],
        seed,
        4
      )
    );
  }

  if ((german.includes("möchte") || german.includes("moechte")) && english.includes("would like")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "'möchte' expresses a polite desire, and corresponds to English 'would like' (not just literal 'want').",
          "Meaning nuance: 'möchte' is the polite wanting form, best matched by English 'would like'.",
          "Use 'möchte' as a softer request/desire form, similar to saying 'would like' in English."
        ],
        seed,
        5
      )
    );
  }

  if (german.includes(" an") || german.endsWith(" an")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Separable verbs split in main clauses, so a prefix can appear at the end (for example: ... macht ... an).",
          "Watch separable verbs: the prefix may move to the sentence end in German main clauses.",
          "This phrase shows separable-verb behavior, where the lexical prefix is separated from the stem."
        ],
        seed,
        6
      )
    );
  }

  if (german.includes("würde") || german.includes("wuerde") || german.includes("hätte") || german.includes("haette")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Conditional/hypothetical meanings often use Konjunktiv forms like 'würde' or 'hätte'.",
          "Hypothetical meaning cue: forms such as 'würde'/'hätte' usually indicate Konjunktiv usage.",
          "This construction signals non-factual or conditional meaning through Konjunktiv morphology."
        ],
        seed,
        7
      )
    );
  }

  if (german.includes(" der ") || german.includes(" die ") || german.includes(" das ") || german.includes(" dem ") || german.includes(" den ")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Articles encode case/gender/number, so they may vary where English simply uses 'the'.",
          "German article choice reflects grammar features (case, gender, number), not just definiteness.",
          "Unlike English 'the', German articles shift form depending on syntactic role and noun class."
        ],
        seed,
        8
      )
    );
  }

  if (german.includes(" ?") || phrase.german.includes("?")) {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "German yes/no questions often invert word order (verb before subject).",
          "Question pattern: finite verb commonly appears before the subject in yes/no questions.",
          "This interrogative uses German inversion, where verb position precedes the subject."
        ],
        seed,
        9
      )
    );
  }

  if (chapterKey === "phonology") {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Pronunciation focus: watch ich/ach sounds and sentence stress, not only literal word order.",
          "Phonology note: prioritize stress placement and key contrasts (like ich/ach) alongside syntax.",
          "Sound focus: prosody and segment contrasts matter as much as lexical correspondence here."
        ],
        seed,
        10
      )
    );
  }

  if (chapterKey === "vocabulary") {
    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Vocabulary focus: lexical choice may be idiomatic rather than one-word literal translation.",
          "Lexical note: this mapping may prefer natural collocation over strict word-for-word equivalence.",
          "Vocabulary emphasis: prioritize usage-appropriate wording, not only direct dictionary substitution."
        ],
        seed,
        11
      )
    );
  }

  if (chapterKey === "grammar") {
      if (chapterKey === "speaking") {
        addUniqueNote(
          notes,
          pickBySeed(
            [
              "Speaking focus: prioritize fluency and interactional clarity while keeping grammar stable.",
              "Oral production focus: short chunks and turn-taking cues often matter more than perfect literal translation.",
              "Speaking note: aim for natural delivery and pragmatic appropriateness, not only formal correctness."
            ],
            seed,
            14
          )
        );
      }

      if (chapterKey === "listening") {
        addUniqueNote(
          notes,
          pickBySeed(
            [
              "Listening focus: capture key meaning first, then refine details from context.",
              "Comprehension note: spoken German may compress or reduce forms compared with textbook wording.",
              "Listening strategy: use signal words and intonation to infer intent when every token is not clear."
            ],
            seed,
            15
          )
        );
      }

      if (chapterKey === "writing") {
        addUniqueNote(
          notes,
          pickBySeed(
            [
              "Writing focus: ensure clear clause structure and consistent register across sentences.",
              "Written production note: connectors and punctuation shape coherence as much as vocabulary choice.",
              "Writing strategy: revise for precision, sentence flow, and noun/article agreement."
            ],
            seed,
            16
          )
        );
      }

    addUniqueNote(
      notes,
      pickBySeed(
        [
          "Grammar focus: compare where tense/aspect and case are encoded differently than in English.",
          "Structural focus: track how German marks case and clause function where English may use fixed order.",
          "Grammar emphasis: meaning differences often come from inflection and clause structure, not just word choice."
        ],
        seed,
        12
      )
    );
  }

  if (correspondenceNotes.length === 0) {
    notes.unshift(
      pickBySeed(
        [
          "Key correspondence: this translation is partly idiomatic, so focus on structure and collocation rather than one-word substitutions.",
          "This phrase is not purely word-for-word; prioritize grammatical pattern and natural phrasing.",
          "Correspondence is partly idiomatic here, so syntax and collocation carry more signal than direct token mapping."
        ],
        seed,
        13
      )
    );
  }

  return notes;
}

function addUniqueNote(notes, note) {
  if (!notes.includes(note)) {
    notes.push(note);
  }
}

function pickBySeed(options, seed, salt) {
  if (!options.length) {
    return "";
  }
  const idx = Math.abs((seed + salt * 97) % options.length);
  return options[idx];
}

function phraseSeed(phrase) {
  const text = `${phrase.english}|${phrase.german}`;
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return hash;
}

function buildCorrespondenceNotes(alignment) {
  if (alignment.pairs.length === 0) {
    return [];
  }

  const pairPreview = alignment.pairs.slice(0, 6).map((pair) => `${pair.en} ↔ ${pair.de}`).join("; ");
  const notes = [`Key correspondences in this phrase: ${pairPreview}.`];

  const unmatchedEn = alignment.enTokens.filter((token) => !alignment.enWordToPair.has(token.wordIndex));
  const unmatchedDe = alignment.deTokens.filter((token) => !alignment.deWordToPair.has(token.wordIndex));

  const unmatchedEnPreview = unmatchedEn.slice(0, 4).map((token) => token.raw).join(", ");
  const unmatchedDePreview = unmatchedDe.slice(0, 4).map((token) => token.raw).join(", ");

  if (unmatchedEnPreview || unmatchedDePreview) {
    notes.push(`Not one-to-one mapped here: EN [${unmatchedEnPreview || "-"}] | DE [${unmatchedDePreview || "-"}].`);
  }

  return notes;
}

function buildParticleGroups(lexicon) {
  const groups = {
    en: new Map(),
    de: new Map()
  };

  lexicon.forEach((entry, idx) => {
    entry.en.forEach((token) => {
      const normalized = normalizeToken(token);
      if (!groups.en.has(normalized)) {
        groups.en.set(normalized, new Set());
      }
      groups.en.get(normalized).add(idx);
    });

    entry.de.forEach((token) => {
      const normalized = normalizeToken(token);
      if (!groups.de.has(normalized)) {
        groups.de.set(normalized, new Set());
      }
      groups.de.get(normalized).add(idx);
    });
  });

  return groups;
}

function buildPhraseAlignment(englishText, germanText) {
  const enTokens = extractAlignedWordTokens(englishText, "en");
  const deTokens = extractAlignedWordTokens(germanText, "de");
  const enWordToPair = new Map();
  const deWordToPair = new Map();
  const usedDe = new Set();
  const pairs = [];

  let pairIdx = 0;

  const orderedEnTokens = [...enTokens].sort((a, b) => {
    const priorityDiff = tokenAlignmentPriority(b, "en") - tokenAlignmentPriority(a, "en");
    if (priorityDiff !== 0) {
      return priorityDiff;
    }
    return a.wordIndex - b.wordIndex;
  });

  orderedEnTokens.forEach((enToken) => {
    if (enToken.groupIds.length === 0) {
      return;
    }

    let best = null;
    let bestScore = -Infinity;

    deTokens.forEach((deToken, deIdx) => {
      if (usedDe.has(deIdx) || deToken.groupIds.length === 0) {
        return;
      }

      const overlap = intersectCount(enToken.groupIds, deToken.groupIds);
      if (overlap === 0) {
        return;
      }

      let score = overlap * 100;
      if (enToken.normalized === deToken.normalized) {
        score += 10;
      }

      score += tokenAlignmentPriority(enToken, "en") * 8;
      score += tokenAlignmentPriority(deToken, "de") * 4;
      score += contextualPairBonus(enToken, deToken, englishText, germanText);

      // Prefer local alignments to avoid distant mismatches in long phrases.
      score -= Math.abs(enToken.wordIndex - deToken.wordIndex);

      if (score > bestScore) {
        bestScore = score;
        best = { deIdx, deToken };
      }
    });

    if (!best || bestScore < 70) {
      return;
    }

    usedDe.add(best.deIdx);
    enWordToPair.set(enToken.wordIndex, pairIdx);
    deWordToPair.set(best.deToken.wordIndex, pairIdx);
    pairs.push({ en: enToken.raw, de: best.deToken.raw, pairIdx });
    pairIdx += 1;
  });

  return {
    enTokens,
    deTokens,
    enWordToPair,
    deWordToPair,
    pairs
  };
}

function contextualPairBonus(enToken, deToken, englishText, germanText) {
  const en = enToken.normalized;
  const de = deToken.normalized;
  const enRaw = enToken.raw;
  const deRaw = deToken.raw;
  const enLower = englishText.toLowerCase();
  const deLower = germanText.toLowerCase();

  let bonus = 0;

  if (de === "sie") {
    const isFormalSie = deRaw === "Sie" || deRaw === "Ihnen";
    const hasPoliteContext = /\b(bit|bitte|können|koennen|könnten|koennten|denken)\b/u.test(deLower);

    if ((isFormalSie || hasPoliteContext) && en === "you") {
      bonus += 26;
    }

    if (germanText.includes("?") && en === "you") {
      bonus += 30;
    }
    if (!germanText.includes("?") && en === "she" && !isFormalSie) {
      bonus += 24;
    }
  }

  if (de === "das") {
    if ((deLower.includes("das bitte") || deLower.includes("das ")) && en === "that") {
      bonus += 12;
    }
  }

  if ((de === "wohne" || de === "wohnen") && en === "living") {
    bonus += 28;
  }

  if ((de === "wohne" || de === "wohnen") && en === "live") {
    bonus += 24;
  }

  if (de === "seit" && (en === "for" || en === "since")) {
    bonus += 28;
  }

  if (de === "würde" && en === "would") {
    bonus += 26;
  }

  if (de === "wurde" && (en === "was" || en === "moved")) {
    bonus += 20;
  }

  if (de === "mit" && en === "by" && enLower.includes("mean by") && deLower.includes("mit")) {
    bonus += 20;
  }

  if (de === "zu" && en === "at" && deLower.includes("zu hause") && enLower.includes("at home")) {
    bonus += 20;
  }

  if (de === "hause" && en === "home") {
    bonus += 20;
  }

  if (WEAK_ENGLISH_ALIGNMENT.has(en) && WEAK_GERMAN_ALIGNMENT.has(de)) {
    bonus -= 8;
  }

  return bonus;
}

function buildPhraseAlignmentCache() {
  const cache = new Map();

  levelKeys.forEach((levelKey) => {
    chapterKeys.forEach((chapterKey) => {
      const phrases = curriculum[levelKey].chapters[chapterKey].phrases;
      phrases.forEach((phrase) => {
        const key = phraseCacheKey(phrase);
        if (!cache.has(key)) {
          cache.set(key, buildPhraseAlignment(phrase.english, phrase.german));
        }
      });
    });
  });

  return cache;
}

function getCachedPhraseAlignment(phrase) {
  const key = phraseCacheKey(phrase);
  return phraseAlignmentCache.get(key) || buildPhraseAlignment(phrase.english, phrase.german);
}

function phraseCacheKey(phrase) {
  return `${phrase.english}|||${phrase.german}`;
}

function tokenAlignmentPriority(token, lang) {
  if (lang === "en") {
    return WEAK_ENGLISH_ALIGNMENT.has(token.normalized) ? 0 : 2;
  }
  return WEAK_GERMAN_ALIGNMENT.has(token.normalized) ? 0 : 1;
}

function extractAlignedWordTokens(text, lang) {
  const wordRegex = /\p{L}+[\p{L}'’]*/gu;
  const rawWords = text.match(wordRegex) || [];

  return rawWords.map((raw, wordIndex) => {
    const normalized = normalizeToken(raw);
    const groupSet = particleGroups[lang].get(normalized);
    return {
      raw,
      normalized,
      wordIndex,
      groupIds: groupSet ? Array.from(groupSet) : []
    };
  });
}

function colorizeAlignedText(text, lang, wordToPair) {
  const tokenRegex = /(\p{L}+[\p{L}'’]*|\d+|[^\s\p{L}\d]+)/gu;
  let wordIndex = 0;

  return text.replace(tokenRegex, (rawToken) => {
    const isWord = /\p{L}/u.test(rawToken);
    const safeToken = escapeHtml(rawToken);

    if (!isWord) {
      return safeToken;
    }

    const pairIdx = wordToPair.get(wordIndex);
    wordIndex += 1;

    if (typeof pairIdx !== "number") {
      return safeToken;
    }

    const style = getPairTokenStyle(pairIdx);
    return `<span class="particle-token" style="${style}" data-pair-id="${pairIdx}" data-lang="${lang}">${safeToken}</span>`;
  });
}

function getPairTokenStyle(pairIdx) {
  // Golden-angle hue spacing avoids repeated colors within the same phrase.
  const hue = (pairIdx * 137.508) % 360;
  const bg = `hsl(${hue} 100% 92%)`;
  const fg = `hsl(${hue} 70% 20%)`;
  const border = `hsl(${hue} 70% 45%)`;
  return `background:${bg};color:${fg};border-color:${border};`;
}

function normalizeGermanContent(curriculumObj) {
  levelOrder.forEach((levelKey) => {
    const levelData = curriculumObj[levelKey];
    if (!levelData) {
      return;
    }

    Object.values(levelData.chapters).forEach((chapter) => {
      chapter.title = normalizeGermanTransliterations(chapter.title);
      chapter.description = normalizeGermanTransliterations(chapter.description);

      chapter.lessons = chapter.lessons.map((lesson) => normalizeGermanTransliterations(lesson));

      chapter.phrases = chapter.phrases.map((phrase) => ({
        ...phrase,
        german: normalizeGermanTransliterations(phrase.german)
      }));

      chapter.quiz = chapter.quiz.map((item) => ({
        ...item,
        question: normalizeGermanTransliterations(item.question),
        promptHint: normalizeGermanTransliterations(item.promptHint),
        audioText: normalizeGermanTransliterations(item.audioText),
        expectedSpeech: normalizeGermanTransliterations(item.expectedSpeech),
        answerText: normalizeGermanTransliterations(item.answerText),
        acceptAnswers: Array.isArray(item.acceptAnswers)
          ? item.acceptAnswers.map((candidate) => normalizeGermanTransliterations(candidate))
          : item.acceptAnswers,
        options: Array.isArray(item.options)
          ? item.options.map((option) => normalizeGermanTransliterations(option))
          : item.options
      }));
    });
  });
}

function normalizeGermanTransliterations(text) {
  if (typeof text !== "string" || text.length === 0) {
    return text;
  }

  return text.replace(/\b[\p{L}]+\b/gu, (token) => {
    const lower = token.toLowerCase();
    const mapped = GERMAN_TRANSLITERATION_MAP[lower];

    if (!mapped) {
      return token;
    }

    if (token === token.toUpperCase()) {
      return mapped.toUpperCase();
    }

    if (token[0] === token[0].toUpperCase()) {
      return mapped[0].toUpperCase() + mapped.slice(1);
    }

    return mapped;
  });
}

function intersectCount(a, b) {
  let count = 0;
  const setB = new Set(b);
  a.forEach((value) => {
    if (setB.has(value)) {
      count += 1;
    }
  });
  return count;
}

function normalizeToken(token) {
  return token
    .toLowerCase()
    .replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, "")
    .trim();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
