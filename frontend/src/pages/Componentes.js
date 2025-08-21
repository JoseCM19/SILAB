import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

const Componentes = () => {
  const { estacionId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  const [componentes, setComponentes] = useState([]);
  const [estacionNombre, setEstacionNombre] = useState("");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetch(`http://127.0.0.1:8000/api/componentes/?estacion=${estacionId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setComponentes(data);
        if (data.length > 0 && data[0].estacion) {
          setEstacionNombre(data[0].estacion.nombre);
        }
      });
  }, [estacionId, token, navigate]);

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este componente?")) return;

    const response = await fetch(`http://127.0.0.1:8000/api/componentes/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      setComponentes(componentes.filter((c) => c.id !== id));
    } else {
      alert("Error al eliminar componente");
    }
  };

  const componentesFiltrados = componentes.filter((comp) =>
    comp.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <h1 className="text-2xl font-bold text-blue-600">
          Componentes de la Estación {estacionNombre || estacionId}
        </h1>

        <div className="flex gap-2">
          <Link
            to="/dashboard"
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            ⬅ Volver al inicio
          </Link>
          <Link
            to={`/estaciones/${estacionId}/componentes/agregar`}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            ➕ Agregar Componente
          </Link>
        </div>
      </div>

      <input
        type="text"
        placeholder="Buscar por código"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full max-w-md mb-4 p-2 border rounded shadow-sm"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {componentesFiltrados.map((comp) => (
          <div
            key={comp.id}
            className="p-4 bg-white shadow rounded-xl transition hover:shadow-lg"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold">
                  {{
                    1: "💻",
                    2: "🖥️",
                    3: "⌨️",
                    4: "🖱️",
                    5: "📽️",
                    6: "🖨️",
                  }[comp.tipo.id] || ""}{" "}
                  {comp.tipo.nombre} - {comp.codigo}
                </h2>
                <p className="text-sm text-gray-500">
                  Marca: {comp.especificaciones?.marca}, Modelo: {comp.especificaciones?.modelo}
                </p>
                <p className="text-sm text-gray-500">
                  Año: {comp.especificaciones?.año_adquisicion}
                </p>
                {comp.especificaciones?.archivo && (
                  <a
                    href={`${comp.especificaciones.archivo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline text-sm"
                  >
                    📄 Ver ficha técnica
                  </a>
                )}
              </div>
              <span className="text-2xl">
                {comp.estado === 0 ? "❌" : comp.estado === 1 ? "⚠️" : "✅"}
              </span>
            </div>
            <div className="mt-4 flex gap-2">
              <Link
                to={`/estaciones/${estacionId}/componentes/editar/${comp.id}`}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                ✏ Modificar
              </Link>
              <button
                onClick={() => handleEliminar(comp.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                🗑 Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Componentes;
