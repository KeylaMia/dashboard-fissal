import { useState, useEffect } from "react";
import { api, FilterParams, EstadisticasDashboard, Ubigeo } from "../../services/api";

export function useApiData(filters?: FilterParams) {
  const [diagnosticos, setDiagnosticos] = useState<any[]>([]);
  const [gruposCobertura, setGruposCobertura] = useState<any[]>([]);
  const [renaes, setRenaes] = useState<any[]>([]);
  const [servicios, setServicios] = useState<any[]>([]);
  const [tiposSeguro, setTiposSeguro] = useState<any[]>([]);
  const [ubigeos, setUbigeos] = useState<Ubigeo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    Promise.all([
      api.getDiagnosticos(filters).catch(() => []),
      api.getGruposCobertura(filters).catch(() => []),
      api.getRenaes(filters).catch(() => []),
      api.getServicios(filters).catch(() => []),
      api.getTiposSeguro(filters).catch(() => []),
      api.getUbigeos(filters).catch(() => []),
    ])
      .then(([diag, grupos, ren, serv, tipos, ubi]) => {
        if (!isMounted) return;
        setDiagnosticos(diag);
        setGruposCobertura(grupos);
        setRenaes(ren);
        setServicios(serv);
        setTiposSeguro(tipos);
        setUbigeos(ubi);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("Error al cargar datos en paralelo:", err);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [JSON.stringify(filters)]);

  return {
    diagnosticos,
    gruposCobertura,
    renaes,
    servicios,
    tiposSeguro,
    ubigeos,
    loading,
  };
}

[{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'useState'.",
	"source": "ts",
	"startLineNumber": 1,
	"startColumn": 10,
	"endLineNumber": 1,
	"endColumn": 18,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'useEffect'.",
	"source": "ts",
	"startLineNumber": 1,
	"startColumn": 20,
	"endLineNumber": 1,
	"endColumn": 29,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'api'.",
	"source": "ts",
	"startLineNumber": 2,
	"startColumn": 10,
	"endLineNumber": 2,
	"endColumn": 13,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'FilterParams'.",
	"source": "ts",
	"startLineNumber": 2,
	"startColumn": 15,
	"endLineNumber": 2,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2323",
	"severity": 8,
	"message": "Cannot redeclare exported variable 'useApiData'.",
	"source": "ts",
	"startLineNumber": 4,
	"startColumn": 17,
	"endLineNumber": 4,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2393",
	"severity": 8,
	"message": "Duplicate function implementation.",
	"source": "ts",
	"startLineNumber": 4,
	"startColumn": 17,
	"endLineNumber": 4,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'useState'.",
	"source": "ts",
	"startLineNumber": 72,
	"startColumn": 11,
	"endLineNumber": 72,
	"endColumn": 19,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'useEffect'.",
	"source": "ts",
	"startLineNumber": 72,
	"startColumn": 21,
	"endLineNumber": 72,
	"endColumn": 30,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'api'.",
	"source": "ts",
	"startLineNumber": 73,
	"startColumn": 10,
	"endLineNumber": 73,
	"endColumn": 13,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2300",
	"severity": 8,
	"message": "Duplicate identifier 'FilterParams'.",
	"source": "ts",
	"startLineNumber": 73,
	"startColumn": 15,
	"endLineNumber": 73,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2323",
	"severity": 8,
	"message": "Cannot redeclare exported variable 'useApiData'.",
	"source": "ts",
	"startLineNumber": 75,
	"startColumn": 17,
	"endLineNumber": 75,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
},{
	"resource": "/c:/dashboard-fissal/src/app/hooks/useApiData.ts",
	"owner": "typescript",
	"code": "2393",
	"severity": 8,
	"message": "Duplicate function implementation.",
	"source": "ts",
	"startLineNumber": 75,
	"startColumn": 17,
	"endLineNumber": 75,
	"endColumn": 27,
	"modelVersionId": 101,
	"origin": "extHost1"
}]