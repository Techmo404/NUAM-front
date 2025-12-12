import { useEffect, useState } from "react";
import api from "../../api/api";

export default function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    role: "EMP",
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const res = await api.get("accounts/users/");
      setUsuarios(res.data);
    } catch {
      setError("No se pudieron cargar los usuarios");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const crearUsuario = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("accounts/users/", form);
      setForm({ username: "", email: "", role: "EMP" });
      cargarUsuarios();
    } catch {
      setError("Error al crear usuario");
    }
  };

  const eliminarUsuario = async (id) => {
    if (!confirm("¿Eliminar usuario?")) return;

    try {
      await api.delete(`accounts/users/${id}/`);
      cargarUsuarios();
    } catch {
      setError("No se pudo eliminar el usuario");
    }
  };

  return (
    <div>
      <h2>Gestión de Usuarios</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Crear usuario */}
      <form onSubmit={crearUsuario}>
        <input
          name="username"
          placeholder="Usuario"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="ADMIN">ADMIN</option>
          <option value="EMP">EMP</option>
        </select>
        <button type="submit">Crear</button>
      </form>

      <br />

      {/* Listado */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Email</th>
            <th>Rol</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button onClick={() => eliminarUsuario(u.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
