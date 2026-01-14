import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ResultScreen() {
  const router = useRouter();
  
  // 1. Tangkap data skor yang dikirim dari halaman Quiz
  const { score, totalQuestions } = useLocalSearchParams();

  // Konversi ke number agar aman (kadang diterima sebagai string)
  const finalScore = Number(score) || 0;
  const totalQ = Number(totalQuestions) || 0;
  const maxScore = totalQ * 10; // Asumsi 1 soal = 10 poin

  // Tentukan pesan berdasarkan nilai
  const getMessage = () => {
    if (finalScore === maxScore) return "Sempurna! 🎉";
    if (finalScore >= maxScore * 0.8) return "Hebat Sekali! 🌟";
    if (finalScore >= maxScore * 0.5) return "Cukup Bagus! 👍";
    return "Jangan Menyerah! 💪";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>HASIL KUIS</Text>
      
      <View style={styles.scoreCard}>
        <Text style={styles.message}>{getMessage()}</Text>
        
        <Text style={styles.scoreLabel}>Skor Kamu</Text>
        <Text style={styles.scoreValue}>{finalScore}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.totalLabel}>
          Total Poin Maksimal: {maxScore}
        </Text>
      </View>

      {/* Tombol Kembali ke Menu Utama */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.replace('/category')} // Replace agar tidak bisa back ke hasil
      >
        <Text style={styles.buttonText}>Kembali ke Menu Utama</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f5f5f5',
    padding: 20
  },
  header: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 30, 
    color: '#333',
    letterSpacing: 2
  },
  scoreCard: { 
    backgroundColor: 'white', 
    width: '100%',
    padding: 30, 
    borderRadius: 20, 
    alignItems: 'center', 
    marginBottom: 40,
    elevation: 5, // Shadow Android
    shadowColor: '#000', // Shadow iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  message: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 20
  },
  scoreLabel: { 
    fontSize: 16, 
    color: '#888',
    textTransform: 'uppercase'
  },
  scoreValue: { 
    fontSize: 80, 
    fontWeight: 'bold', 
    color: '#333',
    marginVertical: 10
  },
  divider: {
    height: 1,
    width: '80%',
    backgroundColor: '#eee',
    marginVertical: 15
  },
  totalLabel: { 
    fontSize: 16, 
    color: '#666' 
  },
  button: { 
    backgroundColor: '#28a745', 
    paddingVertical: 15, 
    paddingHorizontal: 40, 
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    elevation: 3
  },
  buttonText: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: 'bold' 
  }
});