// const CATEGORIES = [
//   "History",
//   "Science",
//   "Arts",
//   "Music",
//   "Movies",
//   "Politics",
//   "Mathematics",
//   "Computer Science",
//   "General Knowledge",
// ];

// const DIFFICULTY_CONFIG = {
//   easy: { time: 15, label: "Easy" },
//   medium: { time: 20, label: "Medium" },
//   hard: { time: 30, label: "Hard" },
// };

// // Sample quiz questions database
// const QUIZ_DATABASE = {
//   History: [
//     {
//       question: "In which year did World War II end?",
//       answers: ["1943", "1944", "1945", "1946"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Who was the first President of the United States?",
//       answers: [
//         "Thomas Jefferson",
//         "George Washington",
//         "John Adams",
//         "Benjamin Franklin",
//       ],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "The French Revolution began in which year?",
//       answers: ["1789", "1799", "1776", "1804"],
//       correct: 0,
//       difficulty: "medium",
//     },
//     {
//       question: "Which ancient civilization built Machu Picchu?",
//       answers: ["Aztec", "Maya", "Inca", "Olmec"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "The Byzantine Empire fell in which year?",
//       answers: ["1204", "1453", "1492", "1517"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "Who was the first Roman Emperor?",
//       answers: ["Julius Caesar", "Augustus", "Nero", "Tiberius"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "The Magna Carta was signed in which year?",
//       answers: ["1066", "1215", "1415", "1492"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "Which country was NOT part of the Axis Powers in WWII?",
//       answers: ["Germany", "Italy", "Spain", "Japan"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "The Hundred Years' War was between which two countries?",
//       answers: [
//         "England and France",
//         "Spain and Portugal",
//         "Germany and Austria",
//         "Russia and Poland",
//       ],
//       correct: 0,
//       difficulty: "hard",
//     },
//     {
//       question: 'Who wrote "The Communist Manifesto"?',
//       answers: ["Vladimir Lenin", "Karl Marx", "Joseph Stalin", "Mao Zedong"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "The Rosetta Stone was discovered in which country?",
//       answers: ["Greece", "Turkey", "Egypt", "Iraq"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Which empire was ruled by Suleiman the Magnificent?",
//       answers: ["Roman", "Ottoman", "Persian", "Mongol"],
//       correct: 1,
//       difficulty: "hard",
//     },
//   ],
//   Science: [
//     {
//       question: "What is the chemical symbol for gold?",
//       answers: ["Go", "Gd", "Au", "Ag"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "How many planets are in our solar system?",
//       answers: ["7", "8", "9", "10"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the speed of light in vacuum?",
//       answers: ["299,792 km/s", "300,000 km/s", "199,792 km/s", "250,000 km/s"],
//       correct: 0,
//       difficulty: "hard",
//     },
//     {
//       question: "Which gas do plants absorb from the atmosphere?",
//       answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the smallest unit of life?",
//       answers: ["Atom", "Molecule", "Cell", "Organ"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the hardest natural substance on Earth?",
//       answers: ["Gold", "Iron", "Diamond", "Quartz"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Which planet is known as the Red Planet?",
//       answers: ["Venus", "Mars", "Jupiter", "Saturn"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the powerhouse of the cell?",
//       answers: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the atomic number of Carbon?",
//       answers: ["4", "6", "8", "12"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What type of bond involves the sharing of electrons?",
//       answers: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the process by which plants make their food?",
//       answers: ["Respiration", "Photosynthesis", "Fermentation", "Digestion"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "Which organ in the human body produces insulin?",
//       answers: ["Liver", "Kidney", "Pancreas", "Heart"],
//       correct: 2,
//       difficulty: "medium",
//     },
//   ],
//   Arts: [
//     {
//       question: "Who painted the Mona Lisa?",
//       answers: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "Which art movement did Pablo Picasso co-found?",
//       answers: ["Impressionism", "Cubism", "Surrealism", "Expressionism"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "The Starry Night was painted by which artist?",
//       answers: [
//         "Claude Monet",
//         "Vincent van Gogh",
//         "Paul Cézanne",
//         "Edgar Degas",
//       ],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question:
//         "Which Renaissance artist painted the ceiling of the Sistine Chapel?",
//       answers: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Botticelli"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question:
//         "What is the art technique of creating images using small dots?",
//       answers: ["Pointillism", "Impressionism", "Stippling", "Hatching"],
//       correct: 0,
//       difficulty: "hard",
//     },
//     {
//       question: "Which artist is famous for painting Campbell's Soup Cans?",
//       answers: [
//         "Roy Lichtenstein",
//         "Andy Warhol",
//         "Keith Haring",
//         "Jean-Michel Basquiat",
//       ],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "The Birth of Venus was painted by which artist?",
//       answers: ["Raphael", "Titian", "Botticelli", "Caravaggio"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "Which art movement featured Salvador Dalí?",
//       answers: ["Cubism", "Futurism", "Surrealism", "Dadaism"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What is chiaroscuro in art?",
//       answers: [
//         "Use of perspective",
//         "Contrast of light and dark",
//         "Painting on wet plaster",
//         "Layering of colors",
//       ],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "Which artist cut off part of his own ear?",
//       answers: [
//         "Paul Gauguin",
//         "Vincent van Gogh",
//         "Edvard Munch",
//         "Henri de Toulouse-Lautrec",
//       ],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "The Scream was painted by which artist?",
//       answers: [
//         "Gustav Klimt",
//         "Egon Schiele",
//         "Edvard Munch",
//         "Ernst Ludwig Kirchner",
//       ],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Which period came before the Renaissance?",
//       answers: ["Baroque", "Medieval", "Neoclassical", "Romantic"],
//       correct: 1,
//       difficulty: "medium",
//     },
//   ],
//   Music: [
//     {
//       question: "Who is known as the King of Pop?",
//       answers: ["Elvis Presley", "Michael Jackson", "Prince", "James Brown"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: 'Which band wrote "Bohemian Rhapsody"?',
//       answers: ["The Beatles", "Led Zeppelin", "Queen", "Pink Floyd"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "How many strings does a standard guitar have?",
//       answers: ["4", "5", "6", "7"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Which composer became deaf later in life?",
//       answers: ["Mozart", "Beethoven", "Bach", "Tchaikovsky"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the highest female singing voice?",
//       answers: ["Alto", "Mezzo-soprano", "Soprano", "Contralto"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "Which instrument is Yo-Yo Ma famous for playing?",
//       answers: ["Violin", "Cello", "Piano", "Flute"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: 'What does "forte" mean in music?',
//       answers: ["Soft", "Loud", "Fast", "Slow"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "How many keys are on a standard piano?",
//       answers: ["76", "82", "88", "92"],
//       correct: 2,
//       difficulty: "hard",
//     },
//     {
//       question: "Which Beatles member was murdered in 1980?",
//       answers: [
//         "Paul McCartney",
//         "John Lennon",
//         "George Harrison",
//         "Ringo Starr",
//       ],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the lowest male singing voice?",
//       answers: ["Tenor", "Baritone", "Bass", "Countertenor"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: 'Which composer wrote "The Four Seasons"?',
//       answers: ["Bach", "Vivaldi", "Handel", "Mozart"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What genre of music did Louis Armstrong pioneer?",
//       answers: ["Blues", "Jazz", "Rock", "Country"],
//       correct: 1,
//       difficulty: "easy",
//     },
//   ],
//   Movies: [
//     {
//       question: 'Who directed "The Godfather"?',
//       answers: [
//         "Martin Scorsese",
//         "Francis Ford Coppola",
//         "Steven Spielberg",
//         "Quentin Tarantino",
//       ],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "Which movie won the most Oscars?",
//       answers: [
//         "Titanic",
//         "Ben-Hur",
//         "The Lord of the Rings: Return of the King",
//         "All of the above",
//       ],
//       correct: 3,
//       difficulty: "hard",
//     },
//     {
//       question: "In which year was the first Star Wars movie released?",
//       answers: ["1975", "1977", "1979", "1980"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "Who played Jack in Titanic?",
//       answers: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Johnny Depp"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: 'Which movie features the quote "Here\'s looking at you, kid"?',
//       answers: [
//         "Gone with the Wind",
//         "Casablanca",
//         "The Maltese Falcon",
//         "Citizen Kane",
//       ],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: 'Who directed "Pulp Fiction"?',
//       answers: [
//         "Quentin Tarantino",
//         "Martin Scorsese",
//         "David Lynch",
//         "Ridley Scott",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: 'What is the name of the computer in "2001: A Space Odyssey"?',
//       answers: ["SAM", "HAL", "CAL", "PAL"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: 'Which actor played the Joker in "The Dark Knight"?',
//       answers: [
//         "Jack Nicholson",
//         "Joaquin Phoenix",
//         "Heath Ledger",
//         "Jared Leto",
//       ],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the highest-grossing film of all time (not adjusted)?",
//       answers: [
//         "Avatar",
//         "Avengers: Endgame",
//         "Titanic",
//         "Star Wars: The Force Awakens",
//       ],
//       correct: 0,
//       difficulty: "hard",
//     },
//     {
//       question: 'Who directed "Inception"?',
//       answers: [
//         "Christopher Nolan",
//         "Denis Villeneuve",
//         "Ridley Scott",
//         "James Cameron",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: "Which movie won Best Picture at the 2020 Oscars?",
//       answers: ["1917", "Joker", "Parasite", "Once Upon a Time in Hollywood"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question:
//         'In which movie does Tom Hanks say "Life is like a box of chocolates"?',
//       answers: [
//         "Cast Away",
//         "Forrest Gump",
//         "The Green Mile",
//         "Saving Private Ryan",
//       ],
//       correct: 1,
//       difficulty: "easy",
//     },
//   ],
//   Politics: [
//     {
//       question: "How many branches are in the US government?",
//       answers: ["2", "3", "4", "5"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "Who was the first female Prime Minister of the UK?",
//       answers: [
//         "Theresa May",
//         "Margaret Thatcher",
//         "Angela Merkel",
//         "Indira Gandhi",
//       ],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "The United Nations was founded in which year?",
//       answers: ["1942", "1945", "1948", "1950"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "How many members are in the US Senate?",
//       answers: ["50", "100", "435", "538"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "Which country has the oldest constitution still in use?",
//       answers: ["United Kingdom", "France", "United States", "Switzerland"],
//       correct: 2,
//       difficulty: "hard",
//     },
//     {
//       question: "What does NATO stand for?",
//       answers: [
//         "North Atlantic Treaty Organization",
//         "National Alliance Treaty Organization",
//         "North American Trade Organization",
//         "Nordic Atlantic Treaty Org",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: "Who was the longest-serving US President?",
//       answers: [
//         "George Washington",
//         "Theodore Roosevelt",
//         "Franklin D. Roosevelt",
//         "Ronald Reagan",
//       ],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "The European Union flag has how many stars?",
//       answers: ["10", "12", "15", "27"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "Which amendment to the US Constitution abolished slavery?",
//       answers: ["1st", "5th", "13th", "19th"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the capital of Australia?",
//       answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "The G7 consists of how many countries?",
//       answers: ["5", "7", "8", "10"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "Who was the first Secretary-General of the United Nations?",
//       answers: ["Dag Hammarskjöld", "Trygve Lie", "U Thant", "Kurt Waldheim"],
//       correct: 1,
//       difficulty: "hard",
//     },
//   ],
//   Mathematics: [
//     {
//       question: "What is the value of pi (π) to two decimal places?",
//       answers: ["3.12", "3.14", "3.16", "3.18"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is 15% of 200?",
//       answers: ["25", "30", "35", "40"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the square root of 144?",
//       answers: ["10", "11", "12", "13"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the next prime number after 7?",
//       answers: ["9", "10", "11", "13"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the sum of angles in a triangle?",
//       answers: ["90°", "180°", "270°", "360°"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is 2 to the power of 10?",
//       answers: ["512", "1024", "2048", "4096"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the formula for the area of a circle?",
//       answers: ["πr", "πr²", "2πr", "πd"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the derivative of x²?",
//       answers: ["x", "2x", "x²", "2"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "What is a number that can only be divided by 1 and itself?",
//       answers: ["Composite", "Prime", "Even", "Odd"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the Fibonacci sequence's 7th number?",
//       answers: ["8", "13", "21", "34"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "What is 7 factorial (7!)?",
//       answers: ["720", "2520", "5040", "40320"],
//       correct: 2,
//       difficulty: "hard",
//     },
//     {
//       question: "In Roman numerals, what is L?",
//       answers: ["50", "100", "500", "1000"],
//       correct: 0,
//       difficulty: "medium",
//     },
//   ],
//   "Computer Science": [
//     {
//       question: "What does HTML stand for?",
//       answers: [
//         "Hyper Text Markup Language",
//         "High Tech Modern Language",
//         "Home Tool Markup Language",
//         "Hyperlinks and Text Markup Language",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: "Who is known as the father of computers?",
//       answers: ["Bill Gates", "Steve Jobs", "Charles Babbage", "Alan Turing"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What does CPU stand for?",
//       answers: [
//         "Central Processing Unit",
//         "Computer Personal Unit",
//         "Central Program Utility",
//         "Central Processor Utility",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question:
//         'Which programming language is known as the "mother of all languages"?',
//       answers: ["C", "Python", "Java", "Assembly"],
//       correct: 0,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the binary representation of decimal 10?",
//       answers: ["1010", "1100", "1001", "1110"],
//       correct: 0,
//       difficulty: "medium",
//     },
//     {
//       question: "What does SQL stand for?",
//       answers: [
//         "Structured Query Language",
//         "Simple Query Language",
//         "System Query Language",
//         "Standard Query Language",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: "Which company developed Java?",
//       answers: ["Microsoft", "Apple", "Sun Microsystems", "IBM"],
//       correct: 2,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the time complexity of binary search?",
//       answers: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "What does API stand for?",
//       answers: [
//         "Application Programming Interface",
//         "Advanced Programming Interface",
//         "Application Process Integration",
//         "Automated Programming Interface",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//     {
//       question: "Which data structure uses LIFO?",
//       answers: ["Queue", "Stack", "Array", "Tree"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What year was Python first released?",
//       answers: ["1989", "1991", "1995", "2000"],
//       correct: 1,
//       difficulty: "hard",
//     },
//     {
//       question: "What does RAM stand for?",
//       answers: [
//         "Random Access Memory",
//         "Read Access Memory",
//         "Rapid Access Memory",
//         "Remote Access Memory",
//       ],
//       correct: 0,
//       difficulty: "easy",
//     },
//   ],
//   "General Knowledge": [
//     {
//       question: "What is the largest ocean on Earth?",
//       answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
//       correct: 3,
//       difficulty: "easy",
//     },
//     {
//       question: "How many continents are there?",
//       answers: ["5", "6", "7", "8"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the capital of France?",
//       answers: ["London", "Berlin", "Paris", "Rome"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the tallest mountain in the world?",
//       answers: ["K2", "Kilimanjaro", "Mount Everest", "Denali"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "Which planet is closest to the Sun?",
//       answers: ["Venus", "Mercury", "Mars", "Earth"],
//       correct: 1,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the largest country by area?",
//       answers: ["Canada", "China", "United States", "Russia"],
//       correct: 3,
//       difficulty: "easy",
//     },
//     {
//       question: "How many days are in a leap year?",
//       answers: ["364", "365", "366", "367"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "What is the smallest country in the world?",
//       answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "Which river is the longest in the world?",
//       answers: ["Amazon", "Nile", "Yangtze", "Mississippi"],
//       correct: 1,
//       difficulty: "medium",
//     },
//     {
//       question: "What is the currency of Japan?",
//       answers: ["Yuan", "Won", "Yen", "Ringgit"],
//       correct: 2,
//       difficulty: "easy",
//     },
//     {
//       question: "How many time zones does Russia have?",
//       answers: ["7", "9", "11", "13"],
//       correct: 2,
//       difficulty: "hard",
//     },
//     {
//       question: "Which country has the most islands?",
//       answers: ["Indonesia", "Philippines", "Sweden", "Canada"],
//       correct: 2,
//       difficulty: "hard",
//     },
//   ],
// };

// // ==================== STATE MANAGEMENT ====================

// class QuizState {
//   constructor() {
//     this.currentCategory = null;
//     this.currentDifficulty = "medium";
//     this.questions = [];
//     this.currentQuestionIndex = 0;
//     this.score = 0;
//     this.userAnswers = [];
//     this.timer = null;
//     this.timeLeft = 20;
//     this.isPaused = false;
//     this.preferences = this.loadPreferences();
//   }

//   loadPreferences() {
//     const saved = localStorage.getItem("quizPreferences");
//     return saved
//       ? JSON.parse(saved)
//       : {
//           theme: "light",
//           soundEnabled: true,
//           lastCategory: null,
//           lastDifficulty: "medium",
//         };
//   }

//   savePreferences() {
//     localStorage.setItem("quizPreferences", JSON.stringify(this.preferences));
//   }

//   reset() {
//     this.questions = [];
//     this.currentQuestionIndex = 0;
//     this.score = 0;
//     this.userAnswers = [];
//     this.timeLeft = DIFFICULTY_CONFIG[this.currentDifficulty].time;
//     this.isPaused = false;
//     if (this.timer) {
//       clearInterval(this.timer);
//       this.timer = null;
//     }
//   }
// }

// const state = new QuizState();

// // ==================== STORAGE MANAGER ====================

// class StorageManager {
//   static saveHighScore(category, difficulty, score) {
//     const key = `highScore_${category}_${difficulty}`;
//     const currentHigh = localStorage.getItem(key);

//     if (!currentHigh || score > parseInt(currentHigh)) {
//       localStorage.setItem(key, score.toString());
//       return true;
//     }
//     return false;
//   }

//   static getHighScore(category, difficulty) {
//     const key = `highScore_${category}_${difficulty}`;
//     return parseInt(localStorage.getItem(key)) || 0;
//   }

//   static getAllHighScores(category) {
//     return {
//       easy: this.getHighScore(category, "easy"),
//       medium: this.getHighScore(category, "medium"),
//       hard: this.getHighScore(category, "hard"),
//     };
//   }
// }

// // ==================== DATA FETCHER ====================

// class QuizDataFetcher {
//   static async fetchQuestions(category, difficulty, count = 10) {
//     // Simulate API delay
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         const categoryQuestions = QUIZ_DATABASE[category] || [];

//         // Filter by difficulty or get all if not enough
//         let filtered = categoryQuestions.filter(
//           (q) => q.difficulty === difficulty
//         );

//         if (filtered.length < count) {
//           filtered = categoryQuestions;
//         }

//         // Shuffle and select
//         const shuffled = this.shuffleArray([...filtered]);
//         const selected = shuffled.slice(0, Math.min(count, shuffled.length));

//         // Shuffle answers for each question
//         const questionsWithShuffledAnswers = selected.map((q) => {
//           const correctAnswer = q.answers[q.correct];
//           const shuffledAnswers = this.shuffleArray([...q.answers]);
//           const newCorrectIndex = shuffledAnswers.indexOf(correctAnswer);

//           return {
//             ...q,
//             answers: shuffledAnswers,
//             correct: newCorrectIndex,
//           };
//         });

//         resolve(questionsWithShuffledAnswers);
//       }, 800);
//     });
//   }

//   static shuffleArray(array) {
//     const shuffled = [...array];
//     for (let i = shuffled.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//     }
//     return shuffled;
//   }
// }

// // ==================== UI MANAGER ====================

// class UIManager {
//   static showScreen(screenId) {
//     document.querySelectorAll(".screen").forEach((screen) => {
//       screen.classList.remove("active");
//     });
//     document.getElementById(screenId).classList.add("active");
//   }

//   static renderCategories() {
//     const grid = document.getElementById("categoryGrid");
//     grid.innerHTML = CATEGORIES.map(
//       (category) => `
//                     <button class="category-btn" data-category="${category}">
//                         ${this.getCategoryIcon(category)} ${category}
//                     </button>
//                 `
//     ).join("");

//     // Add event listeners
//     grid.querySelectorAll(".category-btn").forEach((btn) => {
//       btn.addEventListener("click", (e) => {
//         const category = e.currentTarget.dataset.category;
//         QuizController.selectCategory(category);
//       });
//     });
//   }

//   static getCategoryIcon(category) {
//     const icons = {
//       History: "📚",
//       Science: "🔬",
//       Arts: "🎨",
//       Music: "🎵",
//       Movies: "🎬",
//       Politics: "🏛️",
//       Mathematics: "🔢",
//       "Computer Science": "💻",
//       "General Knowledge": "🌍",
//     };
//     return icons[category] || "📖";
//   }

//   static renderQuestion(question, index, total) {
//     document.getElementById("questionCounter").textContent = `Question ${
//       index + 1
//     } of ${total}`;
//     document.getElementById("questionText").textContent = question.question;

//     const answersGrid = document.getElementById("answersGrid");
//     answersGrid.innerHTML = question.answers
//       .map(
//         (answer, i) => `
//                     <button class="answer-btn" data-index="${i}">
//                         ${String.fromCharCode(65 + i)}. ${answer}
//                     </button>
//                 `
//       )
//       .join("");

//     // Add event listeners
//     answersGrid.querySelectorAll(".answer-btn").forEach((btn) => {
//       btn.addEventListener("click", (e) => {
//         const answerIndex = parseInt(e.currentTarget.dataset.index);
//         QuizController.selectAnswer(answerIndex);
//       });
//     });

//     // Update progress
//     const progress = ((index + 1) / total) * 100;
//     document.getElementById("progressFill").style.width = `${progress}%`;
//   }

//   static updateTimer(timeLeft, totalTime) {
//     document.getElementById("timeLeft").textContent = timeLeft;
//     const circle = document.getElementById("timerCircle");

//     if (timeLeft <= 5) {
//       circle.classList.add("warning");
//     } else {
//       circle.classList.remove("warning");
//     }
//   }

//   static showAnswerFeedback(selectedIndex, correctIndex, callback) {
//     const buttons = document.querySelectorAll(".answer-btn");

//     buttons.forEach((btn, index) => {
//       btn.disabled = true;

//       if (index === correctIndex) {
//         btn.classList.add("correct");
//       } else if (index === selectedIndex && selectedIndex !== correctIndex) {
//         btn.classList.add("incorrect");
//       }
//     });

//     // Wait before next question
//     setTimeout(callback, 2000);
//   }

//   static renderResults(score, total, userAnswers, questions) {
//     document.getElementById("finalScore").textContent = score;
//     document.getElementById("correctCount").textContent = score;
//     document.getElementById("incorrectCount").textContent = total - score;
//     document.getElementById("accuracyPercent").textContent = `${Math.round(
//       (score / total) * 100
//     )}%`;

//     // Show high scores
//     const highScores = StorageManager.getAllHighScores(state.currentCategory);
//     const highScoresSection = document.getElementById("highScoresSection");

//     const isNewHigh = StorageManager.saveHighScore(
//       state.currentCategory,
//       state.currentDifficulty,
//       score
//     );

//     highScoresSection.innerHTML = `
//                     <h3>High Scores - ${state.currentCategory}</h3>
//                     ${
//                       isNewHigh
//                         ? '<p style="color: var(--secondary); font-weight: 600;">🎉 New High Score!</p>'
//                         : ""
//                     }
//                     <div class="high-score-item">
//                         <span>🟢 Easy</span>
//                         <strong>${highScores.easy}/10</strong>
//                     </div>
//                     <div class="high-score-item">
//                         <span>🟡 Medium</span>
//                         <strong>${highScores.medium}/10</strong>
//                     </div>
//                     <div class="high-score-item">
//                         <span>🔴 Hard</span>
//                         <strong>${highScores.hard}/10</strong>
//                     </div>
//                 `;

//     this.showScreen("resultsScreen");
//   }

//   static showReviewAnswers(userAnswers, questions) {
//     const reviewHTML = `
//                     <div style="max-height: 400px; overflow-y: auto; margin-top: 20px;">
//                         ${questions
//                           .map(
//                             (q, i) => `
//                             <div style="margin-bottom: 20px; padding: 15px; background: var(--bg-light); border-radius: 10px;">
//                                 <p style="font-weight: 600; margin-bottom: 10px;">Q${
//                                   i + 1
//                                 }: ${q.question}</p>
//                                 <p style="color: ${
//                                   userAnswers[i].correct
//                                     ? "var(--secondary)"
//                                     : "var(--danger)"
//                                 };">
//                                     Your answer: ${
//                                       q.answers[userAnswers[i].selected]
//                                     }
//                                     ${userAnswers[i].correct ? "✓" : "✗"}
//                                 </p>
//                                 ${
//                                   !userAnswers[i].correct
//                                     ? `<p style="color: var(--secondary);">Correct: ${
//                                         q.answers[q.correct]
//                                       }</p>`
//                                     : ""
//                                 }
//                             </div>
//                         `
//                           )
//                           .join("")}
//                     </div>
//                 `;

//     // Create modal or insert into results
//     alert("Review feature: Check console for detailed review");
//     console.table(
//       questions.map((q, i) => ({
//         Question: q.question,
//         "Your Answer": q.answers[userAnswers[i].selected],
//         "Correct Answer": q.answers[q.correct],
//         Result: userAnswers[i].correct ? "✓" : "✗",
//       }))
//     );
//   }
// }

// // ==================== QUIZ CONTROLLER ====================

// class QuizController {
//   static selectCategory(category) {
//     state.currentCategory = category;
//     state.preferences.lastCategory = category;
//     state.savePreferences();

//     document.getElementById("selectedCategory").textContent = category;
//     UIManager.showScreen("difficultyScreen");
//   }

//   static selectDifficulty(difficulty) {
//     state.currentDifficulty = difficulty;
//     state.preferences.lastDifficulty = difficulty;
//     state.savePreferences();

//     // Update UI
//     document.querySelectorAll(".difficulty-btn").forEach((btn) => {
//       btn.classList.remove("selected");
//       if (btn.dataset.difficulty === difficulty) {
//         btn.classList.add("selected");
//       }
//     });
//   }

//   static async startQuiz() {
//     state.reset();
//     UIManager.showScreen("loadingScreen");

//     try {
//       state.questions = await QuizDataFetcher.fetchQuestions(
//         state.currentCategory,
//         state.currentDifficulty,
//         10
//       );

//       if (state.questions.length === 0) {
//         alert("No questions available for this category");
//         UIManager.showScreen("homeScreen");
//         return;
//       }

//       state.timeLeft = DIFFICULTY_CONFIG[state.currentDifficulty].time;
//       UIManager.showScreen("quizScreen");
//       this.showQuestion();
//       this.startTimer();
//     } catch (error) {
//       console.error("Error loading questions:", error);
//       alert("Failed to load questions. Please try again.");
//       UIManager.showScreen("homeScreen");
//     }
//   }

//   static showQuestion() {
//     if (state.currentQuestionIndex >= state.questions.length) {
//       this.endQuiz();
//       return;
//     }

//     const question = state.questions[state.currentQuestionIndex];
//     UIManager.renderQuestion(
//       question,
//       state.currentQuestionIndex,
//       state.questions.length
//     );
//     state.timeLeft = DIFFICULTY_CONFIG[state.currentDifficulty].time;
//     UIManager.updateTimer(
//       state.timeLeft,
//       DIFFICULTY_CONFIG[state.currentDifficulty].time
//     );
//   }

//   static startTimer() {
//     if (state.timer) {
//       clearInterval(state.timer);
//     }

//     state.timer = setInterval(() => {
//       if (state.isPaused) return;

//       state.timeLeft--;
//       UIManager.updateTimer(
//         state.timeLeft,
//         DIFFICULTY_CONFIG[state.currentDifficulty].time
//       );

//       if (state.timeLeft <= 0) {
//         clearInterval(state.timer);
//         this.selectAnswer(null); // Time's up
//       }
//     }, 1000);
//   }

//   static selectAnswer(answerIndex) {
//     clearInterval(state.timer);

//     const question = state.questions[state.currentQuestionIndex];
//     const correct = answerIndex === question.correct;

//     if (correct) {
//       state.score++;
//     }

//     state.userAnswers.push({
//       questionIndex: state.currentQuestionIndex,
//       selected: answerIndex,
//       correct: correct,
//       timeLeft: state.timeLeft,
//     });

//     if (answerIndex !== null) {
//       UIManager.showAnswerFeedback(answerIndex, question.correct, () => {
//         this.nextQuestion();
//       });
//     } else {
//       // Time's up - show correct answer
//       UIManager.showAnswerFeedback(-1, question.correct, () => {
//         this.nextQuestion();
//       });
//     }
//   }

//   static nextQuestion() {
//     state.currentQuestionIndex++;
//     this.showQuestion();
//     if (state.currentQuestionIndex < state.questions.length) {
//       this.startTimer();
//     }
//   }

//   static togglePause() {
//     state.isPaused = !state.isPaused;
//     const btn = document.getElementById("pauseQuiz");
//     btn.textContent = state.isPaused ? "▶ Resume" : "⏸ Pause";
//   }

//   static endQuiz() {
//     clearInterval(state.timer);
//     UIManager.renderResults(
//       state.score,
//       state.questions.length,
//       state.userAnswers,
//       state.questions
//     );
//   }

//   static reviewAnswers() {
//     UIManager.showReviewAnswers(state.userAnswers, state.questions);
//   }
// }

// // ==================== THEME MANAGER ====================

// class ThemeManager {
//   static toggle() {
//     const isDark = document.body.classList.toggle("dark-mode");
//     state.preferences.theme = isDark ? "dark" : "light";
//     state.savePreferences();

//     document.getElementById("themeToggle").textContent = isDark ? "☀️" : "🌙";
//   }

//   static apply() {
//     if (state.preferences.theme === "dark") {
//       document.body.classList.add("dark-mode");
//       document.getElementById("themeToggle").textContent = "☀️";
//     }
//   }
// }

// // ==================== SOUND MANAGER ====================

// class SoundManager {
//   static toggle() {
//     state.preferences.soundEnabled = !state.preferences.soundEnabled;
//     state.savePreferences();

//     document.getElementById("soundToggle").textContent = state.preferences
//       .soundEnabled
//       ? "🔊"
//       : "🔇";
//   }

//   static play(type) {
//     if (!state.preferences.soundEnabled) return;

//     // Simple beep sounds using Web Audio API
//     const audioContext = new (window.AudioContext ||
//       window.webkitAudioContext)();
//     const oscillator = audioContext.createOscillator();
//     const gainNode = audioContext.createGain();

//     oscillator.connect(gainNode);
//     gainNode.connect(audioContext.destination);

//     const frequencies = {
//       correct: 800,
//       incorrect: 200,
//       tick: 400,
//     };

//     oscillator.frequency.value = frequencies[type] || 400;
//     oscillator.type = "sine";

//     gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
//     gainNode.gain.exponentialRampToValueAtTime(
//       0.01,
//       audioContext.currentTime + 0.1
//     );

//     oscillator.start(audioContext.currentTime);
//     oscillator.stop(audioContext.currentTime + 0.1);
//   }
// }

// // ==================== EVENT LISTENERS ====================

// document.addEventListener("DOMContentLoaded", () => {
//   // Initialize
//   ThemeManager.apply();
//   UIManager.renderCategories();

//   // Theme toggle
//   document.getElementById("themeToggle").addEventListener("click", () => {
//     ThemeManager.toggle();
//   });

//   // Sound toggle
//   document.getElementById("soundToggle").addEventListener("click", () => {
//     SoundManager.toggle();
//   });

//   // Difficulty selection
//   document.querySelectorAll(".difficulty-btn").forEach((btn) => {
//     btn.addEventListener("click", (e) => {
//       const difficulty = e.currentTarget.dataset.difficulty;
//       QuizController.selectDifficulty(difficulty);
//     });
//   });

//   // Navigation buttons
//   document.getElementById("backToCategories").addEventListener("click", () => {
//     UIManager.showScreen("homeScreen");
//   });

//   document.getElementById("startQuiz").addEventListener("click", () => {
//     QuizController.startQuiz();
//   });

//   document.getElementById("pauseQuiz").addEventListener("click", () => {
//     QuizController.togglePause();
//   });

//   document.getElementById("reviewAnswers").addEventListener("click", () => {
//     QuizController.reviewAnswers();
//   });

//   document.getElementById("playAgain").addEventListener("click", () => {
//     UIManager.showScreen("difficultyScreen");
//   });

//   document.getElementById("backHome").addEventListener("click", () => {
//     UIManager.showScreen("homeScreen");
//   });

//   // Keyboard support
//   document.addEventListener("keydown", (e) => {
//     const activeScreen = document.querySelector(".screen.active");

//     if (activeScreen.id === "quizScreen" && !state.isPaused) {
//       const key = e.key.toUpperCase();
//       if (["A", "B", "C", "D"].includes(key)) {
//         const index = key.charCodeAt(0) - 65;
//         const buttons = document.querySelectorAll(".answer-btn");
//         if (buttons[index] && !buttons[index].disabled) {
//           buttons[index].click();
//         }
//       }
//     }

//     // Space or Enter to pause
//     if (e.key === " " || e.key === "Enter") {
//       if (activeScreen.id === "quizScreen") {
//         e.preventDefault();
//         document.getElementById("pauseQuiz").click();
//       }
//     }
//   });

//   // Load last played settings if available
//   if (state.preferences.lastCategory && state.preferences.lastDifficulty) {
//     state.currentDifficulty = state.preferences.lastDifficulty;
//   }
// });
