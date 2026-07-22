//const API_BASE_URL = 'http://localhost:8080/api'
const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface Ubigeo {
  ubigeo: string;
  region: string;
  departamento: string;
  provincia: string;
  distrito: string;
}

export const ubigeoService = {
  async listar(): Promise<Ubigeo[]> {
    const response = await fetch(`${API_BASE_URL}/ubigeo`);
    if (!response.ok) {
      throw new Error(`Error al listar ubigeos: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: string): Promise<Ubigeo> {
    const response = await fetch(`${API_BASE_URL}/ubigeo/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener ubigeo ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(ubigeo: Ubigeo): Promise<Ubigeo> {
    const response = await fetch(`${API_BASE_URL}/ubigeo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ubigeo),
    });
    if (!response.ok) {
      throw new Error(`Error al crear ubigeo: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: string, ubigeo: Ubigeo): Promise<Ubigeo> {
    const response = await fetch(`${API_BASE_URL}/ubigeo/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ubigeo),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar ubigeo ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: string): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/ubigeo/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar ubigeo ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};