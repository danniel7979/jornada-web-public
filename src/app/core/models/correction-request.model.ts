export type CorrectionRequestStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED';

export interface SubmitWorkSessionCorrectionRequest {
  requestedStartedAt: string;
  requestedEndedAt: string;
  reason: string;
}

export interface ReviewWorkSessionCorrectionRequest {
  comment: string | null;
}

export interface WorkSessionCorrectionRequestResponse {
  id: number;
  workSessionId: number;
  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;

  workDate: string;
  originalStartedAt: string;
  originalEndedAt: string;

  requestedStartedAt: string;
  requestedEndedAt: string;
  reason: string;
  status: CorrectionRequestStatus;

  reviewComment: string | null;
  reviewedById: number | null;
  reviewedAt: string | null;
  createdAt: string;
}