import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Activity, TrendingUp, DollarSign, Users, Filter, Hospital, MapPin } from "lucide-react";
import { Badge } from "./components/ui/badge";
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
  LineChart,
  Line,
} from "recharts";
import { diagnosticoService, Diagnostico } from "./service/diagnosticoService";
import { renaesService, Renaes } from "./service/renaesService";
import { ubigeoService, Ubigeo } from "./service/ubigeoService";
import { tipoSeguroService, TipoSeguro } from "./service/tipoSeguroService";
import { servicioService, Servicio } from "./service/servicioService";
import { grupoCoberturaService, GrupoCobertura } from "./service/grupoCoberturaService";
import { enfermedadesService, TotalesEnfermedades } from "./service/enfermedadesService";
import { sexoService, SexoData } from "./service/sexoService";
import { dashboardService, DatosFiltro, CategoriaEnfermedad, ResumenFiltro } from "./service/dashboardService";

const enfermedadesOncologicas = [
  { rangoEdad: "0-17", cantidad: 89210 },
  { rangoEdad: "18-29", cantidad: 47022 },
  { rangoEdad: "30-44", cantidad: 172366 },
  { rangoEdad: "45-59", cantidad: 331744 },
  { rangoEdad: "60+", cantidad: 386668 }
];

export const enfermedadesRarasData = [
  { rangoEdad: "0-17", cantidad: 334860 },
  { rangoEdad: "18-29", cantidad: 127253 },
  { rangoEdad: "30-44", cantidad: 167794 },
  { rangoEdad: "45-59", cantidad: 271669 },
  { rangoEdad: "60+", cantidad: 366506 }
];

export const enfermedadesRenalesData = [
  { rangoEdad: "0-17", cantidad: 6230 },
  { rangoEdad: "18-29", cantidad: 71871 },
  { rangoEdad: "30-44", cantidad: 169948 },
  { rangoEdad: "45-59", cantidad: 356462 },
  { rangoEdad: "60+", cantidad: 460233 }
];

export const totalEnfermedadesData = [
  { rangoEdad: "0-17", cantidad: 430300 },
  { rangoEdad: "18-29", cantidad: 246146 },
  { rangoEdad: "30-44", cantidad: 510108 },
  { rangoEdad: "45-59", cantidad: 959925 },
  { rangoEdad: "60+", cantidad: 1213407 }
];

export const enfermedadesOncologicasSexoData = [
  { sexo: "Femenino", cantidad: 745692 },
  { sexo: "Masculino", cantidad: 281368 }
];

export const enfermedadesRenalesSexoData = [
  { sexo: "Femenino", cantidad: 523321 },
  { sexo: "Masculino", cantidad: 541423 }
];

export const enfermedadesRarasSexoData = [
  { sexo: "Femenino", cantidad: 766735 },
  { sexo: "Masculino", cantidad: 501347 }
];

const totalEnfermedadesSexoData = [
  { sexo: "Femenino", cantidad: 2035748 },
  { sexo: "Masculino", cantidad: 1324138 }
]

//soles
const resumenMontoBruto = {
  enfermedadesOncologicas: 266430826.90,
  enfermedadesRenales: 240917047.43,
  enfermedadesRaras: 74610737.26,
  montoTotal: 581958611.59
};

const COLORS = ["#f97316", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6", "#f43f5e"];

function App() {
  // Estados para datos desde API
  const [diagnosticos, setDiagnosticos] = useState<Diagnostico[]>([]);
  const [renaesList, setRenaesList] = useState<Renaes[]>([]);
  const [ubigeos, setUbigeos] = useState<Ubigeo[]>([]);
  const [tiposSeguro, setTiposSeguro] = useState<TipoSeguro[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [gruposCobertura, setGruposCobertura] = useState<GrupoCobertura[]>([]);
  const [totalesEnfermedades, setTotalesEnfermedades] = useState<TotalesEnfermedades | null>(null);
  const [loading, setLoading] = useState(true);

  // Estado para selector de sexo
  const [selectedTipoSexo, setSelectedTipoSexo] = useState<string>("oncologicas");
  const [sexoData, setSexoData] = useState<SexoData[]>([]);
  const [loadingSexo, setLoadingSexo] = useState(false);

  // Cargar datos de sexo según el tipo seleccionado
  useEffect(() => {
    const loadSexoData = async () => {
      setLoadingSexo(true);
      try {
        let data: SexoData[];
        switch (selectedTipoSexo) {
          case "oncologicas":
            data = await sexoService.obtenerSexoOncologicas();
            break;
          case "renales":
            data = await sexoService.obtenerSexoRenales();
            break;
          case "raras":
            data = await sexoService.obtenerSexoRaras();
            break;
          default:
            data = await sexoService.obtenerSexoOncologicas();
        }
        setSexoData(data);
      } catch (error) {
        console.error("Error al cargar datos de sexo:", error);
        setSexoData([]);
      } finally {
        setLoadingSexo(false);
      }
    };
    loadSexoData();
  }, [selectedTipoSexo]);

  const tipoSexoLabels: Record<string, string> = {
    oncologicas: "Oncológicas",
    renales: "Renales",
    raras: "Raras"
  };

  // Cargar datos desde las APIs
  useEffect(() => {
    const loadData = async () => {
      try {
        const [diag, renaes, ubi, seg, serv, grups, totales] = await Promise.all([
          diagnosticoService.listar(),
          renaesService.listar(),
          ubigeoService.listar(),
          tipoSeguroService.listar(),
          servicioService.listar(),
          grupoCoberturaService.listar(),
          enfermedadesService.obtenerTotales(),
        ]);
        setDiagnosticos(diag);
        setRenaesList(renaes);
        setUbigeos(ubi);
        setTiposSeguro(seg);
        setServicios(serv);
        setGruposCobertura(grups);
        setTotalesEnfermedades(totales);
      } catch (error) {
        console.error("Error al cargar datos de las APIs:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Estados para filtros
  const [selectedProvincia, setSelectedProvincia] = useState<string>("todas");
  const [selectedDistrito, setSelectedDistrito] = useState<string>("todos");
  const [selectedYear, setSelectedYear] = useState<string>("2022");

  // Estado para datos filtrados por ubicación
  const [datosFiltrados, setDatosFiltrados] = useState<DatosFiltro | null>(null);
  const [loadingFiltro, setLoadingFiltro] = useState(false);
  const [filtroError, setFiltroError] = useState<string | null>(null);

  // Cargar datos filtrados cuando se selecciona provincia + distrito específicos
  useEffect(() => {
    const hayFiltroActivo = selectedProvincia !== "todas" && selectedDistrito !== "todos";
    if (!hayFiltroActivo) {
      setDatosFiltrados(null);
      setFiltroError(null);
      return;
    }

    const loadDatosFiltrados = async () => {
      setLoadingFiltro(true);
      setFiltroError(null);
      try {
        const data = await dashboardService.obtenerDatosFiltrados(selectedProvincia, selectedDistrito);
        setDatosFiltrados(data);
      } catch (error) {
        console.error("Error al cargar datos filtrados:", error);
        setFiltroError("No se pudieron cargar los datos para esta ubicación");
        setDatosFiltrados(null);
      } finally {
        setLoadingFiltro(false);
      }
    };
    loadDatosFiltrados();
  }, [selectedProvincia, selectedDistrito]);

  // Estados para provincias y distritos desde el backend
  const [provincias, setProvincias] = useState<string[]>(["todas"]);
  const [distritos, setDistritos] = useState<string[]>(["todos"]);
  const [loadingUbigeo, setLoadingUbigeo] = useState(false);

  // Cargar provincias desde el backend
  useEffect(() => {
    const loadProvincias = async () => {
      setLoadingUbigeo(true);
      try {
        const data = await dashboardService.obtenerProvincias();
        setProvincias(["todas", ...data.filter(p => p !== "NULL").sort()]);
      } catch (error) {
        console.error("Error al cargar provincias:", error);
        // Fallback: usar datos de ubigeoService
        const ubiProvincias = [...new Set(ubigeos.map(u => u.provincia))].filter(Boolean).sort();
        setProvincias(["todas", ...ubiProvincias]);
      } finally {
        setLoadingUbigeo(false);
      }
    };
    loadProvincias();
  }, [ubigeos]);

  // Cargar distritos cuando se selecciona una provincia
  useEffect(() => {
    if (selectedProvincia === "todas") {
      setDistritos(["todos"]);
      return;
    }
    const loadDistritos = async () => {
      try {
        const data = await dashboardService.obtenerDistritos(selectedProvincia);
        setDistritos(["todos", ...data.sort()]);
      } catch (error) {
        console.error("Error al cargar distritos:", error);
        // Fallback: usar datos de ubigeoService
        const filtered = ubigeos
          .filter(u => u.provincia === selectedProvincia && u.distrito)
          .map(u => u.distrito)
          .sort();
        setDistritos(["todos", ...filtered]);
      }
    };
    loadDistritos();
  }, [selectedProvincia, ubigeos]);

  // Datos de ubigeo agrupados por departamento (datos reales desde API)
  const datosPorUbigeo = useMemo(() => {
    const departamentos = [...new Set(ubigeos.map(u => u.departamento).filter(Boolean))].sort();
    return departamentos.map(dep => {
      const ubigeosDep = ubigeos.filter(u => u.departamento === dep);
      return {
        departamento: dep,
        ubigeos: ubigeosDep.length,
        provincias: [...new Set(ubigeosDep.map(u => u.provincia).filter(Boolean))].length,
        distritos: [...new Set(ubigeosDep.map(u => u.distrito).filter(Boolean))].length,
      };
    }).sort((a, b) => b.ubigeos - a.ubigeos);
  }, [ubigeos]);

  // Datos para gráfico de torta: cantidad de registros por API
  const datosPorApi = useMemo(() => [
    { name: "Diagnósticos", value: diagnosticos.length, color: "#3b82f6" },
    { name: "Renaes", value: renaesList.length, color: "#10b981" },
    { name: "Ubigeos", value: ubigeos.length, color: "#f59e0b" },
    { name: "Tipo Seguro", value: tiposSeguro.length, color: "#8b5cf6" },
    { name: "Servicios", value: servicios.length, color: "#ec4899" },
    { name: "Grupo Cobertura", value: gruposCobertura.length, color: "#14b8a6" },
  ], [diagnosticos, renaesList, ubigeos, tiposSeguro, servicios, gruposCobertura]);

  const resetFilters = () => {
    setSelectedProvincia("todas");
    setSelectedDistrito("todos");
  };

  const totalGeneral = totalesEnfermedades?.totalGeneral ?? 0;
  const totalRaras = totalesEnfermedades?.totalEnfermedadesRaras ?? 0;
  const totalRenales = totalesEnfermedades?.totalEnfermedadesRenales ?? 0;
  const totalOncologicas = totalesEnfermedades?.totalEnfermedadesOncologicas ?? 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">Dashboard FISSAL</h1>
              <p className="text-sm text-gray-600 mt-1">
                Fondo Intangible Solidario de Salud - Análisis Integral de Coberturas
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                {loading ? "Cargando..." : `${new Intl.NumberFormat("es-PE").format(totalGeneral)} registros totales`}
              </Badge>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2023" disabled>2023 (sin datos)</SelectItem>
                  <SelectItem value="2024" disabled>2024 (sin datos)</SelectItem>
                  <SelectItem value="2025" disabled>2025 (sin datos)</SelectItem>
                  <SelectItem value="2026" disabled>2026 (sin datos)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Panel de Filtros */}
        <Card className="mb-8 border-blue-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-blue-600" />
                <CardTitle>Filtros de Búsqueda</CardTitle>
              </div>
              <button
                onClick={resetFilters}
                className="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Limpiar filtros
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Provincia</label>
                <Select value={selectedProvincia} onValueChange={(value) => {
                  setSelectedProvincia(value);
                  setSelectedDistrito("todos");
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder={loading ? "Cargando..." : undefined} />
                  </SelectTrigger>
                  <SelectContent>
                    {provincias.map(p => (
                      <SelectItem key={p} value={p}>{p === "todas" ? "Todas" : p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!loading && (
                  <p className="text-[10px] text-gray-400 mt-0.5">Datos desde API Ubigeo</p>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Distrito</label>
                <Select value={selectedDistrito} onValueChange={setSelectedDistrito}>
                  <SelectTrigger>
                    <SelectValue placeholder={loading ? "Cargando..." : undefined} />
                  </SelectTrigger>
                  <SelectContent>
                    {distritos.map(d => (
                      <SelectItem key={d} value={d}>{d === "todos" ? "Todos" : d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!loading && (
                  <p className="text-[10px] text-gray-400 mt-0.5">Datos desde API Ubigeo</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sección de datos filtrados por ubicación (solo visible cuando hay filtro activo) */}
        {datosFiltrados && (
          <>
            <Card className="mb-8 border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-purple-600" />
                  <CardTitle className="text-purple-800">
                    Datos para: {selectedProvincia} - {selectedDistrito}
                  </CardTitle>
                </div>
                <CardDescription className="text-purple-600">
                  Información filtrada por ubicación seleccionada
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <Card className="bg-white border-purple-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-purple-600">Monto Bruto Total</p>
                      <p className="text-xl font-bold text-purple-800">
                        S/ {new Intl.NumberFormat("es-PE", { minimumFractionDigits: 2 }).format(datosFiltrados.resumen.montoBrutoTotal)}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-purple-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-purple-600">Total Hombres</p>
                      <p className="text-xl font-bold text-purple-800">
                        {new Intl.NumberFormat("es-PE").format(datosFiltrados.resumen.totalHombres)}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-purple-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-purple-600">Total Mujeres</p>
                      <p className="text-xl font-bold text-purple-800">
                        {new Intl.NumberFormat("es-PE").format(datosFiltrados.resumen.totalMujeres)}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-purple-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-purple-600">Total Personas</p>
                      <p className="text-xl font-bold text-purple-800">
                        {new Intl.NumberFormat("es-PE").format(datosFiltrados.resumen.totalHombres + datosFiltrados.resumen.totalMujeres)}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Cards por tipo de enfermedad */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Oncológicas */}
                  <Card className="bg-white border-green-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-green-600 mb-2">Cobertura Oncológica</p>
                      <div className="space-y-1 text-sm">
                        <p>Monto: <span className="font-semibold">S/ {new Intl.NumberFormat("es-PE", { minimumFractionDigits: 2 }).format(datosFiltrados.oncologicas.montoBruto)}</span></p>
                        <p>Hombres: <span className="font-semibold">{datosFiltrados.oncologicas.hombres}</span></p>
                        <p>Mujeres: <span className="font-semibold">{datosFiltrados.oncologicas.mujeres}</span></p>
                        <p>Enfermedades: <span className="font-semibold">{datosFiltrados.oncologicas.enfermedades.length}</span></p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Renales */}
                  <Card className="bg-white border-blue-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-blue-600 mb-2">Enf. Renal Crónica</p>
                      <div className="space-y-1 text-sm">
                        <p>Monto: <span className="font-semibold">S/ {new Intl.NumberFormat("es-PE", { minimumFractionDigits: 2 }).format(datosFiltrados.renales.montoBruto)}</span></p>
                        <p>Hombres: <span className="font-semibold">{datosFiltrados.renales.hombres}</span></p>
                        <p>Mujeres: <span className="font-semibold">{datosFiltrados.renales.mujeres}</span></p>
                        <p>Enfermedades: <span className="font-semibold">{datosFiltrados.renales.enfermedades.length}</span></p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Raras */}
                  <Card className="bg-white border-orange-200">
                    <CardContent className="pt-4">
                      <p className="text-xs font-medium text-orange-600 mb-2">Enf. Raras y Huérfanas</p>
                      <div className="space-y-1 text-sm">
                        <p>Monto: <span className="font-semibold">S/ {new Intl.NumberFormat("es-PE", { minimumFractionDigits: 2 }).format(datosFiltrados.raras.montoBruto)}</span></p>
                        <p>Hombres: <span className="font-semibold">{datosFiltrados.raras.hombres}</span></p>
                        <p>Mujeres: <span className="font-semibold">{datosFiltrados.raras.mujeres}</span></p>
                        <p>Enfermedades: <span className="font-semibold">{datosFiltrados.raras.enfermedades.length}</span></p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Tablas de enfermedades por categoría */}
                <div className="mt-6 space-y-4">
                  <h3 className="text-sm font-semibold text-gray-700">Detalle de Enfermedades</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Tabla Oncológicas */}
                    {datosFiltrados.oncologicas.enfermedades.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-green-700 mb-1">Oncológicas</p>
                        <div className="overflow-x-auto max-h-40 overflow-y-auto border rounded">
                          <table className="w-full text-xs">
                            <thead className="bg-gray-50 sticky top-0">
                              <tr>
                                <th className="py-1 px-2 text-left">Código</th>
                                <th className="py-1 px-2 text-left">Nombre</th>
                                <th className="py-1 px-2 text-right">Cant.</th>
                              </tr>
                            </thead>
                            <tbody>
                              {datosFiltrados.oncologicas.enfermedades.map(e => (
                                <tr key={e.IdDiagnostico} className="border-t">
                                  <td className="py-1 px-2 font-mono">{e.codigoDiagnostico}</td>
                                  <td className="py-1 px-2">{e.nombreDiagnostico}</td>
                                  <td className="py-1 px-2 text-right">{e.cantidad}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    {/* Tabla Renales */}
                    {datosFiltrados.renales.enfermedades.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-blue-700 mb-1">Renales</p>
                        <div className="overflow-x-auto max-h-40 overflow-y-auto border rounded">
                          <table className="w-full text-xs">
                            <thead className="bg-gray-50 sticky top-0">
                              <tr>
                                <th className="py-1 px-2 text-left">Código</th>
                                <th className="py-1 px-2 text-left">Nombre</th>
                                <th className="py-1 px-2 text-right">Cant.</th>
                              </tr>
                            </thead>
                            <tbody>
                              {datosFiltrados.renales.enfermedades.map(e => (
                                <tr key={e.IdDiagnostico} className="border-t">
                                  <td className="py-1 px-2 font-mono">{e.codigoDiagnostico}</td>
                                  <td className="py-1 px-2">{e.nombreDiagnostico}</td>
                                  <td className="py-1 px-2 text-right">{e.cantidad}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    {/* Tabla Raras */}
                    {datosFiltrados.raras.enfermedades.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-orange-700 mb-1">Raras</p>
                        <div className="overflow-x-auto max-h-40 overflow-y-auto border rounded">
                          <table className="w-full text-xs">
                            <thead className="bg-gray-50 sticky top-0">
                              <tr>
                                <th className="py-1 px-2 text-left">Código</th>
                                <th className="py-1 px-2 text-left">Nombre</th>
                                <th className="py-1 px-2 text-right">Cant.</th>
                              </tr>
                            </thead>
                            <tbody>
                              {datosFiltrados.raras.enfermedades.map(e => (
                                <tr key={e.IdDiagnostico} className="border-t">
                                  <td className="py-1 px-2 font-mono">{e.codigoDiagnostico}</td>
                                  <td className="py-1 px-2">{e.nombreDiagnostico}</td>
                                  <td className="py-1 px-2 text-right">{e.cantidad}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Indicador de carga para filtros */}
        {loadingFiltro && (
          <div className="text-center py-4 text-gray-500">
            <p>Cargando datos para {selectedProvincia} - {selectedDistrito}...</p>
          </div>
        )}

        {/* Mensaje de error */}
        {filtroError && (
          <div className="text-center py-4 text-red-500 bg-red-50 rounded-lg mb-8">
            <p>{filtroError}</p>
          </div>
        )}

        {/* Cards de totales desde API */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">Enf. Raras y Huérfanas</CardTitle>
              <Activity className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-700">
                {loading ? "..." : new Intl.NumberFormat("es-PE").format(totalRaras)}
              </div>
              <p className="text-xs text-orange-600 mt-1">Total de atenciones registradas</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Enf. Renal Crónica</CardTitle>
              <Hospital className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">
                {loading ? "..." : new Intl.NumberFormat("es-PE").format(totalRenales)}
              </div>
              <p className="text-xs text-blue-600 mt-1">Total de atenciones registradas</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Cobertura Oncológica</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">
                {loading ? "..." : new Intl.NumberFormat("es-PE").format(totalOncologicas)}
              </div>
              <p className="text-xs text-green-600 mt-1">Total de atenciones registradas</p>
            </CardContent>
          </Card>
        </div>

        {/* Cards de métricas de APIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Diagnósticos</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{diagnosticos.length}</div>
              <p className="text-xs text-gray-500 mt-1">Desde API Diagnóstico</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Renaes</CardTitle>
              <Hospital className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{renaesList.length}</div>
              <p className="text-xs text-gray-500 mt-1">Desde API Renaes</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ubigeos</CardTitle>
              <MapPin className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ubigeos.length}</div>
              <p className="text-xs text-gray-500 mt-1">Desde API Ubigeo</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">APIs Activas</CardTitle>
              <Activity className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="text-xs text-gray-500 mt-1">Servicios conectados</p>
            </CardContent>
          </Card>
        </div>

        {/* Sección de Gráficos Estadísticos */}
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Estadísticas FISSAL</h2>
          
          {/* Gráfico de Totales por Base de Datos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribución por Base de Datos</CardTitle>
                <CardDescription>Total de atenciones por tipo de enfermedad</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { name: "Enf. Raras", value: totalRaras, color: "#f97316" },
                    { name: "Enf. Renal", value: totalRenales, color: "#3b82f6" },
                    { name: "Cobertura Onc.", value: totalOncologicas, color: "#10b981" }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact" }).format(value)} />
                    <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                    <Bar dataKey="value" fill="#8884d8">
                      {[
                        { fill: "#f97316" },
                        { fill: "#3b82f6" },
                        { fill: "#10b981" }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribución por Sexo (Total)</CardTitle>
                <CardDescription>Atenciones por género - Todas las enfermedades</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={totalEnfermedadesSexoData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ sexo, cantidad }) => `${sexo}: ${((cantidad / (totalGeneral || 1)) * 100).toFixed(1)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="cantidad"
                    >
                      {totalEnfermedadesSexoData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? "#ec4899" : "#14b8a6"} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Gráfico de Distribución por Edad */}
          <Card>
            <CardHeader>
              <CardTitle>Distribución por Rango de Edad</CardTitle>
              <CardDescription>Comparativa de atenciones por edad - Todas las enfermedades</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={totalEnfermedadesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="rangoEdad" />
                  <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact" }).format(value)} />
                  <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                  <Legend />
                  <Bar dataKey="cantidad" fill="#3b82f6" name="Total Atenciones" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráficos Comparativos por Tipo de Enfermedad */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Enfermedades Oncológicas - Edad */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Enf. Oncológicas - Edad</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={enfermedadesOncologicas}>
                    <XAxis dataKey="rangoEdad" fontSize={10} />
                    <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact" }).format(value)} fontSize={10} />
                    <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                    <Bar dataKey="cantidad" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Enfermedades Renales - Edad */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Enf. Renales - Edad</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={enfermedadesRenalesData}>
                    <XAxis dataKey="rangoEdad" fontSize={10} />
                    <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact" }).format(value)} fontSize={10} />
                    <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                    <Bar dataKey="cantidad" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Enfermedades Raras - Edad */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Enf. Raras - Edad</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={enfermedadesRarasData}>
                    <XAxis dataKey="rangoEdad" fontSize={10} />
                    <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact" }).format(value)} fontSize={10} />
                    <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                    <Bar dataKey="cantidad" fill="#f97316" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Gráfico de Sexo por Tipo de Enfermedad (dinámico desde API) */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Distribución por Sexo</CardTitle>
                  <CardDescription>Atenciones por género - {tipoSexoLabels[selectedTipoSexo]}</CardDescription>
                </div>
                <Select value={selectedTipoSexo} onValueChange={setSelectedTipoSexo}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="oncologicas">Enf. Oncológicas</SelectItem>
                    <SelectItem value="renales">Enf. Renales</SelectItem>
                    <SelectItem value="raras">Enf. Raras</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sexoData.length > 0 ? sexoData : [{ Sexo: "Sin datos", cantidad: 1 }]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ Sexo, cantidad }) => {
                      const total = sexoData.reduce((sum, item) => sum + item.cantidad, 0);
                      return `${Sexo}: ${((cantidad / (total || 1)) * 100).toFixed(1)}%`;
                    }}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="cantidad"
                    nameKey="Sexo"
                  >
                    {(sexoData.length > 0 ? sexoData : [{ Sexo: "Sin datos", cantidad: 1 }]).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? "#ec4899" : "#14b8a6"} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => new Intl.NumberFormat("es-PE").format(Number(value))} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              {loadingSexo && (
                <p className="text-xs text-gray-400 text-center mt-2">Cargando datos de sexo...</p>
              )}
              {!loadingSexo && sexoData.length > 0 && (
                <p className="text-xs text-gray-400 text-center mt-2">Datos desde API Sexo</p>
              )}
            </CardContent>
          </Card>

          {/* Gráfico de Montos por Tipo de Enfermedad */}
          <Card>
            <CardHeader>
              <CardTitle>Montos por Tipo de Enfermedad (S/.)</CardTitle>
              <CardDescription>Inversión total en soles - FISSAL 2022</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { name: "Enf. Raras", monto: resumenMontoBruto.enfermedadesRaras, color: "#f97316" },
                  { name: "Enf. Renal", monto: resumenMontoBruto.enfermedadesRenales, color: "#3b82f6" },
                  { name: "Cobertura Onc.", monto: resumenMontoBruto.enfermedadesOncologicas, color: "#10b981" }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => new Intl.NumberFormat("es-PE", { notation: "compact", maximumFractionDigits: 1 }).format(value)} />
                  <Tooltip formatter={(value) => `S/ ${new Intl.NumberFormat("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value))}`} />
                  <Bar dataKey="monto" fill="#8884d8">
                    <Cell fill="#f97316" />
                    <Cell fill="#3b82f6" />
                    <Cell fill="#10b981" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs con tablas de datos reales desde APIs */}
        <Tabs defaultValue="diagnosticos" className="space-y-6">
          <TabsList>
            <TabsTrigger value="diagnosticos">Diagnósticos</TabsTrigger>
            <TabsTrigger value="renaes">Renaes</TabsTrigger>
            <TabsTrigger value="servicios">Servicios</TabsTrigger>
            <TabsTrigger value="tiposeguro">Tipo Seguro</TabsTrigger>
            <TabsTrigger value="grupocobertura">Grupo Cobertura</TabsTrigger>
            <TabsTrigger value="ubigeo">Ubigeo</TabsTrigger>
          </TabsList>

          {/* Tabla de Diagnósticos desde API */}
          <TabsContent value="diagnosticos" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Catálogo de Diagnósticos</CardTitle>
                    <CardDescription>Listado completo desde API Diagnóstico</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {diagnosticos.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50 sticky top-0">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">ID</th>
                        <th className="py-3 px-4 font-semibold">Código</th>
                        <th className="py-3 px-4 font-semibold">Diagnóstico</th>
                      </tr>
                    </thead>
                    <tbody>
                      {diagnosticos.map((item) => (
                        <tr key={item.idDiagnostico} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 text-gray-500">{item.idDiagnostico}</td>
                          <td className="py-2 px-4 font-mono text-xs font-medium">{item.codigoDiagnostico}</td>
                          <td className="py-2 px-4">{item.diagnostico}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tabla de Renaes desde API */}
          <TabsContent value="renaes" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Registro Nacional de Establecimientos de Salud (Renaes)</CardTitle>
                    <CardDescription>Listado completo desde API Renaes</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {renaesList.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50 sticky top-0">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">ID</th>
                        <th className="py-3 px-4 font-semibold">Código Renaes</th>
                        <th className="py-3 px-4 font-semibold">IPRESS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {renaesList.map((item) => (
                        <tr key={item.idRenaes} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 text-gray-500">{item.idRenaes}</td>
                          <td className="py-2 px-4 font-mono text-xs font-medium">{item.renaes}</td>
                          <td className="py-2 px-4">{item.ipress}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tabla de Servicios desde API */}
          <TabsContent value="servicios" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Catálogo de Servicios</CardTitle>
                    <CardDescription>Listado completo desde API Servicio</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {servicios.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50 sticky top-0">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">ID</th>
                        <th className="py-3 px-4 font-semibold">Servicio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {servicios.map((item) => (
                        <tr key={item.idServicio} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 text-gray-500">{item.idServicio}</td>
                          <td className="py-2 px-4">{item.servicio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tabla de Tipo Seguro desde API */}
          <TabsContent value="tiposeguro" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Tipos de Seguro SIS</CardTitle>
                    <CardDescription>Listado completo desde API TipoSeguro</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {tiposSeguro.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">ID</th>
                        <th className="py-3 px-4 font-semibold">Código</th>
                        <th className="py-3 px-4 font-semibold">Tipo de Seguro</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tiposSeguro.map((item) => (
                        <tr key={item.idSeguro} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 text-gray-500">{item.idSeguro}</td>
                          <td className="py-2 px-4 font-mono text-xs font-medium">{item.idTipoSeguro}</td>
                          <td className="py-2 px-4">{item.tipoSeguro}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tabla de Grupo Cobertura desde API */}
          <TabsContent value="grupocobertura" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Grupos de Cobertura</CardTitle>
                    <CardDescription>Listado completo desde API GrupoCobertura</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {gruposCobertura.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">ID</th>
                        <th className="py-3 px-4 font-semibold">Grupo de Cobertura</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gruposCobertura.map((item) => (
                        <tr key={item.idGrupoCobertura} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 text-gray-500">{item.idGrupoCobertura}</td>
                          <td className="py-2 px-4">{item.grupoCobertura}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tabla de Ubigeo desde API */}
          <TabsContent value="ubigeo" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Catálogo de Ubigeo</CardTitle>
                    <CardDescription>Listado completo desde API Ubigeo</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700 border-blue-200">
                    {ubigeos.length} registros
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50 sticky top-0">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">Código</th>
                        <th className="py-3 px-4 font-semibold">Departamento</th>
                        <th className="py-3 px-4 font-semibold">Provincia</th>
                        <th className="py-3 px-4 font-semibold">Distrito</th>
                        <th className="py-3 px-4 font-semibold">Región</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ubigeos.map((item) => (
                        <tr key={item.ubigeo} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-2 px-4 font-mono text-xs text-gray-500">{item.ubigeo}</td>
                          <td className="py-2 px-4">{item.departamento}</td>
                          <td className="py-2 px-4">{item.provincia}</td>
                          <td className="py-2 px-4">{item.distrito}</td>
                          <td className="py-2 px-4">{item.region}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;