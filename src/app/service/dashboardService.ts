// const API_BASE_URL = "http://localhost:8082/api";
const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

// ==================== Interfaces ====================

export interface TipoSeguroItem {
  IdTipoSeguro: number;
  cantidad: number;
}

export interface RangoEdadItem {
  rangoEdad: string;
  cantidad: number;
}

export interface EnfermedadItem {
  IdDiagnostico: number;
  codigoDiagnostico: string;
  nombreDiagnostico: string;
  cantidad: number;
  monto: number;
}

export interface CategoriaEnfermedad {
  montoBruto: number;
  hombres: number;
  mujeres: number;
  tipoSeguro: TipoSeguroItem[];
  rangoEdad: RangoEdadItem[];
  enfermedades: EnfermedadItem[];
}

export interface ResumenFiltro {
  montoBrutoTotal: number;
  totalHombres: number;
  totalMujeres: number;
}

export interface DatosFiltro {
  oncologicas: CategoriaEnfermedad;
  renales: CategoriaEnfermedad;
  raras: CategoriaEnfermedad;
  resumen: ResumenFiltro;
}

export interface TotalesEnfermedades {
  totalEnfermedadesOncologicas: number;
  totalEnfermedadesRenales: number;
  totalEnfermedadesRaras: number;
  totalGeneral: number;
}

export interface MontosEnfermedades {
  montoOncologicas: number;
  montoRenales: number;
  montoRaras: number;
}

// ==================== Servicio ====================

export const dashboardService = {
  // ---- Ubigeo ----
  async obtenerProvincias(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/ubigeo/provincias`);
    if (!response.ok) {
      throw new Error(`Error al obtener provincias: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerDistritos(provincia: string): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/ubigeo/distritos?provincia=${encodeURIComponent(provincia)}`);
    if (!response.ok) {
      throw new Error(`Error al obtener distritos: ${response.statusText}`);
    }
    return response.json();
  },

  // ---- Datos filtrados ----
  async obtenerDatosFiltrados(provincia: string, distrito: string): Promise<DatosFiltro> {
    const url = `${API_BASE_URL}/enfermedades/filtro?provincia=${encodeURIComponent(provincia)}&distrito=${encodeURIComponent(distrito)}`;
    console.log(`[dashboardService] Consultando: ${url}`);
    const response = await fetch(url);
    if (!response.ok) {
      const errorBody = await response.text().catch(() => "Sin respuesta del servidor");
      console.error(`[dashboardService] Error ${response.status}:`, errorBody);
      throw new Error(`El servidor respondió con error ${response.status}. Revisa la consola para más detalles.`);
    }
    return response.json();
  },

  // ---- Totales ----
  async obtenerTotales(): Promise<TotalesEnfermedades> {
    const response = await fetch(`${API_BASE_URL}/enfermedades/totales`);
    if (!response.ok) {
      throw new Error(`Error al obtener totales: ${response.statusText}`);
    }
    return response.json();
  },

  // ---- Montos ----
  async obtenerMontos(): Promise<MontosEnfermedades> {
    const response = await fetch(`${API_BASE_URL}/enfermedades/montos`);
    if (!response.ok) {
      throw new Error(`Error al obtener montos: ${response.statusText}`);
    }
    return response.json();
  },
};