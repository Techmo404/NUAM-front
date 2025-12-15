import { useEffect, useRef, useState } from "react";
import api from "../../api/api";

export default function CargaMasivaCertificados() {
  const [archivos, setArchivos] = useState([]);
  const [archivo, setArchivo] = useState(null);
  const fileInputRef = useRef(null);

  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: "20px",
      marginBottom: "30px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
    },
    title: {
      fontSize: "20px",
      marginBottom: "15px",
      color: "#B6FFE2",
    },
    uploadRow: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "15px",
    },
    fakeInput: {
      flex: 1,
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      borderRadius: "10px",
      padding: "10px 12px",
      color: archivo ? "white" : "#aaa",
      fontSize: "14px",
    },
    button: {
      background: "#45f7b0",
      border: "none",
      padding: "10px 16px",
      color: "#111",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
    },
    dangerButton: {
      background: "#ff5f5f",
      border: "none",
      padding: "6px 10px",
      color: "white",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "13px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "12px",
      overflow: "hidden",
      marginTop: "10px",
    },
    th: {
      background: "rgba(255,255,255,0.12)",
      padding: "12px",
      textAlign: "left",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    },
    hiddenInput: {
      display: "none",
    },
  };

  const cargar = async () => {
    const res = await api.get("certificados/archivos-masivos/");
    setArchivos(res.data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const subir = async () => {
    if (!archivo) return;

    const fd = new FormData();
    fd.append("archivo", archivo);

    await api.post("certificados/archivos-masivos/subir/", fd);
    setArchivo(null);
    cargar();
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar archivo?")) return;
    await api.delete(`certificados/archivos-masivos/eliminar/${id}/`);
    cargar();
  };

  const descargar = async (id, nombre) => {
    const res = await fetch(
      `http://localhost:8000/api/certificados/archivos-masivos/descargar/${id}/`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
      }
    );

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Carga masiva de archivos</h2>

      {/* INPUT FILE CUSTOM */}
      <div style={styles.uploadRow}>
        <div style={styles.fakeInput}>
          {archivo ? archivo.name : "Selecciona un archivo"}
        </div>

        <button
          style={styles.button}
          onClick={() => fileInputRef.current.click()}
        >
          Elegir archivo
        </button>

        <button style={styles.button} onClick={subir}>
          Subir
        </button>

        <input
          ref={fileInputRef}
          type="file"
          style={styles.hiddenInput}
          onChange={(e) => setArchivo(e.target.files[0])}
        />
      </div>

      {/* TABLA */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Archivo</th>
            <th style={styles.th}>Tipo</th>
            <th style={styles.th}>Fecha</th>
            <th style={styles.th}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {archivos.length > 0 ? (
            archivos.map((a) => (
              <tr key={a.id}>
                <td style={styles.td}>{a.nombre_original}</td>
                <td style={styles.td}>{a.tipo}</td>
                <td style={styles.td}>{a.fecha_subida}</td>
                <td style={styles.td}>
                  <button
                    style={{ ...styles.button, marginRight: 8 }}
                    onClick={() => descargar(a.id, a.nombre_original)}
                  >
                    Descargar
                  </button>
                  <button
                    style={styles.dangerButton}
                    onClick={() => eliminar(a.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td style={styles.td} colSpan="4">
                No hay archivos cargados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
