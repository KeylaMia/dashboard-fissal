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

// ==========================================
// INTERFACES PARA LAS ESTADÍSTICAS
// ==========================================
export interface TotalEnfermedad {
  tipo: string;
  totalAtenciones: number;
  montoTotal: number;
}

export interface DistribucionCantidad {
  label: string;
  cantidad: number;
}

export interface EstadisticasDashboard {
  totales: TotalEnfermedad[];
  porSexo: DistribucionCantidad[];
  porEdad: DistribucionCantidad[];
}

// Interfaz para los parámetros de filtro opcionales
export interface FilterParams {
  idGrupoCobertura?: number | string;
  idDiagnostico?: number | string;
  idRenaes?: number | string;
  idServicio?: number | string;
  idSeguro?: number | string;
  ubigeo?: string;
}

// Función auxiliar para construir la URL con Query Params
async function fetchData<T>(endpoint: string, params?: FilterParams): Promise<T> {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.append(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Error fetching ${endpoint}: ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  getDiagnosticos: (params?: FilterParams) => fetchData<Diagnostico[]>("/api/diagnostico", params),
  getGruposCobertura: (params?: FilterParams) => fetchData<GrupoCobertura[]>("/api/grupo-cobertura", params),
  getRenaes: (params?: FilterParams) => fetchData<Renaes[]>("/api/renaes", params),
  getServicios: (params?: FilterParams) => fetchData<Servicio[]>("/api/servicio", params),
  getTiposSeguro: (params?: FilterParams) => fetchData<TipoSeguro[]>("/api/tipo-seguro", params),
  getUbigeos: (params?: FilterParams) => fetchData<Ubigeo[]>("/api/ubigeo", params),
  
  // Método para consumir las estadísticas
getEstadisticas: (params?: FilterParams) => fetchData<EstadisticasDashboard>("/api/stats", params), // Cambia la ruta aquí según tu backend
};