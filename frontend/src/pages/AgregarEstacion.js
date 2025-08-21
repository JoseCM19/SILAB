import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const AgregarEstacion = () => {
    const { laboratorioId } = useParams();
    const [nombre, setNombre] = useState("PC-");
    const token = localStorage.getItem("access");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://127.0.0.1:8000/api/estaciones/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ nombre, laboratorio_id: laboratorioId }),
        });
        if (res.ok) {
            navigate(`/laboratorios/${laboratorioId}/`);
        } else {
            alert("Error al agregar estación");
        }
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold mb-4">Agregar Estación</h1>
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
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Guardar
                </button>
            </form>
        </div>
    );
};

export default AgregarEstacion;
