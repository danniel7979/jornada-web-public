import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import {
  CreateScheduledShiftRequest,
  ScheduledShiftResponse,
  UpdateScheduledShiftRequest
} from '../models/scheduled-shift.model';

@Injectable({
  providedIn: 'root'
})
export class ScheduledShiftService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/scheduled-shifts`;
  
  createShift(
    request: CreateScheduledShiftRequest
  ): Observable<ScheduledShiftResponse> {
    return this.http.post<ScheduledShiftResponse>(
      this.apiUrl,
      request
    );
  }

  updateShift(
    shiftId: number,
    request: UpdateScheduledShiftRequest
  ): Observable<ScheduledShiftResponse> {
    return this.http.put<ScheduledShiftResponse>(
      `${this.apiUrl}/${shiftId}`,
      request
    );
  }

  deleteShift(
    shiftId: number
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${shiftId}`
    );
  }

  getOwnShifts(
    startDate: string,
    endDate: string
  ): Observable<ScheduledShiftResponse[]> {
    return this.http.get<ScheduledShiftResponse[]>(
      `${this.apiUrl}/mine`,
      {
        params: {
          startDate,
          endDate
        }
      }
    );
  }

  getCompanyShifts(
    startDate: string,
    endDate: string
  ): Observable<ScheduledShiftResponse[]> {
    return this.http.get<ScheduledShiftResponse[]>(
      this.apiUrl,
      {
        params: {
          startDate,
          endDate
        }
      }
    );
  }
}