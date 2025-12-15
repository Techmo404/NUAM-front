import { useEffect, useState } from "react";
import api from "../../api/api";

export default function MisCalificaciones() {
  const [calificaciones, setCalificaciones] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarMisCalificaciones();
  }, []);

  const cargarMisCalificaciones = async () => {
    try {
      const res = await api.get("calificaciones/mis/");
      setCalificaciones(res.data);
    } catch (err) {
      setError("No se pudieron cargar tus calificaciones");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Mis Calificaciones</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Tipo</th>
            <th>Fecha</th>
            <th>Monto</th>
            <th>Factor</th>
          </tr>
        </thead>
        <tbody>
          {calificaciones.map((c) => (
            <tr key={c.id}>
              <td>{c.cliente}</td>
              <td>{c.tipo}</td>
              <td>{c.fecha}</td>
              <td>{c.monto}</td>
              <td>{c.factor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
