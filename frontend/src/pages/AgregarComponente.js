import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AgregarComponente = () => {
  const { estacionId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  const [tipos, setTipos] = useState([]);
  const [especificaciones, setEspecificaciones] = useState([]);
  const [formData, setFormData] = useState({
    tipo_id: "",
    especificaciones_id: "",
    codigo: "",
    estado: 2,
  });

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://127.0.0.1:8000/api/tipos/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTipos(data));

    fetch("http://127.0.0.1:8000/api/especificaciones/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setEspecificaciones(data));
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const especificacionesFiltradas = formData.tipo_id
    ? especificaciones.filter((e) => e.tipo?.id === parseInt(formData.tipo_id))
    : [];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/componentes/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        tipo_id: formData.tipo_id,
        especificaciones_id: formData.especificaciones_id,
        codigo: formData.codigo,
        estacion_id: estacionId,
        estado: formData.estado,
      }),
    });

    if (response.ok) {
      navigate(`/estaciones/${estacionId}/componentes`);
    } else {
      alert("Error al registrar componente");
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100 flex justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold text-blue-600 mb-4">
          ➕ Agregar Componente
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Tipo</label>
            <select
              name="tipo_id"
              value={formData.tipo_id}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            >
              <option value="">-- Selecciona un tipo --</option>
              {tipos.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Especificaciones</label>
            <select
              name="especificaciones_id"
              value={formData.especificaciones_id}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
              disabled={!formData.tipo_id} 
            >
              <option value="">
                {formData.tipo_id
                  ? "-- Selecciona especificaciones --"
                  : "Selecciona primero un tipo"}
              </option>
              {especificacionesFiltradas.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.marca} {e.modelo} ({e.año_adquisicion})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Código</label>
            <input
              type="text"
              name="codigo"
              value={formData.codigo}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Estado</label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            >
              <option value={0}>❌ No presente</option>
              <option value={1}>⚠️ No funcional</option>
              <option value={2}>✅ Funcional</option>
            </select>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AgregarComponente;
