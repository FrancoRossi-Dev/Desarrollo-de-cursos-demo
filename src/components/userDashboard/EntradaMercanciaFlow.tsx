import { useMemo, useState, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { $objetosCompra, $entradasMercancia, addEntradaMercancia } from '../../stores/data';
import type { AdjuntoMetadata } from '../../data/documentos';

function todayDDMMYYYY(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

interface Props {
  onClose: () => void;
}

export default function EntradaMercanciaFlow({ onClose }: Props) {
  const objetosCompra = useStore($objetosCompra);
  const entradasMercancia = useStore($entradasMercancia);

  const elegibles = useMemo(
    () => objetosCompra.filter((o) => o.tipo === 'curso' || o.tipo === 'material'),
    [objetosCompra],
  );

  const nextNro = useMemo(
    () => Math.max(0, ...entradasMercancia.map((e) => e.nroComprobante)) + 1,
    [entradasMercancia],
  );

  const [adjunto, setAdjunto] = useState<AdjuntoMetadata | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [objetoCompraId, setObjetoCompraId] = useState(String(elegibles[0]?.id ?? ''));
  const [nroComprobante, setNroComprobante] = useState(String(nextNro));
  const [fechaIngreso, setFechaIngreso] = useState(todayDDMMYYYY());
  const [observaciones, setObservaciones] = useState('');

  function handleSubmit() {
    if (!objetoCompraId) return;
    addEntradaMercancia({
      nroComprobante: Number(nroComprobante),
      fechaIngreso,
      objetoCompraId: Number(objetoCompraId),
      observaciones: observaciones || undefined,
      adjunto: adjunto ?? undefined,
    });
    onClose();
  }

  return (
    <div className="nsf-backdrop" onClick={onClose}>
      <div className="nsf-card" onClick={(e) => e.stopPropagation()}>
        <div className="nsf-header">
          <h2 className="nsf-title">Entrada de mercancía</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="nsf-fields">
          <div className="nsf-field">
            <label className="nsf-label">Objeto de compra:</label>
            <select
              className="nsf-input"
              value={objetoCompraId}
              onChange={(e) => setObjetoCompraId(e.target.value)}
            >
              <option value="">— Seleccionar objeto —</option>
              {elegibles.map((o) => (
                <option key={o.id} value={String(o.id)}>
                  {o.nombre} ({o.tipo})
                </option>
              ))}
            </select>
          </div>

          <div className="nsf-field">
            <label className="nsf-label">Nro. de comprobante:</label>
            <input
              className="nsf-input"
              type="number"
              min="1"
              value={nroComprobante}
              onChange={(e) => setNroComprobante(e.target.value)}
            />
          </div>

          <div className="nsf-field">
            <label className="nsf-label">Fecha de ingreso:</label>
            <input
              className="nsf-input"
              type="text"
              placeholder="DD/MM/AAAA"
              value={fechaIngreso}
              onChange={(e) => setFechaIngreso(e.target.value)}
            />
          </div>

          <div className="nsf-field">
            <label className="nsf-label">Ítems recibidos / observaciones:</label>
            <textarea
              className="nsf-input nsf-textarea"
              placeholder="Listar ítems recibidos y confirmar estado"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
            />
          </div>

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

        <div className="nsf-actions">
          <button className="modal-btn-cancel" onClick={onClose}>Cancelar</button>
          <button
            className="modal-btn-confirm"
            onClick={handleSubmit}
            disabled={!objetoCompraId}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
