const bird = document.querySelector(".bird");
const gameContainer = document.querySelector(".gameContainer");
const scoreDisplay = document.querySelector(".score");
const startScreen = document.querySelector(".startScreen");
const gameOverScreen = document.querySelector(".gameover");
const finalScoreDisplay = document.querySelector(".finalScore");



 {
      question: "World War II officially ended after Japan surrendered in which year?",
      answers: ["1944", "1945", "1946", "1947"],
      correct: 1,
      difficulty: "easy",
    },
    {
      question: "Who was the first President of the United States?",
      answers: ["Thomas Jefferson", "George Washington", "John Adams", "James Madison"],
      correct: 1,
      difficulty: "easy",
    },
    {
      question: "Which event directly triggered World War I?",
      answers: [
        "The invasion of Poland",
        "The assassination of Archduke Franz Ferdinand",
        "The Treaty of Versailles",
        "The Russian Revolution",
      ],
      correct: 1,
      difficulty: "medium",
    },
    {
      question: "Which civilization is credited with creating the first known writing system?",
      answers: ["Egyptians", "Phoenicians", "Sumerians", "Greeks"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "Which treaty formally ended World War I?",
      answers: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of Rome"],
      correct: 1,
      difficulty: "hard",
    },
  ],

  Science: [
    {
      question: "What gas do humans primarily need to breathe to survive?",
      answers: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
      correct: 2,
      difficulty: "easy",
    },
    {
      question: "Which organ in the human body is responsible for pumping blood?",
      answers: ["Lungs", "Brain", "Heart", "Liver"],
      correct: 2,
      difficulty: "easy",
    },
    {
      question: "What type of energy is stored in a stretched rubber band?",
      answers: ["Kinetic", "Thermal", "Chemical", "Potential"],
      correct: 3,
      difficulty: "medium",
    },
    {
      question: "Which part of the atom has a positive charge?",
      answers: ["Electron", "Neutron", "Proton", "Nucleus"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "What law explains why rockets move forward when gases exit backward?",
      answers: [
        "Newton's First Law",
        "Newton's Second Law",
        "Newton's Third Law",
        "Law of Gravity",
      ],
      correct: 2,
      difficulty: "hard",
    },
  ],

  Mathematics: [
    {
      question: "What is 25% of 80?",
      answers: ["15", "20", "25", "30"],
      correct: 1,
      difficulty: "easy",
    },
    {
      question: "How many sides does a hexagon have?",
      answers: ["5", "6", "7", "8"],
      correct: 1,
      difficulty: "easy",
    },
    {
      question: "If x + 5 = 12, what is the value of x?",
      answers: ["5", "6", "7", "8"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "What is the value of 3³ × 3²?",
      answers: ["27", "81", "243", "729"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "What is the integral of 2x with respect to x?",
      answers: ["x² + C", "2x² + C", "x + C", "x²"],
      correct: 0,
      difficulty: "hard",
    },
  ],

  "Computer Science": [
    {
      question: "What does HTTP stand for?",
      answers: [
        "HyperText Transfer Protocol",
        "High Transfer Text Protocol",
        "Hyperlink Transfer Process",
        "Home Tool Transfer Protocol",
      ],
      correct: 0,
      difficulty: "easy",
    },
    {
      question: "Which device is considered the brain of the computer?",
      answers: ["RAM", "Hard Drive", "CPU", "GPU"],
      correct: 2,
      difficulty: "easy",
    },
    {
      question: "Which sorting algorithm has an average time complexity of O(n log n)?",
      answers: ["Bubble Sort", "Selection Sort", "Merge Sort", "Linear Search"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "Which data structure is best suited for recursion?",
      answers: ["Queue", "Array", "Stack", "Linked List"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "What is the main purpose of an operating system?",
      answers: [
        "Run only games",
        "Manage hardware and software resources",
        "Compile programs",
        "Store files only",
      ],
      correct: 1,
      difficulty: "hard",
    },
  ],

  "General Knowledge": [
    {
      question: "Which country hosted the 2020 Summer Olympics (held in 2021)?",
      answers: ["China", "Brazil", "Japan", "UK"],
      correct: 2,
      difficulty: "easy",
    },
    {
      question: "Which language has the most native speakers worldwide?",
      answers: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "Which organ is responsible for filtering blood in the human body?",
      answers: ["Heart", "Lungs", "Kidneys", "Liver"],
      correct: 2,
      difficulty: "medium",
    },
    {
      question: "Which country is both in Europe and Asia?",
      answers: ["Greece", "Turkey", "Italy", "Spain"],
      correct: 1,
      difficulty: "easy",
    },
    {
      question: "What is the official currency used by most European Union countries?",
      answers: ["Pound", "Dollar", "Euro", "Franc"],
      correct: 2,
      difficulty: "easy",
    },
  ],
};

// ==================== IQ / LOGICAL REASONING ====================

QUIZ_DATABASE["IQ"] = [
  {
    question: "What comes next in the sequence: 2, 4, 8, 16, ?",
    answers: ["18", "24", "32", "64"],
    correct: 2,
    difficulty: "easy",
  },
  {
    question: "If ALL bloops are razzies and ALL razzies are lazzies, are ALL bloops lazzies?",
    answers: ["Yes", "No", "Only some", "Cannot be determined"],
    correct: 0,
    difficulty: "easy",
  },
  {
    question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
    answers: ["0°", "7.5°", "30°", "47.5°"],
    correct: 1,
    difficulty: "medium",
  },
  {
    question: "Which number does not belong: 2, 3, 5, 7, 11, 14, 17",
    answers: ["3", "7", "11", "14"],
    correct: 3,
    difficulty: "medium",
  },
  {
    question: "You have 3 boxes: apples, oranges, and mixed. All labels are wrong. What is the minimum boxes you open to label all correctly?",
    answers: ["1", "2", "3", "Impossible"],
    correct: 0,
    difficulty: "hard",
  },
];

// ==================== ADDITIONAL QUESTIONS PER CATEGORY ====================

QUIZ_DATABASE.History.push(
  {
    question: "Who was the leader of the Soviet Union during World War II?",
    answers: ["Lenin", "Stalin", "Trotsky", "Gorbachev"],
    correct: 1,
    difficulty: "medium",
  },
  {
    question: "Which wall fell in 1989, symbolizing the end of the Cold War?",
    answers: ["Great Wall", "Berlin Wall", "Iron Curtain", "Wall of China"],
    correct: 1,
    difficulty: "easy",
  }
);

QUIZ_DATABASE.Science.push(
  {
    question: "What part of the brain controls balance?",
    answers: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
    correct: 1,
    difficulty: "medium",
  },
  {
    question: "Which vitamin is produced when skin is exposed to sunlight?",
    answers: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    correct: 3,
    difficulty: "easy",
  }
);

QUIZ_DATABASE["Computer Science"].push(
  {
    question: "Which algorithm is used to find the shortest path in a graph?",
    answers: ["DFS", "BFS", "Dijkstra", "Binary Search"],
    correct: 2,
    difficulty: "hard",
  },
  {
    question: "What does JSON stand for?",
    answers: ["Java Syntax Object Notation", "JavaScript Object Notation", "Java Source Object Network", "Joint System Object Notation"],
    correct: 1,
    difficulty: "easy",
  }
);

QUIZ_DATABASE.Mathematics.push(
  {
    question: "If a triangle has sides 3, 4, and 5, what type is it?",
    answers: ["Equilateral", "Isosceles", "Right-angled", "Scalene"],
    correct: 2,
    difficulty: "medium",
  },
  {
    question: "What is the limit of (1 + 1/n)^n as n approaches infinity?",
    answers: ["1", "2", "e", "Infinity"],
    correct: 2,
    difficulty: "hard",
  }