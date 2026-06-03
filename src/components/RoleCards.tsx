import { $activePersonaRole, $activeUserName, $activeFuncionarioId, type PersonaRole } from '../stores/data';

interface RoleOption {
  personaRole: PersonaRole;
  path: string;
  title: string;
  description: string;
  user: string;
  funcionarioId: number;
}

const ROLES: RoleOption[] = [
  {
    personaRole: 'tecnicoFormacion',
    path: '/user-view',
    title: 'Técnico de Formación',
    description: 'Creá y seguí tus solicitudes de compra para cursos, materiales, almuerzos y más.',
    user: 'Bentancor, Martín',
    funcionarioId: 9,
  },
  {
    personaRole: 'tecnicoDesarrollo',
    path: '/admin-view',
    title: 'Técnico de Desarrollo',
    description: 'Gestioná los procesos que tenés asignados, registrá avances y contactá proveedores.',
    user: 'Rodríguez, Joaquín',
    funcionarioId: 3,
  },
  {
    personaRole: 'managerDesarrollo',
    path: '/admin-view',
    title: 'Manager de Desarrollo',
    description: 'Revisá el estado general del área, asigná trabajo y aprobá solicitudes.',
    user: 'Rossi Vázquez, Franco',
    funcionarioId: 1,
  },
];

export default function RoleCards() {
  function enter(r: RoleOption) {
    $activePersonaRole.set(r.personaRole);
    $activeUserName.set(r.user);
    $activeFuncionarioId.set(r.funcionarioId);
    document.cookie = `ute_role=${r.personaRole}; path=/; max-age=86400; SameSite=Lax`;
    document.cookie = `ute_funcionario_id=${r.funcionarioId}; path=/; max-age=86400; SameSite=Lax`;
    document.cookie = `ute_user_name=${encodeURIComponent(r.user)}; path=/; max-age=86400; SameSite=Lax`;
    window.location.href = r.path;
  }

  return (
    <div className="role-cards-grid">
      {ROLES.map((r) => (
        <div key={r.personaRole} className="role-card">
          <div className="role-card-content">
            <h3 className="role-card-title">{r.title}</h3>
            <p className="role-card-user">{r.user}</p>
            <p className="role-card-desc">{r.description}</p>
          </div>
          <button
            className="role-card-btn"
            onClick={() => enter(r)}
          >
            Ingresar →
          </button>
        </div>
      ))}

      <style>{`
        .role-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--gap-l);
        }

        .role-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: var(--gap-m);
          padding: var(--gap-section);
          background: white;
          border-radius: 10px;
          border: 2px solid var(--grey-color-200, #e5e7eb);
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          transition: border-color 200ms, box-shadow 200ms;
        }

        .role-card:hover {
          border-color: var(--color-cta-hover, #F79D47);
          box-shadow: 0 4px 16px rgba(221,119,17,0.12);
        }

        .role-card-content {
          display: flex;
          flex-direction: column;
          gap: var(--gap-xs);
        }

        .role-card-title {
          font-family: var(--font-heading);
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-lg);
          color: var(--color-surface-identity);
          margin: 0;
        }

        .role-card-user {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-semibold);
          margin: 0;
        }

        .role-card-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text);
          line-height: 1.5;
          margin: 0;
          margin-top: var(--gap-xs);
        }

        .role-card-btn {
          align-self: flex-start;
          padding: var(--gap-xs) var(--gap-l);
          border-radius: 7px;
          border: none;
          background: var(--color-cta-default, #DD7711);
          color: white;
          font-family: var(--font-body);
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: background 150ms;
        }

        .role-card-btn:hover {
          background: var(--color-cta-pressed, #BB5F06);
        }
      `}</style>
    </div>
  );
}
