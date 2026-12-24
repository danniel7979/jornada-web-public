export interface CorrectWorkSessionRequest {
  startedAt: string;
  endedAt: string;
  reason: string;
}

export interface WorkSessionCorrectionResponse {
  id: number;
  workSessionId: number;
  employeeId: number;
  correctedById: number;
  originalWorkDate: string;
  originalStartedAt: string;
  originalEndedAt: string;
  originalWorkedSeconds: number;
  correctedWorkDate: string;
  correctedStartedAt: string;
  correctedEndedAt: string;
  correctedWorkedSeconds: number;
  reason: string;
  createdAt: string;
}