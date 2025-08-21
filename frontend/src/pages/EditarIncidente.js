import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditarIncidente = () => {
  const token = localStorage.getItem("access");
  const navigate = useNavigate();
  const { incidenteId } = useParams();

  const [laboratorios, setLaboratorios] = useState([]);
  const [estaciones, setEstaciones] = useState([]);
  const [componentes, setComponentes] = useState([]);

  const [laboratorioId, setLaboratorioId] = useState("");
  const [estacionId, setEstacionId] = useState("");
  const [componenteId, setComponenteId] = useState("");

  const [fecha, setFecha] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/laboratorios/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setLaboratorios);
  }, [token]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/incidentes/${incidenteId}/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener incidente");
        return res.json();
      })
      .then((data) => {
        setLaboratorioId(data.componente?.estacion?.laboratorio?.id || "");
        setEstacionId(data.componente?.estacion?.id || "");
        setComponenteId(data.componente?.id || "");
        setFecha(data.fecha);
        setDescripcion(data.descripcion);
      })
      .catch((err) => console.error(err));
  }, [incidenteId, token]);

  useEffect(() => {
    if (!laboratorioId) {
      setEstaciones([]);
      setEstacionId("");
      setComponentes([]);
      return;
    }
    fetch(`http://127.0.0.1:8000/api/estaciones/?laboratorio=${laboratorioId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setEstaciones);
  }, [laboratorioId, token]);

  useEffect(() => {
    if (!estacionId) {
      setComponentes([]);
      return;
    }
    fetch(`http://127.0.0.1:8000/api/componentes/?estacion=${estacionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setComponentes);
  }, [estacionId, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      laboratorio_id: laboratorioId,
      estacion_id: estacionId,
      componente_id: componenteId,
      fecha,
      descripcion,
    };

    const res = await fetch(`http://127.0.0.1:8000/api/incidentes/${incidenteId}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      navigate("/incidentes");
    } else {
      alert("Error al actualizar el incidente");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold mb-4">Editar Incidente</h1>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          ⬅ Volver
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4">

        <div>
          <label className="block font-semibold">Laboratorio</label>
          <select
            value={laboratorioId}
            onChange={(e) => setLaboratorioId(e.target.value)}
            required
            className="border rounded p-2 w-full"
          >
            <option value="">Seleccionar laboratorio</option>
            {laboratorios.map((l) => (
              <option key={l.id} value={l.id}>{l.nombre}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Estación</label>
          <select
            value={estacionId}
            onChange={(e) => setEstacionId(e.target.value)}
            required
            className="border rounded p-2 w-full"
            disabled={!laboratorioId}
          >
            <option value="">Seleccionar estación</option>
            {estaciones.map((e) => (
              <option key={e.id} value={e.id}>{e.nombre}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Componente</label>
          <select
            value={componenteId}
            onChange={(e) => setComponenteId(e.target.value)}
            required
            className="border rounded p-2 w-full"
            disabled={!estacionId}
          >
            <option value="">Seleccionar componente</option>
            {componentes.map((c) => (
              <option key={c.id} value={c.id}>
                {(c.tipo?.nombre || "Tipo desconocido")} - {c.codigo}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Fecha</label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="border rounded p-2 w-full"
            max={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div>
          <label className="block font-semibold">Descripción</label>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="border rounded p-2 w-full"
          />
        </div>

        <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700">
          Actualizar Incidente
        </button>
      </form>
    </div>
  );
};

export default EditarIncidente;
