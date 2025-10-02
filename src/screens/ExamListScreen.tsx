import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Exam } from '../types';
import { sampleExams } from '../data/sampleExams';

type ExamListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ExamList'>;

interface Props {
  navigation: ExamListScreenNavigationProp;
}

export default function ExamListScreen({ navigation }: Props) {
  const renderExamItem = ({ item }: { item: Exam }) => (
    <TouchableOpacity
      style={styles.examCard}
      onPress={() => navigation.navigate('Exam', { examId: item.id })}
    >
      <View style={styles.examHeader}>
        <Text style={styles.examTitle}>{item.title}</Text>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </View>
      
      <Text style={styles.examDescription}>{item.description}</Text>
      
      <View style={styles.examInfo}>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcon}>📝</Text>
          <Text style={styles.infoText}>{item.questions.length} questions</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcon}>⏱️</Text>
          <Text style={styles.infoText}>{item.timeLimit} min</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcon}>🎯</Text>
          <Text style={styles.infoText}>{item.passingScore}% to pass</Text>
        </View>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.reviewButton]}
          onPress={() => navigation.navigate('QuestionReview', { examId: item.id })}
        >
          <Text style={styles.reviewButtonText}>📚 Review Questions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.startButton]}
          onPress={() => navigation.navigate('Exam', { examId: item.id })}
        >
          <Text style={styles.startButtonText}>▶️ Start Exam</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Available Exams</Text>
          <Text style={styles.headerSubtitle}>
            Choose an exam to test your knowledge
          </Text>
        </View>
        
        <FlatList
          data={sampleExams}
          renderItem={renderExamItem}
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
    paddingBottom: 20,
  },
  flatList: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 17,
    color: '#86868b',
    fontWeight: '400',
  },
  listContainer: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  examCard: {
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
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  examTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1d1d1f',
    flex: 1,
    marginRight: 12,
    letterSpacing: -0.3,
  },
  categoryBadge: {
    backgroundColor: '#007aff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  examDescription: {
    fontSize: 17,
    color: '#86868b',
    lineHeight: 24,
    marginBottom: 16,
  },
  examInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  reviewButton: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  reviewButtonText: {
    color: '#64748b',
    fontSize: 16,
    fontWeight: '600',
  },
  startButton: {
    backgroundColor: '#007aff',
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
