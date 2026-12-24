export type EmploymentType =
  | 'FULL_TIME'
  | 'PART_TIME';

export interface AssignEmploymentContractRequest {
  weeklyHours: number;
  employmentType: EmploymentType;
  validFrom: string;
}

export interface EndEmploymentContractRequest {
  validUntil: string;
}

export interface EmploymentContractResponse {
  id: number;
  employeeId: number;
  weeklyHours: number;
  weeklyMinutes: number;
  employmentType: EmploymentType;
  validFrom: string;
  validUntil: string | null;
  createdAt: string;
}