import axios from 'axios';

const API_KEY = '5d688b36d363fd6782e255643cc5bd26';

export interface ForecastData {
  date: string;
  day: string;
  temp: number;
  tempMin: number;
  tempMax: number;
  condition: string;
  icon: string;
}

export const get5DayForecast = async (city: string): Promise<ForecastData[] | null> => {
  try {
    // 도시명 매핑
    const cityMap: Record<string, string> = {
      'Seoul': 'Seoul',
      'Tokyo': 'Tokyo',
      'New York': 'New York',
      'London': 'London',
      'Paris': 'Paris',
      'Berlin': 'Berlin',
      'Sydney': 'Sydney',
      'Singapore': 'Singapore',
      'Dubai': 'Dubai',
      'Los Angeles': 'Los Angeles',
      'São Paulo': 'Sao Paulo',
      'Mumbai': 'Mumbai',
      'Vladivostok': 'Vladivostok',
      'St. Petersburg': 'Saint Petersburg',
      'Kuala Lumpur': 'Kuala Lumpur',
      'Pyongyang': 'Pyongyang',
    };

    const englishCity = cityMap[city] || city;
    
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(englishCity)}&units=metric&appid=${API_KEY}&cnt=40`
    );
    
    if (response.data && response.data.list) {
      // 하루 단위로 데이터 그룹화 (하루에 8개의 3시간 데이터)
      const dailyData: { [key: string]: { temps: number[], tempMins: number[], tempMaxs: number[], condition: string, icon: string } } = {};
      
      response.data.list.forEach((item: any) => {
        const date = item.dt_txt.split(' ')[0];
        const temp = item.main.temp;
        
        if (!dailyData[date]) {
          dailyData[date] = {
            temps: [temp],
            tempMins: [temp],
            tempMaxs: [temp],
            condition: item.weather[0].main,
            icon: item.weather[0].icon,
          };
        } else {
          dailyData[date].temps.push(temp);
          dailyData[date].tempMins.push(temp);
          dailyData[date].tempMaxs.push(temp);
        }
      });
      
      // 5일 데이터로 변환
      const forecast: ForecastData[] = Object.keys(dailyData).slice(0, 5).map(date => {
        const data = dailyData[date];
        const avgTemp = Math.round(data.temps.reduce((a, b) => a + b, 0) / data.temps.length);
        const minTemp = Math.round(Math.min(...data.tempMins));
        const maxTemp = Math.round(Math.max(...data.tempMaxs));
        
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        const dayOfWeek = days[new Date(date).getDay()];
        
        return {
          date,
          day: dayOfWeek,
          temp: avgTemp,
          tempMin: minTemp,
          tempMax: maxTemp,
          condition: data.condition === 'Clear' ? '맑음' :
                     data.condition === 'Clouds' ? '구름' :
                     data.condition === 'Rain' ? '비' :
                     data.condition === 'Snow' ? '눈' : data.condition,
          icon: data.icon,
        };
      });
      
      return forecast;
    }
    return null;
  } catch (error) {
    console.error(`날씨 예보 오류 (${city}):`, error);
    return null;
  }
};