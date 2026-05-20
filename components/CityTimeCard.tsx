import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface CityTimeCardProps {
  city: string;
  time: string;
  onDelete?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export default function CityTimeCard({ 
  city, time, 
  onDelete, onMoveUp, onMoveDown 
}: CityTimeCardProps) {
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
      
      <View style={styles.content}>
        <Text style={styles.cityName}>{city}</Text>
        <Text style={styles.time}>{time}</Text>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderButtons: {
    marginRight: 12,
    alignItems: 'center',
    gap: 2,
  },
  orderButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  orderIcon: {
    fontSize: 12,
    color: '#64748b',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    flex: 1,
  },
  time: {
    fontSize: 20,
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
    fontSize: 14,
    opacity: 0.7,
  },
});