
export interface ReadingPlanDay {
  day: number;
  oldTestament: string;
  psalms: string;
  newTestament: string;
}

export interface ProgressState {
  completedDays: number[];
  currentDay: number;
}
