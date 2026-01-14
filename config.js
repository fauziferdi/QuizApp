// config.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const API_URL = "https://quiz-backend-two-flame.vercel.app/api";

export const storeUser = async (user) => {
  try {
    await AsyncStorage.setItem('user_data', JSON.stringify(user));
  } catch (e) {
    console.error(e);
  }
};

export const getUser = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('user_data');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error(e);
    return null;
  }
};

export const clearUser = async () => {
  try {
    await AsyncStorage.removeItem('user_data');
  } catch (e) { console.error(e) }
};