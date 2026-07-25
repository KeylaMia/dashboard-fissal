const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface SexoData {
  Sexo: string;
  cantidad: number;
}

export const sexoService = {
  async obtenerSexoOncologicas(): Promise<SexoData[]> {
    const response = await fetch(`${API_BASE_URL}/sexo/oncologicas`);
    if (!response.ok) {
      throw new Error(`Error al obtener sexo oncológicas: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerSexoRenales(): Promise<SexoData[]> {
    const response = await fetch(`${API_BASE_URL}/sexo/renales`);
    if (!response.ok) {
      throw new Error(`Error al obtener sexo renales: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerSexoRaras(): Promise<SexoData[]> {
    const response = await fetch(`${API_BASE_URL}/sexo/raras`);
    if (!response.ok) {
      throw new Error(`Error al obtener sexo raras: ${response.statusText}`);
    }
    return response.json();
  },
};