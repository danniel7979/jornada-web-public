import {
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal
} from '@angular/core';
import {
  CreateLeaveRequest,
  LeaveRequestResponse,
  LeaveRequestType
} from '../../core/models/leave-request.model';

import { WeeklyWorkBalanceResponse } from
  '../../core/models/weekly-work-balance.model';

import { WorkBalanceService } from
  '../../core/services/work-balance';

import { LeaveRequestService } from
  '../../core/services/leave-request';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { interval, Observable } from 'rxjs';
import { DatePipe } from '@angular/common';
import { CurrentUserResponse } from '../../core/models/auth.model';
import {
  WorkSessionLocationRequest,
  WorkSessionResponse
} from '../../core/models/work-session.model';
import { AuthService } from '../../core/services/auth';
import { WorkSessionService } from '../../core/services/work-session';
import { WeeklyWorkSummaryResponse } from
  '../../core/models/weekly-work-summary.model';
import {
  EmployeePresenceResponse,
  EmployeeWorkStatus
} from '../../core/models/employee.model';

import { EmployeeService } from
  '../../core/services/employee';

import {
  SubmitWorkSessionCorrectionRequest,
  WorkSessionCorrectionRequestResponse
} from '../../core/models/correction-request.model';

import { CorrectionRequestService } from
  '../../core/services/correction-request';

import {
  CreateScheduledShiftRequest,
  ScheduledShiftResponse
} from '../../core/models/scheduled-shift.model';

import { ScheduledShiftService } from
  '../../core/services/scheduled-shift';

import {
  EffectiveWorkScheduleResponse,
  ScheduleScope
} from '../../core/models/work-schedule.model';

import { WorkScheduleService } from
  '../../core/services/work-schedule';

import {
  CompanyHolidayImportPreviewResponse,
  CompanyHolidayResponse,
  CompanyHolidayType,
  CreateCompanyHolidayRequest,
  ImportCompanyHolidaysRequest
} from '../../core/models/company-holiday.model';

import { CompanyHolidayService } from
  '../../core/services/company-holiday';

import {
  CreateWorkCenterRequest,
  WorkCenterResponse
} from '../../core/models/work-center.model';

import { WorkCenterService } from
  '../../core/services/work-center';

import { WorkGeolocationService } from
  '../../core/services/work-geolocation';

interface LeaveCalendarDay {
  date: string;
  dayNumber: number;
  currentMonth: boolean;
  requests: LeaveRequestResponse[];
}

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly workSessionService =
    inject(WorkSessionService);
  private readonly router = inject(Router);
  private readonly leaveRequestService =
    inject(LeaveRequestService);
  private readonly correctionRequestService =
    inject(CorrectionRequestService);
  private readonly employeeService =
    inject(EmployeeService);
  private readonly scheduledShiftService =
    inject(ScheduledShiftService);
  private readonly workScheduleService =
    inject(WorkScheduleService);
  private readonly workBalanceService =
    inject(WorkBalanceService);
  private readonly companyHolidayService =
    inject(CompanyHolidayService);
  private readonly workCenterService =
    inject(WorkCenterService);
  private readonly workGeolocationService =
    inject(WorkGeolocationService);

  readonly employeePresence =
    signal<EmployeePresenceResponse[]>([]);

  readonly companyHolidays =
    signal<CompanyHolidayResponse[]>([]);

  readonly holidayImportPreview =
    signal<CompanyHolidayImportPreviewResponse | null>(null);

  readonly holidayYear =
    signal(new Date().getFullYear());

  readonly holidayMunicipalityCode = signal('15029');
  readonly holidayRegionCode = signal('ES-GA');

  readonly loadingCompanyHolidays = signal(false);
  readonly previewingHolidays = signal(false);
  readonly importingHolidays = signal(false);

  readonly savingManualHoliday = signal(false);

  readonly deletingHolidayId =
    signal<number | null>(null);

  readonly manualHolidayDate = signal('');
  readonly manualHolidayName = signal('');
  readonly manualHolidayDescription = signal('');

  readonly manualHolidayType =
    signal<CompanyHolidayType>('COMPANY');

  readonly loadingPresence = signal(false);

  readonly weeklySummary =
    signal<WeeklyWorkSummaryResponse | null>(null);

  readonly ownEffectiveSchedule =
    signal<EffectiveWorkScheduleResponse | null>(null);

  readonly loadingOwnEffectiveSchedule =
    signal(false);

  readonly effectiveScheduleDate = signal(
    this.getCurrentDate()
  );

  readonly weeklyWorkBalance =
    signal<WeeklyWorkBalanceResponse | null>(null);

  readonly loadingWeeklyWorkBalance = signal(false);

  readonly companyScheduledShifts =
    signal<ScheduledShiftResponse[]>([]);

  readonly loadingScheduledShifts = signal(false);
  readonly savingScheduledShift = signal(false);

  readonly deletingScheduledShiftId =
    signal<number | null>(null);

  readonly selectedShiftEmployeeId =
    signal<number | null>(null);

  readonly scheduledShiftDate = signal(
    this.getCurrentDate()
  );

  readonly savingWorkCenter = signal(false);

  readonly workCenterName = signal('');
  readonly workCenterAddress = signal('');

  readonly workCenterMunicipalityName = signal('');
  readonly workCenterProvinceName = signal('');
  readonly workCenterMunicipalityCode = signal('');

  readonly workCenterRegionCode = signal('');
  readonly workCenterRegionName = signal('');

  readonly scheduledShiftStartTime = signal('09:00');
  readonly scheduledShiftEndTime = signal('17:00');
  readonly scheduledShiftNotes = signal('');

  readonly scheduledShiftMonth = signal(
    this.getCurrentMonth()
  );

  readonly workCenters =
    signal<WorkCenterResponse[]>([]);

  readonly loadingWorkCenters = signal(false);

  readonly selectedHolidayWorkCenterId =
    signal<number | null>(null);

  readonly remainingWeeklySeconds = computed(() => {
    const summary = this.weeklySummary();

    if (!summary || !summary.completeContractWeek) {
      return 0;
    }

    return Math.max(
      0,
      summary.contractedSeconds -
      summary.totalWorkedSeconds
    );
  });

  readonly loadingWeeklySummary = signal(false);

  readonly summaryDate = signal(
    this.getCurrentDate()
  );

  readonly reportMonth = signal(
    this.getCurrentMonth()
  );

  readonly downloadingMonthlyReport = signal(false);
  readonly downloadingMonthlyPdf = signal(false);
  readonly downloadingCompanyPdf = signal(false);

  readonly leaveCalendarMonth = signal(
    this.getCurrentMonth()
  );

  readonly leaveCalendarDays = computed<
    LeaveCalendarDay[]
  >(() => {
    const selectedMonth = this.leaveCalendarMonth();

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      return [];
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    const firstDay = new Date(
      year,
      month - 1,
      1
    );

    /*
     * getDay():
     * domingo = 0
     * lunes = 1
     *
     * Convertimos el resultado para que
     * el calendario empiece en lunes.
     */
    const mondayOffset =
      (firstDay.getDay() + 6) % 7;

    const calendarStart = new Date(
      year,
      month - 1,
      1 - mondayOffset
    );

    return Array.from(
      { length: 42 },
      (_, index) => {
        const date = new Date(
          calendarStart.getFullYear(),
          calendarStart.getMonth(),
          calendarStart.getDate() + index
        );

        const dateValue =
          this.formatLocalDate(date);

        const requests =
          this.approvedLeaveRequests().filter(
            request =>
              request.startDate <= dateValue &&
              request.endDate >= dateValue
          );

        return {
          date: dateValue,
          dayNumber: date.getDate(),
          currentMonth:
            date.getFullYear() === year &&
            date.getMonth() === month - 1,
          requests
        };
      }
    );
  });

  readonly ownLeaveRequests =
    signal<LeaveRequestResponse[]>([]);

  readonly loadingLeaveRequests = signal(false);
  readonly submittingLeaveRequest = signal(false);
  readonly cancellingLeaveRequestId =
    signal<number | null>(null);

  readonly totalPendingAdminRequests = computed(
    () =>
      this.pendingCorrectionRequests().length +
      this.pendingLeaveRequests().length
  );

  readonly leaveType =
    signal<LeaveRequestType>('VACATION');

  readonly leaveStartDate = signal(
    this.getCurrentDate()
  );

  readonly leaveEndDate = signal(
    this.getCurrentDate()
  );

  readonly pendingLeaveRequests =
    signal<LeaveRequestResponse[]>([]);

  readonly loadingPendingLeaveRequests = signal(false);

  readonly reviewingLeaveRequestId =
    signal<number | null>(null);

  readonly leaveReviewComments =
    signal<Record<number, string>>({});

  readonly leaveReason = signal('');

  downloadOwnMonthlyPdf(): void {
    const currentUser = this.user();
    const selectedMonth = this.reportMonth();

    if (!currentUser) {
      return;
    }

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      this.errorMessage.set(
        'Selecciona un mes válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    this.downloadingMonthlyPdf.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.workSessionService
      .downloadOwnMonthlyPdf(year, month)
      .subscribe({
        next: file => {
          const fileUrl = URL.createObjectURL(file);
          const downloadLink =
            document.createElement('a');

          const safeEmail = currentUser.email.replace(
            /[^a-zA-Z0-9._-]/g,
            '_'
          );

          downloadLink.href = fileUrl;
          downloadLink.download =
            `mis-jornadas-${safeEmail}-` +
            `${selectedMonth}.pdf`;

          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
          URL.revokeObjectURL(fileUrl);

          this.downloadingMonthlyPdf.set(false);
          this.successMessage.set(
            'Informe PDF descargado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.downloadingMonthlyPdf.set(false);
          this.handleError(error);
        }
      });
  }

  downloadCompanyMonthlyPdf(): void {
    const currentUser = this.user();
    const selectedMonth = this.reportMonth();

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return;
    }

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      this.errorMessage.set(
        'Selecciona un mes válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    this.downloadingCompanyPdf.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .downloadCompanyMonthlyPdf(year, month)
      .subscribe({
        next: file => {
          const fileUrl = URL.createObjectURL(file);
          const downloadLink =
            document.createElement('a');

          downloadLink.href = fileUrl;
          downloadLink.download =
            `informe-empresa-${selectedMonth}.pdf`;

          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();

          URL.revokeObjectURL(fileUrl);

          this.downloadingCompanyPdf.set(false);
          this.successMessage.set(
            'Informe global de empresa descargado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.downloadingCompanyPdf.set(false);
          this.handleError(error);
        }
      });
  }

  readonly ownCorrectionRequests =
    signal<WorkSessionCorrectionRequestResponse[]>([]);

  readonly selectedCorrectionSession =
    signal<WorkSessionResponse | null>(null);

  readonly correctionStartedAt = signal('');
  readonly correctionEndedAt = signal('');
  readonly correctionReason = signal('');

  readonly loadingCorrectionRequests = signal(false);
  readonly submittingCorrectionRequest = signal(false);

  readonly pendingCorrectionRequests =
    signal<WorkSessionCorrectionRequestResponse[]>([]);

  readonly loadingPendingCorrections = signal(false);

  readonly reviewingCorrectionRequestId =
    signal<number | null>(null);

  readonly correctionReviewComments =
    signal<Record<number, string>>({});

  readonly user = signal<CurrentUserResponse | null>(null);
  readonly currentSession =
    signal<WorkSessionResponse | null>(null);

  readonly currentTime = signal(Date.now());

  readonly visibleCompanyHolidays = computed(() => {
    const workCenterId =
      this.selectedHolidayWorkCenterId();

    if (workCenterId === null) {
      return this.companyHolidays().filter(
        holiday => holiday.companyWide
      );
    }

    return this.companyHolidays().filter(
      holiday =>
        holiday.companyWide ||
        holiday.workCenterId === workCenterId
    );
  });


  readonly workedSeconds = computed(() => {
    const session = this.currentSession();

    if (!session) {
      return 0;
    }

    const startedAt =
      new Date(session.startedAt).getTime();

    let calculationEnd = this.currentTime();

    if (
      session.status === 'ON_BREAK' &&
      session.activeBreakStartedAt
    ) {
      calculationEnd =
        new Date(session.activeBreakStartedAt).getTime();
    }

    const elapsedSeconds = Math.floor(
      (calculationEnd - startedAt) / 1000
    );

    return Math.max(
      0,
      elapsedSeconds - session.totalBreakSeconds
    );
  });

  readonly currentBreakSeconds = computed(() => {
    const session = this.currentSession();

    if (
      !session ||
      session.status !== 'ON_BREAK' ||
      !session.activeBreakStartedAt
    ) {
      return 0;
    }

    const breakStartedAt =
      new Date(session.activeBreakStartedAt).getTime();

    return Math.max(
      0,
      Math.floor(
        (this.currentTime() - breakStartedAt) / 1000
      )
    );
  });

  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.currentTime.set(Date.now());
      });
  }

  readonly workHistory = signal<WorkSessionResponse[]>([]);
  readonly isLoading = signal(true);
  readonly isProcessing = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly approvedLeaveRequests =
    signal<LeaveRequestResponse[]>([]);

  readonly loadingApprovedLeaveRequests = signal(false);

  ngOnInit(): void {
    this.loadDashboard();
  }

  private async getOptionalWorkLocation():
    Promise<WorkSessionLocationRequest | null> {

    if (!this.workGeolocationService
      .shouldRequestLocation()) {
      return null;
    }

    try {
      return await this.workGeolocationService
        .getCurrentLocation();
    } catch {
      return null;
    }
  }

  async startWork(): Promise<void> {
    if (this.isProcessing()) {
      return;
    }

    this.isProcessing.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const location =
      await this.getOptionalWorkLocation();

    this.isProcessing.set(false);

    this.runAction(
      this.workSessionService.startWork(location),
      'Entrada registrada correctamente'
    );
  }

  startBreak(): void {
    this.runAction(
      this.workSessionService.startBreak(),
      'Pausa iniciada correctamente'
    );
  }

  endBreak(): void {
    this.runAction(
      this.workSessionService.endBreak(),
      'Pausa finalizada correctamente'
    );
  }

  async endWork(): Promise<void> {
    if (this.isProcessing()) {
      return;
    }

    this.isProcessing.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const location =
      await this.getOptionalWorkLocation();

    this.isProcessing.set(false);

    this.runAction(
      this.workSessionService.endWork(location),
      'Salida registrada correctamente'
    );
  }

  getLocationMapUrl(
    latitude: number | null,
    longitude: number | null
  ): string {
    if (latitude === null || longitude === null) {
      return '';
    }

    return 'https://www.openstreetmap.org/' +
      `?mlat=${latitude}&mlon=${longitude}` +
      `#map=18/${latitude}/${longitude}`;
  }

  formatLocationAccuracy(
    accuracy: number | null
  ): string {
    if (accuracy === null) {
      return '';
    }

    return `±${Math.round(accuracy)} m`;
  }

  formatDuration(totalSeconds: number): string {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  private loadDashboard(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.getCurrentUser().subscribe({
      next: user => {
        this.user.set(user);

        this.loadWeeklySummary();

        if (user.role === 'EMPLOYEE') {
          this.loadOwnCorrectionRequests();
          this.loadOwnLeaveRequests();
          this.loadOwnEffectiveSchedule();
          this.loadOwnWeeklyWorkBalance();
        }

        if (user.role === 'ADMIN') {
          this.loadEmployeePresence();
          this.loadPendingCorrectionRequests();
          this.loadPendingLeaveRequests();
          this.loadApprovedLeaveRequests();
          this.loadCompanyScheduledShifts();
          this.loadCompanyHolidays();
          this.loadWorkCenters();
        }

        this.loadCurrentSession();
      },
      error: () => {
        this.handleExpiredSession();
      }
    });
  }

  createWorkCenter(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const name = this.workCenterName().trim();
    const municipalityName =
      this.workCenterMunicipalityName().trim();

    const municipalityCode =
      this.workCenterMunicipalityCode().trim();

    const regionCode =
      this.workCenterRegionCode()
        .trim()
        .toUpperCase();

    const regionName =
      this.workCenterRegionName().trim();

    if (
      !name ||
      !municipalityName ||
      !regionName
    ) {
      this.errorMessage.set(
        'Completa el nombre del centro, el municipio y la comunidad autónoma.'
      );

      return;
    }

    if (!/^\d{5}$/.test(municipalityCode)) {
      this.errorMessage.set(
        'El código INE debe contener exactamente cinco números.'
      );

      return;
    }

    if (!/^ES-[A-Z]{2}$/.test(regionCode)) {
      this.errorMessage.set(
        'El código autonómico debe tener un formato como ES-GA.'
      );

      return;
    }

    const request: CreateWorkCenterRequest = {
      name,
      address:
        this.workCenterAddress().trim() || null,
      municipalityName,
      provinceName:
        this.workCenterProvinceName().trim() || null,
      municipalityCode,
      regionCode,
      regionName
    };

    this.savingWorkCenter.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.workCenterService
      .createWorkCenter(request)
      .subscribe({
        next: workCenter => {
          this.savingWorkCenter.set(false);

          this.selectedHolidayWorkCenterId.set(
            workCenter.id
          );

          this.applyWorkCenterLocation(workCenter);
          this.resetWorkCenterForm();
          this.loadWorkCenters();

          this.successMessage.set(
            `Centro "${workCenter.name}" creado correctamente.`
          );
        },
        error: (error: HttpErrorResponse) => {
          this.savingWorkCenter.set(false);
          this.handleError(error);
        }
      });
  }

  private resetWorkCenterForm(): void {
    this.workCenterName.set('');
    this.workCenterAddress.set('');
    this.workCenterMunicipalityName.set('');
    this.workCenterProvinceName.set('');
    this.workCenterMunicipalityCode.set('');
    this.workCenterRegionCode.set('');
    this.workCenterRegionName.set('');
  }

  loadWorkCenters(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    this.loadingWorkCenters.set(true);

    this.workCenterService
      .getWorkCenters()
      .subscribe({
        next: workCenters => {
          this.workCenters.set(workCenters);
          this.loadingWorkCenters.set(false);

          const selectedId =
            this.selectedHolidayWorkCenterId();

          const selectedStillExists =
            workCenters.some(
              center =>
                center.id === selectedId &&
                center.active
            );

          if (
            selectedId !== null &&
            !selectedStillExists
          ) {
            this.selectedHolidayWorkCenterId.set(null);
            this.holidayImportPreview.set(null);
          }
        },
        error: (error: HttpErrorResponse) => {
          this.loadingWorkCenters.set(false);
          this.handleError(error);
        }
      });
  }

  changeHolidayWorkCenter(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const workCenterId = Number(select.value);

    if (!Number.isInteger(workCenterId)) {
      this.selectedHolidayWorkCenterId.set(null);
      return;
    }

    const workCenter = this.workCenters().find(
      center => center.id === workCenterId
    );

    if (!workCenter) {
      return;
    }

    this.selectedHolidayWorkCenterId.set(workCenter.id);
    this.holidayImportPreview.set(null);

    this.applyWorkCenterLocation(workCenter);
  }

  private applyWorkCenterLocation(
    workCenter: WorkCenterResponse
  ): void {
    this.holidayMunicipalityCode.set(
      workCenter.municipalityCode
    );

    this.holidayRegionCode.set(
      workCenter.regionCode
    );
  }

  loadCompanyHolidays(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const year = this.holidayYear();

    this.loadingCompanyHolidays.set(true);

    this.companyHolidayService
      .getCompanyHolidays(
        `${year}-01-01`,
        `${year}-12-31`
      )
      .subscribe({
        next: holidays => {
          this.companyHolidays.set(holidays);
          this.loadingCompanyHolidays.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingCompanyHolidays.set(false);
          this.handleError(error);
        }
      });
  }

  changeHolidayYear(event: Event): void {
    const input = event.target as HTMLInputElement;
    const year = Number(input.value);

    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      return;
    }

    this.holidayYear.set(year);
    this.holidayImportPreview.set(null);
    this.loadCompanyHolidays();
  }

  changeHolidayMunicipalityCode(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.holidayMunicipalityCode.set(
      input.value.trim()
    );

    this.holidayImportPreview.set(null);
  }

  changeHolidayRegionCode(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.holidayRegionCode.set(
      input.value.trim().toUpperCase()
    );

    this.holidayImportPreview.set(null);
  }

  previewCompanyHolidays(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const request = this.getHolidayImportRequest();

    if (!request) {
      return;
    }

    this.previewingHolidays.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.companyHolidayService
      .previewImport(request)
      .subscribe({
        next: preview => {
          this.holidayImportPreview.set(preview);
          this.previewingHolidays.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.previewingHolidays.set(false);
          this.handleError(error);
        }
      });
  }

  importCompanyHolidays(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const request = this.getHolidayImportRequest();

    if (!request) {
      return;
    }

    this.importingHolidays.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.companyHolidayService
      .importHolidays(request)
      .subscribe({
        next: result => {
          this.importingHolidays.set(false);
          this.holidayImportPreview.set(null);

          this.successMessage.set(
            `Importación completada: ${result.createdHolidays} festivos nuevos y ${result.skippedHolidays} ya existentes.`
          );

          this.loadCompanyHolidays();
        },
        error: (error: HttpErrorResponse) => {
          this.importingHolidays.set(false);
          this.handleError(error);
        }
      });
  }

  private getHolidayImportRequest():
    ImportCompanyHolidaysRequest | null {
    const municipalityCode =
      this.holidayMunicipalityCode().trim();

    const regionCode =
      this.holidayRegionCode().trim().toUpperCase();

    if (!/^\d{5}$/.test(municipalityCode)) {
      this.errorMessage.set(
        'El código INE debe contener exactamente cinco números.'
      );

      return null;
    }

    if (!/^ES-[A-Z]{2}$/.test(regionCode)) {
      this.errorMessage.set(
        'El código autonómico debe tener un formato como ES-GA.'
      );

      return null;
    }

    const workCenterId =
      this.selectedHolidayWorkCenterId();

    if (workCenterId === null) {
      this.errorMessage.set(
        'Debes crear y seleccionar un centro de trabajo.'
      );

      return null;
    }

    return {
      workCenterId,
      year: this.holidayYear(),
      municipalityCode,
      regionCode
    };
  }

  loadOwnEffectiveSchedule(): void {
    if (this.user()?.role !== 'EMPLOYEE') {
      return;
    }

    this.loadingOwnEffectiveSchedule.set(true);

    this.workScheduleService
      .getOwnEffectiveDay(
        this.effectiveScheduleDate()
      )
      .subscribe({
        next: schedule => {
          this.ownEffectiveSchedule.set(schedule);
          this.loadingOwnEffectiveSchedule.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingOwnEffectiveSchedule.set(false);

          if (error.status === 404) {
            this.ownEffectiveSchedule.set(null);
            return;
          }

          this.handleError(error);
        }
      });
  }

  changeEffectiveScheduleDate(
    event: Event
  ): void {
    const input = event.target as HTMLInputElement;

    if (!input.value) {
      return;
    }

    this.effectiveScheduleDate.set(input.value);
    this.loadOwnEffectiveSchedule();
  }

  getEffectiveScheduleScopeLabel(
    scope: ScheduleScope
  ): string {
    switch (scope) {
      case 'CONTRACT':
        return 'Horario del contrato';

      case 'MONTH':
        return 'Horario mensual';

      case 'WEEK':
        return 'Horario semanal';

      case 'DAY':
        return 'Horario específico del día';
    }
  }

  private loadCurrentSession(): void {
    this.workSessionService.getCurrent().subscribe({
      next: session => {
        this.currentSession.set(session);
        this.loadHistory();
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.handleError(error);
      }
    });
  }

  private loadHistory(): void {
    this.workSessionService.getHistory().subscribe({
      next: history => {
        this.workHistory.set(history);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.handleError(error);
      }
    });
  }

  private runAction(
    action: Observable<WorkSessionResponse>,
    successMessage: string
  ): void {
    if (this.isProcessing()) {
      return;
    }

    this.isProcessing.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    action.subscribe({
      next: session => {
        this.currentSession.set(
          session.status === 'COMPLETED'
            ? null
            : session
        );

        this.workHistory.update(history => [
          session,
          ...history.filter(item => item.id !== session.id)
        ]);

        this.successMessage.set(successMessage);
        this.isProcessing.set(false);
        this.loadHistory();
        this.loadWeeklySummary();
        this.loadOwnWeeklyWorkBalance();
      },
      error: (error: HttpErrorResponse) => {
        this.isProcessing.set(false);
        this.handleError(error);
      }
    });
  }

  loadWeeklySummary(): void {
    if (this.user()?.role !== 'EMPLOYEE') {
      this.weeklySummary.set(null);
      this.loadingWeeklySummary.set(false);
      return;
    }

    this.loadingWeeklySummary.set(true);

    this.workSessionService
      .getOwnWeeklySummary(this.summaryDate())
      .subscribe({
        next: summary => {
          this.weeklySummary.set(summary);
          this.loadingWeeklySummary.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingWeeklySummary.set(false);
          this.handleError(error);
        }
      });
  }

  changeSummaryDate(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.value) {
      return;
    }

    this.summaryDate.set(input.value);

    this.loadWeeklySummary();
    this.loadOwnWeeklyWorkBalance();
  }

  loadEmployeePresence(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    this.loadingPresence.set(true);

    this.employeeService.getEmployeePresence().subscribe({
      next: presence => {
        this.employeePresence.set(presence);
        this.loadingPresence.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.loadingPresence.set(false);
        this.handleError(error);
      }
    });
  }

  countPresenceStatus(
    status: EmployeeWorkStatus
  ): number {
    return this.employeePresence().filter(
      employee => employee.workStatus === status
    ).length;
  }

  getPresenceLabel(
    status: EmployeeWorkStatus
  ): string {
    switch (status) {
      case 'WORKING':
        return 'Trabajando';

      case 'ON_BREAK':
        return 'En pausa';

      case 'COMPLETED':
        return 'Jornada finalizada';

      case 'DISABLED':
        return 'Cuenta desactivada';

      default:
        return 'Sin iniciar';
    }
  }

  changeReportMonth(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.value) {
      this.reportMonth.set(input.value);
    }
  }

  downloadOwnMonthlyReport(): void {
    const currentUser = this.user();
    const selectedMonth = this.reportMonth();

    if (!currentUser) {
      return;
    }

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      this.errorMessage.set(
        'Selecciona un mes válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    this.downloadingMonthlyReport.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.workSessionService
      .downloadOwnMonthlyReport(year, month)
      .subscribe({
        next: file => {
          const fileUrl = URL.createObjectURL(file);
          const downloadLink =
            document.createElement('a');

          downloadLink.href = fileUrl;
          const safeEmail = currentUser.email.replace(
            /[^a-zA-Z0-9._-]/g,
            '_'
          );

          downloadLink.download =
            `mis-jornadas-${safeEmail}-${selectedMonth}.csv`;

          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
          URL.revokeObjectURL(fileUrl);

          this.downloadingMonthlyReport.set(false);
          this.successMessage.set(
            'Informe mensual descargado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.downloadingMonthlyReport.set(false);
          this.handleError(error);
        }
      });
  }

  openCorrectionRequest(
    session: WorkSessionResponse
  ): void {
    if (
      session.status !== 'COMPLETED' ||
      !session.endedAt
    ) {
      return;
    }

    this.selectedCorrectionSession.set(session);

    this.correctionStartedAt.set(
      this.toDatetimeLocal(session.startedAt)
    );

    this.correctionEndedAt.set(
      this.toDatetimeLocal(session.endedAt)
    );

    this.correctionReason.set('');
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  closeCorrectionRequest(): void {
    if (this.submittingCorrectionRequest()) {
      return;
    }

    this.selectedCorrectionSession.set(null);
    this.correctionStartedAt.set('');
    this.correctionEndedAt.set('');
    this.correctionReason.set('');
  }

  changeCorrectionStartedAt(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.correctionStartedAt.set(input.value);
  }

  changeCorrectionEndedAt(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.correctionEndedAt.set(input.value);
  }

  changeCorrectionReason(event: Event): void {
    const input = event.target as HTMLTextAreaElement;
    this.correctionReason.set(input.value);
  }

  submitCorrectionRequest(): void {
    const session = this.selectedCorrectionSession();
    const startedAt = this.correctionStartedAt();
    const endedAt = this.correctionEndedAt();
    const reason = this.correctionReason().trim();

    if (!session || !startedAt || !endedAt) {
      this.errorMessage.set(
        'Debes indicar la entrada y la salida.'
      );
      return;
    }

    if (reason.length < 5) {
      this.errorMessage.set(
        'El motivo debe tener al menos 5 caracteres.'
      );
      return;
    }

    const startedDate = new Date(startedAt);
    const endedDate = new Date(endedAt);

    if (endedDate <= startedDate) {
      this.errorMessage.set(
        'La salida debe ser posterior a la entrada.'
      );
      return;
    }

    const request: SubmitWorkSessionCorrectionRequest = {
      requestedStartedAt: startedDate.toISOString(),
      requestedEndedAt: endedDate.toISOString(),
      reason
    };

    this.submittingCorrectionRequest.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.correctionRequestService
      .submitRequest(session.id, request)
      .subscribe({
        next: correctionRequest => {
          this.ownCorrectionRequests.update(requests => [
            correctionRequest,
            ...requests
          ]);

          this.submittingCorrectionRequest.set(false);
          this.closeCorrectionRequest();

          this.successMessage.set(
            'Solicitud de corrección enviada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.submittingCorrectionRequest.set(false);
          this.handleError(error);
        }
      });
  }

  loadOwnCorrectionRequests(): void {
    if (this.user()?.role !== 'EMPLOYEE') {
      return;
    }

    this.loadingCorrectionRequests.set(true);

    this.correctionRequestService
      .getOwnRequests()
      .subscribe({
        next: requests => {
          this.ownCorrectionRequests.set(requests);
          this.loadingCorrectionRequests.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingCorrectionRequests.set(false);
          this.handleError(error);
        }
      });
  }

  getCorrectionStatusLabel(
    status: WorkSessionCorrectionRequestResponse['status']
  ): string {
    switch (status) {
      case 'PENDING':
        return 'Pendiente';

      case 'APPROVED':
        return 'Aprobada';

      case 'REJECTED':
        return 'Rechazada';
    }
  }

  hasPendingCorrectionRequest(
    workSessionId: number
  ): boolean {
    return this.ownCorrectionRequests().some(
      request =>
        request.workSessionId === workSessionId &&
        request.status === 'PENDING'
    );
  }

  private toDatetimeLocal(isoDate: string): string {
    const date = new Date(isoDate);

    const year = date.getFullYear();
    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');
    const day = String(
      date.getDate()
    ).padStart(2, '0');
    const hours = String(
      date.getHours()
    ).padStart(2, '0');
    const minutes = String(
      date.getMinutes()
    ).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  changeLeaveType(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.leaveType.set(
      select.value as LeaveRequestType
    );
  }

  changeLeaveStartDate(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.leaveStartDate.set(input.value);

    if (
      this.leaveEndDate() &&
      this.leaveEndDate() < input.value
    ) {
      this.leaveEndDate.set(input.value);
    }
  }

  changeLeaveEndDate(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.leaveEndDate.set(input.value);
  }

  changeLeaveReason(event: Event): void {
    const input = event.target as HTMLTextAreaElement;
    this.leaveReason.set(input.value);
  }

  submitLeaveRequest(): void {
    const startDate = this.leaveStartDate();
    const endDate = this.leaveEndDate();
    const reason = this.leaveReason().trim();

    if (!startDate || !endDate) {
      this.errorMessage.set(
        'Debes indicar las fechas de la ausencia.'
      );
      return;
    }

    if (endDate < startDate) {
      this.errorMessage.set(
        'La fecha final no puede ser anterior a la inicial.'
      );
      return;
    }

    if (reason.length < 5) {
      this.errorMessage.set(
        'El motivo debe tener al menos 5 caracteres.'
      );
      return;
    }

    const request: CreateLeaveRequest = {
      type: this.leaveType(),
      startDate,
      endDate,
      reason
    };

    this.submittingLeaveRequest.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.leaveRequestService
      .createRequest(request)
      .subscribe({
        next: leaveRequest => {
          this.ownLeaveRequests.update(requests => [
            leaveRequest,
            ...requests
          ]);

          this.leaveReason.set('');
          this.submittingLeaveRequest.set(false);

          this.successMessage.set(
            'Solicitud de ausencia enviada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.submittingLeaveRequest.set(false);
          this.handleError(error);
        }
      });
  }

  loadOwnLeaveRequests(): void {
    if (this.user()?.role !== 'EMPLOYEE') {
      return;
    }

    this.loadingLeaveRequests.set(true);

    this.leaveRequestService
      .getOwnRequests()
      .subscribe({
        next: requests => {
          this.ownLeaveRequests.set(requests);
          this.loadingLeaveRequests.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingLeaveRequests.set(false);
          this.handleError(error);
        }
      });
  }

  cancelLeaveRequest(requestId: number): void {
    if (this.cancellingLeaveRequestId() !== null) {
      return;
    }

    this.cancellingLeaveRequestId.set(requestId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.leaveRequestService
      .cancelRequest(requestId)
      .subscribe({
        next: updatedRequest => {
          this.ownLeaveRequests.update(requests =>
            requests.map(request =>
              request.id === updatedRequest.id
                ? updatedRequest
                : request
            )
          );

          this.cancellingLeaveRequestId.set(null);
          this.successMessage.set(
            'Solicitud cancelada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.cancellingLeaveRequestId.set(null);
          this.handleError(error);
        }
      });
  }

  getLeaveTypeLabel(
    type: LeaveRequestType
  ): string {
    switch (type) {
      case 'VACATION':
        return 'Vacaciones';

      case 'MEDICAL_LEAVE':
        return 'Permiso médico';

      case 'PERSONAL_LEAVE':
        return 'Permiso personal';

      case 'OTHER':
        return 'Otra ausencia';
    }
  }

  getLeaveStatusLabel(
    status: LeaveRequestResponse['status']
  ): string {
    switch (status) {
      case 'PENDING':
        return 'Pendiente';

      case 'APPROVED':
        return 'Aprobada';

      case 'REJECTED':
        return 'Rechazada';

      case 'CANCELLED':
        return 'Cancelada';
    }
  }

  loadPendingLeaveRequests(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    this.loadingPendingLeaveRequests.set(true);

    this.leaveRequestService
      .getPendingRequests()
      .subscribe({
        next: requests => {
          this.pendingLeaveRequests.set(requests);
          this.loadingPendingLeaveRequests.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingPendingLeaveRequests.set(false);
          this.handleError(error);
        }
      });
  }

  changeLeaveReviewComment(
    requestId: number,
    event: Event
  ): void {
    const input = event.target as HTMLTextAreaElement;

    this.leaveReviewComments.update(comments => ({
      ...comments,
      [requestId]: input.value
    }));
  }

  approveLeaveRequest(requestId: number): void {
    if (this.reviewingLeaveRequestId() !== null) {
      return;
    }

    const comment =
      this.leaveReviewComments()[requestId]?.trim() ||
      null;

    this.reviewingLeaveRequestId.set(requestId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.leaveRequestService
      .approveRequest(requestId, comment)
      .subscribe({
        next: () => {
          this.removePendingLeaveRequest(requestId);
          this.reviewingLeaveRequestId.set(null);

          this.successMessage.set(
            'Solicitud de ausencia aprobada correctamente.'
          );
          this.loadApprovedLeaveRequests();
        },
        error: (error: HttpErrorResponse) => {
          this.reviewingLeaveRequestId.set(null);
          this.handleError(error);
        }
      });
  }

  rejectLeaveRequest(requestId: number): void {
    if (this.reviewingLeaveRequestId() !== null) {
      return;
    }

    const comment =
      this.leaveReviewComments()[requestId]?.trim() ||
      '';

    if (!comment) {
      this.errorMessage.set(
        'Debes indicar el motivo del rechazo.'
      );
      return;
    }

    this.reviewingLeaveRequestId.set(requestId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.leaveRequestService
      .rejectRequest(requestId, comment)
      .subscribe({
        next: () => {
          this.removePendingLeaveRequest(requestId);
          this.reviewingLeaveRequestId.set(null);

          this.successMessage.set(
            'Solicitud de ausencia rechazada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.reviewingLeaveRequestId.set(null);
          this.handleError(error);
        }
      });
  }

  private removePendingLeaveRequest(
    requestId: number
  ): void {
    this.pendingLeaveRequests.update(requests =>
      requests.filter(request => request.id !== requestId)
    );

    this.leaveReviewComments.update(comments => {
      const updatedComments = { ...comments };
      delete updatedComments[requestId];

      return updatedComments;
    });
  }

  changeLeaveCalendarMonth(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.value) {
      return;
    }

    this.leaveCalendarMonth.set(input.value);
    this.loadApprovedLeaveRequests();
  }

  loadApprovedLeaveRequests(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const selectedMonth = this.leaveCalendarMonth();
    const match = /^(\d{4})-(\d{2})$/.exec(selectedMonth);

    if (!match) {
      this.errorMessage.set(
        'Selecciona un mes válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    const startDate =
      `${year}-${String(month).padStart(2, '0')}-01`;

    const lastDay = new Date(
      year,
      month,
      0
    ).getDate();

    const endDate =
      `${year}-${String(month).padStart(2, '0')}-` +
      `${String(lastDay).padStart(2, '0')}`;

    this.loadingApprovedLeaveRequests.set(true);

    this.leaveRequestService
      .getApprovedForPeriod(startDate, endDate)
      .subscribe({
        next: requests => {
          this.approvedLeaveRequests.set(requests);
          this.loadingApprovedLeaveRequests.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingApprovedLeaveRequests.set(false);
          this.handleError(error);
        }
      });
  }

  changeShiftEmployee(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const employeeId = Number(select.value);

    this.selectedShiftEmployeeId.set(
      Number.isFinite(employeeId) && employeeId > 0
        ? employeeId
        : null
    );
  }

  changeScheduledShiftDate(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.scheduledShiftDate.set(input.value);
  }

  changeScheduledShiftStartTime(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.scheduledShiftStartTime.set(input.value);
  }

  changeScheduledShiftEndTime(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.scheduledShiftEndTime.set(input.value);
  }

  changeScheduledShiftNotes(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.scheduledShiftNotes.set(textarea.value);
  }

  changeScheduledShiftMonth(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.value) {
      return;
    }

    this.scheduledShiftMonth.set(input.value);
    this.loadCompanyScheduledShifts();
  }

  createScheduledShift(): void {
    const employeeId = this.selectedShiftEmployeeId();
    const shiftDate = this.scheduledShiftDate();
    const startTime = this.scheduledShiftStartTime();
    const endTime = this.scheduledShiftEndTime();

    if (!employeeId || !shiftDate || !startTime || !endTime) {
      this.errorMessage.set(
        'Selecciona el trabajador, la fecha y el horario'
      );
      return;
    }

    const start = new Date(
      `${shiftDate}T${startTime}:00`
    );

    let endDate = shiftDate;

    if (endTime <= startTime) {
      const nextDay = new Date(`${shiftDate}T12:00:00`);
      nextDay.setDate(nextDay.getDate() + 1);
      endDate = this.formatLocalDate(nextDay);
    }

    const end = new Date(
      `${endDate}T${endTime}:00`
    );

    const request: CreateScheduledShiftRequest = {
      employeeId,
      shiftDate,
      scheduledStartedAt: start.toISOString(),
      scheduledEndedAt: end.toISOString(),
      breakName: null,
      breakStartedAt: null,
      breakEndedAt: null,
      breakCountsAsWork: null,
      holidayCompensationType: null,
      notes: this.scheduledShiftNotes().trim() || null
    };

    this.savingScheduledShift.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.scheduledShiftService
      .createShift(request)
      .subscribe({
        next: () => {
          this.savingScheduledShift.set(false);
          this.scheduledShiftNotes.set('');

          this.successMessage.set(
            'Turno programado correctamente'
          );

          this.loadCompanyScheduledShifts();
        },
        error: (error: HttpErrorResponse) => {
          this.savingScheduledShift.set(false);
          this.handleError(error);
        }
      });
  }

  deleteScheduledShift(shiftId: number): void {
    const confirmed = window.confirm(
      '¿Quieres eliminar este turno programado?'
    );

    if (!confirmed) {
      return;
    }

    this.deletingScheduledShiftId.set(shiftId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.scheduledShiftService
      .deleteShift(shiftId)
      .subscribe({
        next: () => {
          this.deletingScheduledShiftId.set(null);

          this.successMessage.set(
            'Turno programado eliminado'
          );

          this.loadCompanyScheduledShifts();
        },
        error: (error: HttpErrorResponse) => {
          this.deletingScheduledShiftId.set(null);
          this.handleError(error);
        }
      });
  }

  loadCompanyScheduledShifts(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    const [year, month] = this.scheduledShiftMonth()
      .split('-')
      .map(Number);

    if (!year || !month) {
      return;
    }

    const startDate =
      `${year}-${String(month).padStart(2, '0')}-01`;

    const lastDay = new Date(year, month, 0).getDate();

    const endDate =
      `${year}-${String(month).padStart(2, '0')}-` +
      `${String(lastDay).padStart(2, '0')}`;

    this.loadingScheduledShifts.set(true);

    this.scheduledShiftService
      .getCompanyShifts(startDate, endDate)
      .subscribe({
        next: shifts => {
          this.companyScheduledShifts.set(shifts);
          this.loadingScheduledShifts.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingScheduledShifts.set(false);
          this.handleError(error);
        }
      });
  }

  loadOwnWeeklyWorkBalance(): void {
    if (this.user()?.role !== 'EMPLOYEE') {
      return;
    }

    this.loadingWeeklyWorkBalance.set(true);

    this.workBalanceService
      .getOwnWeeklyBalance(this.summaryDate())
      .subscribe({
        next: balance => {
          this.weeklyWorkBalance.set(balance);
          this.loadingWeeklyWorkBalance.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingWeeklyWorkBalance.set(false);
          this.handleError(error);
        }
      });
  }

  private handleError(error: HttpErrorResponse): void {
    if (error.status === 401) {
      this.handleExpiredSession();
      return;
    }

    this.errorMessage.set(
      error.error?.detail ||
      error.error?.message ||
      'No se pudo completar la operación'
    );
  }

  private handleExpiredSession(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  private getCurrentDate(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');
    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private getCurrentMonth(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    return `${year}-${month}`;
  }

  loadPendingCorrectionRequests(): void {
    if (this.user()?.role !== 'ADMIN') {
      return;
    }

    this.loadingPendingCorrections.set(true);

    this.correctionRequestService
      .getPendingRequests()
      .subscribe({
        next: requests => {
          this.pendingCorrectionRequests.set(requests);
          this.loadingPendingCorrections.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingPendingCorrections.set(false);
          this.handleError(error);
        }
      });
  }

  changeCorrectionReviewComment(
    requestId: number,
    event: Event
  ): void {
    const input = event.target as HTMLTextAreaElement;

    this.correctionReviewComments.update(comments => ({
      ...comments,
      [requestId]: input.value
    }));
  }

  approveCorrectionRequest(
    requestId: number
  ): void {
    if (this.reviewingCorrectionRequestId() !== null) {
      return;
    }

    const comment =
      this.correctionReviewComments()[requestId]?.trim() ||
      null;

    this.reviewingCorrectionRequestId.set(requestId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.correctionRequestService
      .approveRequest(requestId, comment)
      .subscribe({
        next: () => {
          this.removePendingCorrectionRequest(requestId);

          this.reviewingCorrectionRequestId.set(null);
          this.successMessage.set(
            'Solicitud aprobada y jornada actualizada.'
          );

          this.loadEmployeePresence();
        },
        error: (error: HttpErrorResponse) => {
          this.reviewingCorrectionRequestId.set(null);
          this.handleError(error);
        }
      });
  }

  rejectCorrectionRequest(
    requestId: number
  ): void {
    if (this.reviewingCorrectionRequestId() !== null) {
      return;
    }

    const comment =
      this.correctionReviewComments()[requestId]?.trim() ||
      '';

    if (!comment) {
      this.errorMessage.set(
        'Debes indicar el motivo del rechazo.'
      );
      return;
    }

    this.reviewingCorrectionRequestId.set(requestId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.correctionRequestService
      .rejectRequest(requestId, comment)
      .subscribe({
        next: () => {
          this.removePendingCorrectionRequest(requestId);

          this.reviewingCorrectionRequestId.set(null);
          this.successMessage.set(
            'Solicitud rechazada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.reviewingCorrectionRequestId.set(null);
          this.handleError(error);
        }
      });
  }

  private removePendingCorrectionRequest(
    requestId: number
  ): void {
    this.pendingCorrectionRequests.update(requests =>
      requests.filter(request => request.id !== requestId)
    );

    this.correctionReviewComments.update(comments => {
      const updatedComments = { ...comments };
      delete updatedComments[requestId];

      return updatedComments;
    });
  }

  scrollToPendingCorrections(): void {
    document
      .getElementById('pendingCorrectionsSection')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  scrollToPendingLeaveRequests(): void {
    document
      .getElementById('pendingLeaveRequestsSection')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  private formatLocalDate(date: Date): string {
    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}