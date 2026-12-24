export interface CreateWorkCenterRequest {
  name: string;
  address: string | null;

  municipalityName: string;
  provinceName: string | null;
  municipalityCode: string;

  regionCode: string;
  regionName: string;
}

export interface UpdateWorkCenterRequest {
  name: string;
  address: string | null;

  municipalityName: string;
  provinceName: string | null;
  municipalityCode: string;

  regionCode: string;
  regionName: string;

  active: boolean;
}

export interface WorkCenterResponse {
  id: number;
  companyId: number;

  name: string;
  address: string | null;

  municipalityName: string;
  provinceName: string | null;
  municipalityCode: string;

  regionCode: string;
  regionName: string;

  active: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface AssignWorkCenterRequest {
  workCenterId: number;
}