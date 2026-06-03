import { useStore } from '@nanostores/react';
import { $activePersonaRole } from '../../stores/data';

export default function UserQuickActionsIsland() {
  const role = useStore($activePersonaRole);
  const isAdmin = role === 'managerDesarrollo';

  return (
    <div className='util-buttons'>
      {isAdmin && (
        <>
          <a href='/admin-view' className='util-btn util-btn--admin'>
            Administración
          </a>
          <div className='qa-separator' />
        </>
      )}
      <a href='#sec-mis-solicitudes' className='util-btn'>Mis solicitudes</a>
      <a href='#sec-solicitudes-area' className='util-btn'>Solicitudes del área</a>
      <button className='util-btn util-btn--muted' disabled>Contacto de proveedor</button>
      <button className='util-btn util-btn--muted' disabled>Centros de capacitación</button>

      <style>{`
        .util-buttons {
          display: flex;
          flex-direction: column;
          gap: var(--gap-s, 8px);
          height: 100%;
          justify-content: center;
        }

        .util-btn--admin {
          border-color: var(--accent-color-cta, #dd7711);
          color: var(--accent-color-cta, #dd7711);
          font-weight: 700;
        }

        .util-btn--admin:hover {
          background-color: var(--accent-color-100, #faeadc);
        }

        .util-btn--muted {
          color: var(--color-text-disabled, #9ca3af);
          border-color: var(--grey-color-200, #e5e7eb);
          cursor: default;
        }

        .util-btn--muted:hover {
          background: white;
        }

        .qa-separator {
          border: none;
          border-top: 1.5px solid var(--grey-color-200, #e5e7eb);
          margin: 2px 0;
        }
      `}</style>
    </div>
  );
}
