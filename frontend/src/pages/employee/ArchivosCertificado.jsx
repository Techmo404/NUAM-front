import { useState } from "react";

export default function ArchivosCertificado({ certificado, onUpload }) {
  const [archivo, setArchivo] = useState(null);
  const [msg, setMsg] = useState("");

  const subirArchivo = async () => {
    if (!archivo) return;

    const fd = new FormData();
    fd.append("archivo", archivo);

    await fetch(
      `http://localhost:8000/api/certificados/subir-archivo/${certificado.id}/`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
        body: fd,
      }
    );

    setArchivo(null);
    setMsg("✔");
    onUpload && onUpload();
  };

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.06)",
        borderRadius: 10,
        padding: 10,
        minWidth: 220,
      }}
    >
      <div style={{ fontSize: 13, marginBottom: 6 }}>
        <strong>Archivos</strong>
      </div>

      <div style={{ fontSize: 12, color: "#ccc" }}>
        {certificado.archivos?.length > 0
          ? certificado.archivos.map((a) => (
              <div key={a.id}>{a.nombre_original}</div>
            ))
          : "Sin archivos"}
      </div>

      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <input
          type="file"
          onChange={(e) => setArchivo(e.target.files[0])}
          style={{ fontSize: 11 }}
        />

        <button
          onClick={subirArchivo}
          style={{
            background: "#45f7b0",
            border: "none",
            padding: "4px 8px",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Subir
        </button>
      </div>

      {msg && <div style={{ fontSize: 11, color: "#45f7b0" }}>{msg}</div>}
    </div>
  );
}
