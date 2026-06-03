import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra, cancelTransaccion } from '../../stores/data';
import type { FuncionarioUTE } from '../../data/funcionarios';

interface Props {
  txId: number;
  onClose: () => void;
  onEdit: (txId: number, tipo: string) => void;
  funcionarios: FuncionarioUTE[];
}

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

const TIPO_LABELS: Record<string, string> = {
  curso: 'Compra de curso',
  material: 'Compra de materiales',
  impresion: 'Impresión de materiales',
  almuerzo: 'Almuerzo',
  alojamiento: 'Hoja de servicio',
};

export default function SolicitudDetailModal({ txId, onClose, onEdit, funcionarios }: Props) {
  const pgs = useStore($procesosGestion);
  const txs = useStore($transacciones);
  const objetos = useStore($objetosCompra);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const tx = txs.find((t) => t.id === txId);
  const proceso = pgs.find((p) => p.transaccionId === txId);
  const obj = objetos.find((o) => o.transaccionId === txId);

  if (!tx || !obj) return null;

  const estadoId = proceso?.estadoId ?? 0;
  const estadoColor = ESTADO_COLORS[estadoId] ?? '#6B7280';
  const tecnico = funcionarios.find((f) => f.id === tx.tecnicoId);
  const tecnicoNombre = tecnico ? tecnico.nombreCompleto : 'Sin asignar';
  const tipoLabel = TIPO_LABELS[obj.tipo] ?? obj.tipo;
  const titleText = proceso?.nroCompra
    ? `${obj.nombre} — Nº${proceso.nroCompra}`
    : obj.nombre;

  return (
    <div className="sdm-backdrop" onClick={onClose}>
      <div className="sdm-card" onClick={(e) => e.stopPropagation()}>
        <div className="sdm-header">
          <div>
            <p className="sdm-tipo">{tipoLabel}</p>
            <h2 className="sdm-title">{titleText}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <dl className="modal-details">
          <div className="modal-detail-row">
            <dt>Estado:</dt>
            <dd>
              <span
                className="sdm-estado"
                style={{ color: estadoColor, background: estadoColor + '18' }}
              >
                {ESTADO_LABELS[estadoId] ?? '—'}
              </span>
            </dd>
          </div>
          <div className="modal-detail-row">
            <dt>Técnico asignado:</dt>
            <dd>{tecnicoNombre}</dd>
          </div>
          <div className="modal-detail-row">
            <dt>Fecha de ingreso:</dt>
            <dd>{tx.fechaIngreso}</dd>
          </div>
          <div className="modal-detail-row">
            <dt>Fecha de necesidad:</dt>
            <dd>{tx.fechaNecesidad}</dd>
          </div>
          {proceso?.estrategiaLiberacion && (
            <div className="modal-detail-row">
              <dt>Estrategia de liberación:</dt>
              <dd>{proceso.estrategiaLiberacion}</dd>
            </div>
          )}
          {proceso?.observacionesGestion && (
            <div className="modal-detail-row">
              <dt>Observaciones:</dt>
              <dd>{proceso.observacionesGestion}</dd>
            </div>
          )}
          {tx.datosAdjuntos && tx.datosAdjuntos.length > 0 && (
            <div className="modal-detail-row">
              <dt>Datos adjuntos:</dt>
              <dd>{tx.datosAdjuntos.join(', ')}</dd>
            </div>
          )}
          {tx.observaciones && (
            <div className="modal-detail-row">
              <dt>Observaciones:</dt>
              <dd>{tx.observaciones}</dd>
            </div>
          )}
        </dl>

        <div className="sdm-footer">
          {estadoId === 1 ? (
            confirmingCancel ? (
              <div className="sdm-cancel-confirm">
                <span className="sdm-cancel-question">¿Cancelar esta solicitud?</span>
                <button
                  className="sdm-cancel-yes"
                  onClick={() => { cancelTransaccion(txId); onClose(); }}
                >
                  Sí, cancelar
                </button>
                <button
                  className="sdm-cancel-no"
                  onClick={() => setConfirmingCancel(false)}
                >
                  No
                </button>
              </div>
            ) : (
              <div className="sdm-actions-left">
                <button
                  className="sdm-edit-link"
                  onClick={() => onEdit(txId, obj.tipo)}
                >
                  ✏ Editar
                </button>
                <button
                  className="sdm-delete-link"
                  onClick={() => setConfirmingCancel(true)}
                >
                  ✕ Cancelar solicitud
                </button>
              </div>
            )
          ) : (
            <span />
          )}
          <button className="modal-btn-cancel" onClick={onClose}>Cerrar</button>
        </div>
      </div>

      <style>{`
        .sdm-backdrop {
          position: fixed;
          inset: 0;
          background-color: var(--color-surface-overlay);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(2px);
        }

        .sdm-card {
          background: var(--color-white);
          border-radius: 12px;
          padding: var(--gap-section);
          width: 100%;
          max-width: 480px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
          display: flex;
          flex-direction: column;
          gap: var(--gap-m);
        }

        .sdm-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--gap-m);
        }

        .sdm-tipo {
          font-size: var(--font-size-sm);
          color: var(--color-surface-identity);
          font-weight: var(--font-weight-semibold);
          font-family: var(--font-heading);
          margin: 0 0 2px;
        }

        .sdm-title {
          font-family: var(--font-heading);
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-xl);
          color: var(--color-text);
          margin: 0;
          line-height: var(--line-height-snug);
        }

        .sdm-estado {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 2rem;
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          white-space: nowrap;
        }

        .sdm-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--gap-m);
          padding-top: var(--gap-xs);
        }

        .sdm-actions-left {
          display: flex;
          gap: var(--gap-m);
          align-items: center;
        }

        .sdm-edit-link {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          color: var(--color-action-default);
          font-weight: var(--font-weight-semibold);
        }

        .sdm-edit-link:hover { text-decoration: underline; }

        .sdm-delete-link {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          color: var(--color-danger, #D82323);
          font-weight: var(--font-weight-semibold);
        }

        .sdm-delete-link:hover { text-decoration: underline; }

        .sdm-cancel-confirm {
          display: flex;
          align-items: center;
          gap: var(--gap-s);
          flex-wrap: wrap;
        }

        .sdm-cancel-question {
          font-size: var(--font-size-sm);
          color: var(--color-text);
          font-weight: var(--font-weight-semibold);
        }

        .sdm-cancel-yes {
          padding: 4px 12px;
          border-radius: 6px;
          border: 1.5px solid var(--color-danger, #D82323);
          color: var(--color-danger, #D82323);
          background: white;
          font-family: var(--font-body);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
        }

        .sdm-cancel-yes:hover { background: #fef2f2; }

        .sdm-cancel-no {
          padding: 4px 12px;
          border-radius: 6px;
          border: 1.5px solid var(--grey-color-300);
          color: var(--color-text-secondary);
          background: white;
          font-family: var(--font-body);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
        }

        .modal-close {
          background: none;
          border: none;
          cursor: pointer;
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          padding: 0;
          line-height: 1;
          flex-shrink: 0;
          transition: color 150ms ease;
        }

        .modal-close:hover { color: var(--color-text); }

        .modal-details {
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--gap-xs);
          border-top: 1.5px solid var(--grey-color-200);
          border-bottom: 1.5px solid var(--grey-color-200);
          padding: var(--gap-s) 0;
        }

        .modal-detail-row {
          display: grid;
          grid-template-columns: 11rem 1fr;
          gap: var(--gap-s);
          font-size: var(--font-size-sm);
        }

        .modal-detail-row dt {
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-semibold);
        }

        .modal-detail-row dd { margin: 0; color: var(--color-text); }

        .modal-btn-cancel {
          padding: var(--gap-xs) var(--gap-l);
          border-radius: 7px;
          border: 2px solid var(--color-action-default);
          color: var(--color-action-default);
          background: white;
          font-family: var(--font-body);
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: background-color 150ms ease;
        }

        .modal-btn-cancel:hover { background-color: var(--color-action-subtle); }
      `}</style>
    </div>
  );
}
