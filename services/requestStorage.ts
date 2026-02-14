import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "student_requests";

export const getRequests = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveRequest = async (request: any) => {
  const existing = await getRequests();
  const updated = [request, ...existing];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const clearRequests = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};
