import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Especificaciones = () => {
  const [especificaciones, setEspecificaciones] = useState([]);
  const [filteredEspecificaciones, setFilteredEspecificaciones] = useState([]);
  const [tipos, setTipos] = useState([]);

  const [filtros, setFiltros] = useState({
    tipo: "",
    añoMin: new Date().getFullYear()- 10,
    añoMax: new Date().getFullYear(),
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://127.0.0.1:8000/api/especificaciones/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setEspecificaciones(data);
        setFilteredEspecificaciones(data);
      });

    fetch("http://127.0.0.1:8000/api/tipos/", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTipos(data));
  }, [token, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar esta especificación?")) return;

    const response = await fetch(`http://127.0.0.1:8000/api/especificaciones/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      const updated = especificaciones.filter((esp) => esp.id !== id);
      setEspecificaciones(updated);
      setFilteredEspecificaciones(updated);
    }
  };

  const handleFilterChange = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  const aplicarFiltros = () => {
    let filtrados = especificaciones;

    if (filtros.tipo) {
      filtrados = filtrados.filter((esp) => esp.tipo.id.toString() === filtros.tipo);
    }

    if (filtros.añoMin) {
      filtrados = filtrados.filter((esp) => esp.año_adquisicion >= parseInt(filtros.añoMin));
    }

    if (filtros.añoMax) {
      filtrados = filtrados.filter((esp) => esp.año_adquisicion <= parseInt(filtros.añoMax));
    }

    setFilteredEspecificaciones(filtrados);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">📑 Especificaciones Técnicas</h1>
        <Link
          to="/dashboard"
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          ⬅ Volver al inicio
        </Link>
      </div>

      <Link
        to="/especificaciones/agregar"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mb-6 inline-block"
      >
        ➕ Agregar Especificación
      </Link>

      <div className="p-4 mb-6 bg-gray-100 rounded-lg shadow flex flex-col md:flex-row gap-4">
        <select
          name="tipo"
          value={filtros.tipo}
          onChange={handleFilterChange}
          className="p-2 border rounded flex-1"
        >
          <option value="">Todos los tipos</option>
          {tipos.map((tipo) => (
            <option key={tipo.id} value={tipo.id}>
              {tipo.nombre}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="añoMin"
          value={filtros.añoMin}
          onChange={handleFilterChange}
          placeholder="Año mínimo"
          className="p-2 border rounded flex-1"
        />
        <input
          type="number"
          name="añoMax"
          value={filtros.añoMax}
          onChange={handleFilterChange}
          placeholder="Año máximo"
          className="p-2 border rounded flex-1"
        />

        <button
          onClick={aplicarFiltros}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Filtrar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEspecificaciones.length > 0 ? (
          filteredEspecificaciones.map((esp) => (
            <div
              key={esp.id}
              className="p-4 bg-white rounded-xl shadow flex flex-col justify-between"
            >
              <h2 className="text-lg font-semibold">⚙️ {esp.tipo.nombre}</h2>
              <p>Marca: {esp.marca}</p>
              <p>Modelo: {esp.modelo}</p>
              <p>Año: {esp.año_adquisicion}</p>

              {esp.archivo && (
                <a
                  href={`${esp.archivo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  📂 Ver archivo
                </a>
              )}

              <div className="mt-4 flex gap-2">
                <Link
                  to={`/especificaciones/editar/${esp.id}`}
                  className="flex-1 text-center px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  ✏️ Editar
                </Link>
                <button
                  onClick={() => handleDelete(esp.id)}
                  className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  🗑 Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No se encontraron resultados.</p>
        )}
      </div>
    </div>
  );
};

export default Especificaciones;
