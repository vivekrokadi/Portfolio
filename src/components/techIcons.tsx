import type { ReactNode } from 'react'

/** Simple 24×24 stroke icons. Decorative only. */
const paths: Record<string, ReactNode> = {
  // Languages / core
  Python: <path d="M12 2c-3 0-5 1-5 3v3h5v1H5c-2 0-3 2-3 5s1 5 3 5h2v-3c0-2 1-3 3-3h5c1 0 2-1 2-2V5c0-2-2-3-5-3Zm-3 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm9 3h-2v3c0 2-1 3-3 3H8c-1 0-2 1-2 2v4c0 2 2 3 5 3s5-1 5-3v-3h-5v-1h7c2 0 3-2 3-5s-1-5-3-5Zm-4 11a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />,
  SQL: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5" /><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  JavaScript: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 10v5a2 2 0 0 1-4 0M13 14c.5 1 1.5 1.5 3 1.5s2.5-.7 2.5-1.8c0-1-.7-1.5-2.2-2-2-.7-3-1.3-3-2.7 0-1.4 1.3-2.5 3.2-2.5 1.4 0 2.4.4 3 1.3" /></>,
  TypeScript: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 9h6M11 9v9M15 16c.5 1 1.5 1.5 3 1.5s2.5-.7 2.5-1.8c0-1-.7-1.5-2.2-2-2-.7-3-1.3-3-2.7 0-1.4 1.3-2.5 3.2-2.5 1.4 0 2.4.4 3 1.3" /></>,

  // Databases / warehouses
  MySQL: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5" /><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  MongoDB: <path d="M12 2c3 4 5 7 5 11 0 3-2 6-5 9-3-3-5-6-5-9 0-4 2-7 5-11Zm0 4v14" />,
  Redshift: <path d="M4 5h16v14H4zM4 9h16M4 14h16M10 9v10" />,
  'Amazon Redshift': <path d="M4 5h16v14H4zM4 9h16M4 14h16M10 9v10" />,
  'Delta Lake': <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  Parquet: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 14h16M10 4v16" /></>,

  // Cloud / AWS / Azure
  'Amazon S3': <path d="M4 7h16l-2 12H6L4 7Zm4-3h8l1 3H7l1-3Z" />,
  'AWS Lambda': <path d="M6 19 12 5l6 14M8 15h8" />,
  'Azure Databricks': <path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5" />,
  'Databricks Auto Loader': <path d="M4 12h4l2-5 4 10 2-5h4" />,
  'Databricks Jobs': <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4" /></>,
  'ADLS Gen2': <path d="M4 7a8 3 0 1 0 16 0M4 7a8 3 0 1 1 16 0M4 7v10a8 3 0 0 0 16 0V7M4 12a8 3 0 0 0 16 0" />,
  'Unity Catalog': <><path d="M4 5h16v14H4z" /><path d="M8 9h8M8 13h8M8 17h5" /></>,

  // Processing
  PySpark: <path d="M12 3v6m0 0-3-3m3 3 3-3M5 12h14M7 17h10M9 21h6" />,
  pandas: <><ellipse cx="8" cy="9" rx="3" ry="5" /><ellipse cx="16" cy="15" rx="3" ry="5" /></>,

  // Backend / full stack
  'Node.js': <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 4v12" />,
  Express: <path d="M4 12h16M4 7h10M4 17h10M17 7l3 5-3 5" />,
  React: <><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></>,
  Mongoose: <path d="M12 2c3 4 5 7 5 11 0 3-2 6-5 9-3-3-5-6-5-9 0-4 2-7 5-11Z" />,
  JWT: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  'REST APIs': <path d="M4 12h16M4 7h16M4 17h10M17 7l3 5-3 5" />,

  // Modeling / tools
  Git: <><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="10" r="2" /><path d="M6 8v8M6 10h6a4 4 0 0 0 4-4" /></>,
  GitHub: <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V20" />,
  'Dimensional modeling': <path d="M4 5h16v6H4zM4 13h7v6H4zM13 13h7v6h-7z" />,
}

export function TechIcon({ tool, className = 'size-4' }: { tool: string; className?: string }) {
  const icon = paths[tool]
  if (!icon) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon}
    </svg>
  )
}

/** A chip with icon + label. */
export function ToolChip({ tool }: { tool: string }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-xs text-[var(--color-text-muted)]">
      <TechIcon tool={tool} className="size-3.5 text-[var(--color-accent)]" />
      {tool}
    </li>
  )
}