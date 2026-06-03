import { useMemo, useState, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { $objetosCompra, $hojasServicio, addHojaServicio } from '../../stores/data';
import type { AdjuntoMetadata } from '../../data/documentos';

function todayDDMMYYYY(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

interface Props {
  onClose: () => void;
}

export default function HojaServicioFlow({ onClose }: Props) {
  const objetosCompra = useStore($objetosCompra);
  const hojasServicio = useStore($hojasServicio);

  const cursos = useMemo(
    () => objetosCompra.filter((o) => o.tipo === 'curso'),
    [objetosCompra],
  );

  const nextNro = useMemo(
    () => Math.max(0, ...hojasServicio.map((h) => h.nroServicio)) + 1,
    [hojasServicio],
  );

  const [adjunto, setAdjunto] = useState<AdjuntoMetadata | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cursoObjId, setCursoObjId] = useState(String(cursos[0]?.id ?? ''));
  const [nroServicio, setNroServicio] = useState(String(nextNro));
  const [fechaSolicitud, setFechaSolicitud] = useState(todayDDMMYYYY());

  function handleSubmit() {
    if (!cursoObjId) return;
    addHojaServicio({
      nroServicio: Number(nroServicio),
      fechaSolicitud,
      cursoObjId: Number(cursoObjId),
      adjunto: adjunto ?? undefined,
    });
    onClose();
  }

  return (
    <div className="nsf-backdrop" onClick={onClose}>
      <div className="nsf-card" onClick={(e) => e.stopPropagation()}>
        <div className="nsf-header">
          <h2 className="nsf-title">Hoja de servicio</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="nsf-fields">
          <div className="nsf-field">
            <label className="nsf-label">Curso:</label>
            <select
              className="nsf-input"
              value={cursoObjId}
              onChange={(e) => setCursoObjId(e.target.value)}
            >
              <option value="">— Seleccionar curso —</option>
              {cursos.map((c) => (
                <option key={c.id} value={String(c.id)}>{c.nombre}</option>
              ))}
            </select>
          </div>

          <div className="nsf-field">
            <label className="nsf-label">Nro. de servicio:</label>
            <input
              className="nsf-input"
              type="number"
              min="1"
              value={nroServicio}
              onChange={(e) => setNroServicio(e.target.value)}
            />
          </div>

          <div className="nsf-field">
            <label className="nsf-label">Fecha de solicitud:</label>
            <input
              className="nsf-input"
              type="text"
              placeholder="DD/MM/AAAA"
              value={fechaSolicitud}
              onChange={(e) => setFechaSolicitud(e.target.value)}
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
            disabled={!cursoObjId}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
