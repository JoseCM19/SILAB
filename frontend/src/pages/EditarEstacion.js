import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditarEstacion = () => {
    const { laboratorioId, estacionId } = useParams();
    const [nombre, setNombre] = useState("");
    const token = localStorage.getItem("access");
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }
        const fetchEstacion = async () => {
            const res = await fetch(`http://127.0.0.1:8000/api/estaciones/${estacionId}/`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setNombre(data.nombre);
            } else {
                alert("No se pudo cargar la estación");
            }
        };
        fetchEstacion();
    }, [estacionId, token, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch(`http://127.0.0.1:8000/api/estaciones/${estacionId}/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ nombre, laboratorio_id: laboratorioId }),
        });
        if (res.ok) {
            navigate(`/laboratorios/${laboratorioId}/`);
        } else {
            alert("Error al actualizar la estación");
        }
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold mb-4">Editar Estación</h1>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                    ⬅ Volver
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Nombre de la estación"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="border p-2 w-full rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                    Actualizar
                </button>
            </form>
        </div>
    );
};

export default EditarEstacion;
