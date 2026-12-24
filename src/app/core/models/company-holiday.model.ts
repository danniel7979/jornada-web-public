export type CompanyHolidayType =
  | 'NATIONAL'
  | 'REGIONAL'
  | 'LOCAL'
  | 'COMPANY';

export type CompanyHolidaySource =
  | 'MANUAL'
  | 'IMPORTED';

export interface CreateCompanyHolidayRequest {
  employeeId: number | null;
  type: CompanyHolidayType;
  holidayDate: string;
  name: string;
  description: string | null;
}

export interface UpdateCompanyHolidayRequest {
  employeeId: number | null;
  type: CompanyHolidayType;
  holidayDate: string;
  name: string;
  description: string | null;
}

export interface CompanyHolidayResponse {
  id: number;
  companyId: number;

  workCenterId: number | null;
  workCenterName: string | null;

  employeeId: number | null;
  employeeFirstName: string | null;
  employeeLastName: string | null;

  type: CompanyHolidayType;
  source: CompanyHolidaySource;

  holidayDate: string;
  name: string;
  description: string | null;

  companyWide: boolean;

  countryCode: string | null;
  regionCode: string | null;
  municipalityCode: string | null;
  importYear: number | null;
  sourceReference: string | null;
  importedAt: string | null;
  manuallyModified: boolean;

  createdById: number;
  createdAt: string;
  updatedAt: string;
}

export interface ImportCompanyHolidaysRequest {
  workCenterId: number;
  year: number;
  municipalityCode: string;
  regionCode: string;
}

export interface CompanyHolidayImportPreviewItem {
  holidayDate: string;
  name: string;
  type: CompanyHolidayType;
  level: string;
  sourceReference: string | null;
  sourceUrl: string | null;
  alreadyExists: boolean;
}

export interface CompanyHolidayImportPreviewResponse {
  year: number;

  municipalityCode: string;
  municipalityName: string;
  provinceName: string | null;

  regionCode: string;
  regionName: string;

  license: string;
  attribution: string;
  disclaimer: string;

  totalReceived: number;
  newHolidays: number;
  existingHolidays: number;

  holidays: CompanyHolidayImportPreviewItem[];
}

export interface CompanyHolidayImportResultResponse {
  year: number;
  municipalityCode: string;
  municipalityName: string;
  regionCode: string;

  totalReceived: number;
  createdHolidays: number;
  skippedHolidays: number;

  attribution: string;

  created: CompanyHolidayResponse[];
}