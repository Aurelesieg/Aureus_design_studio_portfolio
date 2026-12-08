const tokens = [
  { name: "Fond principal", className: "bg-primary", token: "--color-bg" },
  { name: "Carte", className: "bg-card", token: "--color-bg-card" },
  { name: "Accent", className: "accent", token: "--color-accent" },
  { name: "Texte principal", className: "text-primary", token: "--color-text" },
  { name: "Texte secondaire", className: "text-muted", token: "--color-text-muted" },
];

export default function StyleguidePage() {
  return (
    <main className="bg-primary text-primary min-h-screen px-4 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
        <header>
          <p className="accent-text font-geist-mono text-sm">AUREUS DESIGN STUDIO</p>
          <h1 className="font-fraunces mt-3 text-4xl">Styleguide</h1>
          <p className="text-muted mt-3">Palette, typographie et styles de base.</p>
        </header>

        <section aria-labelledby="colors-title">
          <h2 id="colors-title" className="mb-4 text-xl">Couleurs</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tokens.map((token) => (
              <div key={token.token} className={`styleguide-swatch ${token.className}`}>
                <p>{token.name}</p>
                <code className="font-geist-mono text-sm">{token.token}</code>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="fonts-title" className="flex flex-col gap-4">
          <h2 id="fonts-title" className="text-xl">Polices</h2>
          <p className="font-geist text-lg">Geist — sans-serif</p>
          <p className="font-fraunces text-2xl">Fraunces — serif, italique disponible</p>
          <p className="font-geist-mono text-lg">Geist Mono — monospace</p>
        </section>

        <section aria-labelledby="button-title">
          <h2 id="button-title" className="mb-4 text-xl">Composant exemple</h2>
          <button type="button" className="accent rounded-lg px-5 py-3">
            Bouton exemple
          </button>
        </section>
      </div>
    </main>
  );
}
