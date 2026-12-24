import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { WorkSessionResponse } from '../../core/models/work-session.model';
import { AuthService } from '../../core/services/auth';
import { EmployeeService } from '../../core/services/employee';
import {
  EmploymentContractResponse,
  EmploymentType
} from '../../core/models/employment-contract.model';
import { WeeklyWorkSummaryResponse } from
  '../../core/models/weekly-work-summary.model';
import { WeeklyWorkBalanceResponse } from
  '../../core/models/weekly-work-balance.model';

import { WorkBalanceService } from
  '../../core/services/work-balance';
import {
  EmployeePresenceResponse,
  EmployeeResponse,
  EmployeeWorkStatus
} from '../../core/models/employee.model';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';
import {
  WorkSessionCorrectionResponse
} from '../../core/models/work-session-correction.model';

import {
  CreateScheduledShiftRequest,
  HolidayWorkCompensationType,
  ScheduledShiftResponse,
  UpdateScheduledShiftRequest
} from '../../core/models/scheduled-shift.model';

import { ScheduledShiftService } from
  '../../core/services/scheduled-shift';

import {
  CreateWorkSchedulePlanRequest,
  ScheduleDayOfWeek,
  ScheduleScope,
  WorkScheduleDayRequest,
  WorkSchedulePlanResponse
} from '../../core/models/work-schedule.model';

import { WorkScheduleService } from
  '../../core/services/work-schedule';

import { WorkCenterResponse } from
  '../../core/models/work-center.model';

import { WorkCenterService } from
  '../../core/services/work-center';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    DatePipe
  ],
  templateUrl: './employees.html',
  styleUrl: './employees.scss'
})
export class Employees implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly workCenterService =
    inject(WorkCenterService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly scheduledShiftService =
    inject(ScheduledShiftService);
  private readonly workScheduleService =
    inject(WorkScheduleService);

  private readonly workBalanceService =
    inject(WorkBalanceService);

  readonly employees = signal<EmployeeResponse[]>([]);
  readonly loading = signal(true);
  readonly updatingEmployeeId = signal<number | null>(null);
  readonly workCenters = signal<WorkCenterResponse[]>([]);
  readonly loadingWorkCenters = signal(false);

  readonly updatingWorkCenterEmployeeId =
    signal<number | null>(null);
  readonly submitting = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly employeeContracts =
    signal<EmploymentContractResponse[]>([]);
  readonly employeePresence =
    signal<EmployeePresenceResponse[]>([]);

  readonly loadingPresence = signal(false);

  readonly loadingContracts = signal(false);
  readonly submittingContract = signal(false);
  readonly weeklySummary =
    signal<WeeklyWorkSummaryResponse | null>(null);

  readonly weeklyWorkBalance =
    signal<WeeklyWorkBalanceResponse | null>(null);

  readonly loadingWeeklyWorkBalance = signal(false);

  readonly workSchedulePlans =
    signal<WorkSchedulePlanResponse[]>([]);

  readonly loadingWorkSchedulePlans =
    signal(false);

  readonly savingWorkSchedulePlan =
    signal(false);

  readonly deactivatingWorkSchedulePlanId =
    signal<number | null>(null);

  readonly selectedScheduleScope =
    signal<ScheduleScope>('CONTRACT');

  readonly loadingWeeklySummary = signal(false);
  readonly endingContract = signal(false);
  readonly weeklySummaryForm =
    this.formBuilder.nonNullable.group({
      date: [
        this.getCurrentDate(),
        Validators.required
      ]
    });
  readonly monthlyReportForm =
    this.formBuilder.nonNullable.group({
      month: [
        this.getCurrentMonth(),
        Validators.required
      ]
    });
  readonly selectedEmployee =
    signal<EmployeeResponse | null>(null);

  readonly employeeHistory =
    signal<WorkSessionResponse[]>([]);

  readonly loadingHistory = signal(false);

  readonly employeeScheduledShifts =
    signal<ScheduledShiftResponse[]>([]);

  readonly loadingScheduledShifts = signal(false);
  readonly savingScheduledShift = signal(false);

  readonly deletingScheduledShiftId =
    signal<number | null>(null);

  readonly updatingScheduledShiftId =
    signal<number | null>(null);

  readonly scheduleDayDefinitions: Array<{
    value: ScheduleDayOfWeek;
    label: string;
  }> = [
      { value: 'MONDAY', label: 'Lunes' },
      { value: 'TUESDAY', label: 'Martes' },
      { value: 'WEDNESDAY', label: 'Miércoles' },
      { value: 'THURSDAY', label: 'Jueves' },
      { value: 'FRIDAY', label: 'Viernes' },
      { value: 'SATURDAY', label: 'Sábado' },
      { value: 'SUNDAY', label: 'Domingo' }
    ];

  readonly scheduledShiftForm =
    this.formBuilder.nonNullable.group({
      shiftDate: [
        this.getCurrentDate(),
        Validators.required
      ],
      startTime: [
        '09:00',
        Validators.required
      ],
      endTime: [
        '17:00',
        Validators.required
      ],
      hasBreak: [false],
      breakName: [
        'Pausa para comer',
        Validators.maxLength(100)
      ],
      breakStartTime: ['14:00'],
      breakEndTime: ['14:30'],
      breakCountsAsWork: [false],
      holidayCompensationType:
        this.formBuilder.nonNullable.control<
          HolidayWorkCompensationType | ''
        >(''),
      notes: [
        '',
        Validators.maxLength(500)
      ]
    });

  readonly scheduledShiftMonthForm =
    this.formBuilder.nonNullable.group({
      month: [
        this.getCurrentMonth(),
        Validators.required
      ]
    });

  readonly selectedWorkSession =
    signal<WorkSessionResponse | null>(null);

  readonly workSessionCorrections =
    signal<WorkSessionCorrectionResponse[]>([]);

  readonly loadingCorrections = signal(false);
  readonly submittingCorrection = signal(false);

  readonly showManualWorkSessionForm = signal(false);
  readonly submittingManualWorkSession = signal(false);

  readonly employeeForm = this.formBuilder.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  });

  readonly workScheduleForm =
    this.formBuilder.nonNullable.group({
      employmentContractId: [''],

      scope: [
        'CONTRACT' as ScheduleScope,
        Validators.required
      ],

      validFrom: [
        this.getCurrentDate(),
        Validators.required
      ],

      validUntil: [''],

      days: this.formBuilder.array(
        this.scheduleDayDefinitions.map(
          (day, index) =>
            this.formBuilder.nonNullable.group({
              dayOfWeek: [day.value],

              workingDay: [index < 5],

              startTime: ['09:00'],

              endTime: ['17:30'],

              endsNextDay: [false],

              notes: [
                '',
                Validators.maxLength(500)
              ],

              breaks: this.formBuilder.array(
                index < 5
                  ? [this.createWorkScheduleBreakGroup()]
                  : []
              )
            })
        )
      )
    });

  private createWorkScheduleBreakGroup() {
    return this.formBuilder.nonNullable.group({
      name: [
        'Pausa para comer',
        [
          Validators.required,
          Validators.maxLength(100)
        ]
      ],

      startTime: [
        '14:00',
        Validators.required
      ],

      endTime: [
        '14:30',
        Validators.required
      ],

      countsAsWork: [false]
    });
  }

  getWorkScheduleBreakControls(
    dayIndex: number
  ) {
    return this.workScheduleDayControls[
      dayIndex
    ].controls.breaks.controls;
  }

  addWorkScheduleBreak(
    dayIndex: number
  ): void {
    this.workScheduleDayControls[
      dayIndex
    ].controls.breaks.push(
      this.createWorkScheduleBreakGroup()
    );
  }

  removeWorkScheduleBreak(
    dayIndex: number,
    breakIndex: number
  ): void {
    this.workScheduleDayControls[
      dayIndex
    ].controls.breaks.removeAt(breakIndex);
  }

  readonly contractForm = this.formBuilder.nonNullable.group({
    weeklyHours: [
      40,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(168)
      ]
    ],
    employmentType:
      this.formBuilder.nonNullable.control<EmploymentType>(
        'FULL_TIME',
        Validators.required
      ),
    validFrom: [
      this.getCurrentDate(),
      Validators.required
    ]
  });

  readonly endContractForm =
    this.formBuilder.nonNullable.group({
      validUntil: [
        this.getCurrentDate(),
        Validators.required
      ]
    });

  readonly correctionForm =
    this.formBuilder.nonNullable.group({
      startedAt: ['', Validators.required],
      endedAt: ['', Validators.required],
      reason: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(500)
        ]
      ]
    });

  readonly manualWorkSessionForm =
    this.formBuilder.nonNullable.group({
      startedAt: ['', Validators.required],
      endedAt: ['', Validators.required],
      reason: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(500)
        ]
      ],
      breaks: this.formBuilder.array<
        ReturnType<typeof this.createManualBreakForm>
      >([])
    });

  readonly downloadingMonthlyReport = signal(false);
  readonly downloadingMonthlyPdf = signal(false);

  downloadMonthlyPdf(): void {
    const employee = this.selectedEmployee();

    if (!employee || this.monthlyReportForm.invalid) {
      this.errorMessage.set(
        'Selecciona un mes válido para descargar el informe.'
      );
      return;
    }

    const selectedMonth =
      this.monthlyReportForm.controls.month.value;

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      this.errorMessage.set(
        'El formato del mes seleccionado no es válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    this.downloadingMonthlyPdf.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .downloadMonthlyPdf(
        employee.id,
        year,
        month
      )
      .subscribe({
        next: file => {
          const fileUrl = URL.createObjectURL(file);
          const downloadLink =
            document.createElement('a');

          downloadLink.href = fileUrl;
          downloadLink.download =
            `jornadas-${employee.firstName}-` +
            `${employee.lastName}-` +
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

  ngOnInit(): void {
    this.loadEmployees();
    this.loadEmployeePresence();
    this.loadWorkCenters();
  }

  loadWorkCenters(): void {
    this.loadingWorkCenters.set(true);

    this.workCenterService
      .getWorkCenters()
      .subscribe({
        next: workCenters => {
          this.workCenters.set(
            workCenters.filter(center => center.active)
          );
          this.loadingWorkCenters.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingWorkCenters.set(false);
          this.handleError(error);
        }
      });
  }

  changeEmployeeWorkCenter(
    employee: EmployeeResponse,
    event: Event
  ): void {
    const select = event.target as HTMLSelectElement;
    const workCenterId = Number(select.value);

    if (!workCenterId) {
      select.value =
        employee.workCenterId?.toString() ?? '';
      return;
    }

    this.updatingWorkCenterEmployeeId.set(employee.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .assignEmployeeWorkCenter(
        employee.id,
        { workCenterId }
      )
      .subscribe({
        next: updatedEmployee => {
          this.employees.update(employees =>
            employees.map(currentEmployee =>
              currentEmployee.id === updatedEmployee.id
                ? updatedEmployee
                : currentEmployee
            )
          );

          this.updatingWorkCenterEmployeeId.set(null);

          this.successMessage.set(
            `Centro asignado a ` +
            `${updatedEmployee.firstName} correctamente.`
          );
        },
        error: (error: HttpErrorResponse) => {
          this.updatingWorkCenterEmployeeId.set(null);

          select.value =
            employee.workCenterId?.toString() ?? '';

          this.handleError(error);
        }
      });
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService.getEmployees().subscribe({
      next: employees => {
        this.employees.set(employees);
        this.loading.set(false);

        const employeeId = Number(
          this.route.snapshot.queryParamMap.get(
            'employeeId'
          )
        );

        if (employeeId) {
          const selectedEmployee = employees.find(
            employee => employee.id === employeeId
          );

          if (selectedEmployee) {
            this.viewEmployeeHistory(selectedEmployee);
          }
        }
      },
      error: (error: HttpErrorResponse) => {
        this.loading.set(false);
        this.handleError(error);
      }
    });
  }

  submit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      this.errorMessage.set(
        'Revisa los datos del formulario antes de continuar.'
      );
      return;
    }

    const formValue = this.employeeForm.getRawValue();

    if (formValue.password !== formValue.confirmPassword) {
      this.errorMessage.set('Las contraseñas no coinciden.');
      return;
    }

    this.submitting.set(true);

    this.employeeService.createEmployee({
      firstName: formValue.firstName.trim(),
      lastName: formValue.lastName.trim(),
      email: formValue.email.trim().toLowerCase(),
      password: formValue.password
    }).subscribe({
      next: (employee) => {
        const updatedEmployees = [...this.employees(), employee];

        updatedEmployees.sort((first, second) => {
          const lastNameComparison = first.lastName.localeCompare(
            second.lastName
          );

          if (lastNameComparison !== 0) {
            return lastNameComparison;
          }

          return first.firstName.localeCompare(second.firstName);
        });

        this.employees.set(updatedEmployees);

        this.employeeForm.reset({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          confirmPassword: ''
        });

        this.submitting.set(false);
        this.successMessage.set('Trabajador creado correctamente.');
      },
      error: (error: HttpErrorResponse) => {
        this.submitting.set(false);
        this.handleError(error);
      }
    });
  }

  toggleEmployeeStatus(employee: EmployeeResponse): void {
    if (this.updatingEmployeeId() !== null) {
      return;
    }

    const newEnabledStatus = !employee.enabled;

    this.updatingEmployeeId.set(employee.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .updateEmployeeStatus(employee.id, newEnabledStatus)
      .subscribe({
        next: updatedEmployee => {
          this.employees.update(employees =>
            employees.map(currentEmployee =>
              currentEmployee.id === updatedEmployee.id
                ? updatedEmployee
                : currentEmployee
            )
          );

          this.updatingEmployeeId.set(null);
          this.loadEmployeePresence();

          this.successMessage.set(
            updatedEmployee.enabled
              ? 'Trabajador activado correctamente.'
              : 'Trabajador desactivado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.updatingEmployeeId.set(null);
          this.handleError(error);
        }
      });
  }

  viewEmployeeHistory(employee: EmployeeResponse): void {
    this.selectedEmployee.set(employee);
    this.loadEmployeeContracts(employee.id);
    this.loadWorkSchedulePlans(employee.id);
    this.loadEmployeeScheduledShifts(employee.id);
    this.loadWeeklySummary();
    this.employeeHistory.set([]);
    this.loadingHistory.set(true);
    this.errorMessage.set('');

    this.employeeService
      .getEmployeeWorkSessions(employee.id)
      .subscribe({
        next: history => {
          this.employeeHistory.set(history);
          this.loadingHistory.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingHistory.set(false);
          this.handleError(error);
        }
      });
  }

  closeEmployeeHistory(): void {
    this.selectedEmployee.set(null);
    this.weeklySummary.set(null);
    this.weeklyWorkBalance.set(null);
    this.employeeHistory.set([]);
    this.employeeContracts.set([]);
    this.employeeScheduledShifts.set([]);
    this.workSchedulePlans.set([]);
    this.closeCorrection();
    this.closeManualWorkSessionForm();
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

  formatDuration(totalSeconds: number | null): string {
    if (totalSeconds === null) {
      return '--:--:--';
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(
      (totalSeconds % 3600) / 60
    );
    const seconds = totalSeconds % 60;

    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  }

  assignContract(): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

    if (this.contractForm.invalid) {
      this.contractForm.markAllAsTouched();
      this.errorMessage.set(
        'Revisa las horas semanales y la fecha de inicio.'
      );
      return;
    }

    this.submittingContract.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .assignEmployeeContract(
        employee.id,
        this.contractForm.getRawValue()
      )
      .subscribe({
        next: () => {
          this.loadEmployeeContracts(employee.id);
          this.submittingContract.set(false);
          this.successMessage.set(
            'Contrato asignado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.submittingContract.set(false);
          this.handleError(error);
        }
      });
  }

  getCurrentContract():
    EmploymentContractResponse | undefined {
    return this.employeeContracts().find(
      contract => contract.validUntil === null
    );
  }

  endCurrentContract(): void {
    const employee = this.selectedEmployee();
    const currentContract = this.getCurrentContract();

    if (!employee || !currentContract) {
      return;
    }

    if (this.endContractForm.invalid) {
      this.endContractForm.markAllAsTouched();
      this.errorMessage.set(
        'Debes indicar la fecha de finalización.'
      );
      return;
    }

    const request = this.endContractForm.getRawValue();

    if (request.validUntil < currentContract.validFrom) {
      this.errorMessage.set(
        'La fecha final no puede ser anterior al inicio del contrato.'
      );
      return;
    }

    const confirmed = window.confirm(
      `¿Quieres finalizar el contrato de ` +
      `${employee.firstName} ${employee.lastName} ` +
      `el ${request.validUntil}?`
    );

    if (!confirmed) {
      return;
    }

    this.endingContract.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .endCurrentContract(employee.id, request)
      .subscribe({
        next: () => {
          this.loadEmployeeContracts(employee.id);
          this.endingContract.set(false);
          this.successMessage.set(
            'Contrato finalizado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.endingContract.set(false);
          this.handleError(error);
        }
      });
  }

  private loadEmployeeContracts(employeeId: number): void {
    this.loadingContracts.set(true);
    this.employeeContracts.set([]);

    this.employeeService
      .getEmployeeContracts(employeeId)
      .subscribe({
        next: contracts => {
          this.employeeContracts.set(contracts);
          this.loadingContracts.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingContracts.set(false);
          this.handleError(error);
        }
      });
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

  loadWeeklySummary(): void {
    const employee = this.selectedEmployee();

    if (!employee || this.weeklySummaryForm.invalid) {
      return;
    }

    const selectedDate =
      this.weeklySummaryForm.controls.date.value;
    this.loadWeeklyWorkBalance(
      employee.id,
      selectedDate
    );

    this.loadingWeeklySummary.set(true);
    this.weeklySummary.set(null);
    this.errorMessage.set('');

    this.employeeService
      .getWeeklyWorkSummary(
        employee.id,
        selectedDate
      )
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

  private loadWeeklyWorkBalance(
    employeeId: number,
    selectedDate: string
  ): void {
    this.loadingWeeklyWorkBalance.set(true);
    this.weeklyWorkBalance.set(null);

    this.workBalanceService
      .getEmployeeWeeklyBalance(
        employeeId,
        selectedDate
      )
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

  loadEmployeePresence(): void {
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

  openCorrection(session: WorkSessionResponse): void {
    this.closeManualWorkSessionForm();
    if (
      session.status !== 'COMPLETED' ||
      !session.endedAt
    ) {
      this.errorMessage.set(
        'Solo se pueden corregir jornadas finalizadas.'
      );
      return;
    }

    this.selectedWorkSession.set(session);
    this.workSessionCorrections.set([]);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.correctionForm.reset({
      startedAt: this.toDateTimeLocal(session.startedAt),
      endedAt: this.toDateTimeLocal(session.endedAt),
      reason: ''
    });

    this.loadWorkSessionCorrections(session.id);
  }

  closeCorrection(): void {
    this.selectedWorkSession.set(null);
    this.workSessionCorrections.set([]);
    this.correctionForm.reset({
      startedAt: '',
      endedAt: '',
      reason: ''
    });
  }

  submitCorrection(): void {
    const session = this.selectedWorkSession();

    if (!session) {
      return;
    }

    if (this.correctionForm.invalid) {
      this.correctionForm.markAllAsTouched();
      this.errorMessage.set(
        'Revisa la entrada, la salida y el motivo.'
      );
      return;
    }

    const formValue = this.correctionForm.getRawValue();
    const startedAt = new Date(formValue.startedAt);
    const endedAt = new Date(formValue.endedAt);

    if (
      Number.isNaN(startedAt.getTime()) ||
      Number.isNaN(endedAt.getTime())
    ) {
      this.errorMessage.set(
        'Las fechas introducidas no son válidas.'
      );
      return;
    }

    if (endedAt <= startedAt) {
      this.errorMessage.set(
        'La salida debe ser posterior a la entrada.'
      );
      return;
    }

    this.submittingCorrection.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .correctWorkSession(
        session.id,
        {
          startedAt: startedAt.toISOString(),
          endedAt: endedAt.toISOString(),
          reason: formValue.reason.trim()
        }
      )
      .subscribe({
        next: correction => {
          const updatedSession: WorkSessionResponse = {
            ...session,
            workDate: correction.correctedWorkDate,
            startedAt: correction.correctedStartedAt,
            endedAt: correction.correctedEndedAt,
            totalWorkedSeconds:
              correction.correctedWorkedSeconds
          };

          this.employeeHistory.update(history =>
            history.map(item =>
              item.id === updatedSession.id
                ? updatedSession
                : item
            )
          );

          this.selectedWorkSession.set(updatedSession);
          this.submittingCorrection.set(false);
          this.successMessage.set(
            'Jornada corregida correctamente.'
          );

          this.correctionForm.patchValue({
            startedAt: this.toDateTimeLocal(
              correction.correctedStartedAt
            ),
            endedAt: this.toDateTimeLocal(
              correction.correctedEndedAt
            ),
            reason: ''
          });

          this.loadWorkSessionCorrections(session.id);
          this.loadWeeklySummary();
        },
        error: (error: HttpErrorResponse) => {
          this.submittingCorrection.set(false);
          this.handleError(error);
        }
      });
  }

  private loadWorkSessionCorrections(
    workSessionId: number
  ): void {
    this.loadingCorrections.set(true);

    this.employeeService
      .getWorkSessionCorrections(workSessionId)
      .subscribe({
        next: corrections => {
          this.workSessionCorrections.set(corrections);
          this.loadingCorrections.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingCorrections.set(false);
          this.handleError(error);
        }
      });
  }

  private toDateTimeLocal(value: string): string {
    const date = new Date(value);

    const localDate = new Date(
      date.getTime() -
      date.getTimezoneOffset() * 60_000
    );

    return localDate.toISOString().slice(0, 16);
  }

  openManualWorkSessionForm(): void {
    this.showManualWorkSessionForm.set(true);
    this.selectedWorkSession.set(null);
    this.workSessionCorrections.set([]);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.manualWorkSessionForm.reset({
      startedAt: '',
      endedAt: '',
      reason: ''
    });

    this.manualBreaks.clear();
  }

  closeManualWorkSessionForm(): void {
    this.showManualWorkSessionForm.set(false);
    this.manualBreaks.clear();

    this.manualWorkSessionForm.reset({
      startedAt: '',
      endedAt: '',
      reason: ''
    });
  }

  get manualBreaks() {
    return this.manualWorkSessionForm.controls.breaks;
  }

  addManualBreak(): void {
    this.manualBreaks.push(
      this.createManualBreakForm()
    );
  }

  removeManualBreak(index: number): void {
    this.manualBreaks.removeAt(index);
  }

  submitManualWorkSession(): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

    if (this.manualWorkSessionForm.invalid) {
      this.manualWorkSessionForm.markAllAsTouched();
      this.errorMessage.set(
        'Revisa la entrada, la salida, las pausas y el motivo.'
      );
      return;
    }

    const formValue =
      this.manualWorkSessionForm.getRawValue();

    const startedAt = new Date(formValue.startedAt);
    const endedAt = new Date(formValue.endedAt);

    if (
      Number.isNaN(startedAt.getTime()) ||
      Number.isNaN(endedAt.getTime())
    ) {
      this.errorMessage.set(
        'Las fechas introducidas no son válidas.'
      );
      return;
    }

    if (endedAt <= startedAt) {
      this.errorMessage.set(
        'La salida debe ser posterior a la entrada.'
      );
      return;
    }

    const breaks = formValue.breaks.map(
      breakValue => ({
        startedAt:
          new Date(breakValue.startedAt).toISOString(),
        endedAt:
          new Date(breakValue.endedAt).toISOString()
      })
    );

    this.submittingManualWorkSession.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .createManualWorkSession(
        employee.id,
        {
          startedAt: startedAt.toISOString(),
          endedAt: endedAt.toISOString(),
          breaks,
          reason: formValue.reason.trim()
        }
      )
      .subscribe({
        next: result => {
          const newSession: WorkSessionResponse = {
            id: result.workSessionId,
            userId: result.employeeId,
            companyId: result.companyId,
            workDate: result.workDate,
            startedAt: result.startedAt,
            endedAt: result.endedAt,
            startLatitude: null,
            startLongitude: null,
            startAccuracyMeters: null,
            endLatitude: null,
            endLongitude: null,
            endAccuracyMeters: null,
            status: result.status,
            totalBreakSeconds:
              result.totalBreakSeconds,
            totalWorkedSeconds:
              result.totalWorkedSeconds,
            activeBreakStartedAt: null
          };

          this.employeeHistory.update(history =>
            [newSession, ...history].sort(
              (first, second) =>
                new Date(second.startedAt).getTime() -
                new Date(first.startedAt).getTime()
            )
          );

          this.submittingManualWorkSession.set(false);
          this.closeManualWorkSessionForm();
          this.loadWeeklySummary();

          this.successMessage.set(
            'Jornada manual registrada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.submittingManualWorkSession.set(false);
          this.handleError(error);
        }
      });
  }

  private createManualBreakForm() {
    return this.formBuilder.nonNullable.group({
      startedAt: ['', Validators.required],
      endedAt: ['', Validators.required]
    });
  }

  downloadMonthlyReport(): void {
    const employee = this.selectedEmployee();

    if (!employee || this.monthlyReportForm.invalid) {
      this.errorMessage.set(
        'Selecciona un mes válido para descargar el informe.'
      );
      return;
    }

    const selectedMonth =
      this.monthlyReportForm.controls.month.value;

    const match = /^(\d{4})-(\d{2})$/.exec(selectedMonth);

    if (!match) {
      this.errorMessage.set(
        'El formato del mes seleccionado no es válido.'
      );
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    this.downloadingMonthlyReport.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.employeeService
      .downloadMonthlyReport(
        employee.id,
        year,
        month
      )
      .subscribe({
        next: file => {
          const fileUrl = URL.createObjectURL(file);
          const downloadLink =
            document.createElement('a');

          downloadLink.href = fileUrl;
          downloadLink.download =
            `jornadas-${employee.firstName}-` +
            `${employee.lastName}-` +
            `${selectedMonth}.csv`;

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

  loadWorkSchedulePlans(
    employeeId?: number
  ): void {
    const resolvedEmployeeId =
      employeeId ?? this.selectedEmployee()?.id;

    if (!resolvedEmployeeId) {
      this.workSchedulePlans.set([]);
      return;
    }

    this.loadingWorkSchedulePlans.set(true);

    this.workScheduleService
      .getEmployeePlans(resolvedEmployeeId)
      .subscribe({
        next: plans => {
          this.workSchedulePlans.set(plans);
          this.loadingWorkSchedulePlans.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingWorkSchedulePlans.set(false);
          this.handleError(error);
        }
      });
  }

  deactivateWorkSchedulePlan(
    planId: number
  ): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

    const confirmed = window.confirm(
      '¿Quieres desactivar esta planificación? ' +
      'Dejará de utilizarse para calcular el horario efectivo.'
    );

    if (!confirmed) {
      return;
    }

    this.deactivatingWorkSchedulePlanId.set(planId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.workScheduleService
      .deactivatePlan(planId)
      .subscribe({
        next: () => {
          this.deactivatingWorkSchedulePlanId.set(null);

          this.loadWorkSchedulePlans(employee.id);

          this.successMessage.set(
            'Planificación desactivada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.deactivatingWorkSchedulePlanId.set(null);
          this.handleError(error);
        }
      });
  }

  getScheduleScopeLabel(
    scope: ScheduleScope
  ): string {
    switch (scope) {
      case 'CONTRACT':
        return 'Contrato';

      case 'MONTH':
        return 'Mes';

      case 'WEEK':
        return 'Semana';

      case 'DAY':
        return 'Día concreto';
    }
  }

  createScheduledShift(): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

    if (this.scheduledShiftForm.invalid) {
      this.scheduledShiftForm.markAllAsTouched();

      this.errorMessage.set(
        'Revisa la fecha y las horas del turno.'
      );
      return;
    }

    const formValue =
      this.scheduledShiftForm.getRawValue();

    const shiftDate = formValue.shiftDate;
    const startTime = formValue.startTime;
    const endTime = formValue.endTime;

    const start = new Date(
      `${shiftDate}T${startTime}:00`
    );

    let endDate = shiftDate;

    /*
     * Si la salida es igual o anterior a la entrada,
     * consideramos que el turno termina al día siguiente.
     * Ejemplo: 22:00 - 06:00.
     */
    if (endTime <= startTime) {
      const nextDay = new Date(
        `${shiftDate}T12:00:00`
      );

      nextDay.setDate(nextDay.getDate() + 1);

      const year = nextDay.getFullYear();
      const month = String(
        nextDay.getMonth() + 1
      ).padStart(2, '0');
      const day = String(
        nextDay.getDate()
      ).padStart(2, '0');

      endDate = `${year}-${month}-${day}`;
    }

    const end = new Date(
      `${endDate}T${endTime}:00`
    );

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      this.errorMessage.set(
        'La fecha o las horas del turno no son válidas.'
      );
      return;
    }

    let breakName: string | null = null;
    let breakStartedAt: string | null = null;
    let breakEndedAt: string | null = null;
    let breakCountsAsWork: boolean | null = null;

    if (formValue.hasBreak) {
      const normalizedBreakName =
        formValue.breakName.trim();

      if (
        !normalizedBreakName ||
        !formValue.breakStartTime ||
        !formValue.breakEndTime
      ) {
        this.errorMessage.set(
          'Indica el nombre, el inicio y el final de la pausa.'
        );
        return;
      }

      const breakStart = new Date(
        `${shiftDate}T${formValue.breakStartTime}:00`
      );

      /*
       * En un turno nocturno, una pausa cuya hora sea
       * anterior a la entrada pertenece al día siguiente.
       *
       * Ejemplo:
       * turno 22:00-06:00 y pausa 02:00-02:30.
       */
      if (
        endDate !== shiftDate &&
        formValue.breakStartTime < startTime
      ) {
        breakStart.setDate(
          breakStart.getDate() + 1
        );
      }

      const breakEnd = new Date(breakStart);

      const [
        breakEndHour,
        breakEndMinute
      ] = formValue.breakEndTime
        .split(':')
        .map(Number);

      breakEnd.setHours(
        breakEndHour,
        breakEndMinute,
        0,
        0
      );

      /*
       * Permite una pausa que atraviese la medianoche,
       * aunque lo habitual sea que empiece y termine
       * durante el mismo día.
       */
      if (breakEnd <= breakStart) {
        breakEnd.setDate(
          breakEnd.getDate() + 1
        );
      }

      if (
        Number.isNaN(breakStart.getTime()) ||
        Number.isNaN(breakEnd.getTime())
      ) {
        this.errorMessage.set(
          'Las horas de la pausa no son válidas.'
        );
        return;
      }

      if (
        breakStart < start ||
        breakEnd > end
      ) {
        this.errorMessage.set(
          'La pausa debe estar dentro del horario del turno.'
        );
        return;
      }

      breakName = normalizedBreakName;
      breakStartedAt = breakStart.toISOString();
      breakEndedAt = breakEnd.toISOString();
      breakCountsAsWork =
        formValue.breakCountsAsWork;
    }

    const request: CreateScheduledShiftRequest = {
      employeeId: employee.id,
      shiftDate,
      scheduledStartedAt: start.toISOString(),
      scheduledEndedAt: end.toISOString(),
      breakName,
      breakStartedAt,
      breakEndedAt,
      breakCountsAsWork,
      holidayCompensationType:
        formValue.holidayCompensationType || null,
      notes: formValue.notes.trim() || null
    };

    this.savingScheduledShift.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.scheduledShiftService
      .createShift(request)
      .subscribe({
        next: () => {
          this.savingScheduledShift.set(false);

          this.scheduledShiftForm.patchValue({
            hasBreak: false,
            breakName: 'Pausa para comer',
            breakStartTime: '14:00',
            breakEndTime: '14:30',
            breakCountsAsWork: false,
            holidayCompensationType: '',
            notes: ''
          });

          /*
           * Mostramos automáticamente el mes
           * correspondiente al turno recién creado.
           */
          this.scheduledShiftMonthForm.patchValue({
            month: shiftDate.substring(0, 7)
          });

          this.loadEmployeeScheduledShifts(
            employee.id
          );

          this.successMessage.set(
            'Turno programado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.savingScheduledShift.set(false);
          this.handleError(error);
        }
      });
  }

  updateScheduledShiftCompensation(
    shift: ScheduledShiftResponse,
    event: Event
  ): void {
    const select = event.target as HTMLSelectElement;

    const compensationType =
      select.value as HolidayWorkCompensationType | '';

    const request: UpdateScheduledShiftRequest = {
      shiftDate: shift.shiftDate,
      scheduledStartedAt: shift.scheduledStartedAt,
      scheduledEndedAt: shift.scheduledEndedAt,
      breakName: shift.breakName,
      breakStartedAt: shift.breakStartedAt,
      breakEndedAt: shift.breakEndedAt,
      breakCountsAsWork: shift.breakCountsAsWork,
      holidayCompensationType:
        compensationType || null,
      notes: shift.notes
    };

    this.updatingScheduledShiftId.set(shift.id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.scheduledShiftService
      .updateShift(shift.id, request)
      .subscribe({
        next: updatedShift => {
          this.updatingScheduledShiftId.set(null);

          this.employeeScheduledShifts.update(
            shifts =>
              shifts.map(currentShift =>
                currentShift.id === updatedShift.id
                  ? updatedShift
                  : currentShift
              )
          );

          this.successMessage.set(
            'Compensación del turno actualizada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.updatingScheduledShiftId.set(null);

          select.value =
            shift.holidayCompensationType ?? '';

          this.handleError(error);
        }
      });
  }

  deleteScheduledShift(shiftId: number): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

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

          this.employeeScheduledShifts.update(
            shifts =>
              shifts.filter(
                shift => shift.id !== shiftId
              )
          );

          this.successMessage.set(
            'Turno programado eliminado correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.deletingScheduledShiftId.set(null);
          this.handleError(error);
        }
      });
  }

  loadEmployeeScheduledShifts(
    employeeId?: number
  ): void {
    const employee = this.selectedEmployee();
    const targetEmployeeId =
      employeeId ?? employee?.id;

    if (!targetEmployeeId) {
      return;
    }

    const selectedMonth =
      this.scheduledShiftMonthForm.controls.month.value;

    const match = /^(\d{4})-(\d{2})$/.exec(
      selectedMonth
    );

    if (!match) {
      this.errorMessage.set(
        'Selecciona un mes válido para consultar los turnos.'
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

    this.loadingScheduledShifts.set(true);
    this.employeeScheduledShifts.set([]);

    this.scheduledShiftService
      .getCompanyShifts(startDate, endDate)
      .subscribe({
        next: shifts => {
          const employeeShifts = shifts
            .filter(
              shift =>
                shift.employeeId === targetEmployeeId
            )
            .sort(
              (first, second) =>
                new Date(
                  first.scheduledStartedAt
                ).getTime() -
                new Date(
                  second.scheduledStartedAt
                ).getTime()
            );

          this.employeeScheduledShifts.set(
            employeeShifts
          );

          this.loadingScheduledShifts.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadingScheduledShifts.set(false);
          this.handleError(error);
        }
      });
  }

  private handleError(error: HttpErrorResponse): void {
    if (error.status === 401) {
      this.authService.logout();
      void this.router.navigate(['/login']);
      return;
    }

    const backendMessage =
      error.error?.detail ||
      error.error?.message;

    if (backendMessage) {
      this.errorMessage.set(backendMessage);
      return;
    }

    if (error.status === 403) {
      this.errorMessage.set(
        'Solo los administradores pueden gestionar trabajadores.'
      );
      return;
    }

    if (error.status === 409) {
      this.errorMessage.set(
        'Ya existe un usuario registrado con ese correo electrónico.'
      );
      return;
    }

    if (error.status === 400) {
      this.errorMessage.set(
        'Los datos enviados no son válidos. Revisa el formulario.'
      );
      return;
    }

    this.errorMessage.set(
      'No se ha podido completar la operación. Inténtalo de nuevo.'
    );
  }

  get workScheduleDayControls() {
    return this.workScheduleForm.controls.days.controls;
  }

  changeScheduleScope(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const scope = select.value as ScheduleScope;

    this.selectedScheduleScope.set(scope);
    this.workScheduleForm.controls.scope.setValue(scope);

    if (scope === 'DAY') {
      this.workScheduleForm.controls.validUntil.setValue(
        this.workScheduleForm.controls.validFrom.value
      );
    }
  }

  changeScheduleValidFrom(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.value) {
      return;
    }

    this.workScheduleForm.controls.validFrom.setValue(
      input.value
    );

    if (
      this.workScheduleForm.controls.scope.value ===
      'DAY'
    ) {
      this.workScheduleForm.controls.validUntil.setValue(
        input.value
      );
    }
  }

  createWorkSchedulePlan(): void {
    const employee = this.selectedEmployee();

    if (!employee) {
      return;
    }

    if (this.workScheduleForm.invalid) {
      this.workScheduleForm.markAllAsTouched();

      this.errorMessage.set(
        'Revisa los datos de la planificación.'
      );
      return;
    }

    const formValue =
      this.workScheduleForm.getRawValue();

    const scope = formValue.scope;
    const selectedDate = formValue.validFrom;

    if (!selectedDate) {
      this.errorMessage.set(
        'Debes seleccionar una fecha.'
      );
      return;
    }

    const employmentContractId =
      formValue.employmentContractId
        ? Number(formValue.employmentContractId)
        : null;

    if (
      scope === 'CONTRACT' &&
      !employmentContractId
    ) {
      this.errorMessage.set(
        'Selecciona el contrato al que pertenece el horario.'
      );
      return;
    }

    const period = this.resolveSchedulePeriod(
      scope,
      selectedDate,
      formValue.validUntil
    );

    const selectedDayOfWeek =
      this.getScheduleDayOfWeek(selectedDate);

    const days: WorkScheduleDayRequest[] = [];

    for (
      const dayValue of formValue.days
    ) {
      if (
        scope === 'DAY' &&
        dayValue.dayOfWeek !== selectedDayOfWeek
      ) {
        continue;
      }

      if (!dayValue.workingDay) {
        days.push({
          dayOfWeek: dayValue.dayOfWeek,
          workingDay: false,
          startTime: null,
          endTime: null,
          endsNextDay: false,
          notes: dayValue.notes.trim() || null,
          breaks: []
        });

        continue;
      }

      if (
        !dayValue.startTime ||
        !dayValue.endTime
      ) {
        this.errorMessage.set(
          `Indica la entrada y salida de ${this.getScheduleDayLabel(
            dayValue.dayOfWeek
          )
          }.`
        );
        return;
      }

      const breaks = [];

      for (
        const breakValue of dayValue.breaks
      ) {
        const breakName =
          breakValue.name.trim();

        if (
          !breakName ||
          !breakValue.startTime ||
          !breakValue.endTime
        ) {
          this.errorMessage.set(
            `Completa todas las pausas de ${this.getScheduleDayLabel(
              dayValue.dayOfWeek
            )
            }.`
          );
          return;
        }

        const startDayOffset =
          dayValue.endsNextDay &&
            breakValue.startTime <
            dayValue.startTime
            ? 1
            : 0;

        let endDayOffset = startDayOffset;

        if (
          breakValue.endTime <=
          breakValue.startTime
        ) {
          endDayOffset += 1;
        }

        if (endDayOffset > 1) {
          this.errorMessage.set(
            `Una pausa de ${this.getScheduleDayLabel(
              dayValue.dayOfWeek
            )
            } queda fuera del turno.`
          );
          return;
        }

        breaks.push({
          name: breakName,
          startTime: breakValue.startTime,
          endTime: breakValue.endTime,
          startDayOffset:
            startDayOffset as 0 | 1,
          endDayOffset:
            endDayOffset as 0 | 1,
          countsAsWork:
            breakValue.countsAsWork
        });
      }

      days.push({
        dayOfWeek: dayValue.dayOfWeek,
        workingDay: true,
        startTime: dayValue.startTime,
        endTime: dayValue.endTime,
        endsNextDay: dayValue.endsNextDay,
        notes: dayValue.notes.trim() || null,
        breaks
      });
    }

    const request: CreateWorkSchedulePlanRequest = {
      employmentContractId:
        scope === 'CONTRACT'
          ? employmentContractId
          : null,

      scope,

      validFrom: period.validFrom,
      validUntil: period.validUntil,

      days
    };

    this.savingWorkSchedulePlan.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.workScheduleService
      .createEmployeePlan(employee.id, request)
      .subscribe({
        next: () => {
          this.savingWorkSchedulePlan.set(false);

          this.loadWorkSchedulePlans(employee.id);

          this.successMessage.set(
            'Planificación creada correctamente.'
          );
        },
        error: (error: HttpErrorResponse) => {
          this.savingWorkSchedulePlan.set(false);
          this.handleError(error);
        }
      });
  }

  private resolveSchedulePeriod(
    scope: ScheduleScope,
    selectedDate: string,
    enteredValidUntil: string
  ): {
    validFrom: string;
    validUntil: string | null;
  } {
    const date = new Date(
      `${selectedDate}T12:00:00`
    );

    if (scope === 'DAY') {
      return {
        validFrom: selectedDate,
        validUntil: selectedDate
      };
    }

    if (scope === 'WEEK') {
      const day = date.getDay();
      const distanceToMonday =
        day === 0 ? -6 : 1 - day;

      const monday = new Date(date);
      monday.setDate(
        monday.getDate() + distanceToMonday
      );

      const sunday = new Date(monday);
      sunday.setDate(sunday.getDate() + 6);

      return {
        validFrom: this.formatScheduleDate(monday),
        validUntil: this.formatScheduleDate(sunday)
      };
    }

    if (scope === 'MONTH') {
      const firstDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        1,
        12
      );

      const lastDay = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0,
        12
      );

      return {
        validFrom: this.formatScheduleDate(firstDay),
        validUntil: this.formatScheduleDate(lastDay)
      };
    }

    return {
      validFrom: selectedDate,
      validUntil: enteredValidUntil || null
    };
  }

  private formatScheduleDate(
    date: Date
  ): string {
    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private getScheduleDayOfWeek(
    dateValue: string
  ): ScheduleDayOfWeek {
    const date = new Date(
      `${dateValue}T12:00:00`
    );

    const days: ScheduleDayOfWeek[] = [
      'SUNDAY',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY'
    ];

    return days[date.getDay()];
  }

  getScheduleDayLabel(
    dayOfWeek: ScheduleDayOfWeek
  ): string {
    return this.scheduleDayDefinitions.find(
      day => day.value === dayOfWeek
    )?.label ?? dayOfWeek;
  }

  isScheduleDayVisible(
    dayOfWeek: ScheduleDayOfWeek
  ): boolean {
    const scope =
      this.workScheduleForm.controls.scope.value;

    if (scope !== 'DAY') {
      return true;
    }

    return dayOfWeek ===
      this.getScheduleDayOfWeek(
        this.workScheduleForm.controls.validFrom.value
      );
  }
}