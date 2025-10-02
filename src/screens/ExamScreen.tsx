import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Question, ExamResult, Answer } from '../types';
import { sampleExams } from '../data/sampleExams';

type ExamScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Exam'>;
type ExamScreenRouteProp = RouteProp<RootStackParamList, 'Exam'>;

interface Props {
  navigation: ExamScreenNavigationProp;
  route: ExamScreenRouteProp;
}

export default function ExamScreen({ navigation, route }: Props) {
  const { examId, randomExam } = route.params;
  const exam = randomExam || sampleExams.find(e => e.id === examId);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [timeLeft, setTimeLeft] = useState(exam?.timeLimit ? exam.timeLimit * 60 : 0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!exam) {
      Alert.alert('Error', 'Exam not found');
      navigation.goBack();
      return;
    }

    setTimeLeft(exam.timeLimit * 60);
  }, [exam, navigation]);

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmitExam();
    }
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionIndex: number) => {
    // Check if this is a "Choose two" question
    if (Array.isArray(currentQuestion.correctAnswer)) {
      // For "Choose two" questions, toggle selection
      const currentSelections = selectedAnswer as number[] || [];
      if (currentSelections.includes(optionIndex)) {
        setSelectedAnswer(currentSelections.filter(i => i !== optionIndex));
      } else if (currentSelections.length < 2) {
        setSelectedAnswer([...currentSelections, optionIndex]);
      }
    } else {
      // For single answer questions
      setSelectedAnswer(optionIndex);
    }
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null && exam) {
      const currentQuestion = exam.questions[currentQuestionIndex];
      
      // Check if this is a "Choose two" question
      let isCorrect = false;
      if (Array.isArray(currentQuestion.correctAnswer)) {
        // For "Choose two" questions, check if all correct answers are selected
        const selectedArray = selectedAnswer as number[];
        isCorrect = selectedArray.length === currentQuestion.correctAnswer.length &&
                   currentQuestion.correctAnswer.every(correct => selectedArray.includes(correct));
      } else {
        // For single answer questions
        isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      }
      
      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        selectedOption: selectedAnswer,
        isCorrect: isCorrect,
        timeSpent: 0, // You can implement individual question timing
      };

      setAnswers([...answers, newAnswer]);
      
      if (currentQuestionIndex < exam.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
      } else {
        handleSubmitExam();
      }
    }
  };

  const handleSubmitExam = () => {
    if (!exam) return;

    let finalAnswers = answers;
    if (selectedAnswer !== null) {
      const currentQuestion = exam.questions[currentQuestionIndex];
      let isCorrect = false;
      
      if (Array.isArray(currentQuestion.correctAnswer)) {
        // For "Choose two" questions
        const selectedArray = selectedAnswer as number[];
        isCorrect = selectedArray.length === currentQuestion.correctAnswer.length &&
                   currentQuestion.correctAnswer.every(correct => selectedArray.includes(correct));
      } else {
        // For single answer questions
        isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      }
      
      finalAnswers = [...answers, {
        questionId: currentQuestion.id,
        selectedOption: selectedAnswer,
        isCorrect: isCorrect,
        timeSpent: 0,
      }];
    }

    const correctAnswers = finalAnswers.filter(answer => answer.isCorrect).length;
    const score = Math.round((correctAnswers / exam.questions.length) * 100);
    const timeSpent = (exam.timeLimit * 60) - timeLeft;

    const result: ExamResult = {
      examId: exam.id,
      score,
      totalQuestions: exam.questions.length,
      correctAnswers,
      wrongAnswers: exam.questions.length - correctAnswers,
      timeSpent,
      completedAt: new Date(),
      answers: finalAnswers,
    };

    setIsSubmitted(true);
    navigation.navigate('Results', { result });
  };

  if (!exam) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentQuestionIndex + 1} / {exam.questions.length}
          </Text>
        </View>
        
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
        bounces={true}
        nestedScrollEnabled={true}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
          {Array.isArray(currentQuestion.correctAnswer) && (
            <Text style={styles.chooseTwoText}>
              Select 2 options: {(selectedAnswer as number[] || []).length}/2
            </Text>
          )}
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = Array.isArray(currentQuestion.correctAnswer) 
              ? (selectedAnswer as number[] || []).includes(index)
              : selectedAnswer === index;
              
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  isSelected && styles.selectedOption,
                ]}
                onPress={() => handleAnswerSelect(index)}
              >
                <Text style={[
                  styles.optionText,
                  isSelected && styles.selectedOptionText,
                ]}>
                  {String.fromCharCode(65 + index)}. {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          {currentQuestionIndex > 0 && (
            <TouchableOpacity
              style={styles.previousButton}
              onPress={() => {
                setCurrentQuestionIndex(currentQuestionIndex - 1);
                setSelectedAnswer(null);
              }}
            >
              <Text style={styles.previousButtonText}>Previous</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={[
              styles.nextButton,
              selectedAnswer === null && styles.disabledButton,
            ]}
            onPress={handleNextQuestion}
            disabled={selectedAnswer === null}
          >
            <Text style={styles.nextButtonText}>
              {currentQuestionIndex === exam.questions.length - 1 ? 'Testi Bitir' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={styles.finishButton}
          onPress={() => {
            Alert.alert(
              'Testi Bitir',
              'Sınavı şimdi bitirmek istediğinizden emin misiniz?',
              [
                { text: 'İptal', style: 'cancel' },
                { text: 'Evet, Bitir', onPress: handleSubmitExam }
              ]
            );
          }}
        >
          <Text style={styles.finishButtonText}>Testi Bitir</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120, // Extra padding for footer
    flexGrow: 1,
    minHeight: '100%',
  },
  questionContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  questionText: {
    fontSize: 18,
    color: '#1e293b',
    lineHeight: 28,
    fontWeight: '500',
  },
  chooseTwoText: {
    fontSize: 14,
    color: '#007aff',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  selectedOption: {
    borderColor: '#6366f1',
    backgroundColor: '#f0f4ff',
  },
  optionText: {
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
  },
  selectedOptionText: {
    color: '#6366f1',
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  previousButton: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  previousButtonText: {
    color: '#64748b',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
  },
  disabledButton: {
    backgroundColor: '#cbd5e1',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  finishButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  finishButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});
