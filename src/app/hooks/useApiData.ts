import { useState, useEffect } from "react";
import { api, Diagnostico, GrupoCobertura, Renaes, Servicio, TipoSeguro, Ubigeo } from "../../services/api";

export interface CatalogData {
  diagnosticos: Diagnostico[];
  gruposCobertura: GrupoCobertura[];
  renaes: Renaes[];
  servicios: Servicio[];
  tiposSeguro: TipoSeguro[];
  ubigeos: Ubigeo[];
  loading: boolean;
  error: string | null;
}

export function useApiData() {
  const [data, setData] = useState<CatalogData>({
    diagnosticos: [],
    gruposCobertura: [],
    renaes: [],
    servicios: [],
    tiposSeguro: [],
    ubigeos: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      try {
        const [
          diagnosticos,
          gruposCobertura,
          renaes,
          servicios,
          tiposSeguro,
          ubigeos,
        ] = await Promise.all([
          api.getDiagnosticos(),
          api.getGruposCobertura(),
          api.getRenaes(),
          api.getServicios(),
          api.getTiposSeguro(),
          api.getUbigeos(),
        ]);

        if (!cancelled) {
          setData({
            diagnosticos,
            gruposCobertura,
            renaes,
            servicios,
            tiposSeguro,
            ubigeos,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setData(prev => ({
            ...prev,
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido al cargar datos",
          }));
        }
      }
    }

    loadAll();

    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}