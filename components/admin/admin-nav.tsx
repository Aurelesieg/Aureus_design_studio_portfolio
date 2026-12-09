const navigation = [
  { label: "Tableau de bord", href: "/admin", active: true },
  { label: "Sections", href: "/admin/sections", active: false },
  { label: "Projets", href: "/admin/projects", active: false },
  { label: "Services", href: "/admin/services", active: false },
  { label: "FAQ", href: "/admin/faqs", active: false },
  { label: "Messages", href: "/admin/leads", active: false },
];

export function AdminNav() {
  return (
    <nav aria-label="Navigation d’administration">
      <ul className="flex flex-wrap gap-2 md:flex-col">
        {navigation.map((item) => (
          <li key={item.href}>
            {item.active ? (
              <a href={item.href} aria-current="page" className="inline-flex min-h-12 items-center rounded-xl bg-bg-card px-4 font-medium text-text">
                {item.label}
              </a>
            ) : (
              <span aria-disabled="true" className="inline-flex min-h-12 items-center rounded-xl px-4 text-text-muted">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
