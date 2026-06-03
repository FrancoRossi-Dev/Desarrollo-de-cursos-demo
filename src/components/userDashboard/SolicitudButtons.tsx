import { useState } from 'react';
import NuevaSolicitudFlow from './NuevaSolicitudFlow';
import HojaServicioFlow from './HojaServicioFlow';
import EntradaMercanciaFlow from './EntradaMercanciaFlow';
import type { ObjetoCompraTipo } from '../../data/objetosCompra';
import type { AreaFormacion } from '../../data/areasFormacion';
import type { Empresa } from '../../data/empresas';

const ROW1: { tipo: ObjetoCompraTipo; label: string }[] = [
  { tipo: 'curso', label: 'Cursos' },
  { tipo: 'material', label: 'Materiales' },
  { tipo: 'almuerzo', label: 'Almuerzos' },
  { tipo: 'alojamiento', label: 'Alojamiento' },
  { tipo: 'impresion', label: 'Impresiones' },
];

interface Props {
  areas: AreaFormacion[];
  empresas: Empresa[];
}

export default function SolicitudButtons({ areas, empresas }: Props) {
  const [modalTipo, setModalTipo] = useState<ObjetoCompraTipo | null>(null);
  const [hojaOpen, setHojaOpen] = useState(false);
  const [entradaOpen, setEntradaOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(label: string) {
    setToast(label);
    setTimeout(() => setToast(null), 3500);
  }

  return (
    <>
      <div className='btn-wrapper'>
        {ROW1.map(({ tipo, label }) => (
          <button key={tipo} className='btn btn-prim destacado' onClick={() => setModalTipo(tipo)}>
            {label}
          </button>
        ))}
      </div>

      <div className='btn-wrapper'>
        <button className='btn btn-prim' onClick={() => setHojaOpen(true)}>
          Hoja de servicio
        </button>
        <button className='btn btn-prim' onClick={() => setEntradaOpen(true)}>
          Entrada de mercancía
        </button>
      </div>

      {toast && (
        <div className='submit-toast'>
          <span className='submit-toast-check'>✓</span>
          {toast} enviada correctamente
        </div>
      )}

      {modalTipo !== null && (
        <NuevaSolicitudFlow
          tipo={modalTipo}
          onClose={() => setModalTipo(null)}
          onSuccess={showToast}
          areas={areas}
          empresas={empresas}
        />
      )}

      {hojaOpen && <HojaServicioFlow onClose={() => setHojaOpen(false)} />}
      {entradaOpen && <EntradaMercanciaFlow onClose={() => setEntradaOpen(false)} />}

      <style>{`
        .submit-toast {
          position: fixed;
          bottom: 88px;
          right: 24px;
          z-index: 1100;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #166534;
          color: #fff;
          padding: 0.625rem 1rem;
          border-radius: 8px;
          font-size: var(--font-size-sm, 0.875rem);
          font-weight: var(--font-weight-semibold, 600);
          box-shadow: 0 4px 16px rgba(0,0,0,0.18);
          animation: toast-in 200ms ease;
        }

        .submit-toast-check {
          font-size: 1rem;
          line-height: 1;
        }

        @keyframes toast-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
