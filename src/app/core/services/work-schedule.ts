import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import {
  CreateWorkSchedulePlanRequest,
  EffectiveWorkScheduleResponse,
  WorkSchedulePlanResponse
} from '../models/work-schedule.model';

@Injectable({
  providedIn: 'root'
})
export class WorkScheduleService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/work-schedules`;

  createEmployeePlan(
    employeeId: number,
    request: CreateWorkSchedulePlanRequest
  ): Observable<WorkSchedulePlanResponse> {
    return this.http.post<WorkSchedulePlanResponse>(
      `${this.apiUrl}/employees/${employeeId}`,
      request
    );
  }

  getEmployeePlans(
    employeeId: number
  ): Observable<WorkSchedulePlanResponse[]> {
    return this.http.get<WorkSchedulePlanResponse[]>(
      `${this.apiUrl}/employees/${employeeId}`
    );
  }

  getEmployeeEffectivePlan(
    employeeId: number,
    date: string
  ): Observable<WorkSchedulePlanResponse> {
    return this.http.get<WorkSchedulePlanResponse>(
      `${this.apiUrl}/employees/${employeeId}/effective`,
      {
        params: { date }
      }
    );
  }

  getOwnEffectivePlan(
    date: string
  ): Observable<WorkSchedulePlanResponse> {
    return this.http.get<WorkSchedulePlanResponse>(
      `${this.apiUrl}/mine/effective`,
      {
        params: { date }
      }
    );
  }

  deactivatePlan(
    planId: number
  ): Observable<WorkSchedulePlanResponse> {
    return this.http.patch<WorkSchedulePlanResponse>(
      `${this.apiUrl}/${planId}/deactivate`,
      {}
    );
  }

  getOwnEffectiveDay(
    date: string
  ): Observable<EffectiveWorkScheduleResponse> {
    return this.http.get<EffectiveWorkScheduleResponse>(
      `${this.apiUrl}/mine/effective-day`,
      {
        params: { date }
      }
    );
  }

  getEmployeeEffectiveDay(
    employeeId: number,
    date: string
  ): Observable<EffectiveWorkScheduleResponse> {
    return this.http.get<EffectiveWorkScheduleResponse>(
      `${this.apiUrl}/employees/${employeeId}/effective-day`,
      {
        params: { date }
      }
    );
  }
}