import { useState, useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra } from '../../stores/data';
import type { FuncionarioUTE } from '../../data/funcionarios';
import type { ObjetoCompraTipo } from '../../data/objetosCompra';
import SolicitudDetailModal from './SolicitudDetailModal';

const DEMO_AREA_ID = 1; // Técnica — Bentancor's primary area

interface AreaRow {
  txId: number;
  tipo: ObjetoCompraTipo;
  solicitante: string;
  objeto: string;
  ingreso: string;
  tecnico: string;
  estadoId: number;
}

const TIPO_LABELS: Record<ObjetoCompraTipo, string> = {
  curso: 'Curso',
  material: 'Material',
  impresion: 'Impresión',
  almuerzo: 'Almuerzo',
  alojamiento: 'Alojamiento',
};

const TIPO_ORDER: ObjetoCompraTipo[] = ['curso', 'material', 'impresion', 'almuerzo', 'alojamiento'];

const ESTADO_LABELS: Record<number, string> = {
  1: 'Pendiente asignación',
  2: 'En tratamiento',
  3: 'Aprobado',
  4: 'Rechazado',
};

const ESTADO_COLORS: Record<number, string> = {
  1: '#D97706',
  2: '#1B6CA8',
  3: '#059669',
  4: '#DC2626',
};

function formatTecnico(nombreCompleto: string): string {
  const [apellido, nombre] = nombreCompleto.split(',');
  return `${nombre?.trim().split(' ')[0] ?? ''} ${apellido?.trim().charAt(0) ?? ''}.`;
}

interface Props {
  funcionarios: FuncionarioUTE[];
}

export default function SolicitudesAreaPanel({ funcionarios }: Props) {
  const pgs = useStore($procesosGestion);
  const txs = useStore($transacciones);
  const objetos = useStore($objetosCompra);

  const funcById = useMemo(() => new Map(funcionarios.map((f) => [f.id, f])), [funcionarios]);

  const [selectedTxId, setSelectedTxId] = useState<number | null>(null);

  const areaTxIds = new Set(
    txs.filter((t) => t.areaId === DEMO_AREA_ID).map((t) => t.id),
  );
  const estadoPorTx = new Map(pgs.map((p) => [p.transaccionId, p.estadoId]));

  const rows: AreaRow[] = objetos
    .filter((o) => areaTxIds.has(o.transaccionId))
    .map((o) => {
      const tx = txs.find((t) => t.id === o.transaccionId)!;
      const estadoId = estadoPorTx.get(o.transaccionId) ?? 0;
      const solicitante = funcById.get(tx.solicitanteId);
      const tec = funcById.get(tx.tecnicoId);
      return {
        txId: o.transaccionId,
        tipo: o.tipo,
        solicitante: solicitante
          ? solicitante.nombreCompleto.split(',')[0]?.trim() ?? solicitante.nombreCompleto
          : '—',
        objeto: o.nombre,
        ingreso: tx.fechaIngreso,
        tecnico: estadoId >= 2 && tec ? formatTecnico(tec.nombreCompleto) : '—',
        estadoId,
      };
    });

  const groupByTipo = (list: AreaRow[]) => {
    const map = new Map<ObjetoCompraTipo, AreaRow[]>();
    for (const r of list) {
      if (!map.has(r.tipo)) map.set(r.tipo, []);
      map.get(r.tipo)!.push(r);
    }
    return map;
  };

  const grouped = groupByTipo(rows);

  return (
    <div className="sap-root">
      <div className="bento-title-row">
        <h2>Solicitudes de mi área</h2>
      </div>

      {rows.length === 0 && (
        <p className="empty-state">No hay solicitudes registradas en tu área.</p>
      )}

      {TIPO_ORDER.filter((t) => grouped.has(t)).map((tipo) => {
        const tipoRows = grouped.get(tipo)!;
        return (
          <details key={tipo} className="collapsible" open>
            <summary className="collapsible-header">
              <span className="toggle-icon">▶</span>
              <h2>
                {TIPO_LABELS[tipo]}s
                <span className="inline-badge badge-blue" style={{ marginLeft: '0.4rem' }}>
                  {tipoRows.length}
                </span>
              </h2>
            </summary>
            <div className="collapsible-content">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Solicitante</th>
                    <th>Objeto de compra</th>
                    <th>Fecha de ingreso</th>
                    <th>Técnico asignado</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {tipoRows.map((r) => {
                    const color = ESTADO_COLORS[r.estadoId] ?? '#6B7280';
                    return (
                      <tr
                        key={`${r.txId}-${r.objeto}`}
                        className="sap-row-clickable"
                        onClick={() => setSelectedTxId(r.txId)}
                      >
                        <td><span className="sap-tipo-badge">{TIPO_LABELS[r.tipo]}</span></td>
                        <td>{r.solicitante}</td>
                        <td>{r.objeto}</td>
                        <td>{r.ingreso}</td>
                        <td>{r.tecnico}</td>
                        <td>
                          <span
                            className="sap-estado-badge"
                            style={{ color, background: color + '18' }}
                          >
                            {ESTADO_LABELS[r.estadoId] ?? '—'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>
        );
      })}

      {selectedTxId !== null && (
        <SolicitudDetailModal
          txId={selectedTxId}
          onClose={() => setSelectedTxId(null)}
          onEdit={() => {}}
          funcionarios={funcionarios}
        />
      )}

      <style>{`
        .sap-root {
          display: flex;
          flex-direction: column;
          gap: var(--gap-m);
        }

        .sap-tipo-badge {
          display: inline-block;
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-semibold);
        }

        .sap-estado-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 2rem;
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          white-space: nowrap;
        }

        .sap-row-clickable {
          cursor: pointer;
        }

        .sap-row-clickable:hover td {
          background-color: var(--primary-color-200) !important;
        }
      `}</style>
    </div>
  );
}
