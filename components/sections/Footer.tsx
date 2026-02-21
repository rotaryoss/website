const links = {
  resources: [
    { label: "GitHub", href: "https://github.com/rotaryoss/rotary" },
    {
      label: "Documentation",
      href: "https://github.com/rotaryoss/rotary#readme",
    },
    {
      label: "Homebrew Tap",
      href: "https://github.com/rotaryoss/homebrew-tap",
    },
  ],
  community: [
    {
      label: "Contributing",
      href: "https://github.com/rotaryoss/rotary/blob/main/CONTRIBUTING.md",
    },
    { label: "crates.io", href: "https://crates.io/crates/rotaryoss-cli" },
    {
      label: "Issues",
      href: "https://github.com/rotaryoss/rotary/issues",
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#020202]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="font-mono font-semibold tracking-wide text-sm uppercase">
                Rotary
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Audit secret health across your vaults. Metadata-only. Open
              source. MIT licensed.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Community</h3>
            <ul className="space-y-3">
              {links.community.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Rotary Contributors &middot; MIT
            License
          </p>
        </div>
      </div>
    </footer>
  );
}
