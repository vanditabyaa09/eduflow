export const lessons = [
  {
    id: 1,
    title: 'Linear Equations',
    subject: 'Mathematics',
    duration: '12 min',
    chapter: 'Chapter 3',
    explanation:
      'A linear equation has variables with power 1 and forms a straight-line relationship. To solve it, isolate the variable by doing opposite operations on both sides. Always check your answer by substituting it back into the original equation.',
    example:
      'Solve 3x + 5 = 20. Step 1: Subtract 5 from both sides, so 3x = 15. Step 2: Divide both sides by 3, so x = 5. Step 3: Verify by substituting: 3(5) + 5 = 20, which is true.',
    aiTip:
      'When stuck, rewrite each step on a new line so you can track the operation done on both sides.',
    questions: [
      {
        question: 'What is the value of x in 2x + 6 = 14?',
        options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
        correctIndex: 1,
      },
      {
        question: 'Which step is correct for solving x - 7 = 9?',
        options: [
          'Subtract 7 from both sides',
          'Add 7 to both sides',
          'Multiply both sides by 7',
          'Divide both sides by 7',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 2,
    title: 'Photosynthesis',
    subject: 'Science',
    duration: '10 min',
    chapter: 'Chapter 5',
    explanation:
      'Photosynthesis is the process by which green plants make food using sunlight, carbon dioxide, and water. Chlorophyll in leaves captures light energy to drive this process. Oxygen is released as a by-product, which supports life on Earth.',
    example:
      'A potted plant kept in sunlight grows healthier than one kept in a dark cupboard. Step 1: In sunlight, chlorophyll captures light. Step 2: The plant combines water from roots and carbon dioxide from air. Step 3: Glucose is produced for energy, and oxygen is released.',
    aiTip:
      'Remember the formula as a story: sunlight helps plants combine water and carbon dioxide to make food and release oxygen.',
    questions: [
      {
        question: 'Which gas is absorbed by plants during photosynthesis?',
        options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
        correctIndex: 2,
      },
      {
        question: 'What is the role of chlorophyll?',
        options: [
          'Absorb water from soil',
          'Capture sunlight energy',
          'Release carbon dioxide',
          'Store oxygen in roots',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 3,
    title: 'The French Revolution',
    subject: 'Social Studies',
    duration: '15 min',
    chapter: 'Chapter 2',
    explanation:
      'The French Revolution began in 1789 due to social inequality, economic crisis, and unfair taxation. People challenged absolute monarchy and demanded liberty, equality, and fraternity. It transformed France and influenced democratic movements across the world.',
    example:
      'Step 1: The Third Estate, mostly common people, faced heavy taxes and little political power. Step 2: They formed the National Assembly to demand rights. Step 3: Events like the storming of the Bastille symbolized resistance and sparked major political change.',
    aiTip:
      'Use a timeline to remember causes, key events, and outcomes in the correct historical order.',
    questions: [
      {
        question: 'In which year did the French Revolution begin?',
        options: ['1776', '1789', '1815', '1848'],
        correctIndex: 1,
      },
      {
        question: 'What did the storming of the Bastille symbolize?',
        options: [
          'Support for monarchy',
          'Start of industrialization',
          'People resisting royal authority',
          'End of World War',
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 4,
    title: 'Grammar: Tenses',
    subject: 'English',
    duration: '8 min',
    chapter: 'Chapter 4',
    explanation:
      'Tenses show the time of an action: past, present, or future. Correct tense usage improves clarity and meaning in sentences. Signal words like yesterday, now, and tomorrow often help identify which tense to use.',
    example:
      'Take the verb "play." Step 1: Present tense: "I play every day." Step 2: Past tense: "I played yesterday." Step 3: Future tense: "I will play tomorrow." The action is the same, but time changes with tense.',
    aiTip:
      'Scan for time markers in the sentence first, then choose the tense that matches that time.',
    questions: [
      {
        question: 'Which sentence is in the past tense?',
        options: [
          'She writes a letter.',
          'She wrote a letter.',
          'She will write a letter.',
          'She is writing a letter.',
        ],
        correctIndex: 1,
      },
      {
        question: 'Choose the correct future tense sentence.',
        options: [
          'They played football.',
          'They play football.',
          'They will play football.',
          'They are played football.',
        ],
        correctIndex: 2,
      },
    ],
  },
];
