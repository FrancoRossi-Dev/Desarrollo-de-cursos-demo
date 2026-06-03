import { useState, useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra } from '../../stores/data';
import type { FuncionarioUTE } from '../../data/funcionarios';
import type { AreaFormacion } from '../../data/areasFormacion';
import type { Empresa } from '../../data/empresas';
import type { ObjetoCompraTipo } from '../../data/objetosCompra';
import SolicitudDetailModal from './SolicitudDetailModal';
import NuevaSolicitudFlow from './NuevaSolicitudFlow';

const DEMO_USER_ID = 9;

interface SolicitudRow {
  txId: number;
  tipo: ObjetoCompraTipo;
  objeto: string;
  area: string;
  ingreso: string;
  necesidad: string;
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
  5: 'Cancelado',
};

const ESTADO_COLORS: Record<number, string> = {
  1: '#D97706',
  2: '#1B6CA8',
  3: '#059669',
  4: '#DC2626',
  5: '#6B7280',
};

function formatTecnico(nombreCompleto: string): string {
  const [apellido, nombre] = nombreCompleto.split(',');
  return `${nombre?.trim().split(' ')[0] ?? ''} ${apellido?.trim().charAt(0) ?? ''}.`;
}

interface Props {
  funcionarios: FuncionarioUTE[];
  areas: AreaFormacion[];
  empresas: Empresa[];
}

export default function MisSolicitudesPanel({ funcionarios, areas, empresas }: Props) {
  const pgs = useStore($procesosGestion);
  const txs = useStore($transacciones);
  const objetos = useStore($objetosCompra);

  const funcById = useMemo(() => new Map(funcionarios.map((f) => [f.id, f])), [funcionarios]);
  const areaById = useMemo(() => new Map(areas.map((a) => [a.id, a])), [areas]);

  const [selectedTxId, setSelectedTxId] = useState<number | null>(null);
  const [editState, setEditState] = useState<{ txId: number; tipo: ObjetoCompraTipo } | null>(null);
  const [ctaTipo, setCtaTipo] = useState<ObjetoCompraTipo | null>(null);
  const [ctaToast, setCtaToast] = useState<string | null>(null);

  function showCtaToast(label: string) {
    setCtaToast(label);
    setTimeout(() => setCtaToast(null), 3500);
  }

  const myTxIds = new Set(
    txs.filter((t) => t.solicitanteId === DEMO_USER_ID).map((t) => t.id),
  );
  const estadoPorTx = new Map(pgs.map((p) => [p.transaccionId, p.estadoId]));

  const rows: SolicitudRow[] = objetos
    .filter((o) => myTxIds.has(o.transaccionId))
    .map((o) => {
      const tx = txs.find((t) => t.id === o.transaccionId)!;
      const estadoId = estadoPorTx.get(o.transaccionId) ?? 0;
      const tec = funcById.get(tx.tecnicoId);
      return {
        txId: o.transaccionId,
        tipo: o.tipo,
        objeto: o.nombre,
        area: areaById.get(tx.areaId)?.nombre ?? '—',
        ingreso: tx.fechaIngreso,
        necesidad: tx.fechaNecesidad,
        tecnico: estadoId >= 2 && tec ? formatTecnico(tec.nombreCompleto) : '—',
        estadoId,
      };
    });

  const activas = rows.filter((r) => r.estadoId <= 2);
  const finalizadas = rows.filter((r) => r.estadoId === 3 || r.estadoId === 4);
  const canceladas = rows.filter((r) => r.estadoId === 5);

  const groupByTipo = (list: SolicitudRow[]) => {
    const map = new Map<ObjetoCompraTipo, SolicitudRow[]>();
    for (const r of list) {
      if (!map.has(r.tipo)) map.set(r.tipo, []);
      map.get(r.tipo)!.push(r);
    }
    return map;
  };

  const activasGroup = groupByTipo(activas);
  const finalizadasGroup = groupByTipo(finalizadas);
  const canceladasGroup = groupByTipo(canceladas);

  function handleEdit(txId: number, tipo: string) {
    setSelectedTxId(null);
    setEditState({ txId, tipo: tipo as ObjetoCompraTipo });
  }

  return (
    <div className="msp-root">
      <div className="bento-title-row">
        <h2>Mis solicitudes activas</h2>
      </div>

      {activas.length === 0 && (
        <div className="msp-empty">
          <p className="msp-empty-msg">No tenés solicitudes activas en este momento.</p>
          <p className="msp-empty-sub">Creá una nueva solicitud de compra para comenzar:</p>
          <div className="msp-empty-tipos">
            {(['curso', 'material', 'almuerzo', 'alojamiento', 'impresion'] as ObjetoCompraTipo[]).map((t) => (
              <button key={t} className="btn btn-prim destacado" onClick={() => setCtaTipo(t)}>
                {TIPO_LABELS[t]}s
              </button>
            ))}
          </div>
        </div>
      )}

      {TIPO_ORDER.filter((t) => activasGroup.has(t)).map((tipo) => (
        <TipoSection
          key={tipo}
          tipo={tipo}
          rows={activasGroup.get(tipo)!}
          onRowClick={setSelectedTxId}
          defaultOpen
        />
      ))}

      {finalizadas.length > 0 && (
        <details className="collapsible">
          <summary className="collapsible-header">
            <span className="toggle-icon">▶</span>
            <h2>
              Finalizadas
              <span className="inline-badge" style={{ background: '#6B7280', marginLeft: '0.4rem' }}>
                {finalizadas.length}
              </span>
            </h2>
          </summary>
          <div className="collapsible-content">
            {TIPO_ORDER.filter((t) => finalizadasGroup.has(t)).map((tipo) => (
              <TipoSection
                key={tipo}
                tipo={tipo}
                rows={finalizadasGroup.get(tipo)!}
                onRowClick={setSelectedTxId}
                defaultOpen={false}
              />
            ))}
          </div>
        </details>
      )}

      {canceladas.length > 0 && (
        <details className="collapsible">
          <summary className="collapsible-header">
            <span className="toggle-icon">▶</span>
            <h2>
              Canceladas
              <span className="inline-badge" style={{ background: '#6B7280', marginLeft: '0.4rem' }}>
                {canceladas.length}
              </span>
            </h2>
          </summary>
          <div className="collapsible-content">
            {TIPO_ORDER.filter((t) => canceladasGroup.has(t)).map((tipo) => (
              <TipoSection
                key={tipo}
                tipo={tipo}
                rows={canceladasGroup.get(tipo)!}
                onRowClick={setSelectedTxId}
                defaultOpen={false}
              />
            ))}
          </div>
        </details>
      )}

      {selectedTxId !== null && (
        <SolicitudDetailModal
          txId={selectedTxId}
          onClose={() => setSelectedTxId(null)}
          onEdit={handleEdit}
          funcionarios={funcionarios}
        />
      )}

      {editState !== null && (
        <NuevaSolicitudFlow
          tipo={editState.tipo}
          onClose={() => setEditState(null)}
          areas={areas}
          empresas={empresas}
          editTxId={editState.txId}
        />
      )}

      {ctaTipo !== null && (
        <NuevaSolicitudFlow
          tipo={ctaTipo}
          onClose={() => setCtaTipo(null)}
          onSuccess={showCtaToast}
          areas={areas}
          empresas={empresas}
        />
      )}

      {ctaToast && (
        <div className="submit-toast">
          <span className="submit-toast-check">✓</span>
          {ctaToast} enviada correctamente
        </div>
      )}

      <style>{`
        .msp-root {
          display: flex;
          flex-direction: column;
          gap: var(--gap-m);
        }

        .msp-tipo-badge {
          display: inline-block;
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-semibold);
        }

        .msp-estado-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 2rem;
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          white-space: nowrap;
        }

        .msp-row-clickable {
          cursor: pointer;
        }

        .msp-row-clickable:hover td {
          background-color: var(--primary-color-200) !important;
        }

        .msp-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--gap-s);
          padding: var(--gap-l) 0;
          text-align: center;
        }

        .msp-empty-msg {
          font-size: var(--font-size-m);
          color: var(--color-text-secondary);
        }

        .msp-empty-sub {
          font-size: var(--font-size-s);
          color: var(--color-text-disabled);
        }

        .msp-empty-tipos {
          display: flex;
          flex-wrap: wrap;
          gap: var(--gap-s);
          justify-content: center;
          margin-top: var(--gap-xs);
        }
      `}</style>
    </div>
  );
}

function TipoSection({
  tipo,
  rows,
  onRowClick,
  defaultOpen,
}: {
  tipo: ObjetoCompraTipo;
  rows: SolicitudRow[];
  onRowClick: (txId: number) => void;
  defaultOpen: boolean;
}) {
  return (
    <details className="collapsible" open={defaultOpen || undefined}>
      <summary className="collapsible-header">
        <span className="toggle-icon">▶</span>
        <h2>
          {TIPO_LABELS[tipo]}s
          <span className="inline-badge badge-blue" style={{ marginLeft: '0.4rem' }}>
            {rows.length}
          </span>
        </h2>
      </summary>
      <div className="collapsible-content">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Objeto de compra</th>
              <th>Área</th>
              <th>Fecha de ingreso</th>
              <th>Fecha de necesidad</th>
              <th>Técnico asignado</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const color = ESTADO_COLORS[r.estadoId] ?? '#6B7280';
              return (
                <tr
                  key={`${r.txId}-${r.objeto}`}
                  className="msp-row-clickable"
                  onClick={() => onRowClick(r.txId)}
                >
                  <td><span className="msp-tipo-badge">{TIPO_LABELS[r.tipo]}</span></td>
                  <td>{r.objeto}</td>
                  <td>{r.area}</td>
                  <td>{r.ingreso}</td>
                  <td>{r.necesidad}</td>
                  <td>{r.tecnico}</td>
                  <td>
                    <span
                      className="msp-estado-badge"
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
}
