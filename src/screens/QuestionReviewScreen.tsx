import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Question } from '../types';
import { sampleExams } from '../data/sampleExams';

type QuestionReviewScreenNavigationProp = StackNavigationProp<RootStackParamList, 'QuestionReview'>;
type QuestionReviewScreenRouteProp = RouteProp<RootStackParamList, 'QuestionReview'>;

interface Props {
  navigation: QuestionReviewScreenNavigationProp;
  route: QuestionReviewScreenRouteProp;
}

export default function QuestionReviewScreen({ navigation, route }: Props) {
  const { examId } = route.params;
  const exam = sampleExams.find(e => e.id === examId);
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(new Set());

  if (!exam) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Exam not found</Text>
      </SafeAreaView>
    );
  }

  const toggleQuestionSelection = (questionId: string) => {
    const newSelected = new Set(selectedQuestions);
    if (newSelected.has(questionId)) {
      newSelected.delete(questionId);
    } else {
      newSelected.add(questionId);
    }
    setSelectedQuestions(newSelected);
  };

  const startRandomTest = () => {
    if (exam.questions.length < 65) {
      Alert.alert('Not Enough Questions', 'This exam needs at least 65 questions to create a random test.');
      return;
    }

    // Rastgele 65 soru seç
    const shuffled = [...exam.questions].sort(() => 0.5 - Math.random());
    const randomQuestions = shuffled.slice(0, 65);
    
    // Yeni exam objesi oluştur
    const randomExam = {
      ...exam,
      id: `${exam.id}-random-${Date.now()}`,
      title: `${exam.title} - Random Test`,
      questions: randomQuestions,
    };

    navigation.navigate('Exam', { examId: randomExam.id, randomExam });
  };

  const startSelectedTest = () => {
    if (selectedQuestions.size === 0) {
      Alert.alert('No Questions Selected', 'Please select at least one question to start the test.');
      return;
    }

    const selectedQuestionsList = exam.questions.filter(q => selectedQuestions.has(q.id));
    
    const selectedExam = {
      ...exam,
      id: `${exam.id}-selected-${Date.now()}`,
      title: `${exam.title} - Selected Questions`,
      questions: selectedQuestionsList,
    };

    navigation.navigate('Exam', { examId: selectedExam.id, randomExam: selectedExam });
  };

  const renderQuestion = ({ item, index }: { item: Question; index: number }) => {
    const isSelected = selectedQuestions.has(item.id);
    
    return (
      <TouchableOpacity
        style={[styles.questionCard, isSelected && styles.selectedQuestionCard]}
        onPress={() => toggleQuestionSelection(item.id)}
      >
        <View style={styles.questionHeader}>
          <Text style={styles.questionNumber}>Q{index + 1}</Text>
          <View style={styles.questionMeta}>
            <Text style={styles.category}>{item.category || 'General'}</Text>
            <Text style={styles.difficulty}>{item.difficulty || 'medium'}</Text>
          </View>
        </View>
        
        <Text style={styles.questionText}>{item.question}</Text>
        
        <View style={styles.optionsContainer}>
          {item.options.map((option, optionIndex) => (
            <View key={optionIndex} style={styles.optionItem}>
              <Text style={styles.optionLetter}>
                {String.fromCharCode(65 + optionIndex)}.
              </Text>
              <Text style={styles.optionText}>{option}</Text>
            </View>
          ))}
        </View>
        
        {item.explanation && (
          <View style={styles.explanationContainer}>
            <Text style={styles.explanationLabel}>Explanation:</Text>
            <Text style={styles.explanationText}>{item.explanation}</Text>
          </View>
        )}
        
        <View style={styles.correctAnswerContainer}>
          <Text style={styles.correctAnswerLabel}>Correct Answer:</Text>
          <Text style={styles.correctAnswerText}>
            {String.fromCharCode(65 + item.correctAnswer)}. {item.options[item.correctAnswer]}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{exam.title}</Text>
            <Text style={styles.headerSubtitle}>
              {exam.questions.length} questions available
            </Text>
          </View>
        </View>

        <View style={styles.actionBar}>
          <TouchableOpacity
            style={[styles.actionButton, styles.randomButton]}
            onPress={startRandomTest}
          >
            <Text style={styles.actionButtonText}>🎲 Random 65 Questions</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.selectedButton, selectedQuestions.size === 0 && styles.disabledButton]}
            onPress={startSelectedTest}
            disabled={selectedQuestions.size === 0}
          >
            <Text style={styles.actionButtonText}>
              ✅ Selected ({selectedQuestions.size})
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={exam.questions}
          renderItem={renderQuestion}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={true}
          style={styles.flatList}
          bounces={true}
          alwaysBounceVertical={true}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  backButton: {
    marginBottom: 16,
  },
  backButtonText: {
    fontSize: 17,
    color: '#007aff',
    fontWeight: '600',
  },
  headerInfo: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#86868b',
    fontWeight: '400',
  },
  actionBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  randomButton: {
    backgroundColor: '#007aff',
  },
  selectedButton: {
    backgroundColor: '#34c759',
  },
  disabledButton: {
    backgroundColor: '#cbd5e1',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  flatList: {
    flex: 1,
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedQuestionCard: {
    borderColor: '#007aff',
    backgroundColor: '#f0f4ff',
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  questionNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007aff',
  },
  questionMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  category: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  difficulty: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    color: '#92400e',
    fontWeight: '600',
  },
  questionText: {
    fontSize: 16,
    color: '#1d1d1f',
    lineHeight: 24,
    marginBottom: 16,
    fontWeight: '500',
  },
  optionsContainer: {
    marginBottom: 16,
  },
  optionItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  optionLetter: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748b',
    marginRight: 12,
    minWidth: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#1d1d1f',
    flex: 1,
    lineHeight: 22,
  },
  explanationContainer: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  explanationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  explanationText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  correctAnswerContainer: {
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 8,
  },
  correctAnswerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065f46',
    marginBottom: 4,
  },
  correctAnswerText: {
    fontSize: 14,
    color: '#047857',
    fontWeight: '600',
  },
});
