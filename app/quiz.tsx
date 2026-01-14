import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL, getUser } from '../config';

// 1. Definisikan Interface Data (Agar tidak merah-merah)
interface Option {
  id: number;
  text: string;
  is_correct: boolean;
}

interface Question {
  id: number;
  question_text: string;
  options: Option[];
}

export default function QuizScreen() {
  const router = useRouter();
  
  // 2. Tangkap ID Kuis dari halaman sebelumnya
  const { quizId } = useLocalSearchParams();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (quizId) {
        fetchQuestions();
    }
  }, [quizId]);

  const fetchQuestions = async () => {
    try {
      const response = await axios.get(`${API_URL}/quizzes/${quizId}/questions`);
      setQuestions(response.data.questions);
      setLoading(false);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Gagal mengambil soal");
      router.back();
    }
  };

  const handleAnswer = async (isCorrect: boolean) => {
    let newScore = score;
    let newCorrect = correctCount;

    if (isCorrect) {
      newScore += 10; // Asumsi 1 soal = 10 poin
      newCorrect += 1;
      setScore(newScore);
      setCorrectCount(newCorrect);
    }

    if (currentIndex < questions.length - 1) {
      // Lanjut ke soal berikutnya
      setCurrentIndex(currentIndex + 1);
    } else {
      // Soal Habis -> Simpan Hasil & Pindah ke Result
      await saveResult(newScore, newCorrect);
    }
  };

  const saveResult = async (finalScore: number, finalCorrect: number) => {
    try {
      const user = await getUser();
      if (user) {
          await axios.post(`${API_URL}/results`, {
            user_id: user.id,
            quiz_id: quizId,
            score: finalScore,
            total_correct: finalCorrect
          });
      }
      
      // Pindah ke layar Hasil (Result)
      // Pastikan Anda nanti membuat file app/result.tsx juga
      router.replace({ 
        pathname: '/result', 
        params: { score: finalScore, totalQuestions: questions.length } 
      });

    } catch (error) {
      console.error(error);
      // Jika gagal simpan, tetap pindah ke result
      router.replace({ 
        pathname: '/result', 
        params: { score: finalScore, totalQuestions: questions.length } 
      });
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{flex:1}} />;

  if (questions.length === 0) {
    return (
        <View style={styles.center}>
            <Text>Soal tidak ditemukan.</Text>
        </View>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <View style={styles.container}>
      {/* Indikator Progress */}
      <Text style={styles.progress}>
        Soal {currentIndex + 1} / {questions.length}
      </Text>
      
      {/* Kotak Soal */}
      <View style={styles.questionBox}>
        <Text style={styles.questionText}>{currentQ.question_text}</Text>
      </View>

      {/* Pilihan Jawaban */}
      {currentQ.options.map((option) => (
        <TouchableOpacity 
          key={option.id} 
          style={styles.optionBtn}
          onPress={() => handleAnswer(option.is_correct)}
        >
          <Text style={styles.optionText}>{option.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  progress: { textAlign: 'center', color: '#888', marginBottom: 15, fontSize: 16 },
  questionBox: { 
    backgroundColor: '#eef', 
    padding: 25, 
    borderRadius: 15, 
    marginBottom: 30,
    minHeight: 150,
    justifyContent: 'center'
  },
  questionText: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#333' 
  },
  optionBtn: { 
    backgroundColor: '#007bff', 
    padding: 18, 
    borderRadius: 12, 
    marginBottom: 12,
    elevation: 2 
  },
  optionText: { 
    color: 'white', 
    textAlign: 'center', 
    fontSize: 16, 
    fontWeight: 'bold' 
  }
});