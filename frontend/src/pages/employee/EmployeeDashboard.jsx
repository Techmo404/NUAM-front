// EmployeeDashboard.jsx
import { useState } from "react";
import CrearCertificado from "./CrearCertificado";
import CertificadosEmpleado from "./CertificadosEmpleado";
import CargaMasivaCertificados from "./CargaMasivaCertificados";
import MensajesEmpleado from "./MensajesEmpleado";
import LogoutButton from "../../components/LogoutButton";

const styles = {
  page: {
    minHeight: "100vh",
    background: "#111418",
    padding: "30px",
    color: "white",
    fontFamily: "Inter, sans-serif",
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

export default function EmployeeDashboard() {
  const [reloadCertificados, setReloadCertificados] = useState(false);

  const refrescarCertificados = () => {
    setReloadCertificados((prev) => !prev);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>Panel Empleado NUAM</h1>
          <LogoutButton />
        </div>

        <hr />

        {/*  MENSAJES DEL EMPLEADO */}
        <MensajesEmpleado />

        <hr />

        <CrearCertificado onCreated={refrescarCertificados} />
        <CargaMasivaCertificados />
        <CertificadosEmpleado reload={reloadCertificados} />
      </div>
    </div>
  );
}
