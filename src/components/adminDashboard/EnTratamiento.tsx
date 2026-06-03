import { useState, useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { $procesosGestion, $transacciones, $objetosCompra, aprobarTransaccion, rechazarTransaccion } from '../../stores/data';
import type { FuncionarioUTE } from '../../data/funcionarios';
import type { AreaFormacion } from '../../data/areasFormacion';
import type { CursoObj, MaterialObj, ImpresionObj, AlmuerzoObj, AlojamientoObj } from '../../data/objetosCompra';

interface AprobacionModal {
  txId: number;
  objeto: string;
  action: 'aprobar' | 'rechazar';
}

function formatNombre(nombreCompleto: string): string {
  const [apellido, nombre] = nombreCompleto.split(',');
  const firstName = nombre?.trim().split(' ')[0] ?? '';
  const lastInitial = apellido?.charAt(0) ?? '';
  return `${firstName} ${lastInitial}.`;
}

interface Props {
  tecnicos: FuncionarioUTE[];
  funcionarios: FuncionarioUTE[];
  areas: AreaFormacion[];
  initialRole?: string;
  initialFuncionarioId?: number;
}

const TODOS: FuncionarioUTE = {
  id: 0, numeroUnico: 0, nombreCompleto: 'Todos', email: '', unidadId: 0, role: 'tecnicoDesarrollo',
};

export default function EnTratamiento({ tecnicos, funcionarios, areas, initialRole = 'managerDesarrollo', initialFuncionarioId = 1 }: Props) {
  const pgs = useStore($procesosGestion);
  const txs = useStore($transacciones);
  const objetos = useStore($objetosCompra);

  const isTecnico = initialRole === 'tecnicoDesarrollo';
  const activeFuncionarioId = initialFuncionarioId;

  const allTecnicos = useMemo(() => [TODOS, ...tecnicos], [tecnicos]);
  const funcById = useMemo(() => new Map(funcionarios.map((f) => [f.id, f])), [funcionarios]);
  const areaById = useMemo(() => new Map(areas.map((a) => [a.id, a])), [areas]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [aprobModal, setAprobModal] = useState<AprobacionModal | null>(null);
  const [nroCompra, setNroCompra] = useState('');
  const [obsGestion, setObsGestion] = useState('');

  const activeTecnicoId = isTecnico ? activeFuncionarioId : (allTecnicos[activeIdx]?.id ?? 0);

  const tratTxIds = new Set(
    pgs.filter((p) => p.estadoId === 2 || p.estadoId === 3).map((p) => p.transaccionId),
  );

  function makeTx(transaccionId: number) {
    return txs.find((t) => t.id === transaccionId)!;
  }

  const cursos = (objetos.filter(
    (o): o is CursoObj =>
      o.tipo === 'curso' &&
      tratTxIds.has(o.transaccionId) &&
      (activeTecnicoId === 0 || makeTx(o.transaccionId)?.tecnicoId === activeTecnicoId),
  ) as CursoObj[]).map((o) => {
    const tx = makeTx(o.transaccionId);
    const tec = funcById.get(tx.tecnicoId);
    return {
      id: o.id, txId: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      necesidad: tx.fechaNecesidad,
      proveedor: o.empresaId !== undefined,
      tecnicoId: tx.tecnicoId,
      tecnico: tec ? formatNombre(tec.nombreCompleto) : '—',
    };
  });

  const materiales = (objetos.filter(
    (o): o is MaterialObj =>
      o.tipo === 'material' &&
      tratTxIds.has(o.transaccionId) &&
      (activeTecnicoId === 0 || makeTx(o.transaccionId)?.tecnicoId === activeTecnicoId),
  ) as MaterialObj[]).map((o) => {
    const tx = makeTx(o.transaccionId);
    const tec = funcById.get(tx.tecnicoId);
    return {
      id: o.id, txId: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      necesidad: tx.fechaNecesidad,
      proveedor: o.empresaId !== undefined,
      tecnicoId: tx.tecnicoId,
      tecnico: tec ? formatNombre(tec.nombreCompleto) : '—',
    };
  });

  const impresiones = (objetos.filter(
    (o): o is ImpresionObj =>
      o.tipo === 'impresion' &&
      tratTxIds.has(o.transaccionId) &&
      (activeTecnicoId === 0 || makeTx(o.transaccionId)?.tecnicoId === activeTecnicoId),
  ) as ImpresionObj[]).map((o) => {
    const tx = makeTx(o.transaccionId);
    const tec = funcById.get(tx.tecnicoId);
    return {
      id: o.id, txId: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      cantidad: o.cantidad,
      tecnicoId: tx.tecnicoId,
      tecnico: tec ? formatNombre(tec.nombreCompleto) : '—',
    };
  });

  const almuerzos = (objetos.filter(
    (o): o is AlmuerzoObj =>
      o.tipo === 'almuerzo' &&
      tratTxIds.has(o.transaccionId) &&
      (activeTecnicoId === 0 || makeTx(o.transaccionId)?.tecnicoId === activeTecnicoId),
  ) as AlmuerzoObj[]).map((o) => {
    const tx = makeTx(o.transaccionId);
    const tec = funcById.get(tx.tecnicoId);
    return {
      id: o.id, txId: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      ingreso: tx.fechaIngreso,
      participantes: o.participanteIds?.length ?? 0,
      lugar: o.lugar,
      necesidad: tx.fechaNecesidad,
      tecnicoId: tx.tecnicoId,
      tecnico: tec ? formatNombre(tec.nombreCompleto) : '—',
    };
  });

  const alojamientos = (objetos.filter(
    (o): o is AlojamientoObj =>
      o.tipo === 'alojamiento' &&
      tratTxIds.has(o.transaccionId) &&
      (activeTecnicoId === 0 || makeTx(o.transaccionId)?.tecnicoId === activeTecnicoId),
  ) as AlojamientoObj[]).map((o) => {
    const tx = makeTx(o.transaccionId);
    const tec = funcById.get(tx.tecnicoId);
    return {
      id: o.id, txId: o.transaccionId,
      objeto: o.nombre,
      solicitado: funcById.get(tx.solicitanteId)?.nombreCompleto ?? '—',
      area: areaById.get(tx.areaId)?.nombre ?? '—',
      fechaIngreso: o.fechaIngreso,
      fechaEgreso: o.fechaEgreso,
      costo: `U$d ${o.costoTotal.toLocaleString('es-UY')}`,
      tecnicoId: tx.tecnicoId,
      tecnico: tec ? formatNombre(tec.nombreCompleto) : '—',
    };
  });

  const isEmpty =
    cursos.length + materiales.length + impresiones.length +
    almuerzos.length + alojamientos.length === 0;

  function openAprobModal(txId: number, objeto: string, action: 'aprobar' | 'rechazar') {
    const existingMax = Math.max(0, ...pgs.filter(p => p.nroCompra).map(p => p.nroCompra!));
    setNroCompra(action === 'aprobar' ? String(existingMax + 1) : '');
    setObsGestion('');
    setAprobModal({ txId, objeto, action });
  }

  function confirmAprobar() {
    if (!aprobModal) return;
    if (aprobModal.action === 'aprobar') {
      aprobarTransaccion(aprobModal.txId, Number(nroCompra) || 0, obsGestion || undefined);
    } else {
      rechazarTransaccion(aprobModal.txId, obsGestion || undefined);
    }
    setAprobModal(null);
  }

  function ActionBtns({ txId, objeto }: { txId: number; objeto: string }) {
    return (
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'nowrap' }}>
        <button className="btn-aprobar" onClick={(e) => { e.stopPropagation(); openAprobModal(txId, objeto, 'aprobar'); }}>
          ✓ Aprobar
        </button>
        <button className="btn-rechazar" onClick={(e) => { e.stopPropagation(); openAprobModal(txId, objeto, 'rechazar'); }}>
          ✕ Rechazar
        </button>
      </div>
    );
  }

  const filteredCount = (isTecnico || activeTecnicoId !== 0)
    ? new Set(
        [...cursos, ...materiales, ...impresiones, ...almuerzos, ...alojamientos]
          .map((r) => r.txId),
      ).size
    : tratTxIds.size;

  return (
    <>
    <details className="collapsible">
      <summary className="collapsible-header">
        <span className="toggle-icon">▶</span>
        <img src="/src/assets/icons/documentIcon.svg" alt="" className="section-icon" />
        <h2>
          En tratamiento
          <span className="inline-badge badge-blue">{filteredCount}</span>
        </h2>
        {!isTecnico && (
          <div className="filter-row">
            {allTecnicos.map((f, i) => (
              <button
                key={f.id}
                className={`filter-btn${i === activeIdx ? ' filter-btn--active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setActiveIdx(i); }}
              >
                {f.id === 0 ? 'Todos' : formatNombre(f.nombreCompleto)}
              </button>
            ))}
          </div>
        )}
      </summary>

      <div className="collapsible-content">
        {isEmpty ? (
          <p className="empty-state">Sin elementos en tratamiento.</p>
        ) : (
          <div className="trat-tables">
            {cursos.length > 0 && (
              <div className="pending-group">
                <h3>Cursos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Fecha de necesidad:</th>
                      <th>P</th>
                      <th>Técnico:</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cursos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.proveedor ? 'Sí' : 'No'}</td>
                        <td>{row.tecnico}</td>
                        <td><ActionBtns txId={row.txId} objeto={row.objeto} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {materiales.length > 0 && (
              <div className="pending-group">
                <h3>Materiales:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Fecha de necesidad:</th>
                      <th>P</th>
                      <th>Técnico:</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materiales.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.proveedor ? 'Sí' : 'No'}</td>
                        <td>{row.tecnico}</td>
                        <td><ActionBtns txId={row.txId} objeto={row.objeto} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {impresiones.length > 0 && (
              <div className="pending-group">
                <h3>Impresiones:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Cantidad:</th>
                      <th>Técnico:</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {impresiones.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.cantidad}</td>
                        <td>{row.tecnico}</td>
                        <td><ActionBtns txId={row.txId} objeto={row.objeto} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {almuerzos.length > 0 && (
              <div className="pending-group">
                <h3>Almuerzos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Nro.:</th>
                      <th>Lugar:</th>
                      <th>Fecha de necesidad:</th>
                      <th>Técnico:</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {almuerzos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.participantes}</td>
                        <td>{row.lugar}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.tecnico}</td>
                        <td><ActionBtns txId={row.txId} objeto={row.objeto} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {alojamientos.length > 0 && (
              <div className="pending-group">
                <h3>Alojamientos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>F. ingreso:</th>
                      <th>F. egreso:</th>
                      <th>Costo total:</th>
                      <th>Técnico:</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alojamientos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.fechaIngreso}</td>
                        <td>{row.fechaEgreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.tecnico}</td>
                        <td><ActionBtns txId={row.txId} objeto={row.objeto} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </details>

    {aprobModal && (() => {
      const m = aprobModal;
      return (
        <div className="nsf-backdrop" onClick={() => setAprobModal(null)}>
          <div className="nsf-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="nsf-title">
              {m.action === 'aprobar' ? 'Confirmar aprobación' : 'Confirmar rechazo'}
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
              {m.objeto}
            </p>

            {m.action === 'aprobar' && (
              <div className="nsf-field">
                <label className="nsf-label">Número de compra:</label>
                <input
                  className="nsf-input"
                  type="number"
                  min="1"
                  value={nroCompra}
                  onChange={(e) => setNroCompra(e.target.value)}
                />
              </div>
            )}

            <div className="nsf-field" style={{ marginTop: '0.75rem' }}>
              <label className="nsf-label">Observaciones (opcional):</label>
              <textarea
                className="nsf-input nsf-textarea"
                value={obsGestion}
                onChange={(e) => setObsGestion(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="modal-btn-cancel" onClick={() => setAprobModal(null)}>Cancelar</button>
              <button
                className={m.action === 'aprobar' ? 'modal-btn-confirm' : 'modal-btn-reject'}
                onClick={confirmAprobar}
                disabled={m.action === 'aprobar' && !nroCompra}
              >
                {m.action === 'aprobar' ? '✓ Aprobar' : '✕ Rechazar'}
              </button>
            </div>
          </div>
        </div>
      );
    })()}
    </>
  );
}
