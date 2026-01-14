import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_URL, clearUser } from '../config';

// 1. Definisikan Interface (Bentuk Data Kategori)
interface Category {
  id: number;
  name: string;
  description: string;
}

export default function CategoryScreen() {
  const router = useRouter();

  // 2. PERBAIKAN PENTING DI SINI:
  // Tambahkan <Category[]> agar TypeScript tahu isi array-nya.
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/categories`)
      .then(res => {
        setCategories(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err); 
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await clearUser();
    // Gunakan replace agar user tidak bisa kembali ke halaman ini dengan tombol back
    router.replace('/login');
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Bagian Atas */}
      <View style={styles.headerRow}>
         <Text style={styles.header}>Pilih Kategori</Text>
         <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
         </TouchableOpacity>
      </View>

      {/* Daftar Kategori */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            // Navigasi ke Quiz List membawa parameter ID dan Nama Kategori
            onPress={() => router.push({ 
              pathname: '/quiz-list', 
              params: { categoryId: item.id, categoryName: item.name } 
            })}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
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
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20,
    marginTop: 10
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold',
    color: '#333'
  },
  logoutText: {
    color: '#dc3545', // Warna merah untuk logout
    fontWeight: 'bold',
    fontSize: 16
  },
  card: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 15, 
    elevation: 3, // Bayangan untuk Android
    shadowColor: '#000', // Bayangan untuk iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 5,
    color: '#007bff'
  },
  cardDesc: { 
    color: '#666',
    fontSize: 14
  }
});