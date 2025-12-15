import { useEffect, useState } from "react";
import api from "../../api/api";
import ArchivosCertificado from "./ArchivosCertificado";

export default function CertificadosEmpleado({ reload }) {
  const [certificados, setCertificados] = useState([]);
  const [error, setError] = useState("");

  const cargarCertificados = async () => {
    try {
      const res = await api.get("certificados/");
      setCertificados(res.data);
    } catch {
      setError("No se pudieron cargar tus certificados");
    }
  };

  useEffect(() => {
    cargarCertificados();
  }, [reload]);

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.07)",
        borderRadius: 18,
        border: "1px solid rgba(112,240,195,0.25)",
        backdropFilter: "blur(12px)",
        padding: 24,
        marginTop: 30,
      }}
    >
      <h2 style={{ color: "#B6FFE2", marginBottom: 20 }}>
        Mis certificados
      </h2>

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "rgba(255,255,255,0.05)",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.12)" }}>
              {[
                "ID",
                "Cliente",
                "RUT",
                "Tipo",
                "Periodo",
                "Monto Bruto",
                "Monto Impuesto",
                "Archivos",
                "Acciones",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: 12,
                    textAlign: "left",
                    fontWeight: 600,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {certificados.length > 0 ? (
              certificados.map((c) => (
                <tr
                  key={c.id}
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <td style={{ padding: 10 }}>{c.id}</td>
                  <td style={{ padding: 10 }}>{c.cliente}</td>
                  <td style={{ padding: 10 }}>{c.rut_cliente}</td>
                  <td style={{ padding: 10 }}>{c.tipo}</td>
                  <td style={{ padding: 10 }}>{c.periodo}</td>
                  <td style={{ padding: 10 }}>{c.monto_bruto}</td>
                  <td style={{ padding: 10 }}>{c.monto_impuesto}</td>

                  <td style={{ padding: 10 }}>
                    <ArchivosCertificado
                      certificado={c}
                      onUpload={cargarCertificados}
                    />
                  </td>

                  <td style={{ padding: 10 }}>
                    <button
                      style={{
                        background: "#ff5f5f",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: 8,
                        color: "white",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        confirm("¿Eliminar certificado?") &&
                        api
                          .delete(`certificados/eliminar/${c.id}/`)
                          .then(cargarCertificados)
                      }
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ padding: 20, textAlign: "center" }}>
                  No tienes certificados registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
