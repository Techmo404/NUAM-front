import { useEffect, useState } from "react";
import api from "../../api/api";

export default function CertificadosAdmin() {
  const [certificados, setCertificados] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarCertificados();
  }, []);

  const cargarCertificados = async () => {
    try {
      const res = await api.get("certificados/");
      setCertificados(res.data);
    } catch {
      setError("No se pudieron cargar los certificados");
    }
  };

  return (
    <div>
      <h2>Certificados (solo lectura)</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>RUT</th>
            <th>Tipo</th>
            <th>Periodo</th>
            <th>Monto Bruto</th>
            <th>Monto Impuesto</th>
          </tr>
        </thead>
        <tbody>
          {certificados.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.cliente}</td>
              <td>{c.rut_cliente}</td>
              <td>{c.tipo}</td>
              <td>{c.periodo}</td>
              <td>{c.monto_bruto}</td>
              <td>{c.monto_impuesto}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
