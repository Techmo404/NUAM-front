import { useState } from "react";
import CrearCertificado from "./CrearCertificado";
import CertificadosEmpleado from "./CertificadosEmpleado";
import CargaMasivaCertificados from "./CargaMasivaCertificados";

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #1a1f24, #0e1114)",
    padding: "40px 20px",
    color: "white",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "40px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    letterSpacing: "0.4px",
  },
  divider: {
    height: 1,
    background: "linear-gradient(to right, transparent, #45f7b0, transparent)",
    marginTop: 10,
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
        <div>
          <h1 style={styles.title}>Panel Empleado NUAM</h1>
          <div style={styles.divider} />
        </div>

        <CrearCertificado onCreated={refrescarCertificados} />
        <CargaMasivaCertificados />
        <CertificadosEmpleado reload={reloadCertificados} />
      </div>
    </div>
  );
}
