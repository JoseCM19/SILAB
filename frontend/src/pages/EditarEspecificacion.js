import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditarEspecificacion = () => {
  const { especificacionId } = useParams();
  const [tipos, setTipos] = useState([]);
  const [archivoActual, setArchivoActual] = useState(null);
  const [formData, setFormData] = useState({
    tipo_id: "",
    marca: "",
    modelo: "",
    año_adquisicion: "",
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

    fetch(`http://127.0.0.1:8000/api/especificaciones/${especificacionId}/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          tipo_id: data.tipo.id,
          marca: data.marca,
          modelo: data.modelo,
          año_adquisicion: data.año_adquisicion,
          archivo: null, 
        });
        setArchivoActual(data.archivo); 
      });
  }, [token, especificacionId]);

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
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });

    const response = await fetch(
      `http://127.0.0.1:8000/api/especificaciones/${especificacionId}/`,
      {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      }
    );

    if (response.ok) {
      navigate("/especificaciones");
    } else {
      alert("Error al editar especificación");
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">
          ✏️ Editar Especificación
        </h1>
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

        <input
          type="text"
          name="marca"
          placeholder="Marca"
          value={formData.marca}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="modelo"
          placeholder="Modelo"
          value={formData.modelo}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="number"
          name="año_adquisicion"
          placeholder="Año de adquisición"
          value={formData.año_adquisicion}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />

        {archivoActual && (
          <p className="text-gray-700">
            Archivo actual:{" "}
            <a
              href={archivoActual}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Ver archivo
            </a>
          </p>
        )}

        <input
          type="file"
          onChange={handleFileChange}
          className="p-2 border rounded"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Guardar Cambios
        </button>
      </form>
    </div>
  );
};

export default EditarEspecificacion;
