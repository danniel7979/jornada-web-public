import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import {
  CreateLeaveRequest,
  LeaveRequestResponse,
  ReviewLeaveRequest
} from '../models/leave-request.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveRequestService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/leave-requests`;
  
  createRequest(
    request: CreateLeaveRequest
  ): Observable<LeaveRequestResponse> {
    return this.http.post<LeaveRequestResponse>(
      this.apiUrl,
      request
    );
  }

  getOwnRequests():
  Observable<LeaveRequestResponse[]> {
    return this.http.get<LeaveRequestResponse[]>(
      `${this.apiUrl}/mine`
    );
  }

  cancelRequest(
    requestId: number
  ): Observable<LeaveRequestResponse> {
    return this.http.patch<LeaveRequestResponse>(
      `${this.apiUrl}/${requestId}/cancel`,
      {}
    );
  }

  getPendingRequests():
  Observable<LeaveRequestResponse[]> {
    return this.http.get<LeaveRequestResponse[]>(
      `${this.apiUrl}/pending`
    );
  }

  approveRequest(
    requestId: number,
    comment: string | null
  ): Observable<LeaveRequestResponse> {
    const request: ReviewLeaveRequest = {
      comment
    };

    return this.http.patch<LeaveRequestResponse>(
      `${this.apiUrl}/${requestId}/approve`,
      request
    );
  }

  rejectRequest(
    requestId: number,
    comment: string
  ): Observable<LeaveRequestResponse> {
    const request: ReviewLeaveRequest = {
      comment
    };

    return this.http.patch<LeaveRequestResponse>(
      `${this.apiUrl}/${requestId}/reject`,
      request
    );
  }

  getApprovedForPeriod(
    startDate: string,
    endDate: string
  ): Observable<LeaveRequestResponse[]> {
    return this.http.get<LeaveRequestResponse[]>(
      `${this.apiUrl}/approved`,
      {
        params: {
          startDate,
          endDate
        }
      }
    );
  }
}