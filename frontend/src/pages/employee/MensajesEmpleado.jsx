import { useEffect, useState } from "react";
import api from "../../api/api";
import MensajeCard from "../../components/MensajeCard";

export default function MensajesEmpleado() {
  const [mensajes, setMensajes] = useState([]);
  const [asunto, setAsunto] = useState("");
  const [contenido, setContenido] = useState("");
  const [archivos, setArchivos] = useState([]);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112,240,195,0.25)",
      padding: "25px",
      marginBottom: "30px",
      color: "white",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid rgba(255,255,255,0.15)",
      background: "rgba(255,255,255,0.08)",
      color: "white",
      marginBottom: "12px",
      outline: "none",
    },
    textarea: {
      minHeight: "120px",
      resize: "vertical",
    },
    button: {
      background: "#45f7b0",
      border: "none",
      padding: "12px 18px",
      borderRadius: "10px",
      fontWeight: 600,
      cursor: "pointer",
      marginTop: "10px",
    },
    file: {
      marginTop: "10px",
      marginBottom: "10px",
    },
  };

  const cargar = async () => {
    const res = await api.get("mensajes/");
    setMensajes(res.data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");

    try {
      const formData = new FormData();
      formData.append("asunto", asunto);
      formData.append("contenido", contenido);

      archivos.forEach((file) => {
        formData.append("archivos", file);
      });

      await api.post("mensajes/crear/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setAsunto("");
      setContenido("");
      setArchivos([]);
      setOk("Mensaje enviado al administrador");
      cargar();
    } catch (err) {
      setError("No se pudo enviar el mensaje");
    }
  };

  return (
    <div>
      <h2>Mensajes al Administrador</h2>

      <div style={styles.card}>
        <form onSubmit={enviar}>
          <input
            style={styles.input}
            placeholder="Asunto"
            value={asunto}
            onChange={(e) => setAsunto(e.target.value)}
            required
          />

          <textarea
            style={{ ...styles.input, ...styles.textarea }}
            placeholder="Escribe tu mensaje"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            required
          />

          <input
            type="file"
            multiple
            style={styles.file}
            onChange={(e) => setArchivos(Array.from(e.target.files))}
          />

          <button style={styles.button}>Enviar mensaje</button>
        </form>

        {ok && <p style={{ color: "#45f7b0" }}>{ok}</p>}
        {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      </div>

      {mensajes.length > 0 ? (
        mensajes.map((m) => <MensajeCard key={m.id} mensaje={m} />)
      ) : (
        <p style={{ opacity: 0.7 }}>No has enviado mensajes aún</p>
      )}
    </div>
  );
}
