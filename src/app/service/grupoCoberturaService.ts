//const API_BASE_URL = 'http://localhost:8080/api'
 const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface GrupoCobertura {
  idGrupoCobertura: number;
  grupoCobertura: string;
}

export const grupoCoberturaService = {
  async listar(): Promise<GrupoCobertura[]> {
    const response = await fetch(`${API_BASE_URL}/grupo-cobertura`);
    if (!response.ok) {
      throw new Error(`Error al listar grupos de cobertura: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: number): Promise<GrupoCobertura> {
    const response = await fetch(`${API_BASE_URL}/grupo-cobertura/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener grupo de cobertura ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(grupo: Omit<GrupoCobertura, "idGrupoCobertura">): Promise<GrupoCobertura> {
    const response = await fetch(`${API_BASE_URL}/grupo-cobertura`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(grupo),
    });
    if (!response.ok) {
      throw new Error(`Error al crear grupo de cobertura: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: number, grupo: GrupoCobertura): Promise<GrupoCobertura> {
    const response = await fetch(`${API_BASE_URL}/grupo-cobertura/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(grupo),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar grupo de cobertura ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: number): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/grupo-cobertura/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar grupo de cobertura ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};