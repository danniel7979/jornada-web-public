import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import {
  ReviewWorkSessionCorrectionRequest,
  SubmitWorkSessionCorrectionRequest,
  WorkSessionCorrectionRequestResponse
} from '../models/correction-request.model';

@Injectable({
  providedIn: 'root'
})
export class CorrectionRequestService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/correction-requests`;

  submitRequest(
    workSessionId: number,
    request: SubmitWorkSessionCorrectionRequest
  ): Observable<WorkSessionCorrectionRequestResponse> {
    return this.http.post<WorkSessionCorrectionRequestResponse>(
      `${this.apiUrl}/work-sessions/${workSessionId}`,
      request
    );
  }

  getOwnRequests():
  Observable<WorkSessionCorrectionRequestResponse[]> {
    return this.http.get<
      WorkSessionCorrectionRequestResponse[]
    >(
      `${this.apiUrl}/mine`
    );
  }

  getPendingRequests():
  Observable<WorkSessionCorrectionRequestResponse[]> {
    return this.http.get<
      WorkSessionCorrectionRequestResponse[]
    >(
      `${this.apiUrl}/pending`
    );
  }

  approveRequest(
    requestId: number,
    comment: string | null
  ): Observable<WorkSessionCorrectionRequestResponse> {
    const request: ReviewWorkSessionCorrectionRequest = {
      comment
    };

    return this.http.patch<
      WorkSessionCorrectionRequestResponse
    >(
      `${this.apiUrl}/${requestId}/approve`,
      request
    );
  }

  rejectRequest(
    requestId: number,
    comment: string
  ): Observable<WorkSessionCorrectionRequestResponse> {
    const request: ReviewWorkSessionCorrectionRequest = {
      comment
    };

    return this.http.patch<
      WorkSessionCorrectionRequestResponse
    >(
      `${this.apiUrl}/${requestId}/reject`,
      request
    );
  }
}