import { useState, useMemo } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { useApiData } from "./hooks/useApiData";
import {
  Loader2, AlertCircle, Building2, MapPin, Stethoscope,
  Hospital, Shield, Activity, Search, Filter, Globe,
  ChevronDown, ChevronUp, Layers
} from "lucide-react";

const COLORS = [
  "#f97316", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6",
  "#ec4899", "#14b8a6", "#f43f5e", "#06b6d4", "#84cc16",
  "#d946ef", "#0ea5e9", "#22c55e", "#eab308", "#a855f7"
];

type ViewMode = "resumen" | "ubigeos" | "diagnosticos" | "ipress" | "seguros" | "servicios" | "coberturas";

function App() {
  const { ubigeos, renaes, tiposSeguro, diagnosticos, gruposCobertura, servicios, loading, error } = useApiData();
  const [viewMode, setViewMode] = useState<ViewMode>("resumen");
  const [searchQuery, setSearchQuery] = useState("");

  // --- Filtros globales ---
  const [filterRegion, setFilterRegion] = useState("todas");
  const [filterDepartamento, setFilterDepartamento] = useState("todos");
  const [filterProvincia, setFilterProvincia] = useState("todas");

  // --- Valores únicos de Ubigeo para filtros ---
  const regions = useMemo(() => {
    const set = new Set(ubigeos.map(u => u.region).filter(Boolean));
    return ["todas", ...Array.from(set).sort()];
  }, [ubigeos]);

  const departamentos = useMemo(() => {
    const filtered = filterRegion === "todas"
      ? ubigeos
      : ubigeos.filter(u => u.region === filterRegion);
    const set = new Set(filtered.map(u => u.departamento).filter(Boolean));
    return ["todos", ...Array.from(set).sort()];
  }, [ubigeos, filterRegion]);

  const provincias = useMemo(() => {
    const filtered = ubigeos.filter(u => {
      if (filterRegion !== "todas" && u.region !== filterRegion) return false;
      if (filterDepartamento !== "todos" && u.departamento !== filterDepartamento) return false;
      return true;
    });
    const set = new Set(filtered.map(u => u.provincia).filter(Boolean));
    return ["todas", ...Array.from(set).sort()];
  }, [ubigeos, filterRegion, filterDepartamento]);

  // --- Filtrar Ubigeos ---
  const ubigeosFiltrados = useMemo(() => {
    return ubigeos.filter(u => {
      if (filterRegion !== "todas" && u.region !== filterRegion) return false;
      if (filterDepartamento !== "todos" && u.departamento !== filterDepartamento) return false;
      if (filterProvincia !== "todas" && u.provincia !== filterProvincia) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return u.departamento.toLowerCase().includes(q) ||
               u.provincia.toLowerCase().includes(q) ||
               u.distrito.toLowerCase().includes(q) ||
               u.region.toLowerCase().includes(q);
      }
      return true;
    });
  }, [ubigeos, filterRegion, filterDepartamento, filterProvincia, searchQuery]);

  // --- Filtrar Renaes (IPRESS) ---
  const renaesFiltrados = useMemo(() => {
    return renaes.filter(r => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return r.ipress.toLowerCase().includes(q) || r.renaes.toLowerCase().includes(q);
      }
      return true;
    });
  }, [renaes, searchQuery]);

  // --- Filtrar Diagnósticos ---
  const diagnosticosFiltrados = useMemo(() => {
    return diagnosticos.filter(d => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return d.diagnostico.toLowerCase().includes(q) || d.codigoDiagnostico.toLowerCase().includes(q);
      }
      return true;
    });
  }, [diagnosticos, searchQuery]);

  // --- Filtrar Seguros ---
  const segurosFiltrados = useMemo(() => {
    return tiposSeguro.filter(t => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return t.tipoSeguro.toLowerCase().includes(q) || t.idTipoSeguro.toLowerCase().includes(q);
      }
      return true;
    });
  }, [tiposSeguro, searchQuery]);

  // --- Filtrar Servicios ---
  const serviciosFiltrados = useMemo(() => {
    return servicios.filter(s => {
      if (searchQuery) {
        return s.servicio.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [servicios, searchQuery]);

  // --- Filtrar Grupo Cobertura ---
  const coberturasFiltradas = useMemo(() => {
    return gruposCobertura.filter(g => {
      if (searchQuery) {
        return g.grupoCobertura.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [gruposCobertura, searchQuery]);

  // --- Estadísticas de Ubigeo ---
  const statsUbigeo = useMemo(() => ({
    total: ubigeos.length,
    regions: new Set(ubigeos.map(u => u.region)).size,
    departamentos: new Set(ubigeos.map(u => u.departamento)).size,
    provincias: new Set(ubigeos.map(u => u.provincia)).size,
    distritos: new Set(ubigeos.map(u => u.distrito)).size,
  }), [ubigeos]);

  const distribucionProvincias = useMemo(() => {
    const grouped = ubigeos.reduce((acc, u) => {
      const key = `${u.departamento}`;
      if (!acc[key]) acc[key] = { name: key, provincias: new Set(), distritos: 0 };
      acc[key].provincias.add(u.provincia);
      acc[key].distritos += 1;
      return acc;
    }, {} as Record<string, { name: string; provincias: Set<string>; distritos: number }>);
    return Object.values(grouped)
      .map(g => ({ name: g.name, provincias: g.provincias.size, distritos: g.distritos }))
      .sort((a, b) => b.distritos - a.distritos);
  }, [ubigeos]);

  const distribucionRegiones = useMemo(() => {
    const grouped = ubigeos.reduce((acc, u) => {
      const key = u.region || "Sin región";
      if (!acc[key]) acc[key] = { name: key, count: 0 };
      acc[key].count += 1;
      return acc;
    }, {} as Record<string, { name: string; count: number }>);
    return Object.values(grouped).sort((a, b) => b.count - a.count);
  }, [ubigeos]);

  const resetFilters = () => {
    setFilterRegion("todas");
    setFilterDepartamento("todos");
    setFilterProvincia("todas");
    setSearchQuery("");
  };

  const activeFilters = filterRegion !== "todas" || filterDepartamento !== "todos" || filterProvincia !== "todas" || searchQuery !== "";

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-14 w-14 animate-spin text-blue-600 mx-auto mb-5" />
          <h2 className="text-2xl font-semibold text-gray-700">Cargando Dashboard FISSAL</h2>
          <p className="text-sm text-gray-500 mt-2">Conectando con la base de datos...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md p-8">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-5" />
          <h2 className="text-2xl font-semibold text-red-700">Error de Conexión</h2>
          <p className="text-gray-600 mt-3 mb-6">{error}</p>
          <div className="bg-gray-100 rounded-lg p-4 text-left text-sm">
            <p className="font-medium text-gray-700 mb-2">Posibles causas:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>El servidor backend no está disponible</li>
              <li>Problemas de red o CORS</li>
              <li>El servicio en Render está en reposo</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const renderResumen = () => (
    <div className="space-y-8">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-blue-800">Ubicaciones</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-700">{statsUbigeo.total.toLocaleString()}</div>
            <div className="flex gap-3 mt-2 text-xs text-blue-600">
              <span>{statsUbigeo.departamentos} deptos.</span>
              <span>·</span>
              <span>{statsUbigeo.provincias} provs.</span>
              <span>·</span>
              <span>{statsUbigeo.distritos} distritos</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500 rounded-lg">
                <Hospital className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-emerald-800">IPRESS (Centros de Salud)</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-700">{renaes.length.toLocaleString()}</div>
            <p className="text-xs text-emerald-600 mt-2">Establecimientos de salud registrados</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500 rounded-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-purple-800">Diagnósticos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-700">{diagnosticos.length.toLocaleString()}</div>
            <p className="text-xs text-purple-600 mt-2">Códigos CIE registrados</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-amber-800">Tipos de Seguro</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-700">{tiposSeguro.length}</div>
            <p className="text-xs text-amber-600 mt-2">Modalidades de aseguramiento SIS</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-500 rounded-lg">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-rose-800">Servicios</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-700">{servicios.length}</div>
            <p className="text-xs text-rose-600 mt-2">Tipos de servicio médico</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-500 rounded-lg">
                <Layers className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-sm font-medium text-cyan-800">Grupos de Cobertura</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-cyan-700">{gruposCobertura.length}</div>
            <p className="text-xs text-cyan-600 mt-2">Categorías de cobertura activas</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Distribución Geográfica</CardTitle>
            <CardDescription>Cantidad de distritos por departamento</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={distribucionProvincias.slice(0, 15)} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value: number) => [value.toLocaleString(), "Distritos"]} />
                <Legend />
                <Bar dataKey="distritos" fill="#3b82f6" name="Distritos" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución por Región</CardTitle>
            <CardDescription>Ubicaciones agrupadas por región natural</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={distribucionRegiones}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={130}
                  label={({ name, count }: { name: string; count: number }) => `${name}: ${count}`}
                >
                  {distribucionRegiones.map((_entry: unknown, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value.toLocaleString(), "Ubicaciones"]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUbigeos = () => (
    <div className="space-y-6">
      {/* Filtros rápidos Ubigeo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1.5 block">Región</label>
          <Select value={filterRegion} onValueChange={(v) => { setFilterRegion(v); setFilterDepartamento("todos"); setFilterProvincia("todas"); }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {regions.map(r => (
                <SelectItem key={r} value={r}>{r === "todas" ? "Todas las regiones" : r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1.5 block">Departamento</label>
          <Select value={filterDepartamento} onValueChange={(v) => { setFilterDepartamento(v); setFilterProvincia("todas"); }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {departamentos.map(d => (
                <SelectItem key={d} value={d}>{d === "todos" ? "Todos los departamentos" : d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1.5 block">Provincia</label>
          <Select value={filterProvincia} onValueChange={setFilterProvincia}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {provincias.map(p => (
                <SelectItem key={p} value={p}>{p === "todas" ? "Todas las provincias" : p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tabla de Ubigeos */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Catálogo de Ubicaciones</CardTitle>
              <CardDescription>{ubigeosFiltrados.length} de {ubigeos.length} registros</CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              {new Set(ubigeosFiltrados.map(u => u.departamento)).size} deptos · {new Set(ubigeosFiltrados.map(u => u.provincia)).size} provs
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr className="text-left text-xs text-gray-500 uppercase">
                  <th className="py-3 px-4 font-semibold">Código</th>
                  <th className="py-3 px-4 font-semibold">Región</th>
                  <th className="py-3 px-4 font-semibold">Departamento</th>
                  <th className="py-3 px-4 font-semibold">Provincia</th>
                  <th className="py-3 px-4 font-semibold">Distrito</th>
                </tr>
              </thead>
              <tbody>
                {ubigeosFiltrados.map((u) => (
                  <tr key={u.ubigeo} className="border-b hover:bg-blue-50 transition-colors">
                    <td className="py-2.5 px-4 font-mono text-xs text-gray-500">{u.ubigeo}</td>
                    <td className="py-2.5 px-4">
                      <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700">{u.region}</Badge>
                    </td>
                    <td className="py-2.5 px-4 font-medium">{u.departamento}</td>
                    <td className="py-2.5 px-4">{u.provincia}</td>
                    <td className="py-2.5 px-4">{u.distrito}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDiagnosticos = () => (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Catálogo de Diagnósticos (CIE)</CardTitle>
            <CardDescription>{diagnosticosFiltrados.length} de {diagnosticos.length} diagnósticos registrados</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-xs text-gray-500 uppercase">
                <th className="py-3 px-4 font-semibold">ID</th>
                <th className="py-3 px-4 font-semibold">Código</th>
                <th className="py-3 px-4 font-semibold">Diagnóstico</th>
              </tr>
            </thead>
            <tbody>
              {diagnosticosFiltrados.map((d) => (
                <tr key={d.idDiagnostico} className="border-b hover:bg-purple-50 transition-colors">
                  <td className="py-2.5 px-4 text-gray-500">{d.idDiagnostico}</td>
                  <td className="py-2.5 px-4">
                    <Badge variant="outline" className="font-mono text-xs bg-purple-50 text-purple-700 border-purple-200">
                      {d.codigoDiagnostico}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-4">{d.diagnostico}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );

  const renderIpress = () => (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Catálogo IPRESS</CardTitle>
            <CardDescription>{renaesFiltrados.length} de {renaes.length} centros de salud registrados</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-xs text-gray-500 uppercase">
                <th className="py-3 px-4 font-semibold">ID</th>
                <th className="py-3 px-4 font-semibold">Código RENAES</th>
                <th className="py-3 px-4 font-semibold">Nombre IPRESS</th>
              </tr>
            </thead>
            <tbody>
              {renaesFiltrados.map((r) => (
                <tr key={r.idRenaes} className="border-b hover:bg-emerald-50 transition-colors">
                  <td className="py-2.5 px-4 text-gray-500">{r.idRenaes}</td>
                  <td className="py-2.5 px-4">
                    <Badge variant="outline" className="font-mono text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
                      {r.renaes}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-4">{r.ipress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );

  const renderSeguros = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tipos de Seguro SIS</CardTitle>
          <CardDescription>{segurosFiltrados.length} modalidades de aseguramiento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {segurosFiltrados.map((t) => (
              <div key={t.idSeguro} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                <div className="flex items-center gap-3">
                  <Shield className="h-4 w-4 text-amber-500" />
                  <div>
                    <span className="font-medium text-sm">{t.tipoSeguro}</span>
                    <span className="text-xs text-gray-500 ml-2">({t.idTipoSeguro})</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs bg-white">ID: {t.idSeguro}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Servicios Médicos</CardTitle>
          <CardDescription>{serviciosFiltrados.length} tipos de servicio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {serviciosFiltrados.map((s) => (
              <div key={s.idServicio} className="flex items-center justify-between p-3 bg-rose-50 rounded-lg border border-rose-100">
                <div className="flex items-center gap-3">
                  <Stethoscope className="h-4 w-4 text-rose-500" />
                  <span className="font-medium text-sm">{s.servicio}</span>
                </div>
                <Badge variant="outline" className="text-xs bg-white">ID: {s.idServicio}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Grupos de Cobertura</CardTitle>
          <CardDescription>{coberturasFiltradas.length} categorías de cobertura</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {coberturasFiltradas.map((g) => (
              <div key={g.idGrupoCobertura} className="flex items-center gap-3 p-3 bg-cyan-50 rounded-lg border border-cyan-100">
                <Layers className="h-4 w-4 text-cyan-500 shrink-0" />
                <span className="font-medium text-sm">{g.grupoCobertura}</span>
                <Badge variant="outline" className="text-xs bg-white ml-auto">ID: {g.idGrupoCobertura}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const totalRecords = ubigeos.length + renaes.length + diagnosticos.length + tiposSeguro.length + servicios.length + gruposCobertura.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Dashboard FISSAL</h1>
                <p className="text-xs text-gray-500">
                  Fondo Intangible Solidario de Salud
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs px-3 py-1.5">
                {totalRecords.toLocaleString()} registros totales
              </Badge>
              <Badge className="bg-green-100 text-green-700 border-green-200 text-xs px-3 py-1.5">
                {renaes.length} IPRESS
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs px-3 py-1.5">
                {diagnosticos.length} diagnósticos
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Barra de búsqueda global */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar en todo el catálogo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 h-11 bg-white border-gray-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Navegación principal */}
        <div className="mb-6">
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
            <TabsList className="w-full justify-start bg-white border border-gray-200 p-1 rounded-lg overflow-x-auto">
              <TabsTrigger value="resumen" className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">Resumen</span>
              </TabsTrigger>
              <TabsTrigger value="ubigeos" className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <MapPin className="h-4 w-4" />
                <span className="hidden sm:inline">Ubicaciones</span>
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-100">{ubigeos.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="diagnosticos" className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">Diagnósticos</span>
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-100">{diagnosticos.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="ipress" className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <Hospital className="h-4 w-4" />
                <span className="hidden sm:inline">IPRESS</span>
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-100">{renaes.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="seguros" className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Seguros y Servicios</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Filtros contextuales para Ubigeo */}
        {viewMode === "ubigeos" && (
          <div className="mb-4 flex items-center gap-3">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-500 font-medium">Filtros geográficos:</span>
            {activeFilters && (
              <button onClick={resetFilters} className="text-xs text-blue-600 hover:text-blue-800 underline ml-2">
                Limpiar filtros
              </button>
            )}
          </div>
        )}

        {/* Contenido según vista */}
        {viewMode === "resumen" && renderResumen()}
        {viewMode === "ubigeos" && renderUbigeos()}
        {viewMode === "diagnosticos" && renderDiagnosticos()}
        {viewMode === "ipress" && renderIpress()}
        {viewMode === "seguros" && renderSeguros()}
      </main>
    </div>
  );
}

export default App;