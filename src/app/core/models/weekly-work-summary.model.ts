export type EmploymentType =
  | 'FULL_TIME'
  | 'PART_TIME';

export type ExcessClassification =
  | 'COMPLEMENTARY'
  | 'POSSIBLE_OVERTIME'
  | 'NONE';

export interface WeeklyWorkSummaryResponse {
  employeeId: number;

  weekStart: string;
  weekEnd: string;

  completeContractWeek: boolean;

  employmentType: EmploymentType | null;
  excessClassification: ExcessClassification;

  contractedWeeklyMinutes: number;
  contractedSeconds: number;

  scheduleConfigured: boolean;
  plannedSeconds: number;

  totalWorkedSeconds: number;
  totalBreakSeconds: number;

  vacationSeconds: number;
  otherJustifiedAbsenceSeconds: number;
  holidaySeconds: number;
  justifiedAbsenceSeconds: number;

  accountedSeconds: number;
  missingSeconds: number;

  ordinaryDaySeconds: number;
  ordinaryNightSeconds: number;

  overtimeDaySeconds: number;
  overtimeNightSeconds: number;
}