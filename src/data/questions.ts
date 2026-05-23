import type { Question } from '../models/Question';
import type { Difficulty } from '../models/Settings';

export const QUESTIONS: Question[] = [
  {
    id: 'easy-1',
    difficulty: 'easy',
    prompt: 'What color do you get when you mix blue and yellow?',
    options: ['Green', 'Orange', 'Purple', 'Red'],
    correctIndex: 0,
  },
  {
    id: 'easy-2',
    difficulty: 'easy',
    prompt: 'Which planet is known as the Red Planet?',
    options: ['Earth', 'Venus', 'Mars', 'Jupiter'],
    correctIndex: 2,
  },
  {
    id: 'easy-3',
    difficulty: 'easy',
    prompt: 'How many minutes are in one hour?',
    options: ['30', '45', '60', '90'],
    correctIndex: 2,
  },
  {
    id: 'easy-4',
    difficulty: 'easy',
    prompt: 'Which animal is famous for saying "meow"?',
    options: ['Dog', 'Cat', 'Cow', 'Horse'],
    correctIndex: 1,
  },
  {
    id: 'easy-5',
    difficulty: 'easy',
    prompt: 'What is the capital of France?',
    options: ['Paris', 'Rome', 'Berlin', 'Lisbon'],
    correctIndex: 0,
  },
  {
    id: 'easy-6',
    difficulty: 'easy',
    prompt: 'Which season comes after spring?',
    options: ['Winter', 'Autumn', 'Summer', 'Rainy'],
    correctIndex: 2,
  },
  {
    id: 'easy-7',
    difficulty: 'easy',
    prompt: 'How many sides does a triangle have?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
  },
  {
    id: 'easy-8',
    difficulty: 'easy',
    prompt: 'Which device is used to call someone?',
    options: ['Phone', 'Lamp', 'Chair', 'Spoon'],
    correctIndex: 0,
  },
  {
    id: 'easy-9',
    difficulty: 'easy',
    prompt: 'What do bees make?',
    options: ['Milk', 'Honey', 'Bread', 'Paper'],
    correctIndex: 1,
  },
  {
    id: 'easy-10',
    difficulty: 'easy',
    prompt: 'Which number comes after 9?',
    options: ['8', '10', '11', '12'],
    correctIndex: 1,
  },
  {
    id: 'medium-1',
    difficulty: 'medium',
    prompt: 'Which gas do plants absorb from the atmosphere?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
    correctIndex: 1,
  },
  {
    id: 'medium-2',
    difficulty: 'medium',
    prompt: 'Who wrote "Romeo and Juliet"?',
    options: ['Charles Dickens', 'Miguel de Cervantes', 'William Shakespeare', 'Jane Austen'],
    correctIndex: 2,
  },
  {
    id: 'medium-3',
    difficulty: 'medium',
    prompt: 'What is the largest ocean on Earth?',
    options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
    correctIndex: 3,
  },
  {
    id: 'medium-4',
    difficulty: 'medium',
    prompt: 'Which language is primarily used to style web pages?',
    options: ['HTML', 'CSS', 'SQL', 'Python'],
    correctIndex: 1,
  },
  {
    id: 'medium-5',
    difficulty: 'medium',
    prompt: 'How many continents are there?',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
  },
  {
    id: 'medium-6',
    difficulty: 'medium',
    prompt: 'Which organ pumps blood through the body?',
    options: ['Lungs', 'Liver', 'Heart', 'Brain'],
    correctIndex: 2,
  },
  {
    id: 'medium-7',
    difficulty: 'medium',
    prompt: 'Which country gifted the Statue of Liberty to the United States?',
    options: ['France', 'Spain', 'Canada', 'Italy'],
    correctIndex: 0,
  },
  {
    id: 'medium-8',
    difficulty: 'medium',
    prompt: 'What does CPU stand for?',
    options: ['Central Process Unit', 'Central Processing Unit', 'Computer Power Unit', 'Core Processing Utility'],
    correctIndex: 1,
  },
  {
    id: 'medium-9',
    difficulty: 'medium',
    prompt: 'Which instrument has 88 keys?',
    options: ['Violin', 'Trumpet', 'Piano', 'Drums'],
    correctIndex: 2,
  },
  {
    id: 'medium-10',
    difficulty: 'medium',
    prompt: 'Which desert is the largest hot desert in the world?',
    options: ['Gobi', 'Kalahari', 'Sahara', 'Atacama'],
    correctIndex: 2,
  },
  {
    id: 'hard-1',
    difficulty: 'hard',
    prompt: 'What is the value of Pi rounded to four decimal places?',
    options: ['3.1415', '3.1416', '3.1425', '3.1406'],
    correctIndex: 1,
  },
  {
    id: 'hard-2',
    difficulty: 'hard',
    prompt: 'Which scientist proposed the three laws of motion?',
    options: ['Albert Einstein', 'Galileo Galilei', 'Isaac Newton', 'Nikola Tesla'],
    correctIndex: 2,
  },
  {
    id: 'hard-3',
    difficulty: 'hard',
    prompt: 'Which data structure uses FIFO ordering?',
    options: ['Stack', 'Queue', 'Tree', 'Graph'],
    correctIndex: 1,
  },
  {
    id: 'hard-4',
    difficulty: 'hard',
    prompt: 'In which year did the first human land on the Moon?',
    options: ['1965', '1969', '1972', '1975'],
    correctIndex: 1,
  },
  {
    id: 'hard-5',
    difficulty: 'hard',
    prompt: 'What is the chemical symbol for sodium?',
    options: ['So', 'Sd', 'Na', 'Sm'],
    correctIndex: 2,
  },
  {
    id: 'hard-6',
    difficulty: 'hard',
    prompt: 'Which layer of the Earth lies directly below the crust?',
    options: ['Inner core', 'Outer core', 'Mantle', 'Lithosphere'],
    correctIndex: 2,
  },
  {
    id: 'hard-7',
    difficulty: 'hard',
    prompt: 'Which sorting algorithm has an average complexity of O(n log n)?',
    options: ['Bubble sort', 'Merge sort', 'Selection sort', 'Insertion sort'],
    correctIndex: 1,
  },
  {
    id: 'hard-8',
    difficulty: 'hard',
    prompt: 'What is the smallest prime number greater than 20?',
    options: ['21', '22', '23', '25'],
    correctIndex: 2,
  },
  {
    id: 'hard-9',
    difficulty: 'hard',
    prompt: 'Which blood type is known as the universal donor?',
    options: ['AB+', 'O-', 'A+', 'B-'],
    correctIndex: 1,
  },
  {
    id: 'hard-10',
    difficulty: 'hard',
    prompt: 'Which protocol is commonly used to securely browse websites?',
    options: ['FTP', 'HTTP', 'SMTP', 'HTTPS'],
    correctIndex: 3,
  },
];

export function buildQuizQuestions(
  difficulty: Difficulty,
  questionCount: number
) {
  const filteredQuestions = QUESTIONS.filter(
    (question) =>
      question.difficulty === difficulty
  );

  return [...filteredQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, questionCount);
}
