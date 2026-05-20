import AsyncStorage from '@react-native-async-storage/async-storage';
import { Memo, CityTime } from '../types/memo';

const STORAGE_KEY = 'memos';
const CITIES_KEY = 'cities';
const CITIES_ORDER_KEY = 'cities_order';

// ========== 기록 관련 함수 ==========
export const loadMemos = async (): Promise<Memo[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('불러오기 실패:', error);
    return [];
  }
};

export const saveMemo = async (memo: Memo): Promise<void> => {
  try {
    const memos = await loadMemos();
    const newMemos = [memo, ...memos];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newMemos));
  } catch (error) {
    console.error('저장 실패:', error);
  }
};

export const updateMemo = async (updatedMemo: Memo): Promise<void> => {
  try {
    const memos = await loadMemos();
    const updatedMemos = memos.map(memo => 
      memo.id === updatedMemo.id ? updatedMemo : memo
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMemos));
  } catch (error) {
    console.error('수정 실패:', error);
  }
};

export const deleteMemo = async (id: string): Promise<void> => {
  try {
    const memos = await loadMemos();
    const filtered = memos.filter(memo => memo.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('삭제 실패:', error);
  }
};

// ========== 도시 관련 함수 ==========
export const loadCities = async (): Promise<CityTime[]> => {
  try {
    const data = await AsyncStorage.getItem(CITIES_KEY);
    console.log("AsyncStorage 원본 데이터:", data);
    const result = data ? JSON.parse(data) : [];
    console.log("파싱된 도시 데이터:", result.length);
    return result;
  } catch (error) {
    console.error('도시 불러오기 실패:', error);
    return [];
  }
};

export const saveCity = async (city: CityTime): Promise<void> => {
  try {
    const cities = await loadCities();
    const newCities = [city, ...cities];
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(newCities));
    
    // 순서 정보도 함께 업데이트
    const orderIds = newCities.map(c => c.id);
    await AsyncStorage.setItem(CITIES_ORDER_KEY, JSON.stringify(orderIds));
    
    console.log("도시 저장 완료:", newCities.length);
  } catch (error) {
    console.error('도시 저장 실패:', error);
  }
};

export const deleteCity = async (id: string): Promise<void> => {
  try {
    const cities = await loadCities();
    const filtered = cities.filter(city => city.id !== id);
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('도시 삭제 실패:', error);
  }
};

export const updateCityWeather = async (id: string, weather: any): Promise<void> => {
  try {
    const cities = await loadCities();
    const updatedCities = cities.map(city => 
      city.id === id ? { ...city, weather } : city
    );
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(updatedCities));
  } catch (error) {
    console.error('날씨 업데이트 실패:', error);
  }
};

export const updateCityForecast = async (id: string, forecast: any): Promise<void> => {
  try {
    const cities = await loadCities();
    const updatedCities = cities.map(city => 
      city.id === id ? { ...city, forecast } : city
    );
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(updatedCities));
  } catch (error) {
    console.error('날씨 예보 업데이트 실패:', error);
  }
};

export const saveCitiesOrder = async (orderedCities: CityTime[]): Promise<void> => {
  try {
    const orderIds = orderedCities.map(city => city.id);
    await AsyncStorage.setItem(CITIES_ORDER_KEY, JSON.stringify(orderIds));
  } catch (error) {
    console.error('순서 저장 실패:', error);
  }
};

export const loadCitiesOrder = async (): Promise<string[]> => {
  try {
    const data = await AsyncStorage.getItem(CITIES_ORDER_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('순서 불러오기 실패:', error);
    return [];
  }
};

export const loadOrderedCities = async (): Promise<CityTime[]> => {
  try {
    const cities = await loadCities();
    console.log("loadCities 결과:", cities.length);
    
    const order = await loadCitiesOrder();
    console.log("loadCitiesOrder 결과:", order);
    
    if (order.length === 0) {
      console.log("순서 정보 없음, 기본 순서로 반환");
      return cities;
    }
    
    // 저장된 순서대로 정렬
    const ordered = order
      .map(id => cities.find(city => city.id === id))
      .filter((city): city is CityTime => city !== undefined);
    
    console.log("정렬된 도시:", ordered.length);
    return ordered;
  } catch (error) {
    console.error('정렬된 도시 불러오기 실패:', error);
    return [];
  }
};