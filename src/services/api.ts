const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com";

export interface Diagnostico {
  idDiagnostico: number;
  codigoDiagnostico: string;
  diagnostico: string;
}

export interface GrupoCobertura {
  idGrupoCobertura: number;
  grupoCobertura: string;
}

export interface Renaes {
  idRenaes: number;
  renaes: string;
  ipress: string;
}

export interface Servicio {
  idServicio: number;
  servicio: string;
}

export interface TipoSeguro {
  idSeguro: number;
  idTipoSeguro: string;
  tipoSeguro: string;
}

export interface Ubigeo {
  ubigeo: string;
  region: string;
  departamento: string;
  provincia: string;
  distrito: string;
}

async function fetchData<T>(endpoint: string): Promise<T[]> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Error fetching ${endpoint}: ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  getDiagnosticos: () => fetchData<Diagnostico>("/api/diagnostico"),
  getGruposCobertura: () => fetchData<GrupoCobertura>("/api/grupo-cobertura"),
  getRenaes: () => fetchData<Renaes>("/api/renaes"),
  getServicios: () => fetchData<Servicio>("/api/servicio"),
  getTiposSeguro: () => fetchData<TipoSeguro>("/api/tipo-seguro"),
  getUbigeos: () => fetchData<Ubigeo>("/api/ubigeo"),
};