import { Card } from "@/components/ui/card";

const sections = ["Sections", "Projets", "Services", "FAQ", "Messages"];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold">Tableau de bord</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Card key={section} className="min-h-36 p-6">
            <h2 className="text-lg font-semibold">{section}</h2>
            <p className="mt-3 text-sm text-text-muted">Bientôt disponible</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
