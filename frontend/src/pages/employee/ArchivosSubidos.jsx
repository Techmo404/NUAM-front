import { useEffect, useState } from "react";
import api from "../../api/api";

export default function ArchivosSubidos() {
  const [archivos, setArchivos] = useState([]);
  const [error, setError] = useState("");

  const cargarArchivos = async () => {
    try {
      const res = await api.get("certificados/mis-archivos/");
      setArchivos(res.data);
    } catch {
      setError("No se pudieron cargar los archivos");
    }
  };

  const eliminarArchivo = async (id) => {
    if (!confirm("¿Eliminar archivo?")) return;

    await api.delete(`certificados/archivo/eliminar/${id}/`);
    cargarArchivos();
  };

  useEffect(() => {
    cargarArchivos();
  }, []);

  return (
    <div>
      <h2>Archivos subidos</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Archivo</th>
            <th>Tipo</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {archivos.map((a) => (
            <tr key={a.id}>
              <td>{a.nombre}</td>
              <td>{a.tipo}</td>
              <td>{a.cliente}</td>
              <td>{a.fecha}</td>
              <td>
                <button onClick={() => eliminarArchivo(a.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
