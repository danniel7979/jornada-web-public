import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  CreateWorkCenterRequest,
  UpdateWorkCenterRequest,
  WorkCenterResponse
} from '../models/work-center.model';

@Injectable({
  providedIn: 'root'
})
export class WorkCenterService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/work-centers`;

  getWorkCenters():
    Observable<WorkCenterResponse[]> {
    return this.http.get<WorkCenterResponse[]>(
      this.apiUrl
    );
  }

  createWorkCenter(
    request: CreateWorkCenterRequest
  ): Observable<WorkCenterResponse> {
    return this.http.post<WorkCenterResponse>(
      this.apiUrl,
      request
    );
  }

  updateWorkCenter(
    workCenterId: number,
    request: UpdateWorkCenterRequest
  ): Observable<WorkCenterResponse> {
    return this.http.put<WorkCenterResponse>(
      `${this.apiUrl}/${workCenterId}`,
      request
    );
  }
}