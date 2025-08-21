import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Dashboard = () => {
    const [laboratorios, setLaboratorios] = useState([]);
    const [nombre, setNombre] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const token = localStorage.getItem("access");

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }
        fetch("http://127.0.0.1:8000/api/laboratorios/", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setLaboratorios(data));
    }, [token, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("http://127.0.0.1:8000/api/laboratorios/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ nombre }),
        });
        if (response.ok) {
            const nuevo = await response.json();
            setLaboratorios([...laboratorios, nuevo]);
            setNombre("");
        } else {
            alert("Error al crear laboratorio.");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("¿Seguro que quieres eliminar este laboratorio?")) return;

        const response = await fetch(`http://127.0.0.1:8000/api/laboratorios/${id}/`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.ok) {
            setLaboratorios(laboratorios.filter((lab) => lab.id !== id));
        } else {
            alert("Error al eliminar laboratorio.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/");
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            <div
                className={`fixed inset-y-0 left-0 transform 
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
                md:translate-x-0 md:static md:w-64
                transition-transform duration-300 ease-in-out
                bg-white shadow-lg z-50`}
            >
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-blue-600">Menú</h2>
                </div>
                <nav className="flex flex-col gap-4 p-6">
                    <Link
                        to="/dashboard"
                        className="px-4 py-2 rounded hover:bg-blue-100"
                    >
                        🧪 Laboratorios
                    </Link>
                    <Link
                        to="/incidentes"
                        className="px-4 py-2 rounded hover:bg-blue-100"
                    >
                        🛠️ Ver Incidentes
                    </Link>
                    <Link
                        to="/especificaciones"
                        className="px-4 py-2 rounded hover:bg-blue-100"
                    >
                        📑 Fichas Técnicas
                    </Link>
                    <Link
                        to="/horarios"
                        className="px-4 py-2 rounded hover:bg-blue-100"
                    >
                        ⏰ Horarios
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="mt-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                        🚪 Cerrar sesión
                    </button>
                </nav>
            </div>

            <div className="flex-1 p-8 md:ml-64">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="md:hidden mb-4 px-4 py-2 bg-blue-600 text-white rounded"
                >
                    ☰ Menú
                </button>

                <h1 className="text-3xl font-bold text-blue-600 mb-6">Mis Laboratorios</h1>

                <form
                    onSubmit={handleSubmit}
                    className="flex gap-2 mb-6 items-center max-w-lg"
                >
                    <input
                        type="text"
                        placeholder="Nombre del laboratorio"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="p-2 border rounded flex-grow"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Crear
                    </button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {laboratorios.map((lab) => (
                        <div
                            key={lab.id}
                            className="p-6 bg-white rounded-2xl shadow-lg flex flex-col justify-between h-full"
                        >
                            <h2 className="text-xl font-semibold text-center mb-4">
                                🖥️ Laboratorio {lab.nombre} 🖥️
                            </h2>
                            <div className="flex gap-3 mt-auto">
                                <Link
                                    to={`/laboratorios/${lab.id}`}
                                    className="flex-1 text-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                                >
                                    🔎 Ver estaciones
                                </Link>
                                <button
                                    onClick={() => handleDelete(lab.id)}
                                    className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                >
                                    🗑 Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
