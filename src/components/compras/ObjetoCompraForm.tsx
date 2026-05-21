import { useState } from 'react';
import type { ObjetoCompra, ObjetoCompraTipo } from '../../data/objetosCompra';

export interface TxOption  { id: number; label: string; }
export interface EmpOption { id: number; nombre: string; }

type DraftBase = {
  nombre: string;
  iva: boolean;
  costoTotal: number;
  transaccionId: number;
  empresaId?: number;
};

type Draft =
  | (DraftBase & { tipo: 'curso';       codCurso: number; cantidadHoras: number; numeroParticipantes: number; })
  | (DraftBase & { tipo: 'material';    cantidad: number; centroTecnicoId?: number; })
  | (DraftBase & { tipo: 'impresion';   cantidad: number; enlaceUrl: string; })
  | (DraftBase & { tipo: 'almuerzo';    lugar: string; fechaIngreso: string; fechaEgreso: string; })
  | (DraftBase & { tipo: 'alojamiento'; fechaIngreso: string; fechaEgreso: string; });

interface Props {
  initial?: ObjetoCompra;
  transacciones: TxOption[];
  empresas: EmpOption[];
  onSubmit: (draft: Omit<ObjetoCompra, 'id'>) => void;
  onCancel: () => void;
}

const TIPO_LABELS: Record<ObjetoCompraTipo, string> = {
  curso:       'Curso',
  material:    'Material',
  impresion:   'Impresión',
  almuerzo:    'Almuerzo',
  alojamiento: 'Alojamiento',
};

function buildInitialDraft(obj?: ObjetoCompra): Draft {
  if (!obj) {
    return {
      tipo: 'curso',
      nombre: '',
      iva: false,
      costoTotal: 0,
      transaccionId: 0,
      codCurso: 0,
      cantidadHoras: 0,
      numeroParticipantes: 0,
    };
  }
  const base: DraftBase = {
    nombre: obj.nombre,
    iva: obj.iva,
    costoTotal: obj.costoTotal,
    transaccionId: obj.transaccionId,
    empresaId: obj.empresaId,
  };
  switch (obj.tipo) {
    case 'curso':       return { ...base, tipo: 'curso',       codCurso: obj.codCurso,       cantidadHoras: obj.cantidadHoras,     numeroParticipantes: obj.numeroParticipantes };
    case 'material':    return { ...base, tipo: 'material',    cantidad: obj.cantidad,        centroTecnicoId: obj.centroTecnicoId };
    case 'impresion':   return { ...base, tipo: 'impresion',   cantidad: obj.cantidad,        enlaceUrl: obj.enlaceUrl };
    case 'almuerzo':    return { ...base, tipo: 'almuerzo',    lugar: obj.lugar,              fechaIngreso: obj.fechaIngreso,       fechaEgreso: obj.fechaEgreso };
    case 'alojamiento': return { ...base, tipo: 'alojamiento', fechaIngreso: obj.fechaIngreso, fechaEgreso: obj.fechaEgreso };
  }
}

export default function ObjetoCompraForm({ initial, transacciones, empresas, onSubmit, onCancel }: Props) {
  const [draft, setDraft] = useState<Draft>(() => buildInitialDraft(initial));

  function setBase<K extends keyof DraftBase>(k: K, v: DraftBase[K]) {
    setDraft((d) => ({ ...d, [k]: v } as Draft));
  }

  function changeTipo(tipo: ObjetoCompraTipo) {
    const base: DraftBase = {
      nombre: draft.nombre,
      iva: draft.iva,
      costoTotal: draft.costoTotal,
      transaccionId: draft.transaccionId,
      empresaId: draft.empresaId,
    };
    switch (tipo) {
      case 'curso':       setDraft({ ...base, tipo, codCurso: 0, cantidadHoras: 0, numeroParticipantes: 0 }); break;
      case 'material':    setDraft({ ...base, tipo, cantidad: 1 }); break;
      case 'impresion':   setDraft({ ...base, tipo, cantidad: 1, enlaceUrl: '' }); break;
      case 'almuerzo':    setDraft({ ...base, tipo, lugar: '', fechaIngreso: '', fechaEgreso: '' }); break;
      case 'alojamiento': setDraft({ ...base, tipo, fechaIngreso: '', fechaEgreso: '' }); break;
    }
  }

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!draft.transaccionId) return;
    onSubmit(draft as unknown as Omit<ObjetoCompra, 'id'>);
  }

  return (
    <form className="oc-form" onSubmit={handleSubmit}>
      {/* Tipo selector */}
      <div className="oc-field">
        <label>Tipo de objeto</label>
        <div className="oc-tipo-row">
          {(Object.keys(TIPO_LABELS) as ObjetoCompraTipo[]).map((t) => (
            <button
              key={t}
              type="button"
              className={`oc-tipo-btn${draft.tipo === t ? ' oc-tipo-btn--active' : ''}`}
              onClick={() => changeTipo(t)}
            >
              {TIPO_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      {/* Base fields */}
      <div className="oc-grid-2">
        <div className="oc-field">
          <label>Nombre / descripción</label>
          <input
            required
            value={draft.nombre}
            onChange={(e) => setBase('nombre', e.target.value)}
            placeholder="Descripción del objeto de compra"
          />
        </div>
        <div className="oc-field">
          <label>Transacción</label>
          <select
            required
            value={draft.transaccionId || ''}
            onChange={(e) => setBase('transaccionId', Number(e.target.value))}
          >
            <option value="">— Seleccionar —</option>
            {transacciones.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </div>
        <div className="oc-field">
          <label>Costo total (U$d)</label>
          <input
            type="number"
            required
            min={0}
            value={draft.costoTotal || ''}
            onChange={(e) => setBase('costoTotal', Number(e.target.value))}
          />
        </div>
        <div className="oc-field">
          <label>Proveedor externo</label>
          <select
            value={draft.empresaId ?? ''}
            onChange={(e) => setBase('empresaId', e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">Sin proveedor externo</option>
            {empresas.map((em) => (
              <option key={em.id} value={em.id}>{em.nombre}</option>
            ))}
          </select>
        </div>
        <div className="oc-field oc-field--checkbox">
          <label>
            <input
              type="checkbox"
              checked={draft.iva}
              onChange={(e) => setBase('iva', e.target.checked)}
            />
            Incluye IVA
          </label>
        </div>
      </div>

      {/* Type-specific fields */}
      {draft.tipo === 'curso' && (
        <div className="oc-grid-3">
          <div className="oc-field">
            <label>Código de curso</label>
            <input
              type="number"
              required
              min={1}
              value={(draft as Extract<Draft, { tipo: 'curso' }>).codCurso || ''}
              onChange={(e) => setDraft((d) => ({ ...d, codCurso: Number(e.target.value) } as Draft))}
            />
          </div>
          <div className="oc-field">
            <label>Cantidad de horas</label>
            <input
              type="number"
              required
              min={1}
              value={(draft as Extract<Draft, { tipo: 'curso' }>).cantidadHoras || ''}
              onChange={(e) => setDraft((d) => ({ ...d, cantidadHoras: Number(e.target.value) } as Draft))}
            />
          </div>
          <div className="oc-field">
            <label>N.º participantes</label>
            <input
              type="number"
              required
              min={1}
              value={(draft as Extract<Draft, { tipo: 'curso' }>).numeroParticipantes || ''}
              onChange={(e) => setDraft((d) => ({ ...d, numeroParticipantes: Number(e.target.value) } as Draft))}
            />
          </div>
        </div>
      )}

      {draft.tipo === 'material' && (
        <div className="oc-grid-2">
          <div className="oc-field">
            <label>Cantidad</label>
            <input
              type="number"
              required
              min={1}
              value={(draft as Extract<Draft, { tipo: 'material' }>).cantidad || ''}
              onChange={(e) => setDraft((d) => ({ ...d, cantidad: Number(e.target.value) } as Draft))}
            />
          </div>
        </div>
      )}

      {draft.tipo === 'impresion' && (
        <div className="oc-grid-2">
          <div className="oc-field">
            <label>Cantidad</label>
            <input
              type="number"
              required
              min={1}
              value={(draft as Extract<Draft, { tipo: 'impresion' }>).cantidad || ''}
              onChange={(e) => setDraft((d) => ({ ...d, cantidad: Number(e.target.value) } as Draft))}
            />
          </div>
          <div className="oc-field">
            <label>URL del documento</label>
            <input
              required
              value={(draft as Extract<Draft, { tipo: 'impresion' }>).enlaceUrl}
              onChange={(e) => setDraft((d) => ({ ...d, enlaceUrl: e.target.value } as Draft))}
              placeholder="https://..."
            />
          </div>
        </div>
      )}

      {(draft.tipo === 'almuerzo' || draft.tipo === 'alojamiento') && (
        <div className="oc-grid-2">
          {draft.tipo === 'almuerzo' && (
            <div className="oc-field">
              <label>Lugar</label>
              <input
                required
                value={(draft as Extract<Draft, { tipo: 'almuerzo' }>).lugar}
                onChange={(e) => setDraft((d) => ({ ...d, lugar: e.target.value } as Draft))}
                placeholder="CCA, Central, etc."
              />
            </div>
          )}
          <div className="oc-field">
            <label>Fecha ingreso (DD/MM/AAAA)</label>
            <input
              required
              value={(draft as Extract<Draft, { tipo: 'almuerzo' | 'alojamiento' }>).fechaIngreso}
              onChange={(e) => setDraft((d) => ({ ...d, fechaIngreso: e.target.value } as Draft))}
              placeholder="DD/MM/AAAA"
              pattern="\d{2}/\d{2}/\d{4}"
            />
          </div>
          <div className="oc-field">
            <label>Fecha egreso (DD/MM/AAAA)</label>
            <input
              required
              value={(draft as Extract<Draft, { tipo: 'almuerzo' | 'alojamiento' }>).fechaEgreso}
              onChange={(e) => setDraft((d) => ({ ...d, fechaEgreso: e.target.value } as Draft))}
              placeholder="DD/MM/AAAA"
              pattern="\d{2}/\d{2}/\d{4}"
            />
          </div>
        </div>
      )}

      <div className="oc-actions">
        <button type="button" className="oc-btn oc-btn--ghost" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="oc-btn oc-btn--primary">
          {initial ? 'Guardar cambios' : 'Agregar objeto de compra'}
        </button>
      </div>

      <style>{`
        .oc-form { display: flex; flex-direction: column; gap: var(--gap-m); }
        .oc-tipo-row { display: flex; gap: var(--gap-xs); flex-wrap: wrap; }
        .oc-tipo-btn {
          padding: var(--gap-xs) var(--gap-m);
          border-radius: 5px;
          border: 1.5px solid var(--primary-color-400);
          color: var(--primary-color-600);
          background: white;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          transition: background 120ms;
        }
        .oc-tipo-btn--active {
          background: var(--primary-color-500);
          border-color: var(--primary-color-500);
          color: white;
        }
        .oc-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gap-m); }
        .oc-grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--gap-m); }
        .oc-field { display: flex; flex-direction: column; gap: 4px; }
        .oc-field label {
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .oc-field input, .oc-field select {
          padding: var(--gap-xs) var(--gap-s);
          border: 1.5px solid var(--primary-color-200);
          border-radius: 5px;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          color: var(--color-text);
          background: white;
          transition: border-color 120ms;
        }
        .oc-field input:focus, .oc-field select:focus {
          outline: none;
          border-color: var(--primary-color-500);
        }
        .oc-field--checkbox label {
          flex-direction: row;
          align-items: center;
          gap: var(--gap-xs);
          text-transform: none;
          font-size: var(--font-size-sm);
          letter-spacing: 0;
          cursor: pointer;
          margin-top: auto;
          padding-bottom: var(--gap-xs);
        }
        .oc-field--checkbox input[type="checkbox"] { width: 16px; height: 16px; cursor: pointer; }
        .oc-actions { display: flex; justify-content: flex-end; gap: var(--gap-s); padding-top: var(--gap-s); border-top: 1px solid var(--primary-color-100); }
        .oc-btn {
          padding: var(--gap-xs) var(--gap-l);
          border-radius: 5px;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          border: 1.5px solid transparent;
          transition: background 120ms, border-color 120ms;
        }
        .oc-btn--primary {
          background: var(--accent-color-cta);
          color: white;
        }
        .oc-btn--primary:hover { opacity: 0.88; }
        .oc-btn--ghost {
          border-color: var(--primary-color-300);
          color: var(--primary-color-600);
          background: white;
        }
        .oc-btn--ghost:hover { background: var(--primary-color-100); }
      `}</style>
    </form>
  );
}
