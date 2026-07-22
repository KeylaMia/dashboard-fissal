//const API_BASE_URL = 'http://localhost:8080/api'
const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface Renaes {
  idRenaes: number;
  renaes: string;
  ipress: string;
}

export const renaesService = {
  async listar(): Promise<Renaes[]> {
    const response = await fetch(`${API_BASE_URL}/renaes`);
    if (!response.ok) {
      throw new Error(`Error al listar renaes: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: number): Promise<Renaes> {
    const response = await fetch(`${API_BASE_URL}/renaes/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener renaes ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(renaes: Omit<Renaes, "idRenaes">): Promise<Renaes> {
    const response = await fetch(`${API_BASE_URL}/renaes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(renaes),
    });
    if (!response.ok) {
      throw new Error(`Error al crear renaes: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: number, renaes: Renaes): Promise<Renaes> {
    const response = await fetch(`${API_BASE_URL}/renaes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(renaes),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar renaes ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: number): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/renaes/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar renaes ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};