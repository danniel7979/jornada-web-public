import { LeaveRequestType } from
  './leave-request.model';

import { CompanyHolidayType } from './company-holiday.model';


export type ScheduleScope =
  | 'CONTRACT'
  | 'MONTH'
  | 'WEEK'
  | 'DAY';

export type ScheduleDayOfWeek =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

export interface WorkScheduleBreakRequest {
  name: string;

  startTime: string;
  endTime: string;

  startDayOffset: 0 | 1;
  endDayOffset: 0 | 1;

  countsAsWork: boolean;
}

export interface WorkScheduleDayRequest {
  dayOfWeek: ScheduleDayOfWeek;

  workingDay: boolean;

  startTime: string | null;
  endTime: string | null;

  endsNextDay: boolean;

  notes: string | null;

  breaks: WorkScheduleBreakRequest[];
}

export interface CreateWorkSchedulePlanRequest {
  employmentContractId: number | null;

  scope: ScheduleScope;

  validFrom: string;
  validUntil: string | null;

  days: WorkScheduleDayRequest[];
}

export interface WorkScheduleBreakResponse {
  id: number;

  name: string;

  startTime: string;
  endTime: string;

  startDayOffset: number;
  endDayOffset: number;

  countsAsWork: boolean;

  durationSeconds: number;
}

export interface WorkScheduleDayResponse {
  id: number;

  dayOfWeek: ScheduleDayOfWeek;

  workingDay: boolean;

  startTime: string | null;
  endTime: string | null;

  endsNextDay: boolean;

  notes: string | null;

  grossSeconds: number;
  unpaidBreakSeconds: number;
  effectiveSeconds: number;

  breaks: WorkScheduleBreakResponse[];
}

export interface WorkSchedulePlanResponse {
  id: number;

  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;

  employmentContractId: number | null;

  scope: ScheduleScope;

  validFrom: string;
  validUntil: string | null;

  active: boolean;

  weeklyEffectiveSeconds: number;

  days: WorkScheduleDayResponse[];

  createdById: number;
  createdAt: string;
  updatedAt: string;
}

export interface EffectiveWorkScheduleResponse {
  date: string;

  dayOfWeek: ScheduleDayOfWeek;

  schedulePlanId: number;
  scheduleScope: ScheduleScope;

  workingDay: boolean;

  startTime: string | null;
  endTime: string | null;

  endsNextDay: boolean;

  grossSeconds: number;
  unpaidBreakSeconds: number;
  plannedEffectiveSeconds: number;

  publicHoliday: boolean;
  holidayWorkPlanned: boolean;
  holidayId: number | null;
  holidayName: string | null;
  holidayType: CompanyHolidayType | null;

  approvedLeave: boolean;

  leaveRequestId: number | null;
  leaveType: LeaveRequestType | null;

  justifiedAbsenceSeconds: number;
  requiredWorkSeconds: number;

  notes: string | null;

  breaks: WorkScheduleBreakResponse[];
}