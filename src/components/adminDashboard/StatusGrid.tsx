import { useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra } from '../../stores/data';
import type { ObjetoCompraTipo } from '../../data/objetosCompra';

interface Props {
  initialRole?: string;
  initialFuncionarioId?: number;
}

const TIPOS: { tipo: ObjetoCompraTipo; label: string }[] = [
  { tipo: 'curso',       label: 'Cursos' },
  { tipo: 'material',    label: 'Materiales' },
  { tipo: 'impresion',   label: 'Impresiones' },
  { tipo: 'alojamiento', label: 'Alojamiento' },
  { tipo: 'almuerzo',    label: 'Almuerzo' },
];

export default function StatusGrid({ initialRole = 'managerDesarrollo', initialFuncionarioId = 1 }: Props) {
  const pgs     = useStore($procesosGestion);
  const txs     = useStore($transacciones);
  const objetos = useStore($objetosCompra);

  const isTecnico = initialRole === 'tecnicoDesarrollo';
  const activeFuncionarioId = initialFuncionarioId;

  const statusData = useMemo(() => {
    const estadoPorTx = new Map(pgs.map((p) => [p.transaccionId, p.estadoId]));
    return TIPOS.map(({ tipo, label }) => {
      const tipoObjs = objetos.filter((o) => o.tipo === tipo);
      let pendientes = 0;
      let tratamiento = 0;
      for (const o of tipoObjs) {
        const e = estadoPorTx.get(o.transaccionId);
        if (isTecnico) {
          const tx = txs.find((t) => t.id === o.transaccionId);
          if (tx?.tecnicoId === activeFuncionarioId) {
            if (e === 2) pendientes++;
            if (e === 3) tratamiento++;
          }
        } else {
          if (e === 1) pendientes++;
          if (e === 2 || e === 3) tratamiento++;
        }
      }
      return { label, pendientes, tratamiento };
    });
  }, [pgs, txs, objetos, isTecnico, activeFuncionarioId]);

  return (
    <div className="status-grid">
      {statusData.map((item) => (
        <div key={item.label} className="status-item">
          <h3>{item.label}</h3>
          {item.pendientes > 0 && (
            <p className="status-row">
              <span className="badge badge-orange">{item.pendientes}</span>
              pendientes
            </p>
          )}
          {item.tratamiento > 0 && (
            <p className="status-row">
              <span className="badge badge-blue">{item.tratamiento}</span>
              en tratamiento
            </p>
          )}
          {item.pendientes === 0 && item.tratamiento === 0 && (
            <p className="status-row status-empty">—</p>
          )}
        </div>
      ))}

      <style>{`
        .status-grid {
          display: flex;
          gap: var(--gap-l);
          justify-content: space-around;
          align-items: flex-start;
          flex-wrap: wrap;
        }
        .status-item h3 {
          font-family: var(--font-heading);
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-base);
          color: var(--color-surface-identity);
          margin: 0 0 var(--gap-s);
        }
        .status-row {
          display: flex;
          align-items: center;
          gap: var(--gap-xs);
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0 0 var(--gap-xs);
        }
        .status-empty {
          opacity: 0.4;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: var(--font-weight-bold);
          color: white;
          border-radius: 2rem;
          min-width: 1.75rem;
          height: 1.75rem;
          padding: 0 var(--gap-xs);
          font-size: var(--font-size-sm);
          flex-shrink: 0;
        }
        .badge-orange { background-color: var(--accent-color-cta); }
        .badge-blue   { background-color: var(--primary-color-500); }
      `}</style>
    </div>
  );
}
