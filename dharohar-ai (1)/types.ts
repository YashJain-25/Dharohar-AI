
export interface RestorationResult {
  id: string;
  originalUrl: string;
  restoredUrl: string;
  history: string;
  architecturalStyle: string;
  era: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR',
  AUTH = 'AUTH'
}
