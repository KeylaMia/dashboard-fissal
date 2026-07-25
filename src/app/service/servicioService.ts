//const API_BASE_URL = 'http://localhost:8080/api'
const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface Servicio {
  idServicio: number;
  servicio: string;
}

export const servicioService = {
  async listar(): Promise<Servicio[]> {
    const response = await fetch(`${API_BASE_URL}/servicio`);
    if (!response.ok) {
      throw new Error(`Error al listar servicios: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: number): Promise<Servicio> {
    const response = await fetch(`${API_BASE_URL}/servicio/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener servicio ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(servicio: Omit<Servicio, "idServicio">): Promise<Servicio> {
    const response = await fetch(`${API_BASE_URL}/servicio`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(servicio),
    });
    if (!response.ok) {
      throw new Error(`Error al crear servicio: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: number, servicio: Servicio): Promise<Servicio> {
    const response = await fetch(`${API_BASE_URL}/servicio/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(servicio),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar servicio ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: number): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/servicio/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar servicio ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};

// ==========================================
// ESTADÍSTICAS DEL DASHBOARD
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

export const estadisticasService = {
  async obtenerEstadisticas(): Promise<EstadisticasDashboard> {
    const response = await fetch(`${API_BASE_URL}/estadisticas`);
    if (!response.ok) {
      throw new Error(`Error al obtener estadísticas: ${response.statusText}`);
    }
    return response.json();
  },
};