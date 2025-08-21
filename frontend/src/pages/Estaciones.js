import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const Estaciones = () => {
    const { laboratorioId } = useParams();
    const [estaciones, setEstaciones] = useState([]);
    const token = localStorage.getItem("access");
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }
        fetch(`http://127.0.0.1:8000/api/estaciones/?laboratorio=${laboratorioId}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then(async (data) => {
                const estacionesConConteo = await Promise.all(
                    data.map(async (est) => {
                        const resComp = await fetch(`http://127.0.0.1:8000/api/componentes/?estacion=${est.id}`, {
                            headers: { Authorization: `Bearer ${token}` },
                        });
                        const comps = await resComp.json();
                        return { ...est, componentes_count: comps.length };
                    })
                );
                setEstaciones(estacionesConConteo);
            });
    }, [laboratorioId, token, navigate]);

const handleDelete = async (estacionId) => {
    if (!window.confirm("¿Eliminar esta estación?")) return;

    const res = await fetch(`http://127.0.0.1:8000/api/estaciones/${estacionId}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
        setEstaciones(estaciones.filter((e) => e.estacionId !== estacionId));
    } else {
        alert("Error al eliminar estación");
    }
};

return (
    <div className="p-6 bg-gray-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">Estaciones del Laboratorio {estaciones[0]?.laboratorio?.nombre || ""}</h1>
            <Link
                to="/dashboard"
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
                ⬅ Volver al inicio
            </Link>
        </div>

        <div className="mb-4">
            <Link
                to={`/laboratorios/${laboratorioId}/agregar`}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
                ➕ Agregar Estación
            </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {estaciones.map((est) => (
                <div key={est.id} className="bg-white p-4 rounded shadow">
                    <h2 className="text-lg font-semibold">🖥️ {est.nombre}</h2>
                    <p className="text-gray-600">Componentes: {est.componentes_count || 0}</p>
                    <div className="mt-3 flex gap-2 flex-wrap">
                        <Link

                            to={`/estaciones/${est.id}/componentes`}
                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                            Ver Componentes
                        </Link>
                        <Link
                            to={`/laboratorios/${laboratorioId}/editar/${est.id}`}
                            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                        >
                            Editar
                        </Link>
                        <button
                            onClick={() => handleDelete(est.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);
};

export default Estaciones;
