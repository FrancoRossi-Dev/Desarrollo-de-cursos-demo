import { useState, useRef, Fragment } from 'react';
import type { AdjuntoMetadata } from '../../data/documentos';
import {
  addTransaccion, addProcesoGestion, addObjetoCompraToStore,
  updateTransaccion, updateObjetoCompra,
  $transacciones, $objetosCompra,
} from '../../stores/data';
import type { AreaFormacion } from '../../data/areasFormacion';
import type { Empresa } from '../../data/empresas';
import type {
  ObjetoCompraTipo,
  CursoObj,
  MaterialObj,
  ImpresionObj,
  AlmuerzoObj,
  AlojamientoObj,
} from '../../data/objetosCompra';

const DEMO_USER_ID = 9;

interface Props {
  tipo: ObjetoCompraTipo;
  onClose: () => void;
  onSuccess?: (label: string) => void;
  areas: AreaFormacion[];
  empresas: Empresa[];
  editTxId?: number;
}

interface FormData {
  nombre: string;
  areaId: string;
  fechaNecesidad: string;
  lugar: string;
  fechaIngreso: string;
  fechaEgreso: string;
  empresaNombre: string;
  esProveedoraUTE: boolean;
  personaContacto: string;
  justificacion: string;
  adjudicacion: string;
  autorizadoPor: string;
  cantidadHoras: string;
  costoTotal: string;
  centroCosto: string;
  datosBancarios: string;
}

const TIPO_NOMBRE_LABELS: Record<ObjetoCompraTipo, string> = {
  curso: 'Nombre del curso',
  material: 'Descripción del material',
  impresion: 'Descripción de la impresión',
  almuerzo: 'Nombre del almuerzo',
  alojamiento: 'Descripción del alojamiento',
};

const TIPO_TITLES: Record<ObjetoCompraTipo, string> = {
  curso: 'Solicitud de compra de cursos',
  material: 'Solicitud de compra de materiales',
  impresion: 'Solicitud de impresión de materiales',
  almuerzo: 'Solicitud de almuerzos',
  alojamiento: 'Solicitud de alojamiento',
};

function todayDDMMYYYY(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

export default function NuevaSolicitudFlow({ tipo, onClose, onSuccess, areas, empresas, editTxId }: Props) {
  const isEdit = editTxId !== undefined;

  const [adjunto, setAdjunto] = useState<AdjuntoMetadata | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormData>(() => {
    if (!isEdit) {
      return {
        nombre: '',
        areaId: String(areas[0]?.id ?? ''),
        fechaNecesidad: '',
        lugar: '',
        fechaIngreso: '',
        fechaEgreso: '',
        empresaNombre: '',
        esProveedoraUTE: false,
        personaContacto: '',
        justificacion: '',
        adjudicacion: '',
        autorizadoPor: '',
        cantidadHoras: '',
        costoTotal: '',
        centroCosto: '',
        datosBancarios: '',
      };
    }
    const tx = $transacciones.get().find((t) => t.id === editTxId);
    const obj = $objetosCompra.get().find((o) => o.transaccionId === editTxId);
    const empresa = empresas.find((e) => e.id === obj?.empresaId);
    const cursoObj = obj?.tipo === 'curso' ? (obj as CursoObj) : undefined;
    const almuerzoObj = obj?.tipo === 'almuerzo' ? (obj as AlmuerzoObj) : undefined;
    const alojamientoObj = obj?.tipo === 'alojamiento' ? (obj as AlojamientoObj) : undefined;
    return {
      nombre: obj?.nombre ?? '',
      areaId: String(tx?.areaId ?? areas[0]?.id ?? ''),
      fechaNecesidad: tx?.fechaNecesidad ?? '',
      lugar: almuerzoObj?.lugar ?? '',
      fechaIngreso: alojamientoObj?.fechaIngreso ?? '',
      fechaEgreso: alojamientoObj?.fechaEgreso ?? '',
      empresaNombre: empresa?.nombre ?? '',
      esProveedoraUTE: false,
      personaContacto: '',
      justificacion: tx?.justificacionGasto ?? '',
      adjudicacion: tx?.justificacionUnicoProveedor ?? '',
      autorizadoPor: tx?.autorizadoPor ?? '',
      cantidadHoras: String(cursoObj?.cantidadHoras ?? ''),
      costoTotal: String(obj?.costoTotal ?? ''),
      centroCosto: '',
      datosBancarios: '',
    };
  });

  function set(field: keyof FormData, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit() {
    const empresaId = empresas.find(
      (e) => e.nombre.toLowerCase() === form.empresaNombre.toLowerCase(),
    )?.id;
    const costoTotal = Number(form.costoTotal) || 0;

    if (isEdit && editTxId !== undefined) {
      const obj = $objetosCompra.get().find((o) => o.transaccionId === editTxId);
      updateTransaccion(editTxId, {
        fechaNecesidad: form.fechaNecesidad || todayDDMMYYYY(),
        areaId: Number(form.areaId),
        justificacionGasto: form.justificacion,
        justificacionUnicoProveedor: form.adjudicacion || undefined,
        autorizadoPor: form.autorizadoPor || undefined,
        datosAdjuntos: adjunto ? [adjunto.nombre] : undefined,
        observaciones: form.centroCosto ? `Centro de costo: ${form.centroCosto}` : undefined,
      });
      if (obj) {
        const basePatch = {
          nombre: form.nombre || TIPO_TITLES[tipo],
          costoTotal,
          empresaId,
        };
        if (tipo === 'curso') {
          updateObjetoCompra(obj.id, { ...basePatch, cantidadHoras: Number(form.cantidadHoras) || 0 });
        } else if (tipo === 'almuerzo') {
          updateObjetoCompra(obj.id, {
            ...basePatch,
            lugar: form.lugar || '—',
            fechaIngreso: form.fechaNecesidad || todayDDMMYYYY(),
            fechaEgreso: form.fechaNecesidad || todayDDMMYYYY(),
          });
        } else if (tipo === 'alojamiento') {
          updateObjetoCompra(obj.id, {
            ...basePatch,
            fechaIngreso: form.fechaIngreso || todayDDMMYYYY(),
            fechaEgreso: form.fechaEgreso || todayDDMMYYYY(),
          });
        } else {
          updateObjetoCompra(obj.id, basePatch);
        }
      }
      onClose();
      return;
    }

    const newTx = addTransaccion({
      fechaIngreso: todayDDMMYYYY(),
      fechaNecesidad: form.fechaNecesidad || todayDDMMYYYY(),
      areaId: Number(form.areaId),
      solicitanteId: DEMO_USER_ID,
      tecnicoId: 0,
      justificacionGasto: form.justificacion,
      justificacionUnicoProveedor: form.adjudicacion || undefined,
      autorizadoPor: form.autorizadoPor || undefined,
      datosAdjuntos: adjunto ? [adjunto.nombre] : undefined,
      observaciones: form.centroCosto ? `Centro de costo: ${form.centroCosto}` : undefined,
    });

    addProcesoGestion({
      transaccionId: newTx.id,
      estadoId: 1,
      tecnicoDesarrolloId: 0,
    });

    const baseObj = {
      nombre: form.nombre || TIPO_TITLES[tipo],
      iva: false,
      costoTotal,
      transaccionId: newTx.id,
      empresaId,
    };

    const allObjs = $objetosCompra.get();
    const cursoObjs = allObjs.filter((o): o is CursoObj => o.tipo === 'curso');
    const maxCodCurso = cursoObjs.length > 0 ? Math.max(...cursoObjs.map((o) => o.codCurso)) : 100;

    if (tipo === 'curso') {
      const obj: Omit<CursoObj, 'id'> = {
        ...baseObj, tipo: 'curso',
        codCurso: maxCodCurso + 1,
        cantidadHoras: Number(form.cantidadHoras) || 0,
        numeroParticipantes: 0,
      };
      addObjetoCompraToStore(obj);
    } else if (tipo === 'material') {
      const obj: Omit<MaterialObj, 'id'> = { ...baseObj, tipo: 'material', cantidad: 1 };
      addObjetoCompraToStore(obj);
    } else if (tipo === 'impresion') {
      const obj: Omit<ImpresionObj, 'id'> = { ...baseObj, tipo: 'impresion', cantidad: 1, enlaceUrl: '' };
      addObjetoCompraToStore(obj);
    } else if (tipo === 'almuerzo') {
      const obj: Omit<AlmuerzoObj, 'id'> = {
        ...baseObj, tipo: 'almuerzo',
        lugar: form.lugar || '—',
        fechaIngreso: form.fechaNecesidad || todayDDMMYYYY(),
        fechaEgreso: form.fechaNecesidad || todayDDMMYYYY(),
      };
      addObjetoCompraToStore(obj);
    } else {
      const obj: Omit<AlojamientoObj, 'id'> = {
        ...baseObj, tipo: 'alojamiento',
        fechaIngreso: form.fechaIngreso || form.fechaNecesidad || todayDDMMYYYY(),
        fechaEgreso: form.fechaEgreso || form.fechaNecesidad || todayDDMMYYYY(),
      };
      addObjetoCompraToStore(obj);
    }

    onSuccess?.(TIPO_TITLES[tipo]);
    onClose();
  }

  const totalSteps = 3;

  return (
    <div className="nsf-backdrop" onClick={onClose}>
      <div className="nsf-card" onClick={(e) => e.stopPropagation()}>
        <div className="nsf-header">
          <div>
            <h2 className="nsf-title">{isEdit ? `Editar: ${TIPO_TITLES[tipo]}` : TIPO_TITLES[tipo]}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="nsf-steps">
          {Array.from({ length: totalSteps }, (_, i) => (
            <Fragment key={i}>
              {i > 0 && <div className={`nsf-step-line${i < step ? ' nsf-step-line--done' : ''}`} />}
              <div className={`nsf-dot${i + 1 <= step ? ' nsf-dot--active' : ''}`} />
            </Fragment>
          ))}
        </div>

        {step === 1 && (
          <div className="nsf-fields">
            <div className="nsf-field">
              <label className="nsf-label">{TIPO_NOMBRE_LABELS[tipo]}:</label>
              <input
                className="nsf-input"
                type="text"
                value={form.nombre}
                onChange={(e) => set('nombre', e.target.value)}
              />
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Área solicitante:</label>
              <select
                className="nsf-input"
                value={form.areaId}
                onChange={(e) => set('areaId', e.target.value)}
              >
                <option value="">No aplica</option>
                {areas.map((a) => (
                  <option key={a.id} value={String(a.id)}>{a.nombre}</option>
                ))}
              </select>
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Fecha de necesidad:</label>
              <input
                className="nsf-input"
                type="text"
                placeholder="DD/MM/AAAA"
                value={form.fechaNecesidad}
                onChange={(e) => set('fechaNecesidad', e.target.value)}
              />
            </div>
            {tipo === 'almuerzo' && (
              <div className="nsf-field">
                <label className="nsf-label">Lugar:</label>
                <input
                  className="nsf-input"
                  type="text"
                  value={form.lugar}
                  onChange={(e) => set('lugar', e.target.value)}
                />
              </div>
            )}
            {tipo === 'alojamiento' && (
              <>
                <div className="nsf-field">
                  <label className="nsf-label">Fecha de ingreso:</label>
                  <input
                    className="nsf-input"
                    type="text"
                    placeholder="DD/MM/AAAA"
                    value={form.fechaIngreso}
                    onChange={(e) => set('fechaIngreso', e.target.value)}
                  />
                </div>
                <div className="nsf-field">
                  <label className="nsf-label">Fecha de egreso:</label>
                  <input
                    className="nsf-input"
                    type="text"
                    placeholder="DD/MM/AAAA"
                    value={form.fechaEgreso}
                    onChange={(e) => set('fechaEgreso', e.target.value)}
                  />
                </div>
              </>
            )}
            <div className="nsf-field">
              <label className="nsf-label">Adjuntar archivos:</label>
              {adjunto ? (
                <span className="nsf-file-badge">
                  📎 {adjunto.nombre} ({(adjunto.tamaño / 1024).toFixed(1)} KB)
                  <button type="button" className="nsf-file-badge-remove" onClick={() => setAdjunto(null)}>✕</button>
                </span>
              ) : (
                <>
                  <button type="button" className="nsf-file-btn" onClick={() => fileInputRef.current?.click()}>
                    📎 Adjuntar archivos
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setAdjunto({ nombre: f.name, tamaño: f.size, tipo: f.type });
                    }}
                  />
                </>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="nsf-fields">
            <div className="nsf-field">
              <label className="nsf-label">Empresa:</label>
              <input
                className="nsf-input"
                type="text"
                placeholder="Nombre y RUT o número de proveedor UTE"
                value={form.empresaNombre}
                onChange={(e) => set('empresaNombre', e.target.value)}
              />
            </div>
            <div className="nsf-field nsf-field--inline">
              <input
                id="prov-ute"
                type="checkbox"
                checked={form.esProveedoraUTE}
                onChange={(e) => set('esProveedoraUTE', e.target.checked)}
              />
              <label className="nsf-label" htmlFor="prov-ute">Proveedora de UTE</label>
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Persona de contacto:</label>
              <input
                className="nsf-input"
                type="text"
                value={form.personaContacto}
                onChange={(e) => set('personaContacto', e.target.value)}
              />
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Justificación:</label>
              <textarea
                className="nsf-input nsf-textarea"
                value={form.justificacion}
                onChange={(e) => set('justificacion', e.target.value)}
              />
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Adjudicación:</label>
              <textarea
                className="nsf-input nsf-textarea"
                value={form.adjudicacion}
                onChange={(e) => set('adjudicacion', e.target.value)}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="nsf-fields">
            <div className="nsf-field">
              <label className="nsf-label">Autorizado por:</label>
              <input
                className="nsf-input"
                type="text"
                value={form.autorizadoPor}
                onChange={(e) => set('autorizadoPor', e.target.value)}
              />
            </div>
            {tipo === 'curso' && (
              <div className="nsf-field">
                <label className="nsf-label">Cantidad de horas:</label>
                <input
                  className="nsf-input"
                  type="number"
                  min="0"
                  value={form.cantidadHoras}
                  onChange={(e) => set('cantidadHoras', e.target.value)}
                />
              </div>
            )}
            <div className="nsf-field">
              <label className="nsf-label">Costo total:</label>
              <div className="nsf-input-group">
                <input
                  className="nsf-input"
                  type="number"
                  min="0"
                  value={form.costoTotal}
                  onChange={(e) => set('costoTotal', e.target.value)}
                />
                <span className="nsf-currency">USD</span>
              </div>
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Centro de costo:</label>
              <input
                className="nsf-input"
                type="text"
                value={form.centroCosto}
                onChange={(e) => set('centroCosto', e.target.value)}
              />
            </div>
            <div className="nsf-field">
              <label className="nsf-label">Datos bancarios:</label>
              <textarea
                className="nsf-input nsf-textarea"
                placeholder="Solo para compras en el exterior"
                value={form.datosBancarios}
                onChange={(e) => set('datosBancarios', e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="nsf-actions">
          {step > 1 ? (
            <button className="modal-btn-cancel" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}>
              Anterior
            </button>
          ) : (
            <button className="modal-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
          )}
          {step < 3 ? (
            <button className="modal-btn-confirm" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}>
              Siguiente
            </button>
          ) : (
            <button className="modal-btn-confirm" onClick={handleSubmit}>
              {isEdit ? 'Guardar cambios' : 'Solicitar'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
