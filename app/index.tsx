import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
// 1. Tambahkan 'Image' di sini
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { getUser } from '../config';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const checkLogin = async () => {
      const user = await getUser();
      setTimeout(() => {
        if (user) {
          router.replace('/category');
        } else {
          router.replace('/login');
        }
      }, 2000);
    };
    checkLogin();
  }, []);

  return (
    <View style={styles.container}>
      {/* 2. Tambahkan Komponen Image di sini */}
      {/* Pastikan file 'logo.png' sudah ada di folder 'assets' project Anda */}
      <Image 
        source={require('../assets/images/logo-quiz.jpg')} 
        style={styles.logo}
      />

      {/* Opsional: Teks Judul boleh dihapus jika logo sudah mengandung tulisan */}
      <Text style={styles.title}>QUIZ APP</Text>
      
      <ActivityIndicator size="large" color="#007bff" />
      <Text style={styles.loading}>Memuat...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fff' 
  },
  // 3. Tambahkan style untuk logo
  logo: {
    width: 150,      // Sesuaikan lebar logo
    height: 150,     // Sesuaikan tinggi logo
    marginBottom: 20,
    resizeMode: 'contain' // Agar gambar tidak gepeng/terpotong
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    color: '#007bff' 
  },
  loading: { 
    marginTop: 10, 
    color: '#666' 
  }
});