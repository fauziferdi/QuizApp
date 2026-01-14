import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Layar Splash (index) */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      
      {/* Layar Auth */}
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ title: 'Daftar Akun' }} />
      
      {/* Layar Utama */}
      <Stack.Screen name="category" options={{ title: 'Pilih Kategori', headerShown: false }} />
      <Stack.Screen name="quiz-list" options={{ title: 'Daftar Soal' }} />
      <Stack.Screen name="quiz" options={{ title: 'Mengerjakan...' }} />
      <Stack.Screen name="result" options={{ title: 'Hasil', headerShown: false }} />
    </Stack>
  );
}