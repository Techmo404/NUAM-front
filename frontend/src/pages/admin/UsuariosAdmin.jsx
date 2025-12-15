import { useEffect, useState } from "react";
import api from "../../api/api";

export default function UsuariosAdmin() {
  const styles = {
    card: {
      background: "rgba(255, 255, 255, 0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: "25px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
      width: "100%",
    },
    input: {
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: "10px",
      borderRadius: "10px",
      outline: "none",
      width: "100%",
    },
    select: {
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "white",
      padding: "10px",
      borderRadius: "10px",
      width: "100%",
    },
    button: {
      background: "#45f7b0",
      border: "none",
      padding: "10px 14px",
      color: "#111",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
      marginTop: "10px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "25px",
    },
    th: {
      padding: "12px",
      background: "rgba(255,255,255,0.12)",
    },
    td: {
      padding: "10px",
      textAlign: "center",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    },
  };

  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    username: "",
    nombre: "",
    apellido: "",
    email: "",
    role: "EMP",
    password: "",
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    const res = await api.get("accounts/users/");
    setUsuarios(res.data);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const crearUsuario = async (e) => {
    e.preventDefault();
    await api.post("accounts/users/", form);
    setForm({
      username: "",
      nombre: "",
      apellido: "",
      email: "",
      role: "EMP",
      password: "",
    });
    cargarUsuarios();
  };

  return (
    <div style={styles.card}>
      <h2 style={{ color: "#45f7b0" }}>Gestión de Usuarios</h2>

      <form
        onSubmit={crearUsuario}
        style={{ display: "grid", gap: 12, marginTop: 15 }}
      >
        <input style={styles.input} name="username" placeholder="Usuario" value={form.username} onChange={handleChange} required />
        <input style={styles.input} name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input style={styles.input} name="apellido" placeholder="Apellido" value={form.apellido} onChange={handleChange} required />
        <input style={styles.input} name="email" placeholder="Email" value={form.email} onChange={handleChange} required />

        <select style={styles.select} name="role" value={form.role} onChange={handleChange}>
          <option value="ADMIN">ADMIN</option>
          <option value="EMP">EMP</option>
        </select>

        <input style={styles.input} type="password" name="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
        <button style={styles.button}>Crear usuario</button>
      </form>
    </div>
  );
}
