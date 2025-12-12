import UsuariosAdmin from "./UsuariosAdmin";
import AuditoriasAdmin from "./AuditoriasAdmin";
import CertificadosAdmin from "./CertificadosAdmin";

export default function AdminDashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Panel Administrador NUAM</h1>

      <hr />
      <UsuariosAdmin />

      <hr />
      <AuditoriasAdmin />

      <hr />
      <CertificadosAdmin />
    </div>
  );
}
