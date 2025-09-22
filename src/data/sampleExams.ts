import { Exam } from '../types';

export const sampleExams: Exam[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Test your knowledge of basic JavaScript concepts',
    timeLimit: 30,
    passingScore: 70,
    category: 'Programming',
    createdAt: new Date(),
    questions: [
      {
        id: '1-1',
        question: 'What is the correct way to declare a variable in JavaScript?',
        options: [
          'var myVar = 5;',
          'variable myVar = 5;',
          'v myVar = 5;',
          'declare myVar = 5;'
        ],
        correctAnswer: 0,
        explanation: 'The correct way to declare a variable in JavaScript is using var, let, or const keywords.',
        category: 'Variables',
        difficulty: 'easy'
      },
      {
        id: '1-2',
        question: 'Which method is used to add an element to the end of an array?',
        options: [
          'push()',
          'pop()',
          'shift()',
          'unshift()'
        ],
        correctAnswer: 0,
        explanation: 'The push() method adds one or more elements to the end of an array.',
        category: 'Arrays',
        difficulty: 'easy'
      },
      {
        id: '1-3',
        question: 'What will be the output of: console.log(typeof null);',
        options: [
          'null',
          'undefined',
          'object',
          'string'
        ],
        correctAnswer: 2,
        explanation: 'In JavaScript, typeof null returns "object" due to a historical bug.',
        category: 'Data Types',
        difficulty: 'medium'
      },
      {
        id: '1-4',
        question: 'Which operator is used for strict equality in JavaScript?',
        options: [
          '==',
          '===',
          '=',
          '!='
        ],
        correctAnswer: 1,
        explanation: 'The === operator checks for strict equality (value and type).',
        category: 'Operators',
        difficulty: 'easy'
      },
      {
        id: '1-5',
        question: 'What is a closure in JavaScript?',
        options: [
          'A function that has access to variables in its outer scope',
          'A way to close a function',
          'A method to end a loop',
          'A type of variable'
        ],
        correctAnswer: 0,
        explanation: 'A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function returns.',
        category: 'Functions',
        difficulty: 'hard'
      }
    ]
  },
  {
    id: '2',
    title: 'React Native Basics',
    description: 'Test your React Native knowledge',
    timeLimit: 45,
    passingScore: 75,
    category: 'Mobile Development',
    createdAt: new Date(),
    questions: [
      {
        id: '2-1',
        question: 'What is the main difference between React and React Native?',
        options: [
          'React Native uses native components instead of HTML elements',
          'React Native is faster than React',
          'React Native only works on Android',
          'There is no difference'
        ],
        correctAnswer: 0,
        explanation: 'React Native uses native components (View, Text, etc.) instead of HTML elements (div, p, etc.).',
        category: 'Fundamentals',
        difficulty: 'easy'
      },
      {
        id: '2-2',
        question: 'Which component is used to create a scrollable view in React Native?',
        options: [
          'ScrollView',
          'ListView',
          'GridView',
          'TableView'
        ],
        correctAnswer: 0,
        explanation: 'ScrollView is the component used to create scrollable content in React Native.',
        category: 'Components',
        difficulty: 'easy'
      },
      {
        id: '2-3',
        question: 'What is the purpose of the StyleSheet API in React Native?',
        options: [
          'To create CSS files',
          'To optimize and validate styles',
          'To import external styles',
          'To debug styles'
        ],
        correctAnswer: 1,
        explanation: 'StyleSheet.create() optimizes and validates styles, and provides better performance.',
        category: 'Styling',
        difficulty: 'medium'
      }
    ]
  }
];
