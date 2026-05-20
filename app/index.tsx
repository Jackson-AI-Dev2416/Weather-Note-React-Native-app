import { View, StyleSheet, TouchableOpacity, Text, Alert, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState, useEffect } from 'react';
import { router } from 'expo-router';
import MemoCard from '../components/MemoCard';
import CityTimeCard from '../components/CityTimeCard';
import { loadMemos, deleteMemo, loadCities, deleteCity, saveCitiesOrder } from '../utils/storage';
import { Memo, CityTime } from '../types/memo';

export default function HomeScreen() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [cities, setCities] = useState<CityTime[]>([]);
  const [currentTimes, setCurrentTimes] = useState<Record<string, string>>({});
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    console.log("데이터 로드 중...");
    const loadedCities = await loadCities();
    console.log("로드된 도시:", loadedCities.length);
    setCities(loadedCities);
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    const updated = await loadMemos();
    setMemos(updated);
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log("화면 포커스 - 데이터 새로고침");
      loadMemos().then(setMemos);
      loadData();
    }, [])
  );

  // 시간 업데이트 (시:분만, 1분마다)
  useEffect(() => {
    const updateTimes = () => {
      const newTimes: Record<string, string> = {};
      cities.forEach(city => {
        try {
          newTimes[city.id] = new Date().toLocaleTimeString('ko-KR', {
            timeZone: city.timezone,
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          });
        } catch (e) {
          newTimes[city.id] = '--:--';
        }
      });
      setCurrentTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 60000);
    return () => clearInterval(interval);
  }, [cities]);

  const handleDeleteMemo = (id: string) => {
    Alert.alert('Delete', 'Delete this memory?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteMemo(id);
          const updated = await loadMemos();
          setMemos(updated);
        },
      },
    ]);
  };

  const handleDeleteCity = async (id: string) => {
    Alert.alert('Delete', 'Remove this city from your list?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteCity(id);
          await loadData();
        },
      },
    ]);
  };

  const moveCity = async (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= cities.length) return;
    
    const newCities = [...cities];
    [newCities[index], newCities[newIndex]] = [newCities[newIndex], newCities[index]];
    setCities(newCities);
    await saveCitiesOrder(newCities);
  };

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />
      }
    >
      {/* 세계 시간 섹션 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🌍 World Clock</Text>
          <TouchableOpacity 
            style={styles.addCityButton}
            onPress={() => router.push('/add-city')}
          >
            <Text style={styles.addCityText}>+ Add City</Text>
          </TouchableOpacity>
        </View>

        {cities.length === 0 ? (
          <View style={styles.emptyCityContainer}>
            <Text style={styles.emptyIcon}>🗺️</Text>
            <Text style={styles.emptyCityText}>No cities added yet</Text>
            <Text style={styles.emptyCitySub}>Tap + Add City to get started</Text>
          </View>
        ) : (
          cities.map((item, index) => (
            <CityTimeCard
              key={item.id}
              city={item.city}
              time={currentTimes[item.id] || '--:--'}
              onDelete={() => handleDeleteCity(item.id)}
              onMoveUp={index > 0 ? () => moveCity(index, 'up') : undefined}
              onMoveDown={index < cities.length - 1 ? () => moveCity(index, 'down') : undefined}
            />
          ))
        )}
      </View>

      {/* 기록장 섹션 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📓 Memories</Text>
          <TouchableOpacity 
            style={styles.addCityButton}
            onPress={() => router.push('/write')}
          >
            <Text style={styles.addCityText}>+ Write</Text>
          </TouchableOpacity>
        </View>

        {memos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>✨</Text>
            <Text style={styles.emptyTitle}>No memories yet</Text>
            <Text style={styles.emptySub}>Tap + Write to create your first memory</Text>
          </View>
        ) : (
          memos.map((item) => (
            <MemoCard
              key={item.id}
              title={item.title}
              content={item.content}
              date={item.date}
              onPress={() => 
                router.push({
                  pathname: '/write',
                  params: {
                    id: item.id,
                    existingTitle: item.title,
                    existingContent: item.content,
                  }
                })
              }
              onDelete={() => handleDeleteMemo(item.id)}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f1f5f9',
    letterSpacing: 0.5,
  },
  addCityButton: {
    backgroundColor: '#334155',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addCityText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
  },
  emptyCityContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyCityText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#94a3b8',
  },
  emptyCitySub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
});