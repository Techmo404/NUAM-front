export default function MensajeCard({ mensaje, children }) {
  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(112,240,195,0.25)",
      borderRadius: "14px",
      padding: "18px",
      marginBottom: "15px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "8px",
    },
    asunto: {
      fontWeight: 600,
      color: "#45f7b0",
    },
    estado: {
      fontSize: "12px",
      opacity: 0.8,
    },
    contenido: {
      marginTop: "8px",
      whiteSpace: "pre-wrap",
    },
    respuesta: {
      marginTop: "12px",
      padding: "10px",
      borderRadius: "10px",
      background: "rgba(0,0,0,0.35)",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.asunto}>{mensaje.asunto}</div>
        <div style={styles.estado}>{mensaje.estado}</div>
      </div>

      <div style={styles.contenido}>{mensaje.contenido}</div>

      {mensaje.respuesta && (
        <div style={styles.respuesta}>
          <strong>Respuesta admin:</strong>
          <div>{mensaje.respuesta}</div>
        </div>
      )}

      {children}
    </div>
  );
}
