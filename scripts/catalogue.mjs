// What the website publishes: the Stainless source it vendors and where each page lives.

export const site = {
  name: "Stainless",
  origin: "https://stainless.synctune.it",
  description: "Stainless is a free Chromium browser for Apple Silicon Macs with Google's services removed. No ads, no tracking, no account needed.",
};

export const upstream = {
  repository: "stainless-browser/stainless",
  url: "https://github.com/stainless-browser/stainless",
};

// Upstream files rendered as pages. `source` is the path in the Stainless repository,
// `path` the published directory. Every Markdown file in vendor/stainless must appear here.
export const sections = [
  {
    title: "Start here",
    pages: [
      { source: "docs/README.md", path: "docs/", label: "Docs overview" },
      { source: "docs/status.md", path: "docs/status/", label: "Project status" },
      { source: "docs/install-macos.md", path: "docs/install-macos/", label: "Install, update and remove" },
      { source: "docs/first-run-setup.md", path: "docs/first-run-setup/", label: "First-run setup" },
      { source: "docs/offline-updates.md", path: "docs/offline-updates/", label: "Update from a file" },
      { source: "docs/update-mirrors.md", path: "docs/update-mirrors/", label: "Update mirrors" },
    ],
  },
  {
    title: "Using Stainless",
    pages: [
      { source: "docs/degoogling.md", path: "docs/degoogling/", label: "Feature availability" },
      { source: "docs/vault.md", path: "docs/vault/", label: "Vault" },
      { source: "docs/vault-checklist.md", path: "docs/vault-checklist/", label: "Vault checklist" },
      { source: "docs/ad-tracker-blocking.md", path: "docs/ad-tracker-blocking/", label: "Ad and tracker blocking" },
      { source: "docs/threat-protection.md", path: "docs/threat-protection/", label: "Threat lists and breach checks" },
      { source: "docs/risky-downloads.md", path: "docs/risky-downloads/", label: "Risky downloads" },
      { source: "docs/permission-list.md", path: "docs/permission-list/", label: "Allowed permissions" },
      { source: "docs/firewall.md", path: "docs/firewall/", label: "Firewall" },
      { source: "docs/proxy-dns.md", path: "docs/proxy-dns/", label: "Proxy and DNS" },
      { source: "docs/relay-profile.md", path: "docs/relay-profile/", label: "Relay profile" },
      { source: "docs/vpn.md", path: "docs/vpn/", label: "Your own VPN" },
      { source: "docs/vpn-server.md", path: "docs/vpn-server/", label: "Your own VPN server" },
      { source: "docs/connection-details.md", path: "docs/connection-details/", label: "Certificate and connection details" },
      { source: "docs/audit-log.md", path: "docs/audit-log/", label: "Audit log" },
      { source: "docs/profile-isolation.md", path: "docs/profile-isolation/", label: "Profiles, modes and recovery" },
      { source: "docs/spaces.md", path: "docs/spaces/", label: "Spaces" },
      { source: "docs/tab-tree.md", path: "docs/tab-tree/", label: "Tree tabs" },
      { source: "docs/session-restore.md", path: "docs/session-restore/", label: "Session restore" },
      { source: "docs/new-tab-dashboard.md", path: "docs/new-tab-dashboard/", label: "New tab page" },
      { source: "docs/clean-search.md", path: "docs/clean-search/", label: "Clean search results" },
      { source: "docs/search-aggregator.md", path: "docs/search-aggregator/", label: "Stainless Search" },
      { source: "docs/site-compatibility.md", path: "docs/site-compatibility/", label: "Site compatibility" },
      { source: "docs/history-privacy.md", path: "docs/history-privacy/", label: "Saved-history privacy" },
      { source: "docs/screen-privacy.md", path: "docs/screen-privacy/", label: "Private details on screen" },
      { source: "docs/internal-urls.md", path: "docs/internal-urls/", label: "Internal addresses" },
      { source: "docs/resource-overview.md", path: "docs/resource-overview/", label: "Resource overview" },
      { source: "docs/benchmarks.md", path: "docs/benchmarks/", label: "Resource benchmark" },
      { source: "docs/import.md", path: "docs/import/", label: "Import from another browser" },
      { source: "docs/settings-transfer.md", path: "docs/settings-transfer/", label: "Settings transfer" },
      { source: "docs/keymaps.md", path: "docs/keymaps/", label: "Portable keymaps" },
      { source: "docs/page-keys.md", path: "docs/page-keys/", label: "Vim keys on pages" },
      { source: "docs/macros.md", path: "docs/macros/", label: "Macros" },
      { source: "docs/web-push-self-hosting.md", path: "docs/web-push-self-hosting/", label: "Self-hosted Web Push" },
    ],
  },
  {
    title: "Contributing",
    pages: [
      { source: "CONTRIBUTING.md", path: "docs/contributing/", label: "Contributing guide" },
      { source: "docs/build-macos.md", path: "docs/build-macos/", label: "Building on macOS" },
      { source: "docs/compile-cache.md", path: "docs/compile-cache/", label: "Compile cache" },
      { source: "docs/local-services.md", path: "docs/local-services/", label: "Local services" },
      { source: "docs/phase-one.md", path: "docs/phase-one/", label: "Phase 1 contract" },
      { source: "docs/architecture-threat-model.md", path: "docs/architecture-threat-model/", label: "Architecture and threat model" },
      { source: "docs/vault-design.md", path: "docs/vault-design/", label: "Vault design" },
      { source: "docs/sync-design.md", path: "docs/sync-design/", label: "Sync design" },
      { source: "docs/sync-protocol.md", path: "docs/sync-protocol/", label: "Sync protocol" },
      { source: "docs/sync-server.md", path: "docs/sync-server/", label: "Sync server" },
      { source: "docs/vpn-design.md", path: "docs/vpn-design/", label: "VPN design" },
      { source: "docs/tor-design.md", path: "docs/tor-design/", label: "Tor design" },
      { source: "docs/update-signing.md", path: "docs/update-signing/", label: "Update signing" },
      { source: "docs/update-verification.md", path: "docs/update-verification/", label: "Update verification" },
      { source: "docs/releasing.md", path: "docs/releasing/", label: "Releasing" },
      { source: "docs/sbom.md", path: "docs/sbom/", label: "SBOMs" },
    ],
  },
  {
    title: "Planning",
    pages: [
      { source: "docs/roadmap.md", path: "docs/roadmap/", label: "Roadmap" },
      { source: "docs/decisions-q-and-a.md", path: "docs/decisions-q-and-a/", label: "Decisions Q&A", title: "Decisions Q&A" },
      { source: "docs/zen-ux-research.md", path: "docs/zen-ux-research/", label: "Zen UX research" },
    ],
  },
  {
    title: "Policies",
    pages: [
      { source: "SECURITY.md", path: "docs/security/", label: "Security policy" },
      { source: "ACCESSIBILITY.md", path: "docs/accessibility/", label: "Accessibility" },
      { source: "CODE_OF_CONDUCT.md", path: "docs/code-of-conduct/", label: "Code of Conduct" },
      { source: "LICENSE", path: "docs/license/", label: "License", title: "Apache License 2.0", plain: true },
    ],
  },
];

export const pages = sections.flatMap((section) => section.pages.map((page) => ({ ...page, section: section.title })));

// Upstream files the site copies: every rendered page plus the brand artwork.
export const vendoredDocuments = pages.map((page) => page.source);
export const brandingSources = ["chromium/branding/stainless-icon.png", "chromium/branding/stainless-logo.png"];

// Upstream paths that link to a site page instead of GitHub.
export const pageAliases = { "README.md": "" };
