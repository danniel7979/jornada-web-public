export type WorkSessionStatus =
  | 'WORKING'
  | 'ON_BREAK'
  | 'COMPLETED';

export interface WorkSessionLocationRequest {
  latitude: number;
  longitude: number;
  accuracyMeters: number;
}

export interface WorkSessionResponse {
  id: number;
  userId: number;
  companyId: number;
  workDate: string;
  startedAt: string;
  endedAt: string | null;

  startLatitude: number | null;
  startLongitude: number | null;
  startAccuracyMeters: number | null;

  endLatitude: number | null;
  endLongitude: number | null;
  endAccuracyMeters: number | null;

  status: WorkSessionStatus;
  totalBreakSeconds: number;
  totalWorkedSeconds: number | null;
  activeBreakStartedAt: string | null;
}