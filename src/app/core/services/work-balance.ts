import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import { WeeklyWorkBalanceResponse } from
  '../models/weekly-work-balance.model';

@Injectable({
  providedIn: 'root'
})
export class WorkBalanceService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/work-balances`;

  getOwnWeeklyBalance(
    date: string
  ): Observable<WeeklyWorkBalanceResponse> {
    return this.http.get<WeeklyWorkBalanceResponse>(
      `${this.apiUrl}/mine/weekly`,
      {
        params: { date }
      }
    );
  }

  getEmployeeWeeklyBalance(
    employeeId: number,
    date: string
  ): Observable<WeeklyWorkBalanceResponse> {
    return this.http.get<WeeklyWorkBalanceResponse>(
      `${this.apiUrl}/employees/${employeeId}/weekly`,
      {
        params: { date }
      }
    );
  }
}