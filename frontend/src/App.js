import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Estaciones from "./pages/Estaciones";
import AgregarEstacion from "./pages/AgregarEstacion";
import EditarEstacion from "./pages/EditarEstacion";
import Componentes from "./pages/Componentes";
import AgregarComponente from "./pages/AgregarComponente";
import EditarComponente from "./pages/EditarComponente";
import Incidentes from "./pages/Incidentes";
import AgregarIncidente from "./pages/AgregarIncidente";
import EditarIncidente from "./pages/EditarIncidente";
import Especificaciones from "./pages/Especificaciones";
import AgregarEspecificacion from "./pages/AgregarEspecificacion";
import EditarEspecificacion from "./pages/EditarEspecificacion";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/laboratorios/:laboratorioId" element={<Estaciones />} />
        <Route path="/laboratorios/:laboratorioId/agregar" element={<AgregarEstacion />} />
        <Route path="/laboratorios/:laboratorioId/editar/:estacionId" element={<EditarEstacion />} />
        <Route path="/estaciones/:estacionId/componentes" element={<Componentes />} />
        <Route path="/estaciones/:estacionId/componentes/agregar" element={<AgregarComponente />} />
        <Route path="/estaciones/:estacionId/componentes/editar/:componenteId" element={<EditarComponente />} />
        <Route path="/especificaciones" element={<Especificaciones />} />
        <Route path="/especificaciones/agregar" element={<AgregarEspecificacion />} />
        <Route path="/especificaciones/editar/:especificacionId" element={<EditarEspecificacion />} />
        <Route path="/incidentes" element={<Incidentes />} />
        <Route path="/incidentes/agregar" element={<AgregarIncidente />} />
        <Route path="/incidentes/editar/:incidenteId" element={<EditarIncidente />} />
      </Routes>
    </Router>
  );
}

export default App;
