import { useEffect, useState } from "react";
import api from "../../api/api";

export default function CertificadosAdmin() {
  const [certificados, setCertificados] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: "25px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
      width: "100%",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
    },
    th: {
      padding: "12px",
      background: "rgba(255,255,255,0.12)",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    },
  };

  useEffect(() => {
    api.get("certificados/").then((res) => {
      setCertificados(res.data);
      setFiltered(res.data);
    });
  }, []);

  return (
    <div style={styles.card}>
      <h2>Certificados (solo lectura)</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Cliente</th>
            <th style={styles.th}>RUT</th>
            <th style={styles.th}>Tipo</th>
            <th style={styles.th}>Periodo</th>
            <th style={styles.th}>Monto Bruto</th>
            <th style={styles.th}>Monto Impuesto</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((c) => (
            <tr key={c.id}>
              <td style={styles.td}>{c.id}</td>
              <td style={styles.td}>{c.cliente}</td>
              <td style={styles.td}>{c.rut_cliente}</td>
              <td style={styles.td}>{c.tipo}</td>
              <td style={styles.td}>{c.periodo}</td>
              <td style={styles.td}>{c.monto_bruto}</td>
              <td style={styles.td}>{c.monto_impuesto}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
