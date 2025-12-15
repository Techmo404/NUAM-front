import { useState } from "react";
import api from "../../api/api";

export default function CrearCertificado({ onCreated }) {
  const [form, setForm] = useState({
    cliente: "",
    rut_cliente: "",
    periodo: "",
    tipo: "Honorarios", // ✅ ALINEADO CON BACKEND
    monto_bruto: "",
    monto_impuesto: "",
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const styles = {
    card: {
      background: "rgba(255, 255, 255, 0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: "25px",
      marginBottom: "30px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "15px",
      marginBottom: "15px",
    },
    input: {
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: "12px",
      borderRadius: "10px",
      outline: "none",
      width: "100%",
    },
    select: {
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: "12px",
      borderRadius: "10px",
      outline: "none",
      width: "100%",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "12px",
      border: "none",
      background: "#45f7b0",
      color: "#111",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "15px",
      marginTop: "10px",
    },
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    try {
      await api.post("certificados/crear/", form);

      setMsg("Certificado creado correctamente");
      setForm({
        cliente: "",
        rut_cliente: "",
        periodo: "",
        tipo: "Honorarios",
        monto_bruto: "",
        monto_impuesto: "",
      });

      if (onCreated) onCreated();
    } catch {
      setError("Error al crear certificado");
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={{ marginBottom: 20, color: "#B6FFE2" }}>
        Cargar certificado
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={styles.grid}>
          <input
            style={styles.input}
            name="cliente"
            placeholder="Cliente"
            value={form.cliente}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            name="rut_cliente"
            placeholder="RUT Cliente"
            value={form.rut_cliente}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            name="periodo"
            placeholder="Periodo (ej: 2025)"
            value={form.periodo}
            onChange={handleChange}
            required
          />

          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            style={styles.select}
          >
            {/* ✅ TIPOS ALINEADOS CON DJANGO */}
            <option value="Honorarios">Honorarios</option>
            <option value="Servicios">Servicios</option>
            <option value="Rentas">Rentas</option>
          </select>

          <input
            style={styles.input}
            name="monto_bruto"
            placeholder="Monto bruto"
            value={form.monto_bruto}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            name="monto_impuesto"
            placeholder="Monto impuesto"
            value={form.monto_impuesto}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" style={styles.button}>
          Guardar
        </button>
      </form>

      {msg && <p style={{ color: "#45f7b0", marginTop: 15 }}>{msg}</p>}
      {error && <p style={{ color: "#ff6b6b", marginTop: 15 }}>{error}</p>}
    </div>
  );
}
