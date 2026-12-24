export interface ManualBreakPeriodRequest {
  startedAt: string;
  endedAt: string;
}

export interface CreateManualWorkSessionRequest {
  startedAt: string;
  endedAt: string;
  breaks: ManualBreakPeriodRequest[];
  reason: string;
}

export interface ManualWorkSessionCreationResponse {
  auditId: number;
  workSessionId: number;
  employeeId: number;
  companyId: number;
  workDate: string;
  startedAt: string;
  endedAt: string;
  totalBreakSeconds: number;
  totalWorkedSeconds: number;
  status: 'COMPLETED';
  createdById: number;
  reason: string;
  createdAt: string;
}