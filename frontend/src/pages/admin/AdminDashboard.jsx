import UsuariosAdmin from "./UsuariosAdmin";
import AuditoriasAdmin from "./AuditoriasAdmin";
import CertificadosAdmin from "./CertificadosAdmin";
import LogoutButton from "../../components/LogoutButton";
import MensajesAdmin from "./MensajesAdmin";


const styles = {
  page: {
    background: "#111418",
    minHeight: "100vh",
    padding: "24px",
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

export default function AdminDashboard() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>Panel Administrador NUAM</h1>
          <LogoutButton />
        </div>
        <hr />
          <MensajesAdmin />
        <hr />

        <hr />
        <UsuariosAdmin />
        <hr />
        <AuditoriasAdmin />
        <hr />
        <CertificadosAdmin />
      </div>
    </div>
  );
}
