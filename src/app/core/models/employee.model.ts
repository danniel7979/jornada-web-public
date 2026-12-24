export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface EmployeeResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'EMPLOYEE';
  enabled: boolean;
  workCenterId: number | null;
  workCenterName: string | null;
  createdAt: string;
}

export type EmployeeWorkStatus =
  | 'NOT_STARTED'
  | 'WORKING'
  | 'ON_BREAK'
  | 'COMPLETED'
  | 'DISABLED';

export interface EmployeePresenceResponse {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  enabled: boolean;
  workStatus: EmployeeWorkStatus;
  startedAt: string | null;
  activeBreakStartedAt: string | null;
}