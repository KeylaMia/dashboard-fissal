const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface TotalesEnfermedades {
  totalGeneral: number;
  totalEnfermedadesRaras: number;
  totalEnfermedadesRenales: number;
  totalEnfermedadesOncologicas: number;
}

export const enfermedadesService = {
  async obtenerTotales(): Promise<TotalesEnfermedades> {
    const response = await fetch(`${API_BASE_URL}/enfermedades/totales`);
    if (!response.ok) {
      throw new Error(`Error al obtener totales de enfermedades: ${response.statusText}`);
    }
    return response.json();
  },
};