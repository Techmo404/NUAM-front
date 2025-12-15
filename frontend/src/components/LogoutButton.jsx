import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

export default function LogoutButton() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate("/login");
  };

  return (
    <button
      onClick={salir}
      style={{
        background: "rgba(255,95,95,0.9)",
        border: "none",
        padding: "8px 14px",
        borderRadius: "10px",
        color: "white",
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      Cerrar sesión
    </button>
  );
}
