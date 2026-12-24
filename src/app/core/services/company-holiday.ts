import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  CompanyHolidayImportPreviewResponse,
  CompanyHolidayImportResultResponse,
  CompanyHolidayResponse,
  CreateCompanyHolidayRequest,
  ImportCompanyHolidaysRequest,
  UpdateCompanyHolidayRequest
} from '../models/company-holiday.model';

@Injectable({
  providedIn: 'root'
})
export class CompanyHolidayService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/company-holidays`;

  getCompanyHolidays(
    startDate: string,
    endDate: string
  ): Observable<CompanyHolidayResponse[]> {
    return this.http.get<CompanyHolidayResponse[]>(
      this.apiUrl,
      {
        params: {
          startDate,
          endDate
        }
      }
    );
  }

  getOwnHolidays(
    startDate: string,
    endDate: string
  ): Observable<CompanyHolidayResponse[]> {
    return this.http.get<CompanyHolidayResponse[]>(
      `${this.apiUrl}/mine`,
      {
        params: {
          startDate,
          endDate
        }
      }
    );
  }

  createHoliday(
    request: CreateCompanyHolidayRequest
  ): Observable<CompanyHolidayResponse> {
    return this.http.post<CompanyHolidayResponse>(
      this.apiUrl,
      request
    );
  }

  updateHoliday(
    holidayId: number,
    request: UpdateCompanyHolidayRequest
  ): Observable<CompanyHolidayResponse> {
    return this.http.put<CompanyHolidayResponse>(
      `${this.apiUrl}/${holidayId}`,
      request
    );
  }

  deleteHoliday(
    holidayId: number
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${holidayId}`
    );
  }

  previewImport(
    request: ImportCompanyHolidaysRequest
  ): Observable<CompanyHolidayImportPreviewResponse> {
    return this.http.post<CompanyHolidayImportPreviewResponse>(
      `${this.apiUrl}/import/preview`,
      request
    );
  }

  importHolidays(
    request: ImportCompanyHolidaysRequest
  ): Observable<CompanyHolidayImportResultResponse> {
    return this.http.post<CompanyHolidayImportResultResponse>(
      `${this.apiUrl}/import`,
      request
    );
  }
}