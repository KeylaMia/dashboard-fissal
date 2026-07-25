import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Activity, TrendingUp, Users, Filter, Hospital, MapPin } from "lucide-react";
import { Badge } from "./components/ui/badge";
import { useApiData } from "./hooks/useApiData";
import { api, FilterParams, EstadisticasDashboard, Ubigeo } from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function App() {
  const [filters, setFilters] = useState<FilterParams>({});
  const [estadisticas, setEstadisticas] = useState<EstadisticasDashboard | null>(null);
  const [loadingStats, setLoadingStats] = useState<boolean>(true);

  const {
    diagnosticos = [],
    gruposCobertura = [],
    renaes: renaesList = [],
    servicios = [],
    tiposSeguro = [],
    ubigeos = [],
    loading: loadingApi,
  } = useApiData(filters);

  const [selectedProvincia, setSelectedProvincia] = useState<string>("todas");
  const [selectedDistrito, setSelectedDistrito] = useState<string>("todos");
  const [selectedYear, setSelectedYear] = useState<string>("2022");

  useEffect(() => {
    setLoadingStats(true);
    api.getEstadisticas(filters)
      .then((data: EstadisticasDashboard) => {
        console.log("--- RESPUESTA DE LA API DE STATS ---", data);
        setEstadisticas(data);
        setLoadingStats(false);
      })
      .catch((err: unknown) => {
        console.error("Error al cargar estadísticas dinámicas:", err);
        setLoadingStats(false);
      });
  }, [filters]);

  const provincias = useMemo<string[]>(() => {
    const ubiProvincias = [...new Set(ubigeos.map((u: Ubigeo) => u.provincia))].filter(Boolean) as string[];
    return ["todas", ...ubiProvincias.sort()];
  }, [ubigeos]);

  const distritos = useMemo<string[]>(() => {
    if (selectedProvincia === "todas") return ["todos"];
    const filtered = ubigeos
      .filter((u: Ubigeo) => u.provincia === selectedProvincia && u.distrito)
      .map((u: Ubigeo) => u.distrito)
      .filter(Boolean) as string[];
    return ["todos", ...filtered.sort()];
  }, [ubigeos, selectedProvincia]);
  
  const resetFilters = () => {
    setSelectedProvincia("todas");
    setSelectedDistrito("todos");
    setFilters({}); 
  };

  // --- LÓGICA BLINDADA PARA EVITAR CEROS ---
  const dataGenerica = (estadisticas as any) || {};
  const totalesSeguros = dataGenerica.totales || dataGenerica.data || dataGenerica.resumen || [];
  
  const totalGeneralAtenciones = Array.isArray(totalesSeguros) 
    ? totalesSeguros.reduce((acc: number, curr: any) => acc + (Number(curr.totalAtenciones) || Number(curr.cantidad) || 0), 0)
    : 0;
    
  const totalGeneralMonto = Array.isArray(totalesSeguros)
    ? totalesSeguros.reduce((acc: number, curr: any) => acc + (Number(curr.montoTotal) || Number(curr.monto) || 0), 0)
    : 0;

  const getTotalesPorTipo = (tipoNombre: string) => {
    if (!Array.isArray(totalesSeguros)) return { totalAtenciones: 0, montoTotal: 0 };
    return totalesSeguros.find((t: any) => 
      (t.tipo || t.nombre || t.categoria || "").toLowerCase().includes(tipoNombre.toLowerCase())
    ) || { totalAtenciones: 0, montoTotal: 0 };
  };

  const infoRaras = getTotalesPorTipo("Raras");
  const infoRenales = getTotalesPorTipo("Renales");
  const infoOncologicas = getTotalesPorTipo("Oncologicas");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Dashboard FISSAL</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Fondo Intangible Solidario de Salud - Análisis Integral de Coberturas
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                {loadingStats ? "Cargando..." : `${totalGeneralAtenciones.toLocaleString()} registros totales`}
              </Badge>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-28 text-xs">
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2023" disabled>2023</SelectItem>
                  <SelectItem value="2024" disabled>2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card className="mb-6 border-blue-200 shadow-sm">
          <CardHeader className="py-3 px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-blue-600" />
                <CardTitle className="text-sm font-semibold">Filtros de Búsqueda</CardTitle>
              </div>
              <button onClick={resetFilters} className="text-xs text-blue-600 hover:underline">
                Limpiar filtros
              </button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Provincia</label>
                <Select 
                  value={selectedProvincia} 
                  onValueChange={(val) => { 
                    setSelectedProvincia(val); 
                    setSelectedDistrito("todos"); 
                    setFilters((prev: FilterParams) => ({
                      ...prev,
                      provincia: val === "todas" ? undefined : val,
                      distrito: undefined,
                    }));
                  }}
                >
                  <SelectTrigger className="text-xs"><SelectValue placeholder="Todas" /></SelectTrigger>
                  <SelectContent>
                    {provincias.map((p) => (
                      <SelectItem key={p} value={p}>{p === "todas" ? "Todas" : p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Distrito</label>
                <Select 
                  value={selectedDistrito} 
                  onValueChange={(val) => { 
                    setSelectedDistrito(val); 
                    setFilters((prev: FilterParams) => ({
                      ...prev,
                      distrito: val === "todos" ? undefined : val,
                    }));
                  }}
                >
                  <SelectTrigger className="text-xs"><SelectValue placeholder="Todos" /></SelectTrigger>
                  <SelectContent>
                    {distritos.map((d) => (
                      <SelectItem key={d} value={d}>{d === "todos" ? "Todos" : d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tarjetas Superiores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-orange-50/50 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4">
              <CardTitle className="text-xs font-semibold text-orange-800">Enf. Raras y Huérfanas</CardTitle>
              <Activity className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent className="px-4 pb-4 pt-0">
              <div className="text-2xl font-bold text-orange-700">
                {loadingStats ? "..." : infoRaras.totalAtenciones.toLocaleString()}
              </div>
              <p className="text-[11px] text-orange-600 mt-0.5">Total de atenciones registradas</p>
            </CardContent>
          </Card>

          <Card className="bg-blue-50/50 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4">
              <CardTitle className="text-xs font-semibold text-blue-800">Enf. Renal Crónica</CardTitle>
              <Hospital className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent className="px-4 pb-4 pt-0">
              <div className="text-2xl font-bold text-blue-700">
                {loadingStats ? "..." : infoRenales.totalAtenciones.toLocaleString()}
              </div>
              <p className="text-[11px] text-blue-600 mt-0.5">Total de atenciones registradas</p>
            </CardContent>
          </Card>

          <Card className="bg-green-50/50 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4">
              <CardTitle className="text-xs font-semibold text-green-800">Cobertura Oncológica</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent className="px-4 pb-4 pt-0">
              <div className="text-2xl font-bold text-green-700">
                {loadingStats ? "..." : infoOncologicas.totalAtenciones.toLocaleString()}
              </div>
              <p className="text-[11px] text-green-600 mt-0.5">Total de atenciones registradas</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráficos de Estadísticas */}
        <div className="space-y-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800">Estadísticas FISSAL</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Distribución por Base de Datos</CardTitle>
                <CardDescription className="text-xs">Total de atenciones por tipo de enfermedad</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={Array.isArray(totalesSeguros) ? totalesSeguros.map((item: any) => ({ name: item.tipo || item.nombre || 'Desconocido', value: Number(item.totalAtenciones) || Number(item.cantidad) || 0 })) : []}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={11} />
                    <YAxis fontSize={11} tickFormatter={(val: number) => `${(val / 1000000).toFixed(1)} M`} />
                    <Tooltip formatter={(val: any) => new Intl.NumberFormat("es-PE").format(Number(val))} />
                    <Bar dataKey="value">
                      <Cell fill="#f97316" />
                      <Cell fill="#3b82f6" />
                      <Cell fill="#10b981" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Distribución por Sexo (Total)</CardTitle>
                <CardDescription className="text-xs">Atenciones por género - Todas las enfermedades</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={dataGenerica.porSexo || dataGenerica.genero || []}
                      cx="50%"
                      cy="50%"
                      outerRadius={85}
                      dataKey="cantidad"
                      nameKey="label"
                      label={({ label, cantidad }: { label: string; cantidad: number }) => totalGeneralAtenciones > 0 ? `${label}: ${((cantidad / totalGeneralAtenciones) * 100).toFixed(1)}%` : `${label}`}
                    >
                      <Cell fill="#ec4899" />
                      <Cell fill="#14b8a6" />
                    </Pie>
                    <Tooltip formatter={(val: any) => new Intl.NumberFormat("es-PE").format(Number(val))} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;