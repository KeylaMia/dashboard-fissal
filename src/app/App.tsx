import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Activity, TrendingUp, DollarSign, Users, Filter, Hospital, MapPin } from "lucide-react";
import { Badge } from "./components/ui/badge";

// Datos mock basados en las bases de datos FISSAL
const mockDatabase = {
  // Base de datos: Enfermedades Raras y Huérfanas, y Trasplantes
  enfermedadesRaras: [
    { id: 1, enfermedad: "Hemofilia", provincia: "Lima", distrito: "San Isidro", centro: "Hospital Rebagliati", edad: 28, seguroSIS: "SIS Emprendedor", costo: 45000, sexo: "Hombre", fecha: "2024-01" },
    { id: 2, enfermedad: "Fibrosis Quística", provincia: "Lima", distrito: "Miraflores", centro: "Hospital Almenara", edad: 15, seguroSIS: "SIS Gratuito", costo: 52000, sexo: "Mujer", fecha: "2024-01" },
    { id: 3, enfermedad: "Trasplante Renal", provincia: "Arequipa", distrito: "Cercado", centro: "Hospital Honorio Delgado", edad: 45, seguroSIS: "SIS Independiente", costo: 95000, sexo: "Hombre", fecha: "2024-02" },
    { id: 4, enfermedad: "Hemofilia", provincia: "Cusco", distrito: "Wanchaq", centro: "Hospital Regional Cusco", edad: 32, seguroSIS: "SIS Gratuito", costo: 43000, sexo: "Mujer", fecha: "2024-02" },
    { id: 5, enfermedad: "Enfermedad de Gaucher", provincia: "Lima", distrito: "San Juan de Lurigancho", centro: "Hospital Emergencias Grau", edad: 38, seguroSIS: "SIS Emprendedor", costo: 68000, sexo: "Hombre", fecha: "2024-03" },
    { id: 6, enfermedad: "Trasplante Hepático", provincia: "Piura", distrito: "Piura", centro: "Hospital Cayetano Heredia", edad: 52, seguroSIS: "SIS Independiente", costo: 125000, sexo: "Mujer", fecha: "2024-03" },
    { id: 7, enfermedad: "Fibrosis Quística", provincia: "Lima", distrito: "La Molina", centro: "Hospital Rebagliati", edad: 12, seguroSIS: "SIS Gratuito", costo: 49000, sexo: "Hombre", fecha: "2024-04" },
    { id: 8, enfermedad: "Trasplante Renal", provincia: "Lima", distrito: "Surco", centro: "Hospital Almenara", edad: 48, seguroSIS: "SIS Emprendedor", costo: 98000, sexo: "Mujer", fecha: "2024-04" },
  ],

  // Base de datos: Atenciones de Cobertura de Enfermedad Renal Crónica
  enfermedadRenal: [
    { id: 1, estadio: "Estadio 5 - Hemodiálisis", provincia: "Lima", distrito: "Villa El Salvador", centro: "Hospital María Auxiliadora", edad: 58, seguroSIS: "SIS Gratuito", costo: 28000, sesiones: 36, sexo: "Hombre", fecha: "2024-01" },
    { id: 2, estadio: "Estadio 4 - Pre-diálisis", provincia: "Arequipa", distrito: "Yanahuara", centro: "Hospital Goyeneche", edad: 62, seguroSIS: "SIS Independiente", costo: 15000, sesiones: 0, sexo: "Mujer", fecha: "2024-01" },
    { id: 3, estadio: "Estadio 5 - Diálisis Peritoneal", provincia: "Lima", distrito: "Los Olivos", centro: "Hospital Emergencias Grau", edad: 55, seguroSIS: "SIS Gratuito", costo: 22000, sesiones: 30, sexo: "Hombre", fecha: "2024-02" },
    { id: 4, estadio: "Estadio 5 - Hemodiálisis", provincia: "Cusco", distrito: "Cusco", centro: "Hospital Regional Cusco", edad: 65, seguroSIS: "SIS Emprendedor", costo: 29000, sesiones: 36, sexo: "Mujer", fecha: "2024-02" },
    { id: 5, estadio: "Estadio 5 - Hemodiálisis", provincia: "Piura", distrito: "Castilla", centro: "Hospital Cayetano Heredia", edad: 60, seguroSIS: "SIS Gratuito", costo: 27000, sesiones: 36, sexo: "Hombre", fecha: "2024-03" },
    { id: 6, estadio: "Estadio 4 - Pre-diálisis", provincia: "Lima", distrito: "San Juan de Miraflores", centro: "Hospital María Auxiliadora", edad: 59, seguroSIS: "SIS Independiente", costo: 16000, sesiones: 0, sexo: "Mujer", fecha: "2024-03" },
    { id: 7, estadio: "Estadio 5 - Diálisis Peritoneal", provincia: "Arequipa", distrito: "Cercado", centro: "Hospital Honorio Delgado", edad: 57, seguroSIS: "SIS Gratuito", costo: 23000, sesiones: 30, sexo: "Hombre", fecha: "2024-04" },
    { id: 8, estadio: "Estadio 5 - Hemodiálisis", provincia: "Lima", distrito: "Comas", centro: "Hospital Sergio Bernales", edad: 63, seguroSIS: "SIS Emprendedor", costo: 28500, sesiones: 36, sexo: "Mujer", fecha: "2024-04" },
  ],

  // Base de datos: Atenciones de Cobertura Oncológica
  coberturaOncologica: [
    { id: 1, tipoCancel: "Cáncer de Mama", provincia: "Lima", distrito: "San Borja", centro: "Instituto Nacional de Enfermedades Neoplásicas", edad: 45, seguroSIS: "SIS Emprendedor", costo: 85000, tratamiento: "Quimioterapia", sexo: "Mujer", fecha: "2024-01" },
    { id: 2, tipoCancel: "Cáncer de Próstata", provincia: "Lima", distrito: "Jesús María", centro: "Hospital Rebagliati", edad: 68, seguroSIS: "SIS Independiente", costo: 72000, tratamiento: "Radioterapia", sexo: "Hombre", fecha: "2024-01" },
    { id: 3, tipoCancel: "Cáncer de Pulmón", provincia: "Arequipa", distrito: "Arequipa", centro: "Hospital Goyeneche", edad: 62, seguroSIS: "SIS Gratuito", costo: 95000, tratamiento: "Quimioterapia", sexo: "Hombre", fecha: "2024-02" },
    { id: 4, tipoCancel: "Cáncer de Colon", provincia: "Lima", distrito: "Lince", centro: "Hospital Almenara", edad: 58, seguroSIS: "SIS Emprendedor", costo: 78000, tratamiento: "Cirugía + Quimio", sexo: "Mujer", fecha: "2024-02" },
    { id: 5, tipoCancel: "Cáncer de Mama", provincia: "Cusco", distrito: "Cusco", centro: "Hospital Regional Cusco", edad: 42, seguroSIS: "SIS Gratuito", costo: 82000, tratamiento: "Quimioterapia", sexo: "Mujer", fecha: "2024-03" },
    { id: 6, tipoCancel: "Leucemia", provincia: "Lima", distrito: "Surquillo", centro: "Instituto Nacional de Enfermedades Neoplásicas", edad: 28, seguroSIS: "SIS Gratuito", costo: 125000, tratamiento: "Quimioterapia", sexo: "Hombre", fecha: "2024-03" },
    { id: 7, tipoCancel: "Cáncer de Estómago", provincia: "Piura", distrito: "Piura", centro: "Hospital Cayetano Heredia", edad: 55, seguroSIS: "SIS Independiente", costo: 68000, tratamiento: "Cirugía", sexo: "Hombre", fecha: "2024-04" },
    { id: 8, tipoCancel: "Cáncer de Pulmón", provincia: "Lima", distrito: "Magdalena", centro: "Hospital Rebagliati", edad: 65, seguroSIS: "SIS Emprendedor", costo: 98000, tratamiento: "Radioterapia", sexo: "Mujer", fecha: "2024-04" },
  ],
};

const COLORS = ["#f97316", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6", "#f43f5e"];

function App() {
  // Estados para filtros
  const [selectedDatabase, setSelectedDatabase] = useState<string>("todas");
  const [selectedProvincia, setSelectedProvincia] = useState<string>("todas");
  const [selectedDistrito, setSelectedDistrito] = useState<string>("todos");
  const [selectedCentro, setSelectedCentro] = useState<string>("todos");
  const [selectedRangoEdad, setSelectedRangoEdad] = useState<string>("todos");
  const [selectedSexo, setSelectedSexo] = useState<string>("todos");
  const [selectedSeguroSIS, setSelectedSeguroSIS] = useState<string>("todos");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>("2024");

  // Combinar todas las bases de datos
  const allData = useMemo(() => {
    return [
      ...mockDatabase.enfermedadesRaras.map(item => ({ ...item, categoria: "Enfermedades Raras y Trasplantes", tipo: item.enfermedad })),
      ...mockDatabase.enfermedadRenal.map(item => ({ ...item, categoria: "Enfermedad Renal Crónica", tipo: item.estadio })),
      ...mockDatabase.coberturaOncologica.map(item => ({ ...item, categoria: "Cobertura Oncológica", tipo: item.tipoCancel })),
    ];
  }, []);

  // Obtener valores únicos para filtros
  const provincias = useMemo(() => ["todas", ...new Set(allData.map(item => item.provincia))], [allData]);
  const distritos = useMemo(() => {
    if (selectedProvincia === "todas") return ["todos"];
    return ["todos", ...new Set(allData.filter(item => item.provincia === selectedProvincia).map(item => item.distrito))];
  }, [allData, selectedProvincia]);
  const centros = useMemo(() => ["todos", ...new Set(allData.map(item => item.centro))], [allData]);
  const seguros = useMemo(() => ["todos", ...new Set(allData.map(item => item.seguroSIS))], [allData]);

  // Función para filtrar datos
  const filteredData = useMemo(() => {
    return allData.filter(item => {
      const matchDatabase = selectedDatabase === "todas" || item.categoria === selectedDatabase;
      const matchCategory = selectedCategory === null || item.categoria === selectedCategory;
      const matchProvincia = selectedProvincia === "todas" || item.provincia === selectedProvincia;
      const matchDistrito = selectedDistrito === "todos" || item.distrito === selectedDistrito;
      const matchCentro = selectedCentro === "todos" || item.centro === selectedCentro;
      const matchSeguro = selectedSeguroSIS === "todos" || item.seguroSIS === selectedSeguroSIS;
      const matchSexo = selectedSexo === "todos" || item.sexo === selectedSexo;

      let matchEdad = true;
      if (selectedRangoEdad === "0-18") matchEdad = item.edad <= 18;
      else if (selectedRangoEdad === "19-40") matchEdad = item.edad >= 19 && item.edad <= 40;
      else if (selectedRangoEdad === "41-60") matchEdad = item.edad >= 41 && item.edad <= 60;
      else if (selectedRangoEdad === "60+") matchEdad = item.edad > 60;

      return matchDatabase && matchCategory && matchProvincia && matchDistrito && matchCentro && matchSeguro && matchSexo && matchEdad;
    });
  }, [allData, selectedDatabase, selectedCategory, selectedProvincia, selectedDistrito, selectedCentro, selectedSeguroSIS, selectedSexo, selectedRangoEdad]);

  // Métricas calculadas
  const totalCosto = useMemo(() => filteredData.reduce((sum, item) => sum + item.costo, 0), [filteredData]);
  const totalPacientes = useMemo(() => filteredData.length, [filteredData]);
  const costoPromedio = useMemo(() => totalPacientes > 0 ? totalCosto / totalPacientes : 0, [totalCosto, totalPacientes]);

  // Datos para gráficos
  const datosPorCategoria = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      const cat = item.categoria;
      if (!acc[cat]) acc[cat] = { categoria: cat, costo: 0, casos: 0 };
      acc[cat].costo += item.costo;
      acc[cat].casos += 1;
      return acc;
    }, {} as Record<string, { categoria: string; costo: number; casos: number }>);
    return Object.values(grouped);
  }, [filteredData]);

  const datosPorProvincia = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      if (!acc[item.provincia]) acc[item.provincia] = { provincia: item.provincia, costo: 0, casos: 0 };
      acc[item.provincia].costo += item.costo;
      acc[item.provincia].casos += 1;
      return acc;
    }, {} as Record<string, { provincia: string; costo: number; casos: number }>);
    return Object.values(grouped).sort((a, b) => b.costo - a.costo);
  }, [filteredData]);

  const datosPorDistrito = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      const key = `${item.distrito}, ${item.provincia}`;
      if (!acc[key]) acc[key] = { distrito: key, costo: 0, casos: 0 };
      acc[key].costo += item.costo;
      acc[key].casos += 1;
      return acc;
    }, {} as Record<string, { distrito: string; costo: number; casos: number }>);
    return Object.values(grouped).sort((a, b) => b.casos - a.casos).slice(0, 10);
  }, [filteredData]);

  const datosPorSeguroSIS = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      if (!acc[item.seguroSIS]) acc[item.seguroSIS] = { seguro: item.seguroSIS, costo: 0, casos: 0 };
      acc[item.seguroSIS].costo += item.costo;
      acc[item.seguroSIS].casos += 1;
      return acc;
    }, {} as Record<string, { seguro: string; costo: number; casos: number }>);
    return Object.values(grouped);
  }, [filteredData]);

  const datosPorDiagnostico = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      const key = item.tipo || "Sin diagnóstico";
      if (!acc[key]) acc[key] = { diagnostico: key, atenciones: 0, costo: 0 };
      acc[key].atenciones += 1;
      acc[key].costo += item.costo;
      return acc;
    }, {} as Record<string, { diagnostico: string; atenciones: number; costo: number }>);

    return Object.values(grouped).sort((a, b) => b.atenciones - a.atenciones).slice(0, 8);
  }, [filteredData]);

  const datosPorCentro = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      if (!acc[item.centro]) acc[item.centro] = { centro: item.centro, atenciones: 0, costo: 0 };
      acc[item.centro].atenciones += 1;
      acc[item.centro].costo += item.costo;
      return acc;
    }, {} as Record<string, { centro: string; atenciones: number; costo: number }>);

    return Object.values(grouped).sort((a, b) => b.atenciones - a.atenciones).slice(0, 8);
  }, [filteredData]);

  const datosPorEdad = useMemo(() => {
    const rangos = [
      { rango: "0-18 años", min: 0, max: 18 },
      { rango: "19-40 años", min: 19, max: 40 },
      { rango: "41-60 años", min: 41, max: 60 },
      { rango: "60+ años", min: 61, max: 150 },
    ];

    return rangos.map(r => {
      const casos = filteredData.filter(item => item.edad >= r.min && item.edad <= r.max);
      return {
        rango: r.rango,
        casos: casos.length,
        costo: casos.reduce((sum, item) => sum + item.costo, 0),
      };
    });
  }, [filteredData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const resetFilters = () => {
    setSelectedDatabase("todas");
    setSelectedProvincia("todas");
    setSelectedDistrito("todos");
    setSelectedCentro("todos");
    setSelectedRangoEdad("todos");
    setSelectedSexo("todos");
    setSelectedSeguroSIS("todos");
    setSelectedCategory(null);
  };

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
              <Badge variant="outline" className="text-sm">
                {totalPacientes} registros encontrados
              </Badge>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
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
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Base de Datos</label>
                <Select value={selectedDatabase} onValueChange={setSelectedDatabase}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas las Bases</SelectItem>
                    <SelectItem value="Enfermedades Raras y Trasplantes">Enf. Raras y Trasplantes</SelectItem>
                    <SelectItem value="Enfermedad Renal Crónica">Enfermedad Renal Crónica</SelectItem>
                    <SelectItem value="Cobertura Oncológica">Cobertura Oncológica</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Provincia</label>
                <Select value={selectedProvincia} onValueChange={(value) => {
                  setSelectedProvincia(value);
                  setSelectedDistrito("todos");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {provincias.map(p => (
                      <SelectItem key={p} value={p}>{p === "todas" ? "Todas" : p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Distrito</label>
                <Select value={selectedDistrito} onValueChange={setSelectedDistrito}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {distritos.map(d => (
                      <SelectItem key={d} value={d}>{d === "todos" ? "Todos" : d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Centro de Salud</label>
                <Select value={selectedCentro} onValueChange={setSelectedCentro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {centros.map(c => (
                      <SelectItem key={c} value={c}>{c === "todos" ? "Todos" : c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Rango de Edad</label>
                <Select value={selectedRangoEdad} onValueChange={setSelectedRangoEdad}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todas las edades</SelectItem>
                    <SelectItem value="0-18">0-18 años</SelectItem>
                    <SelectItem value="19-40">19-40 años</SelectItem>
                    <SelectItem value="41-60">41-60 años</SelectItem>
                    <SelectItem value="60+">60+ años</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Sexo</label>
                <Select value={selectedSexo} onValueChange={setSelectedSexo}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="Hombre">Hombre</SelectItem>
                    <SelectItem value="Mujer">Mujer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Tipo de Seguro SIS</label>
                <Select value={selectedSeguroSIS} onValueChange={setSelectedSeguroSIS}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {seguros.map(s => (
                      <SelectItem key={s} value={s}>{s === "todos" ? "Todos" : s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards de métricas principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Costo Total</CardTitle>
              <DollarSign className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalCosto)}</div>
              <p className="text-xs text-gray-500 mt-1">Según filtros aplicados</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Atenciones</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPacientes}</div>
              <p className="text-xs text-gray-500 mt-1">Casos registrados</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Costo Promedio</CardTitle>
              <Activity className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(costoPromedio)}</div>
              <p className="text-xs text-gray-500 mt-1">Por atención</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Categorías</CardTitle>
              <Hospital className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{datosPorCategoria.length}</div>
              <p className="text-xs text-gray-500 mt-1">Bases de datos activas</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráficos Comparativos por Defecto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Prevalencia por Provincia</CardTitle>
              <CardDescription>Distribución de casos según ubicación geográfica</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={datosPorProvincia}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="provincia" />
                  <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                  <YAxis yAxisId="right" orientation="right" stroke="#f97316" />
                  <Tooltip
                    formatter={(value: number, name: string) => {
                      if (name === "costo") return formatCurrency(value);
                      return value;
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="casos" fill="#3b82f6" name="Casos" />
                  <Bar yAxisId="right" dataKey="costo" fill="#f97316" name="Costo Total" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle>Distribución por Categoría</CardTitle>
                  <CardDescription>Casos por base de datos FISSAL</CardDescription>
                </div>
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                  >
                    Ver todo
                  </button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={datosPorCategoria}
                    dataKey="casos"
                    nameKey="categoria"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={(entry) => `${entry.casos}`}
                    onClick={(entry) => {
                      const categoryName = entry?.categoria;
                      if (categoryName) {
                        setSelectedCategory(prev => prev === categoryName ? null : categoryName);
                      }
                    }}
                  >
                    {datosPorCategoria.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        style={{ cursor: "pointer" }}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              {selectedCategory && (
                <p className="mt-3 text-sm text-gray-600">
                  Mostrando solo: <span className="font-semibold text-blue-600">{selectedCategory}</span>
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Diagnósticos más frecuentes</CardTitle>
              <CardDescription>Top de diagnósticos por número de atenciones</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={datosPorDiagnostico} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="diagnostico" type="category" width={160} />
                  <Tooltip
                    formatter={(value: number, name: string) => {
                      if (name === "atenciones") return `${value} pacientes`;
                      return value;
                    }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0];
                      const costo = item.payload?.costo;
                      return (
                        <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm text-sm">
                          <p className="font-semibold text-gray-800">{label}</p>
                          <p className="text-blue-600">Atenciones: {item.value}</p>
                          <p className="text-amber-600">Costo: {formatCurrency(costo || 0)}</p>
                        </div>
                      );
                    }}
                  />
                  <Legend />
                  <Bar dataKey="atenciones" fill="#2563eb" name="Atenciones" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Centros de salud con más atenciones</CardTitle>
              <CardDescription>Instituciones con mayor volumen de casos atendidos</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={datosPorCentro} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="centro" type="category" width={180} />
                  <Tooltip
                    formatter={(value: number, name: string) => {
                      if (name === "atenciones") return `${value} pacientes`;
                      return value;
                    }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0];
                      const costo = item.payload?.costo;
                      return (
                        <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm text-sm">
                          <p className="font-semibold text-gray-800">{label}</p>
                          <p className="text-green-600">Atenciones: {item.value}</p>
                          <p className="text-purple-600">Costo: {formatCurrency(costo || 0)}</p>
                        </div>
                      );
                    }}
                  />
                  <Legend />
                  <Bar dataKey="atenciones" fill="#10b981" name="Atenciones" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs de análisis detallado */}
        <Tabs defaultValue="distritos" className="space-y-6">
          <TabsList>
            <TabsTrigger value="distritos">Por Distrito</TabsTrigger>
            <TabsTrigger value="seguro">Por Tipo de Seguro</TabsTrigger>
            <TabsTrigger value="edad">Por Edad</TabsTrigger>
            <TabsTrigger value="detalle">Detalle Completo</TabsTrigger>
          </TabsList>

          <TabsContent value="distritos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top 10 Distritos con Mayor Prevalencia</CardTitle>
                <CardDescription>Comparación de casos por distrito</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={datosPorDistrito} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="distrito" type="category" width={150} />
                    <Tooltip formatter={(value: number, name: string) => {
                      if (name === "costo") return formatCurrency(value);
                      return value;
                    }} />
                    <Legend />
                    <Bar dataKey="casos" fill="#10b981" name="Casos" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguro" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Distribución por Tipo de Seguro SIS</CardTitle>
                  <CardDescription>Casos según modalidad de aseguramiento</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={datosPorSeguroSIS}
                        dataKey="casos"
                        nameKey="seguro"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {datosPorSeguroSIS.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Costo por Tipo de Seguro</CardTitle>
                  <CardDescription>Inversión según modalidad SIS</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={datosPorSeguroSIS}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="seguro" angle={-15} textAnchor="end" height={100} />
                      <YAxis tickFormatter={(value) => `S/${(value / 1000).toFixed(0)}k`} />
                      <Tooltip formatter={(value: number) => formatCurrency(value)} />
                      <Bar dataKey="costo" fill="#8b5cf6" name="Costo Total" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="edad" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Prevalencia por Rango de Edad</CardTitle>
                <CardDescription>Distribución de casos y costos según grupo etario</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={datosPorEdad}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="rango" />
                    <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                    <YAxis yAxisId="right" orientation="right" stroke="#f97316" tickFormatter={(value) => `S/${(value / 1000000).toFixed(1)}M`} />
                    <Tooltip formatter={(value: number, name: string) => {
                      if (name === "costo") return formatCurrency(value);
                      return value;
                    }} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="casos" fill="#3b82f6" name="Casos" />
                    <Line yAxisId="right" type="monotone" dataKey="costo" stroke="#f97316" strokeWidth={2} name="Costo Total" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="detalle" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tabla Detallada de Atenciones</CardTitle>
                <CardDescription>Información completa de registros filtrados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b bg-gray-50">
                      <tr className="text-left">
                        <th className="py-3 px-4 font-semibold">Categoría</th>
                        <th className="py-3 px-4 font-semibold">Tipo/Enfermedad</th>
                        <th className="py-3 px-4 font-semibold">Provincia</th>
                        <th className="py-3 px-4 font-semibold">Distrito</th>
                        <th className="py-3 px-4 font-semibold">Centro</th>
                        <th className="py-3 px-4 font-semibold">Edad</th>
                        <th className="py-3 px-4 font-semibold">Seguro SIS</th>
                        <th className="py-3 px-4 font-semibold text-right">Costo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData.slice(0, 20).map((item, index) => (
                        <tr key={index} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <Badge variant="outline" className="text-xs">
                              {item.categoria}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-medium">{item.tipo}</td>
                          <td className="py-3 px-4">{item.provincia}</td>
                          <td className="py-3 px-4">{item.distrito}</td>
                          <td className="py-3 px-4 text-xs">{item.centro}</td>
                          <td className="py-3 px-4 text-center">{item.edad}</td>
                          <td className="py-3 px-4 text-xs">{item.seguroSIS}</td>
                          <td className="py-3 px-4 text-right font-semibold">{formatCurrency(item.costo)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredData.length > 20 && (
                    <p className="text-sm text-gray-500 mt-4 text-center">
                      Mostrando 20 de {filteredData.length} registros
                    </p>
                  )}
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
