const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";
//const API_BASE_URL = 'http://localhost:8080/api'

export interface TipoSeguro {
  idSeguro: number;
  idTipoSeguro: string;
  tipoSeguro: string;
}

export const tipoSeguroService = {
  async listar(): Promise<TipoSeguro[]> {
    const response = await fetch(`${API_BASE_URL}/tipo-seguro`);
    if (!response.ok) {
      throw new Error(`Error al listar tipos de seguro: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: number): Promise<TipoSeguro> {
    const response = await fetch(`${API_BASE_URL}/tipo-seguro/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener tipo de seguro ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(tipoSeguro: Omit<TipoSeguro, "idSeguro">): Promise<TipoSeguro> {
    const response = await fetch(`${API_BASE_URL}/tipo-seguro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tipoSeguro),
    });
    if (!response.ok) {
      throw new Error(`Error al crear tipo de seguro: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: number, tipoSeguro: TipoSeguro): Promise<TipoSeguro> {
    const response = await fetch(`${API_BASE_URL}/tipo-seguro/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tipoSeguro),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar tipo de seguro ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: number): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/tipo-seguro/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar tipo de seguro ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};