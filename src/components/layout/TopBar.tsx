import { ChevronDown, Search } from 'lucide-react';

interface TopBarProps {
  userName?: string;
  subsiteName?: string;
}

export default function TopBar({ userName = 'Usuario', subsiteName = 'Desarrollo de cursos' }: TopBarProps) {
  return (
    <nav className="bg-surface-section border-b border-surface-bg shadow-sm">
      <div style={{ maxWidth: '90rem', margin: '0 auto' }}>
      <div className="relative flex items-center justify-between px-l py-s h-12">

        <div className="flex items-center gap-s z-10">
          <img src="/ute-logo.svg" alt="UTE" className="h-7 w-auto" />
          <span className="text-sm text-text-secondary">{subsiteName}</span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 w-72">
          <div className="flex items-center gap-s border border-action-disabled rounded-full px-m py-xs">
            <Search className="w-4 h-4 text-text-secondary flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar en este sitio..."
              className="flex-1 bg-transparent outline-none text-sm text-text placeholder:text-text-secondary"
              readOnly
            />
          </div>
        </div>

        <div className="flex items-center gap-xs z-10">
          <span className="text-sm text-text">{userName}</span>
          <ChevronDown className="w-4 h-4 text-text-secondary" />
        </div>

      </div>
      </div>
    </nav>
  );
}
