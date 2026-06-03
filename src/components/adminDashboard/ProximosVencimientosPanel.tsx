import type { UrgenciaNivel } from '../../data/vencimientos';

export interface VencimientoRow {
  id: number;
  nombreServicio: string;
  nroCompra: number;
  area: string;
  tecnico: string;
  tecnicoId: number;
  fechaVencimiento: string;
  urgencia: UrgenciaNivel;
}

interface Props {
  rows: VencimientoRow[];
}

const URGENCIA_ROW_STYLE: Record<UrgenciaNivel, React.CSSProperties> = {
  inminente: { backgroundColor: '#FEE2E2', borderLeft: '4px solid #EF4444' },
  proximo:   { backgroundColor: '#FEF3C7', borderLeft: '4px solid #F59E0B' },
  lejano:    { backgroundColor: '#D1FAE5', borderLeft: '4px solid #10B981' },
};

const BADGE_STYLE: Record<UrgenciaNivel, React.CSSProperties> = {
  inminente: { backgroundColor: '#EF4444' },
  proximo:   { backgroundColor: '#F59E0B' },
  lejano:    { backgroundColor: '#10B981' },
};

function parseFecha(str: string): number {
  const [d, m, y] = str.split('/').map(Number);
  return new Date(y, m - 1, d).getTime();
}

export default function ProximosVencimientosPanel({ rows }: Props) {
  const inminentes = rows.filter((r) => r.urgencia === 'inminente').length;
  const proximos   = rows.filter((r) => r.urgencia === 'proximo').length;
  const lejanos    = rows.filter((r) => r.urgencia === 'lejano').length;

  const sorted = [...rows].sort(
    (a, b) => parseFecha(b.fechaVencimiento) - parseFecha(a.fechaVencimiento),
  );

  return (
    <details className="collapsible">
      <summary className="collapsible-header">
        <span className="toggle-icon">▶</span>
        <span className="section-emoji">ℹ️</span>
        <h2>
          Próximos vencimientos
          {inminentes > 0 && (
            <span className="inline-badge" style={BADGE_STYLE.inminente}>{inminentes}</span>
          )}
          {proximos > 0 && (
            <span className="inline-badge" style={BADGE_STYLE.proximo}>{proximos}</span>
          )}
          {lejanos > 0 && (
            <span className="inline-badge" style={BADGE_STYLE.lejano}>{lejanos}</span>
          )}
        </h2>
      </summary>

      <div className="collapsible-content">
        {sorted.length === 0 ? (
          <p className="empty-state">Sin vencimientos próximos registrados.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nombre de servicio</th>
                <th>Nro de compra</th>
                <th>Área solicitante</th>
                <th>Técnico responsable</th>
                <th>Fecha vencimiento</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <tr key={row.id} style={URGENCIA_ROW_STYLE[row.urgencia]}>
                  <td style={{ whiteSpace: 'normal' }}>{row.nombreServicio}</td>
                  <td>{row.nroCompra.toLocaleString('es-UY')}</td>
                  <td>{row.area}</td>
                  <td>{row.tecnico}</td>
                  <td>{row.fechaVencimiento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </details>
  );
}
