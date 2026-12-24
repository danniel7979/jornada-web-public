import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { WeeklyWorkSummaryResponse } from
  '../models/weekly-work-summary.model';

import {
  WorkSessionLocationRequest,
  WorkSessionResponse
} from '../models/work-session.model';

@Injectable({
  providedIn: 'root'
})
export class WorkSessionService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/work-sessions`;

  getCurrent():
    Observable<WorkSessionResponse | null> {
    return this.http.get<WorkSessionResponse | null>(
      `${this.apiUrl}/current`
    );
  }

  startWork(
    location: WorkSessionLocationRequest | null
  ): Observable<WorkSessionResponse> {
    return this.http.post<WorkSessionResponse>(
      `${this.apiUrl}/start`,
      location
    );
  }

  downloadOwnMonthlyPdf(
    year: number,
    month: number
  ): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/reports/monthly.pdf`,
      {
        params: {
          year,
          month
        },
        responseType: 'blob'
      }
    );
  }

  startBreak(): Observable<WorkSessionResponse> {
    return this.http.post<WorkSessionResponse>(
      `${this.apiUrl}/breaks/start`,
      null
    );
  }

  endBreak(): Observable<WorkSessionResponse> {
    return this.http.post<WorkSessionResponse>(
      `${this.apiUrl}/breaks/end`,
      null
    );
  }

  endWork(
    location: WorkSessionLocationRequest | null
  ): Observable<WorkSessionResponse> {
    return this.http.post<WorkSessionResponse>(
      `${this.apiUrl}/end`,
      location
    );
  }

  getHistory(): Observable<WorkSessionResponse[]> {
    return this.http.get<WorkSessionResponse[]>(
      `${this.apiUrl}/history`
    );
  }

  getOwnWeeklySummary(
    date: string
  ): Observable<WeeklyWorkSummaryResponse> {
    return this.http.get<WeeklyWorkSummaryResponse>(
      `${this.apiUrl}/weekly-summary`,
      {
        params: { date }
      }
    );
  }

  downloadOwnMonthlyReport(
    year: number,
    month: number
  ): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/reports/monthly.csv`,
      {
        params: {
          year,
          month
        },
        responseType: 'blob'
      }
    );
  }
}