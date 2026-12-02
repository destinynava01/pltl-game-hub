// The games on the shelf. To add a game: add an entry here (and its box art in GameBox.jsx).
// Each game is its own website; the hub only launches it.
//   tagline     one line under the name
//   description a short paragraph about the game
//   best        what it's best for (shown as "Recommended for")
//   howToPlay   the steps, in order
//   subjects    which subjects the game has questions for
//   covers      what it covers: [course, chapters or topics] pairs (shown as "What it covers")
//   shelf       which shelf it sits on (see SHELVES)
//   time        about how long a game takes (shown); minutes: [shortest, longest] (for the time filter)
//   solo        a single student can play it (for the filter)
//   freeForAll  every student plays for themselves, no teams (for the Free for all filter)
//   source      where its questions come from: 'bank' (the shared question bank), 'own' (its own set, built in or
//               submitted on its site) or 'generated' (new numbers every game)
//   url         the game's main address (its leader lobby)
export const GAMES = [
  {
    id: 'jeopardy',
    minutes: [30, 45], // for the time filter
    solo: false, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    time: '30–45 min',
    shelf: 'biology',
    name: 'Jeopardy',
    tagline: 'The classic quiz board, for biology.',
    description:
      'Two teams take turns picking a category and a point value. Everyone on the team votes on their phone, and the most popular answer counts. Miss it, and the other team gets a chance to steal.',
    best: 'A fast review of one chapter',
    subjects: 'Biology only',
    covers: [
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky and Carreon chapters in the question bank'],
    ],
    teams: '2 teams (at least 1 student each)',
    questions: 'Multiple choice & true/false',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put on a team.',
      'Pick the chapters, then start. The board fills with categories and point values.',
      'The team whose turn it is picks a tile. Teammates vote on their phones (an optional timer keeps it moving).',
      'A right answer earns the points. A wrong one lets the other team steal.',
      'When the board is cleared, the team with the most points wins. Review the questions and download the results at the end.',
    ],
    url: 'https://biology-jeopardy.vercel.app/',
  },
  {
    id: 'organized',
    minutes: [15, 25], // for the time filter
    solo: true, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    time: '15–25 min',
    shelf: 'biology',
    name: 'Organ-ized Chaos',
    tagline: 'The organs got mixed up. Put the patient back together!',
    description:
      "Every team gets a patient whose organs are all mixed up, dealt to students' phones as cards. The patient is rebuilt like a puzzle, one body system at a time (say Skeletal, then Cardiovascular, then Nervous): students find the cards that belong to the current system and play them. A wrong card is a rejection and the patient's vitals drop. Rebuild your patient first, with the best vitals, to win.",
    best: 'Body systems: what goes where, and what each organ does',
    subjects: 'Biology (anatomy & physiology)',
    covers: [
      ['Anatomy & Physiology', 'Ch 1: all 11 body systems, their organs, and what each organ does'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'A built-in set of 68 organs across all 11 body systems, plus organs instructors submit and reviewers approve',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams.',
      'Pick a level (1: organ names, 2: functions only, 3: functions plus organs that belong to two systems), how many body systems (3 to 6, drawn at random) and how many organs per system.',
      "Every team gets the same patient. Its organs, from all the game's systems, are dealt at random to the team's phones; only you see your cards. The systems are rebuilt one at a time, in a random order: each one is revealed when the one before it is complete.",
      'Play only the cards that belong to the current system. A wrong card is a rejection: it stays in hand and the vitals drop. After two misses a card shows a hint. At level 3, two-system organs are needed in both of their systems.',
      'The first patient rebuilt earns a finish bonus, plus the vitals left. The results show the answer key with the organs the class missed most, and an Excel download.',
    ],
    url: 'https://pltl-organ-ized-chaos.vercel.app/',
  },
  {
    id: 'spike',
    minutes: [20, 40], // for the time filter
    solo: true, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    time: '20–40 min (depends on the rounds picked)',
    shelf: 'biology',
    name: 'Spike',
    tagline: 'Fire a neuron or contract a muscle, one decision at a time.',
    description:
      "Two modes. Nervous system: a neuron's voltage is drawn live as teams decide what happens at every moment of an action potential (which channels open, which way the ions move), then send the signal across a synapse. Muscles: teams wake a fiber at the neuromuscular junction, release the calcium, cycle the cross bridges, slide the filaments of a sarcomere, and build a twitch into tetanus on a tension graph. Each right call draws the next piece.",
    best: 'A&P nervous and muscle tissue: the action potential, synapses, the neuromuscular junction, excitation-contraction coupling, the cross-bridge cycle, twitch and tetanus',
    subjects: 'Biology (anatomy & physiology)',
    covers: [
      ['Anatomy & Physiology', 'Nervous mode, Ch 11: resting potential, the action potential, refractory periods, myelin, the chemical synapse'],
      ['Anatomy & Physiology (Duran)', 'Muscle mode, Ch 9: the neuromuscular junction, excitation-contraction coupling, the cross-bridge cycle, the sarcomere, twitch to tetanus'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Built in: two modes (5 nervous rounds, 6 muscle rounds), with the choices shuffled and the numbers different for every team',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams.',
      'Pick a mode (Nervous system or Muscles), then the rounds your section has covered and an optional clock, then start.',
      "Every phone shows the team's drawing (a scope, a tension graph, a sarcomere, or a chain of events) and the current question. One student is the lead and locks in the pick; the role rotates every step.",
      'A right pick draws the next piece and adds the answer, with the reason, to the team\'s notes. Wrong picks cost a quarter of the step\'s 50 points; after two, the team can see the answer.',
      "The projector shows every team's scope live. The leader can peek at any team's step and tries. The results show every team's whole run, and an Excel download.",
    ],
    url: 'https://pltl-spike.vercel.app/',
  },
  {
    id: 'royalbloodlines',
    paper: 'for Punnett squares and working out the odds', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'biology',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Royal Bloodlines',
    tagline: 'Trace the hidden trait through the royal family.',
    description:
      "Pedigree Detective. Every team is a team of court genealogists with its own royal house and a made-up trait running through the family. Teams cross nobles with Punnett squares, read family trees to name the pattern (autosomal or X-linked, dominant or recessive, or mitochondrial), find the carriers, and work out the heir's odds. The team's family tree fills in on the projector as it goes.",
    best: 'General Biology genetics: Punnett squares, testcrosses, pedigrees, sex linkage, carriers, probability (Ermolinsky Ch 12–13, Carreon Ch 12–13)',
    subjects: 'Biology (general biology)',
    covers: [
      ['General Biology 1', 'Ermolinsky Ch 12–13 · Carreon Ch 12–13: Punnett squares and testcrosses, pedigree patterns (autosomal, X-linked, mitochondrial), carriers, probability'],
      ['Beyond Mendel round', 'Incomplete dominance, ABO blood types, dihybrid crosses'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own family trees and numbers every game (each tree has one clear pattern)',
    howToPlay: [
      "The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Royal crosses, Read the bloodline, Who carries it?, The heir's odds, and Beyond Mendel) and an optional clock.",
      "Every phone shows the team's question and, when there is one, the family tree. One student is the lead genealogist and sends the answer; the role rotates every step.",
      'Read the bloodline: name the pattern from the tree. A wrong pick says which family member rules it out. Who carries it? and The heir\'s odds follow the team\'s own house: genotypes (with "can\'t tell" when the tree doesn\'t decide) and probabilities typed as a fraction, decimal or percent.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0. Every answer goes into the team's notes, with Punnett squares filled in.",
      "The projector shows every team's family tree, with the pattern stamped on and genotypes written in as the team finds them. The leader can peek at any team, report a problem, and download the results.",
    ],
    url: 'https://pltl-royal-bloodlines.vercel.app/',
  },
  {
    id: 'monopoly',
    minutes: [45, 60], // for the time filter
    solo: false, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    time: '45–60 min (or end any time)',
    shelf: 'any',
    name: 'Monopoly',
    tagline: 'Roll, answer, buy, and build.',
    description:
      'Teams move around a property board and answer a question to buy the space they land on. Cheap properties ask easier questions and pricey ones ask harder ones. Own a full color set to build, collect rent, and trade with other teams.',
    best: 'A longer, strategic session',
    subjects: 'Any subject',
    covers: [
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky Ch 1, 2, 4, 6–8, 10, 12, 14–16, 20, 22 · Carreon Ch 1–3, 6–8, 10–15, 18'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Computer Science II', 'Searching and sorting, pointers, classes, exceptions and templates, recursion, linked lists, stacks and queues, binary trees'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Electrical Circuits I', 'Ch 1–7 and 9–11'],
      ['Chemistry and Math', 'Not in the question bank yet: use their own shelves'],
    ],
    teams: '2–8 teams (at least 1 student each)',
    questions: 'Multiple choice & true/false',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put on teams.',
      'Pick the subject, course and chapters, then start.',
      'A student on the team rolls on their phone, taking turns. The team moves around the board.',
      'Land on a property and the team answers on their phones. A right answer lets them buy it. Land on another team\'s property and pay rent.',
      'Own every property of a color to build houses and hotels. Teams can trade properties and cash.',
      'Doubles roll again; doubles twice in a row (or Go To Jail) sends a team to jail. Pay $50 bail or roll doubles to get out.',
      'A team below $0 goes bankrupt and its students join the other teams. The last team standing wins, or the leader ends the game and the highest net worth wins.',
    ],
    url: 'https://pltl-monopoly.vercel.app/',
  },
  {
    id: 'escape',
    minutes: [15, 30], // for the time filter
    solo: true, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    time: '15–30 min (more locks, longer)',
    shelf: 'any',
    name: 'Escape Room',
    tagline: 'Type the answer to open the lock.',
    description:
      'Every team races at the same time through a chain of locks. Each lock is a question students answer by typing, not by picking from choices, and small typos are forgiven. First team out wins.',
    best: 'Lab practicals and vocabulary',
    subjects: 'Any subject',
    covers: [
      ['Anatomy & Physiology', 'Typed questions for Robertson\'s and Duran\'s chapters'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Other courses', 'No typed questions yet (General Biology 1, Computer Science II, Electrical Circuits I, Chemistry, Math)'],
    ],
    teams: '1–8 teams (solo works)',
    questions: 'Open response (typed answers)',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put on teams.',
      'Pick the chapters and how many locks (6 to 30), then start the escape.',
      'Each team draws its own random locks. Each lock has a key-holder: that teammate types the answer while the team helps.',
      'Three guesses per lock: wrong guesses add 15, 30, then 45 seconds, and the third shows the answer and moves that question 3 locks later. A hint (+60 s) shows the first letter and word lengths.',
      "The leader can peek at any team: the lock it's on, who holds the key, and every guess typed so far (the answer key stays hidden until asked for).",
      'The first team to open every lock escapes. The fastest time (plus hint penalties) wins.',
    ],
    url: 'https://pltl-escape-room.vercel.app/',
  },
  {
    id: 'imposter',
    minutes: [20, 40], // for the time filter
    solo: false, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    time: 'About 5 min a round · 20–40 min',
    shelf: 'any',
    name: 'Imposter',
    tagline: 'Everyone knows the category. Except the alien.',
    description:
      "Each crew gets a secret category, like Stages of mitosis, except one student: the alien. Everyone gives one example out loud (prophase, anaphase...), then the crew votes. In hard mode the alien secretly gets a similar category (Cell cycle), so their clue almost fits: \"interphase\" gives them away.",
    best: 'Explaining concepts and vocabulary out loud',
    subjects: 'Any subject',
    covers: [
      ['Anatomy & Physiology', 'Categories for Robertson\'s and Duran\'s chapters'],
      ['General Biology 1', 'A few categories so far (more are waiting for review)'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Statics', 'Ch 1–7, 9 and 10'],
    ],
    teams: '1 or more groups of 4–8 (at least 3 to play)',
    questions: 'Its own category prompts (with examples and a look-alike category)',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put into crews (groups).',
      'Pick the chapters, the thinking time, and whether to play hard mode, then start.',
      "Every phone shows the crew's secret category, except the alien's, which only says they're the alien. In hard mode the alien gets a similar category instead and isn't told.",
      'After the thinking time, students give one clue each out loud, in the order on screen, tapping Done when finished.',
      'The crew votes on their phones for who they think the alien is. An unmasked alien gets one guess at the category.',
      'Alien unmasked: the rest of the crew +1. Alien escapes or guesses the category: alien +2. The projector then shows the category and its examples.',
    ],
    url: 'https://pltl-imposter.vercel.app/',
  },
  {
    id: 'headtohead',
    minutes: [20, 40], // for the time filter
    solo: false, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    shelf: 'any',
    time: '20–40 min (depends on the number of teams and best of 1, 3 or 5)',
    name: 'Head to Head',
    tagline: 'Fight night. Answer first, land the punch, take the belt.',
    description:
      "Teams duel in a boxing bracket, every fight of a round at the same time. Both corners get the same multiple-choice question from the bank: the first right answer lands a punch, and a wrong answer locks that team out of the question. Lose your first fight and you drop into the Comeback Bracket for a second belt. A ring announcer calls the knockouts out loud.",
    best: 'Fast review of any chapter in the question bank, with a competitive edge',
    subjects: 'Any subject',
    covers: [
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky Ch 1, 2, 4, 6–8, 10, 12, 14–16, 20, 22 · Carreon Ch 1–3, 6–8, 10–15, 18'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Computer Science II', 'Searching and sorting, pointers, classes, exceptions and templates, recursion, linked lists, stacks and queues, binary trees'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Electrical Circuits I', 'Ch 1–7 and 9–11'],
      ['Chemistry and Math', 'Not in the question bank yet: use their own shelves'],
    ],
    teams: '2–8 teams (4 or 8 make a full bracket)',
    questions: 'Multiple-choice questions from the shared question bank',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the chapters from the question bank and best of 1, 3 or 5.',
      'Teams are seeded into a bracket. Between rounds the projector shows the matchups, and the fights start when the leader rings the bell.',
      'In each fight both teams see the same question. One captain per team answers (the role rotates every question). The first right answer lands a punch; a wrong answer locks that team out of that question; if both miss, the next question starts.',
      'Win the needed punches to win the fight. Teams that lose their first fight drop into the Comeback Bracket and fight for a second belt.',
      'Sounds and a speaking ring announcer call the rounds, knockouts and champions (both can be muted). The leader can peek at any fight, award a stalled one, flag a question, and download the results.',
    ],
    url: 'https://pltl-head-to-head.vercel.app/',
  },
  {
    id: 'graveyardshift',
    minutes: [15, 30], // for the time filter
    solo: false, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    shelf: 'any',
    freeForAll: true, // every student plays for themselves (for the Free for all filter)
    time: '15–30 min (6, 9 or 12 rounds, then the race)',
    name: 'Graveyard Shift',
    tagline: 'Miss a question and you might not make it out.',
    description:
      "A spooky trivia survival game. Everyone answers each question on their phone. The living who miss go down to the Crypt for a challenge (Pick a Grave, or Speed Dig: three quick questions); lose it and you're a ghost. Ghosts keep answering, so nobody sits out, and three right answers bring a ghost back to life. After the last round, everyone races to the cemetery gate: the living start ahead, and every right answer is a step. A ghost that passes a living player steals their life force (they swap). The gate has three locks: three 500-point questions in a row to get out, and a miss knocks you back a step.",
    best: 'A lively whole-class review of a chapter, where every student answers every question',
    subjects: 'Any subject in the question bank',
    covers: [
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky Ch 1, 2, 4, 6–8, 10, 12, 14–16, 20, 22 · Carreon Ch 1–3, 6–8, 10–15, 18'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Computer Science II', 'Searching and sorting, pointers, classes, exceptions and templates, recursion, linked lists, stacks and queues, binary trees'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Electrical Circuits I', 'Ch 1–7 and 9–11'],
      ['Chemistry and Math', 'Not in the question bank yet: use their own shelves'],
    ],
    teams: 'Everyone plays for themselves',
    questions: "The question bank's multiple-choice and true/false questions (the same ones Jeopardy, Monopoly and Head to Head play)",
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones.',
      'Pick the course, professor and chapters, and 6, 9 or 12 rounds.',
      'Each round, everyone answers the question on their phone before the bell. Faster right answers score more.',
      "The living who miss go down to the Crypt: Pick a Grave (one is cursed) or Speed Dig (get 2 of 3 right). Losers become ghosts, who keep answering and come back after three right answers.",
      'The race to the gate: every right answer is a step, and the living start three steps ahead. At the gate, three 500-point questions in a row open it (a miss knocks you back a step). First through escapes. Results and an Excel download at the end.',
    ],
    url: 'https://pltl-graveyard-shift.vercel.app/',
  },
  {
    id: 'shortfuse',
    minutes: [20, 30], // for the time filter
    solo: false, // one student can play it alone
    source: 'bank', // where its questions come from (see SOURCES)
    shelf: 'any',
    time: '20–30 min (three shifts)',
    name: 'Short Fuse',
    tagline: 'The reactor is overheating. Nobody has the whole manual.',
    description:
      "A co-op repair game. Every team's reactor is overheating, and each panel is a question from the bank. One teammate, the operator, has the question and the controls; everyone else holds pages of the repair manual, which say which control each answer works. Only the page with the panel's serial number helps, so the crew has to answer together, find the right page, and talk the operator through it. Wrong moves are strikes and burn fuse; three strikes is a meltdown.",
    best: 'Talking through a chapter together: every answer has to be agreed on and explained out loud',
    subjects: 'Any subject in the question bank',
    covers: [
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky Ch 1, 2, 4, 6–8, 10, 12, 14–16, 20, 22 · Carreon Ch 1–3, 6–8, 10–15, 18'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Computer Science II', 'Searching and sorting, pointers, classes, exceptions and templates, recursion, linked lists, stacks and queues, binary trees'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Electrical Circuits I', 'Ch 1–7 and 9–11'],
      ['Chemistry and Math', 'Not in the question bank yet: use their own shelves'],
    ],
    teams: '1 to 8 crews of 3 to 5, each with its own reactor',
    questions: "The question bank's multiple-choice and true/false questions (the same ones Jeopardy, Monopoly and Head to Head play)",
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and the leader puts them on crews.',
      'Pick the course, professor and chapters, and the fuse (relaxed, standard or tight).',
      "Three shifts: coolant lines (cut a wire), the valve bank (the manual changes with the warning light), and the control rods (a two-symbol code split across two teammates' pages).",
      "On each panel, the operator reads out the serial and the question; the crew answers it, finds the page, and tells the operator which control. The operator job rotates every panel.",
      'The projector shows every reactor at once. The leader can peek at a crew (the answer stays behind a button), skip a broken panel, and flag a question. Results and an Excel download at the end.',
    ],
    url: 'https://pltl-short-fuse.vercel.app/',
  },
  {
    id: 'buena',
    minutes: [15, 40], // for the time filter
    solo: false, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    shelf: 'any',
    freeForAll: true, // every student plays for themselves (for the Free for all filter)
    time: '5–10 min a round · 15–40 min',
    name: '¡Buena!',
    tagline: 'The caller reads a clue. Find the answer on your board. Shout ¡Buena!',
    description:
      "Our own call-and-mark board game. Every phone gets its own 5×5 board of answers, words and pictures, with a free center. The projector turns over one card at a time and shows (and reads aloud) its clue, never its answer; students drop a bean on the match. Complete the round's pattern and press ¡Buena!: every bean is checked, and a bean on a card that wasn't called puts you out for the round. After each round, everyone goes over the cards with their answers.",
    best: 'Vocabulary and quick recall for any chapter: terms, structures, numbers, and labeled pictures',
    subjects: 'Any subject',
    covers: [
      ['Its own cards', 'Words and pictures leaders add for any course'],
      ['Anatomy & Physiology', 'Robertson Ch 1–7, 11–13 · Duran Ch 1, 3, 4, 6, 9, 11'],
      ['General Biology 1', 'Ermolinsky Ch 1, 2, 4, 6–8, 10, 12, 14–16, 20, 22 · Carreon Ch 1–3, 6–8, 10–15, 18'],
      ['Intro to Financial Accounting', 'Ch 1–9 and 11'],
      ['Computer Science II', 'Searching and sorting, pointers, classes, exceptions and templates, recursion, linked lists, stacks and queues, binary trees'],
      ['Statics', 'Ch 1–7, 9 and 10'],
      ['Electrical Circuits I', 'Ch 1–7 and 9–11'],
      ['Chemistry and Math', 'Only cards leaders add (no bank answers yet)'],
    ],
    teams: 'Everyone plays their own board',
    questions: "Its own cards (a word or a picture, with clues), plus the short answers of the question bank's multiple-choice questions",
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones.',
      "Pick the course, professor and chapters, and the round patterns (any line, or pattern rounds like four corners, the X, or a full board). Leave the question bank's answers on to fill the deck.",
      'Every phone gets its own board. The caller (the projector) turns over one card at a time and shows its clue; the leader calls each card, or lets it call every 8, 12 or 20 seconds.',
      "Tap the answer on your board to drop a bean. Complete the pattern and press ¡Buena! A bean on a card that wasn't called puts you out for the round.",
      "The first good ¡Buena! wins the round: the projector shows the winner's board and every card that was called, with its answer (flag a bad one for the reviewers). Then deal new boards. Results and an Excel download at the end.",
    ],
    url: 'https://pltl-buena.vercel.app/',
  },
  {
    id: 'cascade',
    minutes: [15, 30], // for the time filter
    solo: true, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    shelf: 'any',
    time: '15–30 min',
    name: 'Cascade',
    tagline: 'Every step sets off the next.',
    description:
      "Put a process in order as a team: the phases of mitosis, the steps of balancing an equation, a titration. Each step is a card dealt to someone's phone, and only they can see it. Talk it out and play the cards in order. One wrong card and the whole chain collapses: the cards are re-dealt and the team starts over.",
    best: 'Processes and procedures with a set order',
    subjects: 'Any subject',
    covers: [
      ['Biology', 'Anatomy & Physiology, General Biology 1: processes in order'],
      ['Chemistry', 'General Chemistry 1 and 2: procedures and processes'],
      ['Math', 'College Algebra, Pre-Calculus, Calculus 1, Elementary Statistics, Math for Business & Social Sciences: worked problems, one line at a time'],
      ['Business & Engineering', 'Intro to Financial Accounting, Computer Science II, Statics, Electrical Circuits I: procedures'],
    ],
    teams: '1–8 teams (3–6 students each works best)',
    questions: 'Sequences of steps, filed under each professor\'s chapters (starter sets for every course, plus your own)',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put on teams.',
      'Pick the course, the professor and the chapters (or, for subjects without chapters yet, the subject and topics), then start. Each team gets a sequence, and its steps are dealt to the team\'s phones (some students may hold two cards).',
      'Each phone only shows its own cards. The team talks it out, and whoever holds the next step taps it to play it.',
      'Right card: the chain grows. Wrong card: the chain collapses, everyone gets new cards, and the team starts that sequence over.',
      "The leader can peek at any team: the cards in each student's hand and every wrong card (which card is next stays hidden until asked for).",
      'Finishing a sequence earns 100 points (minus 15 per collapse) and brings the next one. Leaders can add their own sequences on the Submit page.',
    ],
    url: 'https://pltl-cascade.vercel.app/',
  },
  {
    id: 'bakery',
    paper: 'for the conversion chains and sig-fig math', // shown as a "Bring paper" warning
    minutes: [10, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    time: '10–45 min (you pick the shift)',
    shelf: 'chemistry',
    name: 'Beaker Bakery',
    tagline: 'Convert it right, bake it right.',
    description:
      "Chemistry conversions come in as kitchen orders. The line cook writes the conversion chain on their phone: if a factor is flipped or the units don't cancel, the dish burns. Right setup but wrong math or sig figs? Undercooked. Get it all right before the customer walks out.",
    best: 'Dimensional analysis and sig figs',
    subjects: 'Chemistry',
    covers: [
      ['General Chemistry 1', 'Matter and measurement: metric prefixes, sig figs and dimensional analysis; then grams, moles and molecules; molarity, density and stoichiometry'],
    ],
    teams: '1–8 teams (solo works, at least 1 student each)',
    questions: 'Built-in orders with random numbers (no question bank needed)',
    howToPlay: [
      'The leader hosts a game and shows the join code. Students join on their phones and are put on teams (one team, or even one student, works).',
      'Pick the menus (Breakfast: metric prefixes; Lunch: grams, moles and molecules; Dinner: molarity, density and stoichiometry) and the shift length, then open the kitchen.',
      'Each team gets an order ticket and has 5 minutes to serve it. The line cook (it rotates every order) types the conversion factors and the final amount while the team helps out loud, with a built-in calculator on every phone.',
      "🧁 Perfect earns 100 points plus a speed tip. 🥞 Undercooked (right setup, wrong math or sig figs) earns 50. 🔥 Burnt means a factor is wrong or the units don't cancel: try again, and three burns throws the order out.",
      "The leader can peek at any team: the order it's cooking and every dish served on it, with the cook's conversion chain and why it burnt (the answer stays hidden until asked for).",
      'When the shift clock runs out, teams are ranked by points and stars, and the leader can review every order and download the results.',
    ],
    url: 'https://pltl-beaker-bakery.vercel.app/',
  },
  {
    id: 'limitingsuspect',
    paper: 'for stoichiometry: balancing, mole math and limiting reactants', // shown as a "Bring paper" warning
    minutes: [20, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'chemistry',
    time: '20–45 min (the leader sets a case clock, or none)',
    name: 'Limiting Suspect',
    tagline: 'A pharmacy break-in, solved with stoichiometry.',
    description:
      "Someone broke into the hospital pharmacy and a patient fell ill. Each team gets its own case (its own stolen medicine, suspects and numbers) and cracks it in four acts: balance the crime lab's test reactions (single displacement, double displacement, strong acid + strong base), turn the residue's silver chloride precipitate into moles and a molar mass to identify the medicine, convert prescription doses from mg to mmol to find the stolen bottle, and work out how much is missing to name the thief.",
    best: 'Stoichiometry: balancing equations, moles and molar mass, mole ratios',
    subjects: 'Chemistry',
    covers: [
      ['General Chemistry 1', 'Stoichiometry: balancing single displacement, double displacement and acid-base reactions; moles and molar mass; mole ratios; mg to mmol'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated cases (no question bank): every team gets different numbers every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks a case clock (20, 30 or 45 minutes, or none).',
      "Every phone shows the team's case file. One student is the lead detective and types the answer for each clue; the role rotates every clue, so everyone leads.",
      'Act 1: balance four lab tests (a single displacement, a double displacement, a strong acid with a strong base, and one more); each unlocks a medicine\'s molar mass. Act 2: the residue gives a silver chloride precipitate; grams of AgCl to moles, then grams of residue ÷ moles = molar mass, which identifies the medicine. Act 3: match patients\' doses (mg) to the pharmacy log (mmol); the leftover medicine was stolen. Act 4: how many mmol are missing? The thief\'s vial holds exactly that much.',
      'Wrong tries cost a quarter of a clue\'s points; after three, the team can see the answer and move on for 0 points. Every phone has a calculator and a molar-mass reference card.',
      "The projector is a corkboard of every team's case file, stamped as each clue is solved. The results show every team's whole case with the answers, and an Excel download.",
    ],
    url: 'https://pltl-limiting-suspect.vercel.app/',
  },
  {
    id: 'roommatefinder',
    paper: 'for drawing Lewis structures (the Floor plan round asks for the shape without showing the structure)', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'chemistry',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Roommate Finder',
    tagline: 'Every atom needs a bed at the Octet Arms.',
    description:
      "Lewis Lab as an apartment complex. Atoms apply to move in as molecules and ions: the central atom is the landlord, bonds are shared rooms, lone pairs are private rooms, and the valence electrons are the deposit. Teams build Lewis structures on their phones, check formal charges and octet exceptions, and name each molecule's floor plan (VSEPR). Every right answer adds a floor to the team's building.",
    best: 'Gen Chem 1 bonding and molecular geometry: valence electrons, Lewis structures, formal charge, resonance, octet exceptions, VSEPR shapes and bond angles, bond polarity',
    subjects: 'Chemistry (general chemistry 1)',
    covers: [
      ['General Chemistry 1', 'Bonding and molecular geometry: valence electrons, Lewis structures, formal charge, resonance, octet exceptions, VSEPR shapes and bond angles, bond polarity'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Built in: about 60 molecules and ions, drawn at random for every team (the best Lewis structure is worked out by formal charges)',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (The deposit, Move-in day, House rules, Floor plan, and Blanket hog) and an optional clock.',
      "Every phone shows the team's applicant. One student is the lead leasing agent and sends the answer; the role rotates every step.",
      'Move-in day: build the Lewis structure by tapping bonds (single, double, triple) and setting lone pairs, with a live electron counter. Wrong tries say what is off: over the deposit, an atom without its 8, or formal charges that could be better. Any equivalent resonance structure counts.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0. Every answer goes into the team's notes with the Lewis structure and a 3D floor plan.",
      "The projector shows the Octet Arms, one building per team, with a new floor for every right answer. The leader can peek at any team's step and every answer tried (the answer stays hidden until asked for). The results show every step with its answer, and an Excel download.",
    ],
    url: 'https://pltl-roommate-finder.vercel.app/',
  },
  {
    id: 'reefkeeper',
    paper: 'and a calculator for logs, square roots and ICE tables', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'chemistry',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Reef Keeper',
    tagline: 'Keep the tank in balance, one fish at a time.',
    description:
      "Titration Station. Every team keeps an aquarium with its own fish, which need the water at the right pH. Teams test the water (strong acids and bases), work weak acids with Ka, mix a buffer that suits their fish, and titrate a sample while its curve draws itself on the projector. Every right answer adds a fish, and the water shows the pH of the team's latest sample.",
    best: 'Gen Chem 2 acids and bases: pH and pOH, weak acids and Ka, percent ionization, buffers (Henderson–Hasselbalch), titration curves and indicators, acidic and basic salts',
    subjects: 'Chemistry (general chemistry 2)',
    covers: [
      ['General Chemistry 2', 'Acid-base theory and aqueous equilibria: pH and pOH, weak acids and Ka, percent ionization, buffers (Henderson–Hasselbalch), titration curves and indicators, acidic and basic salts'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own fish, acids, buffers and titration every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Test the water, Weak acids, Buffer the tank, Titrate a sample, and Salts) and an optional clock.',
      "Every phone shows the team's question. One student is the lead keeper and sends the answer (numbers like 4.75 or 1.8e-5); the role rotates every step.",
      'Common slips get their own feedback: giving the pOH instead of the pH, a buffer ratio upside down, forgetting Ca(OH)₂ gives two OH⁻, treating a weak acid as strong, or pH 7 at a weak-acid equivalence point.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and no fish). Every answer goes into the team's notes with the reason.",
      "The projector shows every team's tank, with a fish for every right answer, and its titration curve as it draws in. The leader can peek at any team, report a problem, and download the results.",
    ],
    url: 'https://pltl-reef-keeper.vercel.app/',
  },
  {
    id: 'derivativedojo',
    paper: 'for working out the derivatives', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'math',
    time: '25–45 min (depends on the belts picked; the leader can set a clock)',
    name: 'Derivative Dojo',
    tagline: 'Master each rule, earn each belt, break every board.',
    description:
      "Calculus 1 derivative rules, one belt at a time: power, exponentials and logs, product, quotient, chain, and trig, with implicit differentiation and a black belt as options. Students type each derivative the way they'd write it, with a live preview, and any correct form counts. Every right answer breaks a board on the projector.",
    best: 'Calculus 1: the derivative rules (power, eˣ and ln x, product, quotient, chain, trig and inverse trig), implicit and logarithmic differentiation',
    subjects: 'Math (calculus 1)',
    covers: [
      ['Calculus 1', 'Unit 2 (3.3–3.9): power, eˣ and ln x, product, quotient, chain, trig and inverse trig, implicit and logarithmic differentiation'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own functions every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the belts (white through purple, and brown and black) and an optional clock.',
      "Every phone shows the team's function. One student is the lead fighter and types the derivative (like 6x^2 + cos(x)); a preview writes it out so typos are easy to catch. The role rotates every step.",
      'Answers are checked at several x values, so any equivalent form counts. Common slips get their own feedback: the product of the derivatives, the quotient rule switched, a missing inner derivative, a sign on cos x.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and no board). Every answer goes into the team's notes with the reason.",
      "The projector shows every team's fighter in the highest belt earned, the belt rack, and the boards broken. The leader can peek at any team, report a problem, and download the results.",
    ],
    url: 'https://pltl-derivative-dojo.vercel.app/',
  },
  {
    id: 'beaconpoint',
    paper: 'for sketching the unit circle, and a calculator', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'math',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Beacon Point',
    tagline: 'Read the circle. Swing the beam. Bring every ship home.',
    description:
      "Every team keeps a lighthouse on a rocky point at night. Teams convert degrees and radians, find quadrants, reference and coterminal angles, read exact sin, cos and tan off the unit circle, work with signs, sec, csc and cot, and finish with arc length, sector area and speed. The beam swings to every angle they solve, and every right answer guides a ship into the team's harbor.",
    best: 'Pre-Calculus: radians and degrees, quadrants, reference and coterminal angles, the unit circle and exact trig values, signs of the trig functions, reciprocal functions, arc length, sector area, linear and angular speed',
    subjects: 'Math (Pre-Calculus)',
    covers: [
      ['Pre-Calculus', 'Unit 1 (5.1–5.4): degrees and radians, quadrants, reference and coterminal angles, the unit circle and exact values, signs, reciprocal functions, arc length, sector area, linear and angular speed'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own angles and numbers every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Set the beam, Find the ship, Read the light, Signal flags, and Range of the beam) and an optional clock.',
      "Every phone shows the team's question. One student is the lead keeper and sends the answer; the role rotates every step. Exact answers are typed the way they'd be written (5pi/6, -sqrt(3)/2, undefined) with a live preview, and any equivalent exact form counts.",
      'Common slips get their own feedback: 180/π instead of π/180, the wrong sign for the quadrant, sin and cos swapped, degrees in s = rθ, a missing ½ in the sector area.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and that ship stays at sea). Every answer goes into the team's notes with the reason.",
      "The projector shows every team's lighthouse, with the beam at the last angle solved and a ship in the harbor for every right answer. The leader can peek at any team, report a problem, and download the results.",
    ],
    url: 'https://pltl-beacon-point.vercel.app/',
  },
  {
    id: 'whatsthedamage',
    paper: 'for solving the systems of equations by hand', // shown as a "Bring paper" warning
    minutes: [20, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'math',
    time: '20–45 min (4, 6 or 8 orders; the leader can set a clock)',
    name: "What's the Damage?",
    tagline: 'The food truck lost its menu. Solve the receipts!',
    description:
      "A food truck lost its menu board, but the old receipts survived (\"2 tacos + 1 agua fresca = $8.50\"). Every order is a system of equations with 2 or 3 unknown prices. Teams solve for the prices, then ring up a new customer's order: the damage. Every team gets its own generated orders.",
    best: 'College algebra: systems of linear equations (2 and 3 variables), substitution and elimination',
    subjects: 'Math (college algebra)',
    covers: [
      ['College Algebra', '7.1 systems of linear equations (2 and 3 variables), with a Jumpstart mode'],
      ['Math for Business & Social Sciences', 'Unit 1: systems of equations (7.1–7.2)'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated systems (no question bank): every team gets different numbers every game, always with exactly one solution',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks 2 unknowns, 3 unknowns or a mix, how many orders (4, 6 or 8), and an optional clock.',
      'Every order: the receipts are a system of equations. The team solves for every item\'s price (a button shows the receipts as x, y, z equations), then works out the total for a new customer: the damage.',
      'One student is the lead solver and types each answer; the role rotates every step. Wrong prices are told which receipts they do and don\'t satisfy, like plugging the answer back in.',
      'Wrong tries cost a quarter of a step\'s points; after three, the team can see the answer and move on for 0. Every phone has a calculator.',
      'Jumpstart mode (for the Jumpstart sections): friendlier numbers, a worked first step on every order, a hint after one miss, and the answer after two.',
      "The projector shows every team's truck, with each order ticket stamped PAID as it's served. The results show every system with its answer, and an Excel download.",
    ],
    url: 'https://pltl-whats-the-damage.vercel.app/',
  },
  {
    id: 'muralcrew',
    paper: 'for sketching pieces and working out rates of change and inverses', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'math',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Mural Crew',
    tagline: 'Paint the city wall, one stencil at a time.',
    description:
      "The projector shows one big mural, with a different scene every game, and every team owns a section of it. Each step shows a piece sketched on a grid: build its equation from the toolkit stencils, read its domain and range, find how steep it is, and mirror it across y = x. Every right answer sprays the piece onto the team's wall in its color.",
    best: 'College algebra: transformations of the toolkit functions, domain and range, rates of change, inverses (3.2, 3.3, 3.5, 3.7)',
    subjects: 'Math (college algebra)',
    covers: [
      ['College Algebra', '3.2 domain and range, 3.3 rates of change, 3.5 transformations, 3.7 inverses, with a Jumpstart mode'],
      ['Math for Business & Social Sciences', 'Unit 1: toolkit functions, domain and range'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated pieces (no question bank): every team gets its own pieces and numbers every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Place the stencil, Read the wall, Steep or flat, Mirror mural), an optional clock, and whether to include horizontal stretches.',
      "Every phone shows the team's sketch. One student is the lead painter and sends the answer; the role rotates every step. Build the equation from a stencil with a, h and k, type intervals with ( or [, ∞ and ∪, or give a rate of change, a turning point or a mirrored point.",
      "Wrong tries say what's off (too high, too far left, wrong brackets) and cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0.",
      'Jumpstart mode (for the Jumpstart sections): friendlier numbers with no stretches, a worked first step on every question, a hint after one miss, and the answer after two.',
      "The projector shows the whole mural being painted live, plus every team's current sketch. The leader can peek at any team's step and every answer tried (the answer stays hidden until asked for). The results show the finished mural, every step with its answer, and an Excel download.",
    ],
    url: 'https://pltl-mural-crew.vercel.app/',
  },
  {
    id: 'treehousebuilders',
    paper: 'for free-body diagrams, and a calculator with trig', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'business-engineering',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Treehouse Builders',
    tagline: 'Will It Hold? Build it right, and it stands.',
    description:
      "Every team builds a treehouse, and every problem comes with a drawing: planks with their supports and loads, ropes and their angles, a crank, a roof truss. Teams plan with free-body diagrams, find rope tensions, moments, plank and cantilever reactions, and truss member forces. Every right answer adds a piece to the team's treehouse on the projector.",
    best: 'Statics: free-body diagrams and supports, particle equilibrium, moments, rigid-body equilibrium (beams and cantilevers), trusses by joints, zero-force members, composite centroids (Statics Ch 3–6, 9)',
    subjects: 'Engineering (Statics)',
    covers: [
      ['Statics', 'Ch 3 rope tensions (particle equilibrium), Ch 4 moments, Ch 5 beams and cantilevers (supports, reactions, distributed loads), Ch 6 trusses (joints, zero-force members), Ch 9 composite centroids'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own numbers every game, each with its drawing',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Plan it, Hoist the supplies, Levers and loads, Build the platform, The roof truss, and Balance the sign) and an optional clock.',
      "Every phone shows the team's problem with its drawing. One student is the lead builder and sends the answer (a number, with a sign where the problem asks for a direction); the role rotates every step.",
      'Common slips get their own feedback: the other support\'s reaction, F d instead of F d sinθ, a distributed load placed at the tip, a hole added instead of subtracted, the wrong sign.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and no piece). Every answer goes into the team's notes with the reason.",
      "The projector shows every team's treehouse growing a piece at a time. The leader can peek at any team (with the drawing), report a problem, and download the results.",
    ],
    url: 'https://pltl-treehouse-builders.vercel.app/',
  },
  {
    id: 'auditoriscoming',
    paper: 'and a calculator', // shown as a "Bring paper" warning
    minutes: [25, 45], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'business-engineering',
    time: '25–45 min (depends on the rounds picked; the leader can set a clock)',
    name: 'The Auditor Is Coming',
    tagline: 'Close the books before the auditor walks in.',
    description:
      "It's month-end, and every team keeps the books for its own small business. Teams spot the kind of adjustment, work out the amount, write the journal entry (debit, credit, amount), figure out what a forgotten entry does to the statements, and close the books. Every right answer stamps a document APPROVED, and the auditor's car gets closer on the projector.",
    best: 'Intro to Financial Accounting: adjusting entries (prepaid expenses, unearned revenue, accrued expenses and revenue, depreciation), their effect on the statements, adjusted balances and book value',
    subjects: 'Business (Accounting)',
    covers: [
      ['Intro to Financial Accounting', 'Ch 3 adjusting entries: prepaid expenses, unearned revenue, accrued expenses and revenue, depreciation, their effect on the statements, adjusted balances, closing the books'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own company, month and numbers every game',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Spot the adjustment, Run the numbers, Write the entry, What if we forgot?, and Close the books) and an optional clock.',
      "Every phone shows the team's situation. One student is the lead bookkeeper and sends the answer (a kind of adjustment, a dollar amount, or a journal entry: debit account, credit account and amount); the role rotates every step.",
      'Common slips get their own feedback: a whole year instead of one month, the whole prepayment instead of the part used, debit and credit switched, accumulated depreciation instead of book value.',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and no stamp). Every answer goes into the team's notes with the reason.",
      "The projector shows every team's office: a stack of approved folders, and the auditor's car driving in as the clock runs (or creeping closer with every wrong entry when there's no clock). The leader can peek at any team, report a problem, and download the results.",
    ],
    url: 'https://pltl-auditor-is-coming.vercel.app/',
  },
  {
    id: 'stadiumblackout',
    paper: 'and a calculator', // shown as a "Bring paper" warning
    minutes: [30, 50], // for the time filter
    solo: true, // one student can play it alone
    source: 'generated', // where its questions come from (see SOURCES)
    shelf: 'business-engineering',
    time: '30–50 min (depends on the rounds picked; the leader can set a clock)',
    name: 'Stadium Blackout',
    tagline: 'Kickoff is at 8. The lights are out. Solve the circuits.',
    description:
      "The big game starts at 8 and every team's stadium is dark. Every problem comes with its circuit drawn: Ohm's law and power, series and parallel, KCL and KVL, nodal and mesh analysis, superposition, and Thevenin with maximum power. Every right answer lights up more of the team's stadium on the projector, from the light towers to the jumbotron.",
    best: "Electrical Circuits I: Ohm's law, power and energy, equivalent resistance and dividers, KCL and KVL, the passive sign convention, nodal and mesh analysis, superposition, Thevenin equivalents and maximum power transfer",
    subjects: 'Engineering (Electrical Circuits I)',
    covers: [
      ['Electrical Circuits I', 'Ch 1–2: Ohm\'s law, power, series and parallel, dividers, KCL and KVL · Ch 3: nodal and mesh analysis · Ch 4: superposition, Thevenin, maximum power transfer'],
    ],
    teams: '1–8 teams (at least 1 student each)',
    questions: 'Generated: every team gets its own circuits every game, each drawn as a schematic',
    howToPlay: [
      "The leader opens the lobby and shows the join code. Students join on their phones and are put on teams; the leader picks the rounds (Ohm's law, Series and parallel, KCL and KVL, Nodal analysis, Mesh analysis, Superposition, and Thevenin and max power) and an optional clock.",
      "Every phone shows the team's problem with its circuit. One student is the lead electrician and sends the answer (a number in A, V, Ω or W; mA and kΩ work too); the role rotates every step.",
      'Common slips get their own feedback: V × R instead of V/R, a parallel pair treated as series, forgetting a resistor in the node equation, adding mesh currents in the shared branch, V_Th²/R_Th instead of V_Th²/(4R_Th).',
      "Wrong tries cost a quarter of a step's 50 points; after three, the team can see the answer and move on for 0 (and that part of the stadium stays dark). Every answer goes into the team's notes with the work.",
      "The projector shows every team's stadium coming back to life part by part, with fireworks when it's fully lit. The leader can peek at any team (with the circuit), report a problem, and download the results.",
    ],
    url: 'https://pltl-stadium-blackout.vercel.app/',
  },
  {
    id: 'patchknight',
    minutes: [20, 40], // for the time filter
    solo: true, // one student can play it alone
    source: 'own', // where its questions come from (see SOURCES)
    shelf: 'business-engineering',
    time: 'About 20–40 min (10, 15 or 20 bugs per student, at their own pace)',
    name: 'Patch Knight',
    tagline: 'The game is broken. Your code fixes it.',
    description:
      "An RPG where every zone is bugged: the shop's math is wrong, windmills spin forever, swords point to the wrong things, the dungeon never stops generating rooms. Students fix real C++ to repair the world: CS1 review (variables, if/else, loops, functions, arrays & strings) and CS2 (linked lists, pointers, classes, inheritance & virtual functions, templates, exceptions, recursion, stacks & queues, sorting, searching).",
    best: 'CS1 review and CS2: debugging and reading C++',
    subjects: 'Computer science (C++)',
    covers: [
      ['Computer Science II', 'Linked lists, pointers, classes, inheritance and virtual functions, templates, exceptions, recursion, stacks and queues, sorting, searching'],
      ['Computer Science I review', 'Variables, if/else, loops, functions, arrays and strings'],
    ],
    teams: 'Solo or small groups (one screen each)',
    questions: 'Built-in banks of 20 C++ bugs per topic (300 in all): fill in the blank, find & fix, put in order, predict the output',
    howToPlay: [
      'The leader opens the lobby and shows the join code. Students join solo or as a small group on one laptop while the leader picks the topics (CS1 review, CS2, or a mix) and how many bugs each student gets (10, 15 or 20), then starts the game.',
      "Each knight gets their own random bugs from each chosen topic's bank of 20, so neighbors get different ones, and works through the zones in order. CS1: variables, if/else, loops, functions, arrays & strings. CS2: linked lists, pointers, classes, inheritance, templates, exceptions, recursion, stacks & queues, sorting, searching.",
      'Every zone has bugs in real C++. Fill in a blank, click the broken line and rewrite it, put lines in order, or predict the output. Fixing a bug repairs that part of the game.',
      'Wrong answers show what that mistake would break. Hints cost XP, and after three misses a knight can ask to see the fix.',
      'The leader\'s dashboard shows every knight\'s zone and progress live, plus the bugs the class misses most. End the game for a report and an Excel download.',
    ],
    url: 'https://pltl-patch-knight.vercel.app/',
  },
]

// The shelves, top to bottom: games that work with any subject first, then one shelf per subject, A to Z.
// comingSoon: empty "coming soon" spots on that shelf.
export const SHELVES = [
  { id: 'any', title: 'Any subject', note: 'Games any course can use', comingSoon: 0 },
  { id: 'biology', title: 'Biology', note: 'Built for biology questions', comingSoon: 0 },
  { id: 'business-engineering', title: 'Business & Engineering', note: 'Built for computer science, engineering and business', comingSoon: 0 },
  { id: 'chemistry', title: 'Chemistry', note: 'Built for chemistry skills', comingSoon: 0 },
  { id: 'math', title: 'Math', note: 'Built for math skills', comingSoon: 0 },
]

// Every game in shelf order (the order the arrow keys move through)
export const ORDERED = SHELVES.flatMap((shelf) => GAMES.filter((g) => g.shelf === shelf.id))

export const link = (game, path = '') => new URL(path, game.url).toString()

// The filters on the hub
export const TIMES = [
  { id: 'quick', label: '≤ 20 min', fits: (g) => g.minutes[0] <= 20 },
  { id: 'class', label: '20–45 min', fits: (g) => g.minutes[0] <= 45 && g.minutes[1] >= 20 },
  { id: 'long', label: '45 min +', fits: (g) => g.minutes[1] >= 45 },
]
export const SOURCES = [
  { id: 'bank', label: 'Shared question bank' },
  { id: 'own', label: 'Its own set' },
  { id: 'generated', label: 'Generated fresh' },
]
