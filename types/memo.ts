export interface Memo {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface CityTime {
  id: string;
  city: string;
  timezone: string;
  emoji: string;
  forecast?: {
    date: string;
    day: string;
    temp: number;
    tempMin: number;
    tempMax: number;
    condition: string;
    icon: string;
  }[];
}