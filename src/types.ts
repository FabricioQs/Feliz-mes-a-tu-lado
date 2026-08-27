export interface PhotoMemory {
  id: number;
  className: string;
  url: string;
  title: string;
  date: string;
  caption: string;
  quote: string;
}

export interface PhraseItem {
  id: number;
  text: string;
  icon?: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
  totalMillisecondsLeft: number;
}
