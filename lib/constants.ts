export const TERMINAL_LINES = [
  { type: "command" as const, text: "$ rotary scan" },
  { type: "blank" as const, text: "" },
  { type: "header" as const, text: "  ROTARY \u2014 Secret Health Report" },
  {
    type: "subheader" as const,
    text: "  Production \u00b7 24 secrets \u00b7 scanned just now",
  },
  { type: "blank" as const, text: "" },
  {
    type: "critical" as const,
    text: "  \u25cf CRITICAL   STRIPE_SECRET_KEY        last rotated 187 days ago    no owner assigned",
  },
  {
    type: "warning" as const,
    text: "  \u25cf WARNING    SENDGRID_API_KEY         last rotated 94 days ago",
  },
  {
    type: "ok" as const,
    text: "  \u2713 OK         DATABASE_URL             rotated 12 days ago",
  },
  {
    type: "ok" as const,
    text: "  \u2713 OK         REDIS_URL                rotated 31 days ago",
  },
  { type: "blank" as const, text: "" },
  { type: "score" as const, text: "  Health score: 61/100" },
];

export type TerminalLine = (typeof TERMINAL_LINES)[number];

export const FEATURES = [
  {
    icon: "Clock",
    title: "Rotation Age Check",
    description:
      "Flags secrets that haven't been rotated within your threshold. Default: 90 days critical, 75 days warning.",
    glow: "amber",
  },
  {
    icon: "UserX",
    title: "Missing Owner Detection",
    description:
      "Identifies secrets with no assigned owner. Map owners via .rotary-owners.toml with glob patterns.",
    glow: "red",
  },
  {
    icon: "FileSearch",
    title: "Unreferenced Secrets",
    description:
      "Scans your codebase to find secrets that exist in the vault but aren't referenced anywhere in your code.",
    glow: "purple",
  },
  {
    icon: "ShieldCheck",
    title: "Metadata-Only Architecture",
    description:
      "Rotary never sees your secret values. The SecretSource trait enforces this at the type level. Zero trust problem.",
    glow: "green",
  },
] as const;

export const CONNECTORS = [
  {
    name: "dotenv",
    label: ".env Files",
    status: "available" as const,
    description:
      "Reads key names and file timestamps from .env files. No secret values are accessed.",
  },
  {
    name: "doppler",
    label: "Doppler",
    status: "available" as const,
    description:
      "Connects to the Doppler API to read secret metadata from your projects and configs.",
  },
  {
    name: "aws",
    label: "AWS Secrets Manager",
    status: "planned" as const,
    description:
      "List secrets with rotation schedules, tags, and access metadata from AWS.",
  },
  {
    name: "vault",
    label: "HashiCorp Vault",
    status: "planned" as const,
    description:
      "Read secret metadata and audit logs from HashiCorp Vault's KV engine.",
  },
] as const;

export const CI_YAML = `name: Secret Health
on: [push]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: brew install rotaryoss/tap/rotary
      - run: rotary check --threshold 70`;

export const STEPS = [
  {
    number: "01",
    title: "Connect",
    description:
      "Point Rotary at your vault. Add sources to rotary.toml or use CLI flags for a quick ad-hoc scan.",
    icon: "Plug",
  },
  {
    number: "02",
    title: "Scan",
    description:
      "Rotary reads only metadata \u2014 key names, rotation dates, owners. Never the secret values themselves.",
    icon: "Scan",
  },
  {
    number: "03",
    title: "Report",
    description:
      "Get a health score from 0\u2013100 with specific findings. Critical, warning, and OK for each secret.",
    icon: "FileCheck",
  },
] as const;
