import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../config';

// 1. Definisikan Interface untuk Data Kuis
interface Quiz {
  id: number;
  title: string;
  difficulty: string;
}

export default function QuizListScreen() {
  const router = useRouter();
  
  // Tangkap data yang dikirim dari halaman category
  const { categoryId, categoryName } = useLocalSearchParams();
  
  // 2. Tambahkan tipe data <Quiz[]> pada useState
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Pastikan categoryId ada sebelum memanggil API
    if (categoryId) {
        axios.get(`${API_URL}/quizzes?category_id=${categoryId}`)
        .then(res => {
            setQuizzes(res.data);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }
  }, [categoryId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Kuis: {categoryName}</Text>
      
      <FlatList
        data={quizzes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            // 3. Gunakan router.push (bukan replace) agar bisa tombol back
            // Jika '/quiz' masih merah, tambahkan 'as any' sementara: pathname: '/quiz' as any
            onPress={() => router.push({ 
                pathname: '/quiz', 
                params: { quizId: item.id } 
            })}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardLevel}>Level: {item.difficulty}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#f5f5f5' 
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20,
    color: '#333'
  },
  card: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10, 
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 4
  },
  cardLevel: { 
    color: '#666', 
    fontSize: 14,
    textTransform: 'capitalize' // Agar huruf depan kapital (Easy/Medium)
  }
});