import { createContext, useState, useEffect } from "react";
import api from "../api/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOGIN
  const login = async (username, password) => {
    const res = await api.post("accounts/login/", {
      username,
      password,
    });

    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);

    setUser(res.data.user);
    return res.data.user;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
  };

  // CARGAR USUARIO (FIX 401)
  const loadUser = async () => {
    const access = localStorage.getItem("access");
    const refresh = localStorage.getItem("refresh");

    // 🔒 Si no hay tokens, no preguntamos al backend
    if (!access && !refresh) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("accounts/me/");
      setUser(res.data);
    } catch (err) {
      // ⚠️ Solo limpiar sesión si NO hay refresh
      if (!refresh) {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
