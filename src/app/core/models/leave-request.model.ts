export type LeaveRequestType =
  | 'VACATION'
  | 'MEDICAL_LEAVE'
  | 'PERSONAL_LEAVE'
  | 'OTHER';

export type LeaveRequestStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELLED';

export interface CreateLeaveRequest {
  type: LeaveRequestType;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface ReviewLeaveRequest {
  comment: string | null;
}

export interface LeaveRequestResponse {
  id: number;
  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;
  type: LeaveRequestType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: LeaveRequestStatus;
  reviewComment: string | null;
  reviewedById: number | null;
  reviewedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
}