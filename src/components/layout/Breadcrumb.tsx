interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  crumbs: Crumb[];
}

export default function Breadcrumb({ crumbs }: BreadcrumbProps) {
  return (
    <nav className="px-section py-s flex items-center gap-xs flex-wrap">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={i} className="flex items-center gap-xs">
            {i > 0 && <span className="text-xs text-text-disabled">&gt;</span>}
            {isLast || !crumb.href ? (
              <span className="text-xs text-text-secondary">{crumb.label}</span>
            ) : (
              <a href={crumb.href} className="text-xs text-action-default hover:text-action-hover">
                {crumb.label}
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}
