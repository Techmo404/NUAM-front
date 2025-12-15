// src/pages/admin/MensajesAdmin.jsx
import { useEffect, useState } from "react";
import api from "../../api/api";

export default function MensajesAdmin() {
  const [mensajes, setMensajes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [respuesta, setRespuesta] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      borderRadius: 16,
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: 22,
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
    },
    title: { color: "#B6FFE2", marginBottom: 12 },
    layout: { display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 16 },
    list: {
      borderRadius: 14,
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.10)",
    },
    row: (active) => ({
      padding: 14,
      borderTop: "1px solid rgba(255,255,255,0.06)",
      cursor: "pointer",
      background: active ? "rgba(69,247,176,0.10)" : "transparent",
    }),
    pill: (x) => ({
      display: "inline-block",
      padding: "4px 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 900,
      background: x === "ABIERTO" ? "rgba(255,255,255,0.10)" : "rgba(69,247,176,0.18)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: x === "ABIERTO" ? "white" : "#45f7b0",
    }),
    panel: {
      borderRadius: 14,
      border: "1px solid rgba(255,255,255,0.10)",
      padding: 14,
      background: "rgba(255,255,255,0.04)",
      minHeight: 260,
    },
    textarea: {
      width: "100%",
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: 12,
      borderRadius: 12,
      outline: "none",
      minHeight: 110,
      resize: "vertical",
    },
    btn: {
      background: "#45f7b0",
      border: "none",
      padding: "12px 16px",
      borderRadius: 12,
      fontWeight: 900,
      cursor: "pointer",
      color: "#111",
      marginTop: 10,
    },
    linkBtn: {
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: "8px 10px",
      borderRadius: 10,
      cursor: "pointer",
      fontWeight: 800,
      fontSize: 13,
    },
  };

  const cargar = async () => {
    try {
      const res = await api.get("mensajes/");
      setMensajes(res.data);
    } catch {
      setError("No se pudieron cargar los mensajes");
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const marcarLeidoAdmin = async (id) => {
    try {
      await api.post(`mensajes/${id}/leido/`);
    } catch {}
  };

  const seleccionar = async (m) => {
    setSelected(m);
    setRespuesta("");
    setMsg("");
    setError("");
    await marcarLeidoAdmin(m.id);
    cargar();
  };

  const responder = async () => {
    if (!selected) return;
    setError("");
    setMsg("");

    try {
      await api.post(`mensajes/${selected.id}/responder/`, { respuesta });
      setMsg("Respondido ✅");
      setRespuesta("");
      setSelected(null);
      cargar();
    } catch {
      setError("No se pudo responder");
    }
  };

  const descargarArchivo = async (archivoId, nombre) => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/mensajes/archivo/${archivoId}/descargar/`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("access")}` } }
      );
      if (!res.ok) throw new Error("No autorizado");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch {
      alert("No se pudo descargar el archivo");
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Mensajes (Administrador)</h2>

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      {msg && <p style={{ color: "#45f7b0" }}>{msg}</p>}

      <div style={styles.layout}>
        {/* LISTA */}
        <div style={styles.list}>
          {mensajes.length > 0 ? (
            mensajes.map((m, idx) => (
              <div
                key={m.id}
                style={styles.row(selected?.id === m.id)}
                onClick={() => seleccionar(m)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ fontWeight: 900 }}>
                    {m.asunto}{" "}
                    {!m.leido_por_admin && (
                      <span style={{ marginLeft: 8, color: "#45f7b0", fontWeight: 900 }}>
                        NUEVO
                      </span>
                    )}
                  </div>
                  <span style={styles.pill(m.estado)}>{m.estado}</span>
                </div>

                <div style={{ opacity: 0.8, fontSize: 13, marginTop: 6 }}>
                  De: {m.emisor_username} ({m.emisor_email})
                </div>

                {m.certificado_id && (
                  <div style={{ opacity: 0.8, fontSize: 13, marginTop: 4 }}>
                    Certificado #{m.certificado_id} — {m.certificado_cliente} — {m.certificado_tipo}
                  </div>
                )}

                <div style={{ opacity: 0.7, fontSize: 12, marginTop: 6 }}>{m.creado}</div>
              </div>
            ))
          ) : (
            <div style={{ padding: 14, opacity: 0.8 }}>No hay mensajes.</div>
          )}
        </div>

        {/* PANEL DETALLE */}
        <div style={styles.panel}>
          {!selected ? (
            <div style={{ opacity: 0.8 }}>Selecciona un mensaje para ver y responder.</div>
          ) : (
            <>
              <div style={{ fontWeight: 1000, fontSize: 16 }}>{selected.asunto}</div>
              <div style={{ opacity: 0.8, fontSize: 13, marginTop: 4 }}>
                Emisor: {selected.emisor_username} ({selected.emisor_email})
              </div>

              <div style={{ marginTop: 12, whiteSpace: "pre-wrap" }}>{selected.contenido}</div>

              {selected.archivos?.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 900, marginBottom: 8 }}>Adjuntos</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {selected.archivos.map((a) => (
                      <button
                        key={a.id}
                        style={styles.linkBtn}
                        onClick={() => descargarArchivo(a.id, a.nombre_original)}
                      >
                        Descargar: {a.nombre_original}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginTop: 14, fontWeight: 900 }}>Responder</div>
              <textarea
                style={styles.textarea}
                value={respuesta}
                onChange={(e) => setRespuesta(e.target.value)}
                placeholder="Escribe tu respuesta al empleado..."
              />

              <button style={styles.btn} onClick={responder}>
                Enviar respuesta
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
