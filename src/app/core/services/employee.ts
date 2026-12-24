import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkSessionResponse } from '../models/work-session.model';
import {
  AssignEmploymentContractRequest,
  EmploymentContractResponse,
  EndEmploymentContractRequest
} from '../models/employment-contract.model';
import { environment } from '../../../environments/environment';

import {
  CreateEmployeeRequest,
  EmployeePresenceResponse,
  EmployeeResponse
} from '../models/employee.model';

import { WeeklyWorkSummaryResponse } from
  '../models/weekly-work-summary.model';

import {
  CorrectWorkSessionRequest,
  WorkSessionCorrectionResponse
} from '../models/work-session-correction.model';

import {
  CreateManualWorkSessionRequest,
  ManualWorkSessionCreationResponse
} from '../models/manual-work-session.model';

import { AssignWorkCenterRequest } from
  '../models/work-center.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/employees`;

  getEmployees(): Observable<EmployeeResponse[]> {
    return this.http.get<EmployeeResponse[]>(this.apiUrl);
  }

  getEmployeePresence():
    Observable<EmployeePresenceResponse[]> {
    return this.http.get<EmployeePresenceResponse[]>(
      `${this.apiUrl}/presence`
    );
  }

  createEmployee(
    request: CreateEmployeeRequest
  ): Observable<EmployeeResponse> {
    return this.http.post<EmployeeResponse>(this.apiUrl, request);
  }

  downloadMonthlyPdf(
    employeeId: number,
    year: number,
    month: number
  ): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/${employeeId}/reports/monthly.pdf`,
      {
        params: {
          year,
          month
        },
        responseType: 'blob'
      }
    );
  }

  updateEmployeeStatus(
    employeeId: number,
    enabled: boolean
  ): Observable<EmployeeResponse> {
    return this.http.patch<EmployeeResponse>(
      `${this.apiUrl}/${employeeId}/enabled`,
      { enabled }
    );
  }

  assignEmployeeWorkCenter(
    employeeId: number,
    request: AssignWorkCenterRequest
  ): Observable<EmployeeResponse> {
    return this.http.patch<EmployeeResponse>(
      `${this.apiUrl}/${employeeId}/work-center`,
      request
    );
  }

  getEmployeeWorkSessions(
    employeeId: number
  ): Observable<WorkSessionResponse[]> {
    return this.http.get<WorkSessionResponse[]>(
      `${this.apiUrl}/${employeeId}/work-sessions`
    );
  }

  getEmployeeContracts(
    employeeId: number
  ): Observable<EmploymentContractResponse[]> {
    return this.http.get<EmploymentContractResponse[]>(
      `${this.apiUrl}/${employeeId}/contracts`
    );
  }

  assignEmployeeContract(
    employeeId: number,
    request: AssignEmploymentContractRequest
  ): Observable<EmploymentContractResponse> {
    return this.http.post<EmploymentContractResponse>(
      `${this.apiUrl}/${employeeId}/contracts`,
      request
    );
  }

  endCurrentContract(
    employeeId: number,
    request: EndEmploymentContractRequest
  ): Observable<EmploymentContractResponse> {
    return this.http.patch<EmploymentContractResponse>(
      `${this.apiUrl}/${employeeId}/contracts/current/end`,
      request
    );
  }

  getWeeklyWorkSummary(
    employeeId: number,
    date: string
  ): Observable<WeeklyWorkSummaryResponse> {
    return this.http.get<WeeklyWorkSummaryResponse>(
      `${this.apiUrl}/${employeeId}/weekly-summary`,
      {
        params: { date }
      }
    );
  }

  correctWorkSession(
    workSessionId: number,
    request: CorrectWorkSessionRequest
  ): Observable<WorkSessionCorrectionResponse> {
    return this.http.patch<WorkSessionCorrectionResponse>(
      `${this.apiUrl}/work-sessions/${workSessionId}`,
      request
    );
  }

  getWorkSessionCorrections(
    workSessionId: number
  ): Observable<WorkSessionCorrectionResponse[]> {
    return this.http.get<WorkSessionCorrectionResponse[]>(
      `${this.apiUrl}/work-sessions/${workSessionId}/corrections`
    );
  }

  createManualWorkSession(
    employeeId: number,
    request: CreateManualWorkSessionRequest
  ): Observable<ManualWorkSessionCreationResponse> {
    return this.http.post<ManualWorkSessionCreationResponse>(
      `${this.apiUrl}/${employeeId}/work-sessions/manual`,
      request
    );
  }

  downloadMonthlyReport(
    employeeId: number,
    year: number,
    month: number
  ): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/${employeeId}/reports/monthly.csv`,
      {
        params: {
          year,
          month
        },
        responseType: 'blob'
      }
    );
  }

  downloadCompanyMonthlyPdf(
    year: number,
    month: number
  ): Observable<Blob> {
    return this.http.get(
      `${environment.apiUrl}/company/reports/monthly.pdf`,
      {
        params: {
          year: year.toString(),
          month: month.toString()
        },
        responseType: 'blob'
      }
    );
  }
}