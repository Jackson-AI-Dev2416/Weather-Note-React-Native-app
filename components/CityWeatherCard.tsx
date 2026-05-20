import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

interface CityWeatherCardProps {
  city: string;
  emoji: string;
  time: string;
  forecast?: {
    date: string;
    day: string;
    temp: number;
    tempMin: number;
    tempMax: number;
    condition: string;
    icon: string;
  }[];
  onDelete?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export default function CityWeatherCard({ 
  city, emoji, time, forecast, 
  onDelete, onMoveUp, onMoveDown 
}: CityWeatherCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.orderButtons}>
        {onMoveUp && (
          <TouchableOpacity onPress={onMoveUp} style={styles.orderButton}>
            <Text style={styles.orderIcon}>▲</Text>
          </TouchableOpacity>
        )}
        {onMoveDown && (
          <TouchableOpacity onPress={onMoveDown} style={styles.orderButton}>
            <Text style={styles.orderIcon}>▼</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.header}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.cityName}>{city}</Text>
        <Text style={styles.time}>{time}</Text>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
      
      {forecast && forecast.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.forecastScroll}>
          {forecast.map((item, idx) => (
            <View key={idx} style={styles.forecastItem}>
              <Text style={styles.forecastDay}>{item.day}</Text>
              <Text style={styles.forecastTemp}>{item.temp}°</Text>
              <Text style={styles.forecastCondition}>{item.condition}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  orderButtons: {
    position: 'absolute',
    left: 8,
    top: 8,
    alignItems: 'center',
    gap: 2,
    zIndex: 1,
  },
  orderButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  orderIcon: {
    fontSize: 10,
    color: '#64748b',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 24,
    marginBottom: 12,
  },
  emoji: {
    fontSize: 28,
    marginRight: 8,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    flex: 1,
  },
  time: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
    fontFamily: 'monospace',
    marginRight: 12,
  },
  deleteButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: '#334155',
  },
  deleteIcon: {
    fontSize: 12,
    opacity: 0.7,
  },
  forecastScroll: {
    marginTop: 8,
  },
  forecastItem: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    marginRight: 8,
    minWidth: 60,
  },
  forecastDay: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 4,
  },
  forecastTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f97316',
  },
  forecastCondition: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
  },
});