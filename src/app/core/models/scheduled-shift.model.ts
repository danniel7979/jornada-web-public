export interface CreateScheduledShiftRequest {
  employeeId: number;
  shiftDate: string;

  scheduledStartedAt: string;
  scheduledEndedAt: string;

  breakName: string | null;
  breakStartedAt: string | null;
  breakEndedAt: string | null;
  breakCountsAsWork: boolean | null;
  holidayCompensationType:
  HolidayWorkCompensationType | null;

  notes: string | null;
}

export type HolidayWorkCompensationType =
  | 'PENDING'
  | 'COMPENSATORY_REST'
  | 'ECONOMIC';

export interface UpdateScheduledShiftRequest {
  shiftDate: string;

  scheduledStartedAt: string;
  scheduledEndedAt: string;

  breakName: string | null;
  breakStartedAt: string | null;
  breakEndedAt: string | null;
  breakCountsAsWork: boolean | null;

  holidayCompensationType:
  HolidayWorkCompensationType | null;
  notes: string | null;
}

export interface ScheduledShiftResponse {
  id: number;

  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;

  shiftDate: string;

  scheduledStartedAt: string;
  scheduledEndedAt: string;

  grossScheduledSeconds: number;

  breakName: string | null;
  breakStartedAt: string | null;
  breakEndedAt: string | null;
  breakCountsAsWork: boolean | null;
  breakSeconds: number;

  scheduledSeconds: number;

  holidayCompensationType:
  HolidayWorkCompensationType | null;

  notes: string | null;

  createdById: number;
  createdAt: string;
  updatedAt: string;
}