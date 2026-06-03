import { useStore } from '@nanostores/react';
import { useEffect } from 'react';
import { $activePersonaRole } from '../stores/data';

export default function AdminAccessGuard() {
  const role = useStore($activePersonaRole);

  useEffect(() => {
    if (role === 'tecnicoFormacion') {
      window.location.replace('/acceso-denegado');
    }
  }, [role]);

  if (role !== 'tecnicoFormacion') return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 999,
      background: 'var(--grey-color-100, #f1f1f1)',
    }} />
  );
}
