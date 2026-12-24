import { LeaveRequestType } from './leave-request.model';
import { ScheduleScope } from './work-schedule.model';
import { CompanyHolidayType } from './company-holiday.model';

export type DailyWorkBalanceStatus =
  | 'DAY_OFF'
  | 'HOLIDAY'
  | 'JUSTIFIED_ABSENCE'
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'INCOMPLETE'
  | 'COMPLETED'
  | 'EXCESS';

export interface DailyWorkBalanceResponse {
  date: string;
  dayOfWeek:
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

  schedulePlanId: number | null;
  scheduleScope: ScheduleScope | null;

  workingDay: boolean;

  plannedSeconds: number;
  workedSeconds: number;
  breakSeconds: number;

  publicHoliday: boolean;
  holidayWorkPlanned: boolean;
  holidayId: number | null;
  holidayName: string | null;
  holidayType: CompanyHolidayType | null;
  holidayWorkedSeconds: number;

  approvedLeave: boolean;
  leaveRequestId: number | null;
  leaveType: LeaveRequestType | null;

  justifiedSeconds: number;
  accountedSeconds: number;
  missingSeconds: number;
  excessSeconds: number;

  activeWorkSession: boolean;
  status: DailyWorkBalanceStatus;
}

export interface WeeklyWorkBalanceResponse {
  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;

  weekStart: string;
  weekEnd: string;

  plannedSeconds: number;
  workedSeconds: number;
  holidayWorkedSeconds: number;
  breakSeconds: number;
  justifiedSeconds: number;
  accountedSeconds: number;
  missingSeconds: number;
  excessSeconds: number;

  days: DailyWorkBalanceResponse[];
}