import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { saveCity } from '../utils/storage';

const AVAILABLE_CITIES = [
  { city: 'Vladivostok', timezone: 'Asia/Vladivostok', emoji: '🇷🇺' },
  { city: 'Pyongyang', timezone: 'Asia/Pyongyang', emoji: '🇰🇵' },
  { city: 'Kuala Lumpur', timezone: 'Asia/Kuala_Lumpur', emoji: '🇲🇾' },
  { city: 'St. Petersburg', timezone: 'Europe/Moscow', emoji: '🇷🇺' },
  { city: 'Seoul', timezone: 'Asia/Seoul', emoji: '🇰🇷' },
  { city: 'Tokyo', timezone: 'Asia/Tokyo', emoji: '🇯🇵' },
  { city: 'New York', timezone: 'America/New_York', emoji: '🇺🇸' },
  { city: 'London', timezone: 'Europe/London', emoji: '🇬🇧' },
  { city: 'Paris', timezone: 'Europe/Paris', emoji: '🇫🇷' },
  { city: 'Berlin', timezone: 'Europe/Berlin', emoji: '🇩🇪' },
  { city: 'Sydney', timezone: 'Australia/Sydney', emoji: '🇦🇺' },
  { city: 'Singapore', timezone: 'Asia/Singapore', emoji: '🇸🇬' },
  { city: 'Dubai', timezone: 'Asia/Dubai', emoji: '🇦🇪' },
  { city: 'Los Angeles', timezone: 'America/Los_Angeles', emoji: '🇺🇸' },
  { city: 'São Paulo', timezone: 'America/Sao_Paulo', emoji: '🇧🇷' },
  { city: 'Mumbai', timezone: 'Asia/Kolkata', emoji: '🇮🇳' },
];

export default function AddCityScreen() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const handleAdd = async () => {
    if (!selectedCity) {
      Alert.alert('알림', '도시를 선택해주세요');
      return;
    }

    const cityData = AVAILABLE_CITIES.find(c => c.city === selectedCity);
    if (cityData) {
      const newCity = {
        id: Date.now().toString(),
        city: cityData.city,
        timezone: cityData.timezone,
        emoji: cityData.emoji,
      };
      
      await saveCity(newCity);
      Alert.alert('성공', `${cityData.emoji} ${cityData.city} 추가됨!`);
      
      // replace로 메인 화면으로 돌아가면서 새로고침
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌍 도시 선택</Text>
      <Text style={styles.subtitle}>세계 시계에 추가할 도시를 골라주세요</Text>

      <FlatList
        data={AVAILABLE_CITIES}
        keyExtractor={(item) => item.city}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.cityItem,
              selectedCity === item.city && styles.selectedCityItem,
            ]}
            onPress={() => setSelectedCity(item.city)}
          >
            <Text style={styles.cityEmoji}>{item.emoji}</Text>
            <Text style={styles.cityName}>{item.city}</Text>
            {selectedCity === item.city && (
              <Text style={styles.checkMark}>✓</Text>
            )}
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>➕ 세계 시계에 추가</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f1f5f9',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 24,
  },
  list: {
    paddingBottom: 20,
  },
  cityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  selectedCityItem: {
    borderColor: '#3b82f6',
    backgroundColor: '#1e3a5f',
  },
  cityEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  cityName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#f1f5f9',
  },
  checkMark: {
    fontSize: 20,
    color: '#3b82f6',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});