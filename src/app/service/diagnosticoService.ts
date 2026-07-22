//const API_BASE_URL = 'http://localhost:8080/api'
const API_BASE_URL = "https://dashboard-fissal-backend.onrender.com/api";

export interface Diagnostico {
  idDiagnostico: number;
  codigoDiagnostico: string;
  diagnostico: string;
}

export const diagnosticoService = {
  async listar(): Promise<Diagnostico[]> {
    const response = await fetch(`${API_BASE_URL}/diagnostico`);
    if (!response.ok) {
      throw new Error(`Error al listar diagnósticos: ${response.statusText}`);
    }
    return response.json();
  },

  async obtenerPorId(id: number): Promise<Diagnostico> {
    const response = await fetch(`${API_BASE_URL}/diagnostico/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener diagnóstico ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async crear(diagnostico: Omit<Diagnostico, "idDiagnostico">): Promise<Diagnostico> {
    const response = await fetch(`${API_BASE_URL}/diagnostico`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(diagnostico),
    });
    if (!response.ok) {
      throw new Error(`Error al crear diagnóstico: ${response.statusText}`);
    }
    return response.json();
  },

  async actualizar(id: number, diagnostico: Diagnostico): Promise<Diagnostico> {
    const response = await fetch(`${API_BASE_URL}/diagnostico/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(diagnostico),
    });
    if (!response.ok) {
      throw new Error(`Error al actualizar diagnóstico ${id}: ${response.statusText}`);
    }
    return response.json();
  },

  async eliminar(id: number): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/diagnostico/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error al eliminar diagnóstico ${id}: ${response.statusText}`);
    }
    return response.text();
  },
};