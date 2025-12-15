import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

// LOGO
import nuamLogo from "../assets/nuam_logo.png";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState(""); // usuario o correo
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const styles = {
    page: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#111418",
      color: "white",
      fontFamily: "Inter, sans-serif",
    },
    card: {
      background: "rgba(255, 255, 255, 0.07)",
      backdropFilter: "blur(14px)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      padding: "35px 40px",
      width: "360px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
      textAlign: "center",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      borderRadius: "10px",
      border: "1px solid rgba(255,255,255,0.15)",
      background: "rgba(255,255,255,0.09)",
      color: "white",
      outline: "none",
      fontSize: "14px",
    },
    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "#45f7b0",
      color: "#111",
      cursor: loading ? "not-allowed" : "pointer",
      fontWeight: "600",
      marginTop: "10px",
      opacity: loading ? 0.7 : 1,
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await login(username.trim(), password);

      if (user.role === "ADMIN") navigate("/admin");
      else if (user.role === "EMP") navigate("/empleado");
      else setError("Rol no autorizado");
    } catch {
      setError("Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img src={nuamLogo} alt="NUAM" style={{ width: 140, marginBottom: 15 }} />

        <h2 style={{ color: "#B6FFE2", marginBottom: 20 }}>
          Iniciar Sesión
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            placeholder="Usuario o correo"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        {error && (
          <p style={{ color: "#ff6b6b", marginTop: 15 }}>{error}</p>
        )}
      </div>
    </div>
  );
}
