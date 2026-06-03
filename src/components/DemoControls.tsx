import { useState } from 'react';
import { resetDemoData, $activePersonaRole, $activeUserName, $activeFuncionarioId, type PersonaRole } from '../stores/data';

const ROLES: { path: string; label: string; user: string; role: string; personaRole: PersonaRole; funcionarioId: number }[] = [
  {
    path: '/admin-view',
    label: 'Panel administrativo',
    user: 'Rossi Vázquez, Franco',
    role: 'Manager de Desarrollo',
    personaRole: 'managerDesarrollo',
    funcionarioId: 1,
  },
  {
    path: '/admin-view',
    label: 'Panel técnico de desarrollo',
    user: 'Rodríguez, Joaquín',
    role: 'Técnico de Desarrollo',
    personaRole: 'tecnicoDesarrollo',
    funcionarioId: 3,
  },
  {
    path: '/user-view',
    label: 'Panel de usuario',
    user: 'Bentancor, Martín',
    role: 'Técnico de Formación',
    personaRole: 'tecnicoFormacion',
    funcionarioId: 9,
  },
];

export default function DemoControls() {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  function handleReset() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    resetDemoData();
    setConfirming(false);
    setOpen(false);
    window.location.reload();
  }

  return (
    <div className='dc-root'>
      {open && (
        <div className='dc-panel'>
          <p className='dc-panel-label'>Opciones de demo</p>

          <div className='dc-section'>
            <p className='dc-section-title'>Cambiar usuario</p>
            {ROLES.map((r) => {
              const isActive = $activePersonaRole.get() === r.personaRole;
              return (
                <button
                  key={r.path}
                  className={`dc-role-btn${isActive ? ' dc-role-btn--active' : ''}`}
                  onClick={() => {
                    $activePersonaRole.set(r.personaRole);
                    $activeUserName.set(r.user);
                    $activeFuncionarioId.set(r.funcionarioId);
                    document.cookie = `ute_role=${r.personaRole}; path=/; max-age=86400; SameSite=Lax`;
                    document.cookie = `ute_funcionario_id=${r.funcionarioId}; path=/; max-age=86400; SameSite=Lax`;
                    document.cookie = `ute_user_name=${encodeURIComponent(r.user)}; path=/; max-age=86400; SameSite=Lax`;
                    setOpen(false);
                    window.location.href = r.path;
                  }}>
                  <span className='dc-role-name'>{r.label}</span>
                  <span className='dc-role-user'>{r.user} · {r.role}</span>
                </button>
              );
            })}
          </div>

          <div className='dc-divider' />

          <div className='dc-section'>
            <p className='dc-section-title'>Datos</p>
            <button
              className={`dc-reset-btn${confirming ? ' dc-reset-btn--confirm' : ''}`}
              onClick={handleReset}
              onBlur={() => setConfirming(false)}>
              {confirming ? '¿Confirmar reinicio?' : 'Reiniciar datos demo'}
            </button>
            <p className='dc-hint'>Vuelve al estado inicial de la demo.</p>
          </div>
        </div>
      )}

      <button
        className={`dc-fab${open ? ' dc-fab--open' : ''}`}
        onClick={() => { setOpen((o) => !o); setConfirming(false); }}
        aria-label='Opciones de demo'>
        <span className='dc-fab-icon'>⚙</span>
        <span className='dc-fab-label'>Demo</span>
      </button>

      <style>{`
        .dc-root {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 900;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .dc-fab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 2rem;
          border: 1.5px solid var(--grey-color-300, #d1d5db);
          background: white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.12);
          cursor: pointer;
          font-family: var(--font-body);
          font-size: var(--font-size-sm, 0.875rem);
          font-weight: var(--font-weight-semibold, 600);
          color: var(--color-text-secondary, #6b7280);
          transition: box-shadow 150ms ease, border-color 150ms ease;
          user-select: none;
        }
        .dc-fab:hover {
          box-shadow: 0 4px 14px rgba(0,0,0,0.16);
          border-color: var(--grey-color-400, #9ca3af);
        }
        .dc-fab--open {
          border-color: var(--primary-color-400, #60a5fa);
          color: var(--primary-color-600, #2563eb);
        }
        .dc-fab-icon {
          font-size: 0.9rem;
          line-height: 1;
        }
        .dc-fab-label {
          line-height: 1;
        }

        .dc-panel {
          background: white;
          border: 1.5px solid var(--grey-color-200, #e5e7eb);
          border-radius: 12px;
          box-shadow: 0 8px 28px rgba(0,0,0,0.14);
          padding: 14px;
          width: 240px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .dc-panel-label {
          font-family: var(--font-heading);
          font-size: var(--font-size-xs, 0.75rem);
          font-weight: var(--font-weight-bold, 700);
          color: var(--color-text-secondary, #6b7280);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin: 0;
        }

        .dc-section {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .dc-section-title {
          font-size: var(--font-size-xs, 0.75rem);
          font-weight: var(--font-weight-semibold, 600);
          color: var(--color-text-secondary, #6b7280);
          margin: 0;
        }

        .dc-role-btn {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 8px 10px;
          border-radius: 7px;
          border: 1.5px solid var(--grey-color-200, #e5e7eb);
          background: white;
          text-decoration: none;
          cursor: pointer;
          transition: background 120ms;
        }
        .dc-role-btn:hover {
          background: var(--primary-color-50, #f0f7ff);
          border-color: var(--primary-color-200, #bfdbfe);
        }
        .dc-role-btn--active {
          border-color: var(--primary-color-400, #60a5fa);
          background: var(--primary-color-50, #f0f7ff);
        }
        .dc-role-name {
          font-size: var(--font-size-sm, 0.875rem);
          font-weight: var(--font-weight-semibold, 600);
          color: var(--color-text, #111827);
        }
        .dc-role-btn--active .dc-role-name {
          color: var(--primary-color-700, #1d4ed8);
        }
        .dc-role-user {
          font-size: var(--font-size-xs, 0.75rem);
          color: var(--color-text-secondary, #6b7280);
        }

        .dc-divider {
          border: none;
          border-top: 1px solid var(--grey-color-200, #e5e7eb);
          margin: 0;
        }

        .dc-reset-btn {
          padding: 7px 10px;
          border-radius: 6px;
          border: 1.5px solid var(--grey-color-300, #d1d5db);
          background: white;
          font-family: var(--font-body);
          font-size: var(--font-size-sm, 0.875rem);
          font-weight: var(--font-weight-semibold, 600);
          color: var(--color-text-secondary, #6b7280);
          cursor: pointer;
          text-align: left;
          transition: background 120ms, border-color 120ms, color 120ms;
          width: 100%;
        }
        .dc-reset-btn:hover {
          background: #fef2f2;
          border-color: #fca5a5;
          color: #dc2626;
        }
        .dc-reset-btn--confirm {
          background: #fef2f2;
          border-color: #f87171;
          color: #dc2626;
        }

        .dc-hint {
          font-size: var(--font-size-xs, 0.75rem);
          color: var(--color-text-secondary, #6b7280);
          margin: 0;
        }
      `}</style>
    </div>
  );
}
