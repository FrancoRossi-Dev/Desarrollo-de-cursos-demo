import { useState, useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra, $recentTxIds } from '../../stores/data';
import type { FuncionarioUTE } from '../../data/funcionarios';
import type { AreaFormacion } from '../../data/areasFormacion';
import type { CursoObj, MaterialObj, AlmuerzoObj } from '../../data/objetosCompra';

interface TecnicoOption {
  id: number;
  nombre: string;
}

interface Props {
  tecnicos: TecnicoOption[];
  funcionarios: FuncionarioUTE[];
  areas: AreaFormacion[];
}

interface CursoRow {
  id: number; // transaccionId
  objeto: string;
  solicitado: string;
  area: string;
  ingreso: string;
  costo: string;
  necesidad: string;
  proveedor: boolean;
}

interface AlmuerzoRow {
  id: number; // transaccionId
  objeto: string;
  solicitado: string;
  area: string;
  ingreso: string;
  participantes: number;
  lugar: string;
  necesidad: string;
}

type ModalItem =
  | { type: 'curso' | 'material'; row: CursoRow }
  | { type: 'almuerzo'; row: AlmuerzoRow };

export default function PendienteAsignacion({ tecnicos, funcionarios, areas }: Props) {
  const pgs = useStore($procesosGestion);
  const txs = useStore($transacciones);
  const objetos = useStore($objetosCompra);
  const recentIds = new Set(useStore($recentTxIds));

  const funcById = useMemo(() => new Map(funcionarios.map((f) => [f.id, f])), [funcionarios]);
  const areaById = useMemo(() => new Map(areas.map((a) => [a.id, a])), [areas]);

  const [modal, setModal] = useState<ModalItem | null>(null);
  const [tecnicoId, setTecnicoId] = useState<number>(tecnicos[0]?.id ?? 0);

  const pendingTxIds = new Set(
    pgs.filter((p) => p.estadoId === 1).map((p) => p.transaccionId),
  );

  const cursos: CursoRow[] = (objetos.filter(
    (o): o is CursoObj => o.tipo === 'curso' && pendingTxIds.has(o.transaccionId),
  ) as CursoObj[]).map((o) => {
    const tx = txs.find((t) => t.id === o.transaccionId)!;
    return {
      id: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      necesidad: tx.fechaNecesidad,
      proveedor: o.empresaId !== undefined,
    };
  });

  const materiales: CursoRow[] = (objetos.filter(
    (o): o is MaterialObj => o.tipo === 'material' && pendingTxIds.has(o.transaccionId),
  ) as MaterialObj[]).map((o) => {
    const tx = txs.find((t) => t.id === o.transaccionId)!;
    return {
      id: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      necesidad: tx.fechaNecesidad,
      proveedor: o.empresaId !== undefined,
    };
  });

  const almuerzos: AlmuerzoRow[] = (objetos.filter(
    (o): o is AlmuerzoObj => o.tipo === 'almuerzo' && pendingTxIds.has(o.transaccionId),
  ) as AlmuerzoObj[]).map((o) => {
    const tx = txs.find((t) => t.id === o.transaccionId)!;
    return {
      id: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      participantes: o.participanteIds?.length ?? 0,
      lugar: o.lugar,
      necesidad: tx.fechaNecesidad,
    };
  });

  function openModal(item: ModalItem) {
    setTecnicoId(tecnicos[0]?.id ?? 0);
    setModal(item);
  }

  function confirm() {
    if (!modal) return;
    const txId = modal.row.id;

    $procesosGestion.set(
      $procesosGestion.get().map((pg) =>
        pg.transaccionId === txId ? { ...pg, estadoId: 2 } : pg,
      ),
    );
    $transacciones.set(
      $transacciones.get().map((tx) =>
        tx.id === txId ? { ...tx, tecnicoId } : tx,
      ),
    );
    $recentTxIds.set($recentTxIds.get().filter((id) => id !== txId));
    setModal(null);
  }

  const typeLabel =
    modal?.type === 'curso' ? 'Curso'
    : modal?.type === 'material' ? 'Material'
    : 'Almuerzo';

  return (
    <>
      <div className='bento-title-row'>
        <img src='/src/assets/icons/exclamation.svg' alt='Exclamation icon' />
        <h2>Pendiente asignación:</h2>
      </div>

      {cursos.length > 0 && (
        <div className='pending-group'>
          <h3>Cursos:</h3>
          <table className='admin-table'>
            <thead>
              <tr>
                <th>Objeto de compra:</th>
                <th>Solicitado por:</th>
                <th>Área solicitante:</th>
                <th>Fecha de ingreso:</th>
                <th>Costo total:</th>
                <th>Fecha de necesidad:</th>
                <th>P</th>
                <th>Asignar técnico</th>
              </tr>
            </thead>
            <tbody>
              {cursos.map((row) => (
                <tr key={row.id}>
                  <td>
                    {row.objeto}
                    {recentIds.has(row.id) && (
                      <span className='nuevo-badge'>Nuevo</span>
                    )}
                  </td>
                  <td>{row.solicitado}</td>
                  <td>{row.area}</td>
                  <td>{row.ingreso}</td>
                  <td>{row.costo}</td>
                  <td>{row.necesidad}</td>
                  <td>{row.proveedor ? 'Sí' : 'No'}</td>
                  <td>
                    <button
                      className='btn-asignar'
                      onClick={() => openModal({ type: 'curso', row })}>
                      Asignar →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {materiales.length > 0 && (
        <div className='pending-group'>
          <h3>Materiales:</h3>
          <table className='admin-table'>
            <thead>
              <tr>
                <th>Objeto de compra:</th>
                <th>Solicitado por:</th>
                <th>Área solicitante:</th>
                <th>Fecha de ingreso:</th>
                <th>Costo total:</th>
                <th>Fecha de necesidad:</th>
                <th>P</th>
                <th>Asignar técnico</th>
              </tr>
            </thead>
            <tbody>
              {materiales.map((row) => (
                <tr key={row.id}>
                  <td>
                    {row.objeto}
                    {recentIds.has(row.id) && (
                      <span className='nuevo-badge'>Nuevo</span>
                    )}
                  </td>
                  <td>{row.solicitado}</td>
                  <td>{row.area}</td>
                  <td>{row.ingreso}</td>
                  <td>{row.costo}</td>
                  <td>{row.necesidad}</td>
                  <td>{row.proveedor ? 'Sí' : 'No'}</td>
                  <td>
                    <button
                      className='btn-asignar'
                      onClick={() => openModal({ type: 'material', row })}>
                      Asignar →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {almuerzos.length > 0 && (
        <div className='pending-group'>
          <h3>Almuerzo:</h3>
          <table className='admin-table'>
            <thead>
              <tr>
                <th>Objeto de compra:</th>
                <th>Solicitado por:</th>
                <th>Área solicitante:</th>
                <th>Fecha de ingreso:</th>
                <th>Nro:</th>
                <th>Lugar:</th>
                <th>Fecha de necesidad:</th>
                <th>Asignar técnico</th>
              </tr>
            </thead>
            <tbody>
              {almuerzos.map((row) => (
                <tr key={row.id}>
                  <td>
                    {row.objeto}
                    {recentIds.has(row.id) && (
                      <span className='nuevo-badge'>Nuevo</span>
                    )}
                  </td>
                  <td>{row.solicitado}</td>
                  <td>{row.area}</td>
                  <td>{row.ingreso}</td>
                  <td>{row.participantes}</td>
                  <td>{row.lugar}</td>
                  <td>{row.necesidad}</td>
                  <td>
                    <button
                      className='btn-asignar'
                      onClick={() => openModal({ type: 'almuerzo', row })}>
                      Asignar →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {cursos.length === 0 && materiales.length === 0 && almuerzos.length === 0 && (
        <p className='empty-state'>Sin elementos pendientes de asignación.</p>
      )}

      {modal && (
        <div className='modal-backdrop' onClick={() => setModal(null)}>
          <div className='modal-card' onClick={(e) => e.stopPropagation()}>
            <div className='modal-header'>
              <h2 className='modal-title'>Asignar técnico — {typeLabel}</h2>
              <button className='modal-close' onClick={() => setModal(null)}>
                ✕
              </button>
            </div>

            <dl className='modal-details'>
              <div className='modal-detail-row'>
                <dt>Objeto de compra:</dt>
                <dd>{modal.row.objeto}</dd>
              </div>
              <div className='modal-detail-row'>
                <dt>Solicitado por:</dt>
                <dd>{modal.row.solicitado}</dd>
              </div>
              <div className='modal-detail-row'>
                <dt>Área solicitante:</dt>
                <dd>{modal.row.area}</dd>
              </div>
              <div className='modal-detail-row'>
                <dt>Fecha de ingreso:</dt>
                <dd>{modal.row.ingreso}</dd>
              </div>
              {(modal.type === 'curso' || modal.type === 'material') && (
                <>
                  <div className='modal-detail-row'>
                    <dt>Costo total:</dt>
                    <dd>{modal.row.costo}</dd>
                  </div>
                  <div className='modal-detail-row'>
                    <dt>Fecha de necesidad:</dt>
                    <dd>{modal.row.necesidad}</dd>
                  </div>
                  <div className='modal-detail-row'>
                    <dt>Es proveedor:</dt>
                    <dd>{modal.row.proveedor ? 'Sí' : 'No'}</dd>
                  </div>
                </>
              )}
              {modal.type === 'almuerzo' && (
                <>
                  <div className='modal-detail-row'>
                    <dt>Nro participantes:</dt>
                    <dd>{modal.row.participantes}</dd>
                  </div>
                  <div className='modal-detail-row'>
                    <dt>Lugar:</dt>
                    <dd>{modal.row.lugar}</dd>
                  </div>
                  <div className='modal-detail-row'>
                    <dt>Fecha de necesidad:</dt>
                    <dd>{modal.row.necesidad}</dd>
                  </div>
                </>
              )}
            </dl>

            <div className='modal-field'>
              <label className='modal-label' htmlFor='tecnico-select'>
                Técnico asignado:
              </label>
              <select
                id='tecnico-select'
                className='modal-select'
                value={tecnicoId}
                onChange={(e) => setTecnicoId(Number(e.target.value))}>
                {tecnicos.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nombre}
                  </option>
                ))}
              </select>
              <p className='modal-hint'>Seleccione el técnico responsable de esta transacción.</p>
            </div>

            <div className='modal-actions'>
              <button className='modal-btn-cancel' onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button className='modal-btn-confirm' onClick={confirm}>
                Asignar
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .pending-group {
          display: flex;
          flex-direction: column;
          gap: var(--gap-xs);
        }

        .pending-group h3 {
          font-family: var(--font-heading);
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background-color: var(--color-surface-overlay);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(2px);
        }

        .modal-card {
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

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--gap-m);
        }

        .modal-title {
          font-family: var(--font-heading);
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-xl);
          color: var(--color-surface-identity);
          margin: 0;
          line-height: var(--line-height-snug);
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

        .modal-close:hover {
          color: var(--color-text);
        }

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
          grid-template-columns: 10rem 1fr;
          gap: var(--gap-s);
          font-size: var(--font-size-sm);
        }

        .modal-detail-row dt {
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-semibold);
        }

        .modal-detail-row dd {
          margin: 0;
          color: var(--color-text);
        }

        .modal-field {
          display: flex;
          flex-direction: column;
          gap: var(--gap-xs);
        }

        .modal-label {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text);
        }

        .modal-select {
          border: 1.5px solid var(--grey-color-300);
          border-radius: 6px;
          padding: var(--gap-xs) var(--gap-s);
          font-size: var(--font-size-sm);
          font-family: var(--font-body);
          color: var(--color-text);
          background: white;
          width: 100%;
          cursor: pointer;
          transition: border-color 150ms ease;
        }

        .modal-select:focus {
          outline: none;
          border-color: var(--primary-color-500);
        }

        .modal-hint {
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--gap-s);
        }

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

        .modal-btn-cancel:hover {
          background-color: var(--color-action-subtle);
        }

        .modal-btn-confirm {
          padding: var(--gap-xs) var(--gap-l);
          border-radius: 7px;
          border: none;
          color: white;
          background-color: var(--accent-color-cta);
          font-family: var(--font-body);
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: background-color 150ms ease;
        }

        .modal-btn-confirm:hover {
          background-color: var(--accent-color-600);
        }
      `}</style>
    </>
  );
}
