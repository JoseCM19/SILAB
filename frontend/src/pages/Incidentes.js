import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

const Incidentes = () => {
  const token = localStorage.getItem("access");
  const [incidentes, setIncidentes] = useState([]);
  const [laboratorios, setLaboratorios] = useState([]);
  const [estaciones, setEstaciones] = useState([]);

  const [laboratorioId, setLaboratorioId] = useState("");
  const [estacionId, setEstacionId] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState(() => {
    const hoy = new Date();
    return hoy.toISOString().split("T")[0];
  });

  const fetchIncidentes = useCallback(async () => {
    try {
      let url = "http://127.0.0.1:8000/api/incidentes/";
      const params = [];

      if (fechaInicio) params.push(`fecha_inicio=${fechaInicio}`);
      if (fechaFin) params.push(`fecha_fin=${fechaFin}`);
      if (laboratorioId) params.push(`laboratorio=${laboratorioId}`);
      if (estacionId) params.push(`estacion=${estacionId}`);

      if (params.length > 0) url += `?${params.join("&")}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Error al obtener incidentes");
      const data = await res.json();
      setIncidentes(data);
    } catch (error) {
      console.error(error);
    }
  }, [token, fechaInicio, fechaFin, laboratorioId, estacionId]);

  const eliminarIncidente = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este incidente?")) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/incidentes/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Error al eliminar incidente");
      setIncidentes((prev) => prev.filter((i) => i.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!token) return;

    fetchIncidentes();

    fetch("http://127.0.0.1:8000/api/laboratorios/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setLaboratorios(data));
  }, [token, fetchIncidentes]);

  useEffect(() => {
    if (!laboratorioId) {
      setEstaciones([]);
      setEstacionId("");
      return;
    }

    fetch(`http://127.0.0.1:8000/api/estaciones/?laboratorio=${laboratorioId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setEstaciones(data))
      .catch((err) => console.error("Error al cargar estaciones", err));
  }, [laboratorioId, token]);

  const handleFiltrar = (e) => {
    e.preventDefault();
    fetchIncidentes();
  };

  return (
    <div className="p-8 bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-800">🛠️ Gestión de Incidentes</h1>
        <Link
          to="/dashboard"
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          ⬅ Volver al inicio
        </Link>
      </div>

      <form
        onSubmit={handleFiltrar}
        className="bg-white p-5 rounded-lg shadow flex flex-wrap gap-4 items-end mb-8"
      >
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Laboratorio</label>
          <select
            value={laboratorioId}
            onChange={(e) => setLaboratorioId(e.target.value)}
            className="border p-2 rounded w-48"
          >
            <option value="">Todos</option>
            {laboratorios.map((lab) => (
              <option key={lab.id} value={lab.id}>
                {lab.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold text-gray-700">Estación</label>
          <select
            value={estacionId}
            onChange={(e) => setEstacionId(e.target.value)}
            className="border p-2 rounded w-48"
            disabled={!laboratorioId}
          >
            <option value="">Todas</option>
            {estaciones.map((est) => (
              <option key={est.id} value={est.id}>
                {est.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold text-gray-700">Desde</label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="border p-2 rounded w-40"
            max={fechaFin}
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold text-gray-700">Hasta</label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="border p-2 rounded w-40"
            max={new Date().toISOString().split("T")[0]}
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Filtrar
        </button>
      </form>

      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Todos los incidentes</h2>

      <div className="flex space-x-4 mb-6">
        <Link
          to="/incidentes/agregar"
          className="bg-green-600 text-white px-5 py-2 rounded shadow hover:bg-green-700"
        >
          + Agregar Incidente
        </Link>
      </div>

      <div className="space-y-4">
        {incidentes.length > 0 ? (
          incidentes.map((i) => (
            <div
              key={i.id}
              className="bg-white p-5 rounded-lg shadow border-l-4 border-blue-500"
            >
              <p className="mb-1">
                <strong>Laboratorio:</strong>{" "}
                {i.componente?.estacion?.laboratorio?.nombre || "No especificado"}
              </p>
              <p className="mb-1">
                <strong>Estación:</strong>{" "}
                {i.componente?.estacion?.nombre || "No especificada"}
              </p>
              <p className="mb-1">
                <strong>Componente:</strong>{" "}
                {i.componente?.tipo?.nombre || "Tipo desconocido"} -{" "}
                {i.componente?.codigo || "Sin código"}
              </p>
              <p className="mb-1">
                <strong>Fecha:</strong> {i.fecha}
              </p>
              <p>
                <strong>Descripción:</strong> {i.descripcion}
              </p>
              <div className="mt-3 flex space-x-3">
                <Link
                  to={`/incidentes/editar/${i.id}`}
                  className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
                >
                  Editar
                </Link>
                <button
                  onClick={() => eliminarIncidente(i.id)}
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600 italic">No se encontraron incidentes.</p>
        )}
      </div>
    </div>
  );
};

export default Incidentes;
