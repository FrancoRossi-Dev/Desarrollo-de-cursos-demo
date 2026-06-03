import type { ObjetoCompraTipo } from '../../data/objetosCompra';

export interface TodasRow {
  tipo: ObjetoCompraTipo;
  objeto: string;
  creadoPor: string;
  creado: string;
  nroCompra?: number;
  fechaNecesidad: string;
  costoTotal: string;
  tieneProveedor: boolean;
  pendienteDe: string;
  responsable: string;
  responsableId: number;
  estado: string;
}

const TIPOS: { tipo: ObjetoCompraTipo; label: string }[] = [
  { tipo: 'curso',       label: 'Compras de curso' },
  { tipo: 'material',    label: 'Compras de materiales' },
  { tipo: 'impresion',   label: 'Impresiones' },
  { tipo: 'almuerzo',    label: 'Almuerzos' },
  { tipo: 'alojamiento', label: 'Alojamientos' },
];

function groupByResponsable(rows: TodasRow[]) {
  const map = new Map<number, { nombre: string; rows: TodasRow[] }>();
  for (const r of rows) {
    if (!map.has(r.responsableId)) {
      map.set(r.responsableId, { nombre: r.responsable, rows: [] });
    }
    map.get(r.responsableId)!.rows.push(r);
  }
  return [...map.values()];
}

function primerNombre(nombreCompleto: string): string {
  const afterComma = nombreCompleto.split(',')[1]?.trim() ?? nombreCompleto;
  return afterComma.split(' ')[0] ?? nombreCompleto;
}

const DocIcon = () => (
  <span className="section-icon todas-doc-icon">
    <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2.35477 9.06325C2.35477 8.79372 2.57835 8.57522 2.85415 8.57522H6.42113C6.69693 8.57522 6.92051 8.79372 6.92051 9.06325C6.92051 9.33278 6.69693 9.55128 6.42113 9.55128H2.85415C2.57835 9.55128 2.35477 9.33278 2.35477 9.06325Z" fill="currentColor"/>
      <path d="M2.35477 11.1548C2.35477 10.8853 2.57835 10.6668 2.85415 10.6668H8.56133C8.83712 10.6668 9.0607 10.8853 9.0607 11.1548C9.0607 11.4243 8.83712 11.6428 8.56133 11.6428H2.85415C2.57835 11.6428 2.35477 11.4243 2.35477 11.1548Z" fill="currentColor"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M9.27417 2.09155L7.1481 0.194479C7.00789 0.0693665 6.82488 0 6.63501 0H0.760957C0.340692 0 0 0.33295 0 0.743664V14.1296C0 14.5403 0.340692 14.8733 0.760957 14.8733H10.6534C11.0737 14.8733 11.4144 14.5403 11.4144 14.1296V4.49114C11.4144 4.29391 11.3342 4.10475 11.1915 3.96529L9.27417 2.09155ZM10.2729 13.7578V4.87794C10.2629 4.87948 10.2524 4.88029 10.2417 4.88029H7.13397C6.73998 4.88029 6.42058 4.56815 6.42058 4.1831V1.14602C6.42058 1.1355 6.4214 1.12532 6.42298 1.11549H1.14144V13.7578H10.2729Z" fill="currentColor"/>
    </svg>
  </span>
);

export default function TodasTransacciones({ todasRows }: { todasRows: TodasRow[] }) {

  return (
    <details className="collapsible">
      <summary className="collapsible-header">
        <span className="toggle-icon">▶</span>
        <DocIcon />
        <h2>
          Todas las transacciones{' '}
          <span className="inline-badge badge-blue">{todasRows.length}</span>
        </h2>
      </summary>

      <div className="collapsible-content">
        {TIPOS.map(({ tipo, label }) => {
          const rows = todasRows.filter((r) => r.tipo === tipo);
          if (rows.length === 0) return null;
          const groups = groupByResponsable(rows);
          return (
            <details key={tipo} className="collapsible todas-tipo-section">
              <summary className="collapsible-header">
                <span className="toggle-icon">▶</span>
                <h3>{label}</h3>
              </summary>
              <div className="collapsible-content">
                <div className="todas-header-row">
                  <span>Objeto de compra</span>
                  <span>Creado por</span>
                  <span>Creado</span>
                  <span>N° de compra</span>
                  <span>Fecha de necesidad</span>
                  <span>Costo total</span>
                  <span title="Proveedor">P</span>
                  <span>Pendiente de</span>
                  <span>Estado</span>
                </div>
                {groups.map((group) => (
                  <details key={group.nombre} className="collapsible todas-responsable-group">
                    <summary className="collapsible-header todas-responsable-summary">
                      <span className="toggle-icon">▶</span>
                      <span>
                        Responsable: <strong>{primerNombre(group.nombre)}</strong> ({group.rows.length})
                      </span>
                    </summary>
                    <div className="todas-responsable-rows">
                      {group.rows.map((row, i) => (
                        <div key={i} className="todas-data-row">
                          <span>{row.objeto}</span>
                          <span>{row.creadoPor}</span>
                          <span>{row.creado}</span>
                          <span>{row.nroCompra ?? '—'}</span>
                          <span>{row.fechaNecesidad}</span>
                          <span>{row.costoTotal}</span>
                          <span>{row.tieneProveedor ? 'Sí' : 'No'}</span>
                          <span>{row.pendienteDe}</span>
                          <span>{row.estado}</span>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </details>
          );
        })}
      </div>
    </details>
  );
}
