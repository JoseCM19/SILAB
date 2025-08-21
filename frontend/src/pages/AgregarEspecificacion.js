import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AgregarEspecificacion = () => {
  const [tipos, setTipos] = useState([]);
  const [formData, setFormData] = useState({
    tipo_id: "",
    marca: "",
    modelo: "",
    año_adquisicion: new Date().getFullYear(),
    archivo: null,
  });
  const token = localStorage.getItem("access");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tipos/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTipos(data));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, archivo: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    const response = await fetch("http://127.0.0.1:8000/api/especificaciones/", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: data,
    });

    if (response.ok) {
      navigate("/especificaciones");
    } else {
      alert("Error al agregar especificación");
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">➕ Agregar Especificación</h1>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          ⬅ Volver
        </button>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <select
          name="tipo_id"
          value={formData.tipo_id}
          onChange={handleChange}
          required
          className="p-2 border rounded"
        >
          <option value="">Seleccione un tipo</option>
          {tipos.map((tipo) => (
            <option key={tipo.id} value={tipo.id}>
              {tipo.nombre}
            </option>
          ))}
        </select>

        <input type="text" name="marca" placeholder="Marca" value={formData.marca} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="modelo" placeholder="Modelo" value={formData.modelo} onChange={handleChange} className="p-2 border rounded" required />
        <input type="number" name="año_adquisicion" placeholder="Año de adquisición" value={formData.año_adquisicion} onChange={handleChange} className="p-2 border rounded" required />

        <input type="file" onChange={handleFileChange} className="p-2 border rounded" />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Guardar
        </button>
      </form>
    </div>
  );
};

export default AgregarEspecificacion;
