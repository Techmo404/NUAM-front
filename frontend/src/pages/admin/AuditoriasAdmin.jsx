import { useEffect, useState } from "react";
import api from "../../api/api";

const styles = {
  card: {
    background: "rgba(255, 255, 255, 0.07)",
    borderRadius: "16px",
    border: "1px solid rgba(112, 240, 195, 0.25)",
    padding: "20px",
    marginBottom: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    color: "white",
  },

  filters: {
    display: "flex",
    gap: "12px",
    marginBottom: "15px",
    flexWrap: "wrap",
  },

  input: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "white",
    padding: "10px 12px",
    borderRadius: "10px",
    outline: "none",
  },

  select: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "white",
    padding: "10px 12px",
    borderRadius: "10px",
    outline: "none",
  },

  tableWrapper: {
    maxHeight: "360px",      // 👈 altura fija
    overflowY: "auto",       // 👈 scroll interno
    borderRadius: "12px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "rgba(255,255,255,0.05)",
  },

  th: {
    background: "rgba(255,255,255,0.15)",
    padding: "12px",
    position: "sticky",      // 👈 header fijo
    top: 0,
    zIndex: 1,
    textAlign: "left",
  },

  td: {
    padding: "10px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    fontSize: "14px",
  },

  empty: {
    textAlign: "center",
    padding: "20px",
    opacity: 0.7,
  },
};

export default function AuditoriasAdmin() {
  const [auditorias, setAuditorias] = useState([]);
  const [filtros, setFiltros] = useState({
    usuario: "",
    accion: "",
    modelo: "",
    fecha: "",
  });

  const accionesDisponibles = ["LOGIN", "CREATE", "UPDATE", "DELETE"];
  const modelosDisponibles = ["User", "Certificado", "Calificacion"];

  useEffect(() => {
    cargarAuditorias();
  }, []);

  const cargarAuditorias = async () => {
    try {
      const res = await api.get("auditorias/");
      setAuditorias(res.data);
    } catch {
      console.error("No se pudieron cargar las auditorías");
    }
  };

  const auditoriasFiltradas = auditorias.filter((a) => {
    const f = filtros;

    const usuario = a.usuario ? a.usuario.toString() : "";

    return (
      (f.usuario === "" || usuario.includes(f.usuario)) &&
      (f.accion === "" || a.accion === f.accion) &&
      (f.modelo === "" || a.modelo === f.modelo) &&
      (f.fecha === "" || a.fecha.startsWith(f.fecha))
    );
  });

  return (
    <div style={styles.card}>
      <h2 style={{ color: "#45f7b0", marginBottom: "10px" }}>
        Auditoría de Cambios
      </h2>

      {/* FILTROS */}
      <div style={styles.filters}>
        <input
          style={styles.input}
          placeholder="Usuario"
          value={filtros.usuario}
          onChange={(e) =>
            setFiltros({ ...filtros, usuario: e.target.value })
          }
        />

        <select
          style={styles.select}
          value={filtros.accion}
          onChange={(e) =>
            setFiltros({ ...filtros, accion: e.target.value })
          }
        >
          <option value="">Acción</option>
          {accionesDisponibles.map((acc) => (
            <option key={acc} value={acc}>
              {acc}
            </option>
          ))}
        </select>

        <select
          style={styles.select}
          value={filtros.modelo}
          onChange={(e) =>
            setFiltros({ ...filtros, modelo: e.target.value })
          }
        >
          <option value="">Modelo</option>
          {modelosDisponibles.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <input
          type="date"
          style={styles.input}
          value={filtros.fecha}
          onChange={(e) =>
            setFiltros({ ...filtros, fecha: e.target.value })
          }
        />
      </div>

      {/* TABLA CON SCROLL */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Fecha</th>
              <th style={styles.th}>Usuario</th>
              <th style={styles.th}>Acción</th>
              <th style={styles.th}>Modelo</th>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>IP</th>
            </tr>
          </thead>

          <tbody>
            {auditoriasFiltradas.length > 0 ? (
              auditoriasFiltradas.map((a) => (
                <tr key={a.id}>
                  <td style={styles.td}>{a.fecha}</td>
                  <td style={styles.td}>{a.usuario || "-"}</td>
                  <td style={styles.td}>{a.accion}</td>
                  <td style={styles.td}>{a.modelo}</td>
                  <td style={styles.td}>{a.objeto_id}</td>
                  <td style={styles.td}>{a.ip || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  No hay registros de auditoría
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
