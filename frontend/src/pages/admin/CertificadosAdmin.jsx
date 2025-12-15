import { useEffect, useState } from "react";
import api from "../../api/api";

export default function CertificadosAdmin() {
  const [certificados, setCertificados] = useState([]);

  const styles = {
    card: {
      background: "rgba(255,255,255,0.07)",
      borderRadius: "16px",
      border: "1px solid rgba(112, 240, 195, 0.25)",
      backdropFilter: "blur(12px)",
      padding: "24px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      color: "white",
      width: "100%",
    },
    title: {
      fontSize: "22px",
      fontWeight: 600,
      color: "#45f7b0",
      marginBottom: "16px",
    },
    tableWrapper: {
      overflowX: "auto",
      borderRadius: "12px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "900px",
    },
    th: {
      padding: "12px",
      background: "rgba(255,255,255,0.15)",
      textAlign: "left",
      fontSize: "14px",
      fontWeight: 600,
      position: "sticky",
      top: 0,
      zIndex: 1,
    },
    td: {
      padding: "12px",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      fontSize: "14px",
      verticalAlign: "middle",
    },
    numeric: {
      textAlign: "right",
      fontVariantNumeric: "tabular-nums",
    },
    empty: {
      textAlign: "center",
      padding: "20px",
      opacity: 0.7,
    },
    badge: {
      padding: "4px 10px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: 600,
      background: "rgba(69,247,176,0.15)",
      color: "#45f7b0",
      display: "inline-block",
    },
  };

  useEffect(() => {
    api.get("certificados/").then((res) => {
      setCertificados(res.data);
    });
  }, []);

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Certificados (solo lectura)</h2>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Cliente</th>
              <th style={styles.th}>RUT</th>
              <th style={styles.th}>Tipo</th>
              <th style={styles.th}>Periodo</th>
              <th style={{ ...styles.th, textAlign: "right" }}>
                Monto Bruto
              </th>
              <th style={{ ...styles.th, textAlign: "right" }}>
                Monto Impuesto
              </th>
            </tr>
          </thead>

          <tbody>
            {certificados.length > 0 ? (
              certificados.map((c) => (
                <tr key={c.id}>
                  <td style={styles.td}>{c.id}</td>
                  <td style={styles.td}>{c.cliente}</td>
                  <td style={styles.td}>{c.rut_cliente}</td>
                  <td style={styles.td}>
                    <span style={styles.badge}>{c.tipo}</span>
                  </td>
                  <td style={styles.td}>{c.periodo}</td>
                  <td style={{ ...styles.td, ...styles.numeric }}>
                    ${Number(c.monto_bruto).toLocaleString("es-CL")}
                  </td>
                  <td style={{ ...styles.td, ...styles.numeric }}>
                    ${Number(c.monto_impuesto).toLocaleString("es-CL")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={styles.empty}>
                  No hay certificados registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
