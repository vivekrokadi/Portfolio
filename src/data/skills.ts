export type SkillGroup = {
  id: string
  name: string
  output: string
  summary: string
  items: string[]
  example: string
  evidence: { slug: string; label: string }[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ingest',
    name: 'Ingest new data',
    output: 'Raw ingested files',
    summary:
      'Track what has arrived without confusing file-level progress with row-level deduplication.',
    items: ['ADLS Gen2', 'Databricks Auto Loader', 'Amazon S3', 'MySQL'],
    example:
      'ShopVista gives daily orders, returns, and shipments separate stream checkpoints. CarePlus lands MySQL tickets and local logs together in S3.',
    evidence: [
      { slug: 'shopvista', label: 'ShopVista ingestion' },
      { slug: 'careplus', label: 'CarePlus source flow' },
    ],
  },
  {
    id: 'transform',
    name: 'Clean and transform',
    output: 'Typed, usable records',
    summary: 'Standardize raw fields before applying business rules.',
    items: ['Python', 'PySpark', 'pandas', 'AWS Lambda', 'Parquet'],
    example:
      'ShopVista parses dates, normalizes carrier and return-reason text, and removes repeated records by key. CarePlus uses Lambda and pandas to clean files and write Parquet.',
    evidence: [
      { slug: 'shopvista', label: 'ShopVista Silver layer' },
      { slug: 'careplus', label: 'CarePlus transformation' },
    ],
  },
  {
    id: 'model',
    name: 'Model for analysis',
    output: 'Queryable reporting tables',
    summary: 'Define what one row represents before joining tables or aggregating totals.',
    items: ['SQL', 'Dimensional modeling', 'Delta Lake', 'Amazon Redshift'],
    example:
      'ShopVista keeps its order-item fact separate from reference dimensions, then groups daily sales by date and currency. CarePlus loads processed outputs into Redshift for SQL analysis.',
    evidence: [
      { slug: 'shopvista', label: 'ShopVista Gold models' },
      { slug: 'careplus', label: 'CarePlus warehouse' },
    ],
  },
  {
    id: 'operate',
    name: 'Run and verify',
    output: 'Repeatable refresh',
    summary: 'Order job dependencies and verify what a rerun actually changes.',
    items: ['Azure Databricks', 'Databricks Jobs', 'Unity Catalog', 'Git', 'GitHub'],
    example:
      'A manual Bronze → Silver → Gold monthly rerun without new files left both ShopVista Gold counts unchanged. Rule checks found zero mismatches.',
    evidence: [{ slug: 'shopvista', label: 'ShopVista validation' }],
  },
  {
    id: 'backend',
    name: 'Build supporting APIs',
    output: 'Data available to applications',
    summary: 'Build services that store records and expose useful results to the frontend.',
    items: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    example:
      'FinWise uses backend aggregation for spending summaries. TeamFlow exposes separate admin and employee task workflows through its API.',
    evidence: [
      { slug: 'finwise', label: 'FinWise backend' },
      { slug: 'teamflow', label: 'TeamFlow task APIs' },
    ],
  },
]

export type SkillCategory = {
  id: string
  name: string
  items: string[]
}

/**
 * Category view — the same evidenced tools grouped by discipline.
 * No proficiency percentages or ratings.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'databases',
    name: 'Databases & SQL',
    items: ['MySQL', 'MongoDB', 'Amazon Redshift', 'Delta Lake'],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    items: [
      'PySpark',
      'pandas',
      'Databricks Auto Loader',
      'Parquet',
      'Dimensional modeling',
      'ADLS Gen2',
      'Amazon S3',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    items: [
      'Azure Databricks',
      'Databricks Jobs',
      'Unity Catalog',
      'AWS Lambda',
      'Amazon S3',
      'Amazon Redshift',
    ],
  },
  {
    id: 'processing',
    name: 'Data Processing & Analytics',
    items: ['PySpark', 'pandas', 'AWS Lambda', 'SQL'],
  },
  {
    id: 'tools',
    name: 'Development Tools',
    items: ['Git', 'GitHub', 'Node.js', 'Express'],
  },
  {
    id: 'full-stack',
    name: 'Full Stack Development',
    items: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'REST APIs'],
  },
]