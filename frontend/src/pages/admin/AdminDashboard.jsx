import UsuariosAdmin from "./UsuariosAdmin";
import AuditoriasAdmin from "./AuditoriasAdmin";
import CertificadosAdmin from "./CertificadosAdmin";

const styles = {
  page: {
    background: "#111418",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: "24px 16px", // 🔽 más ajustado
    color: "white",
    fontFamily: "Inter, sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "1280px", // 🔽 más compacto y profesional
  },
  title: {
    fontSize: "28px",
    fontWeight: 600,
    marginBottom: "12px",
  },
  divider: {
    marginBottom: "24px",
    opacity: 0.25,
  },
  section: {
    marginBottom: "32px", // 🔽 menos aire entre módulos
  },
};

export default function AdminDashboard() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Panel Administrador NUAM</h1>
        <hr style={styles.divider} />

        <div style={styles.section}>
          <UsuariosAdmin />
        </div>

        <div style={styles.section}>
          <AuditoriasAdmin />
        </div>

        <div style={styles.section}>
          <CertificadosAdmin />
        </div>
      </div>
    </div>
  );
}
