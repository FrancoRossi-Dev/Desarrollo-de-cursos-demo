import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { $objetosCompra } from '../../stores/data';
import type { ObjetoCompra, ObjetoCompraTipo } from '../../data/objetosCompra';
import ObjetoCompraForm, { type TxOption, type EmpOption } from './ObjetoCompraForm';

interface Props {
  transacciones: TxOption[];
  empresas: EmpOption[];
}

const TIPO_LABELS: Record<ObjetoCompraTipo, string> = {
  curso:       'Curso',
  material:    'Material',
  impresion:   'Impresión',
  almuerzo:    'Almuerzo',
  alojamiento: 'Alojamiento',
};

const TIPO_COLORS: Record<ObjetoCompraTipo, string> = {
  curso:       '#1B6CA8',
  material:    '#6B7280',
  impresion:   '#7C3AED',
  almuerzo:    '#D97706',
  alojamiento: '#059669',
};

type Mode = 'list' | 'create' | 'edit';

export default function ObjetosCompraManager({ transacciones, empresas }: Props) {
  const items = useStore($objetosCompra);
  const [mode, setMode] = useState<Mode>('list');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [filterTipo, setFilterTipo] = useState<ObjetoCompraTipo | 'todos'>('todos');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const editingItem = editingId !== null ? items.find((o) => o.id === editingId) : undefined;

  const filtered = filterTipo === 'todos'
    ? items
    : items.filter((o) => o.tipo === filterTipo);

  function handleCreate(draft: Omit<ObjetoCompra, 'id'>) {
    const current = $objetosCompra.get();
    const newId = Math.max(...current.map((o) => o.id), 0) + 1;
    $objetosCompra.set([...current, { ...draft, id: newId } as ObjetoCompra]);
    setMode('list');
  }

  function handleUpdate(draft: Omit<ObjetoCompra, 'id'>) {
    if (editingId === null) return;
    $objetosCompra.set(
      $objetosCompra.get().map((o) => (o.id === editingId ? ({ ...draft, id: editingId } as ObjetoCompra) : o)),
    );
    setMode('list');
    setEditingId(null);
  }

  function handleDelete(id: number) {
    $objetosCompra.set($objetosCompra.get().filter((o) => o.id !== id));
    setDeleteConfirm(null);
  }

  function startEdit(id: number) {
    setEditingId(id);
    setMode('edit');
  }

  function cancelForm() {
    setMode('list');
    setEditingId(null);
  }

  const tiposUnicos = Array.from(new Set(items.map((o) => o.tipo)));

  return (
    <div className="ocm">
      <div className="ocm-header">
        <div className="ocm-title-row">
          <h2 className="ocm-title">Objetos de compra</h2>
          <span className="ocm-count">{items.length} registros</span>
        </div>
        {mode === 'list' && (
          <button className="ocm-btn-new" onClick={() => setMode('create')}>
            + Nuevo objeto de compra
          </button>
        )}
      </div>

      {mode !== 'list' && (
        <div className="ocm-form-wrapper">
          <h3 className="ocm-form-title">
            {mode === 'create' ? 'Nuevo objeto de compra' : `Editar: ${editingItem?.nombre}`}
          </h3>
          <ObjetoCompraForm
            initial={editingItem}
            transacciones={transacciones}
            empresas={empresas}
            onSubmit={mode === 'create' ? handleCreate : handleUpdate}
            onCancel={cancelForm}
          />
        </div>
      )}

      {mode === 'list' && (
        <>
          {/* Filter bar */}
          <div className="ocm-filters">
            <button
              className={`ocm-filter${filterTipo === 'todos' ? ' ocm-filter--active' : ''}`}
              onClick={() => setFilterTipo('todos')}
            >
              Todos ({items.length})
            </button>
            {tiposUnicos.map((t) => (
              <button
                key={t}
                className={`ocm-filter${filterTipo === t ? ' ocm-filter--active' : ''}`}
                onClick={() => setFilterTipo(t)}
              >
                {TIPO_LABELS[t]} ({items.filter((o) => o.tipo === t).length})
              </button>
            ))}
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <p className="ocm-empty">Sin registros para este tipo.</p>
          ) : (
            <div className="ocm-table-wrap">
              <table className="ocm-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tipo</th>
                    <th>Nombre</th>
                    <th>Transacción</th>
                    <th>Costo total</th>
                    <th>IVA</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((o) => (
                    <tr key={o.id}>
                      <td className="ocm-td-id">{o.id}</td>
                      <td>
                        <span
                          className="ocm-tipo-badge"
                          style={{ background: TIPO_COLORS[o.tipo] + '22', color: TIPO_COLORS[o.tipo] }}
                        >
                          {TIPO_LABELS[o.tipo]}
                        </span>
                      </td>
                      <td className="ocm-td-nombre">{o.nombre}</td>
                      <td className="ocm-td-tx">Tx #{o.transaccionId}</td>
                      <td className="ocm-td-costo">U$d {o.costoTotal.toLocaleString('es-UY')}</td>
                      <td className="ocm-td-iva">{o.iva ? 'Sí' : 'No'}</td>
                      <td className="ocm-td-actions">
                        <button className="ocm-act ocm-act--edit" onClick={() => startEdit(o.id)}>
                          Editar
                        </button>
                        {deleteConfirm === o.id ? (
                          <span className="ocm-confirm-row">
                            <span className="ocm-confirm-text">¿Confirmar?</span>
                            <button className="ocm-act ocm-act--danger" onClick={() => handleDelete(o.id)}>
                              Sí
                            </button>
                            <button className="ocm-act ocm-act--ghost" onClick={() => setDeleteConfirm(null)}>
                              No
                            </button>
                          </span>
                        ) : (
                          <button className="ocm-act ocm-act--danger" onClick={() => setDeleteConfirm(o.id)}>
                            Eliminar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <style>{`
        .ocm { display: flex; flex-direction: column; gap: var(--gap-m); }

        .ocm-header { display: flex; align-items: center; justify-content: space-between; gap: var(--gap-m); flex-wrap: wrap; }
        .ocm-title-row { display: flex; align-items: baseline; gap: var(--gap-s); }
        .ocm-title {
          font-family: var(--font-heading);
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-surface-identity);
          margin: 0;
        }
        .ocm-count {
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
        }
        .ocm-btn-new {
          padding: var(--gap-xs) var(--gap-l);
          background: var(--accent-color-cta);
          color: white;
          border: none;
          border-radius: 5px;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          transition: opacity 120ms;
        }
        .ocm-btn-new:hover { opacity: 0.88; }

        .ocm-form-wrapper {
          border: 1.5px solid var(--primary-color-200);
          border-radius: 8px;
          padding: var(--gap-m);
          background: var(--primary-color-50, #f8fbff);
        }
        .ocm-form-title {
          font-family: var(--font-heading);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-surface-identity);
          margin: 0 0 var(--gap-m);
        }

        .ocm-filters { display: flex; gap: var(--gap-xs); flex-wrap: wrap; }
        .ocm-filter {
          padding: var(--gap-xs) var(--gap-m);
          border-radius: 5px;
          border: 1.5px solid var(--primary-color-300);
          color: var(--primary-color-600);
          background: white;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          transition: background 120ms;
        }
        .ocm-filter:hover { background: var(--primary-color-100); }
        .ocm-filter--active {
          background: var(--primary-color-500);
          border-color: var(--primary-color-500);
          color: white;
        }
        .ocm-filter--active:hover { background: var(--primary-color-600); }

        .ocm-empty {
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          margin: 0;
          padding: var(--gap-m) 0;
        }

        .ocm-table-wrap { overflow-x: auto; }
        .ocm-table {
          width: 100%;
          border-collapse: collapse;
          font-size: var(--font-size-sm);
          font-family: var(--font-body);
        }
        .ocm-table thead tr { background: var(--primary-color-200); }
        .ocm-table th {
          color: var(--primary-color-700);
          font-weight: var(--font-weight-semibold);
          padding: var(--gap-xs) var(--gap-s);
          text-align: left;
          white-space: nowrap;
        }
        .ocm-table td {
          padding: var(--gap-xs) var(--gap-s);
          vertical-align: middle;
          color: var(--color-text);
          border-bottom: 1px solid var(--primary-color-100);
        }
        .ocm-table tbody tr:hover td { background: var(--primary-color-50, #f8fbff); }

        .ocm-td-id { color: var(--color-text-secondary); font-size: var(--font-size-xs); width: 2.5rem; }
        .ocm-td-nombre { max-width: 22rem; }
        .ocm-td-tx { white-space: nowrap; color: var(--color-text-secondary); }
        .ocm-td-costo { white-space: nowrap; font-weight: var(--font-weight-semibold); }
        .ocm-td-iva { color: var(--color-text-secondary); }
        .ocm-td-actions { white-space: nowrap; }

        .ocm-tipo-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 2rem;
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          white-space: nowrap;
        }

        .ocm-act {
          padding: 2px 10px;
          border-radius: 4px;
          font-family: var(--font-body);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          border: 1.5px solid transparent;
          margin-right: 4px;
          transition: background 120ms;
        }
        .ocm-act--edit {
          border-color: var(--primary-color-400);
          color: var(--primary-color-600);
          background: white;
        }
        .ocm-act--edit:hover { background: var(--primary-color-100); }
        .ocm-act--danger {
          border-color: var(--color-danger-400, #f87171);
          color: var(--color-danger-600, #dc2626);
          background: white;
        }
        .ocm-act--danger:hover { background: #fee2e2; }
        .ocm-act--ghost {
          border-color: var(--primary-color-200);
          color: var(--color-text-secondary);
          background: white;
        }
        .ocm-act--ghost:hover { background: var(--primary-color-100); }
        .ocm-confirm-row { display: inline-flex; align-items: center; gap: 4px; }
        .ocm-confirm-text { font-size: var(--font-size-xs); color: var(--color-danger-600, #dc2626); font-weight: var(--font-weight-semibold); }
      `}</style>
    </div>
  );
}
