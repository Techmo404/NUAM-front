import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AuditoriasAdmin() {
  const [auditorias, setAuditorias] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarAuditorias();
  }, []);

  const cargarAuditorias = async () => {
    try {
      const res = await api.get("auditorias/");
      setAuditorias(res.data);
    } catch {
      setError("No se pudieron cargar las auditorías");
    }
  };

  return (
    <div>
      <h2>Auditoría de cambios</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Usuario</th>
            <th>Acción</th>
            <th>Modelo</th>
            <th>ID Objeto</th>
            <th>IP</th>
          </tr>
        </thead>
        <tbody>
          {auditorias.map((a) => (
            <tr key={a.id}>
              <td>{a.fecha}</td>
              <td>{a.usuario}</td>
              <td>{a.accion}</td>
              <td>{a.modelo}</td>
              <td>{a.objeto_id}</td>
              <td>{a.ip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
