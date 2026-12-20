export type Stage = { label: string; title: string; detail: string }
export type Flow = { label: string; stages: Stage[] }
export type Detail = { title: string; detail: string }

export type ProjectCategory = 'data-engineering' | 'full-stack'

export type Project = {
  slug: string
  title: string
  label: string
  kind: ProjectCategory
  category: ProjectCategory
  summary: string
  problem: string
  contribution: string
  stack: string[]
  repo: string
  results?: { value: string; label: string }[]
  flows: Flow[]
  decisions: Detail[]
  checks?: Detail[]
}

export const projects: Project[] = [
  {
    slug: 'shopvista',
    title: 'ShopVista',
    label: 'Azure data engineering',
    kind: 'data-engineering',
    category: 'data-engineering',
    summary:
      'An incremental Azure Databricks pipeline for daily e-commerce sales and monthly returns and shipments.',
    problem:
      'Raw order items and reference files were not ready to query together. The project needed a dependable way to ingest new files, transform them into reporting tables, and refresh daily and monthly feeds separately.',
    contribution:
      'I implemented the Bronze, Silver, and Gold notebooks, configured Databricks Jobs, and checked the contents and rerun behavior of the resulting tables.',
    stack: [
      'Azure Databricks',
      'ADLS Gen2',
      'PySpark',
      'Auto Loader',
      'Delta Lake',
      'Databricks Jobs',
      'Unity Catalog',
    ],
    repo: 'https://github.com/vivekrokadi/shopvista-azure-databricks',
    results: [
      { value: '1,188,115', label: 'order-item rows in Gold' },
      { value: '20,194', label: 'return rows in Gold' },
      { value: '679,731', label: 'shipment rows in Gold' },
    ],
    flows: [
      {
        label: 'Daily sales',
        stages: [
          {
            label: 'Bronze',
            title: 'Land and track source files',
            detail:
              'Auto Loader reads new order-item CSVs from ADLS Gen2. Five reference datasets are loaded separately in batch.',
          },
          {
            label: 'Silver',
            title: 'Clean and deduplicate',
            detail:
              'PySpark standardizes the order-item data. Order ID and item sequence identify an order-item line.',
          },
          {
            label: 'Gold',
            title: 'Merge and aggregate',
            detail:
              'The Gold fact table uses Delta Change Data Feed and keyed merges. A separate table summarizes sales by date and currency.',
          },
        ],
      },
      {
        label: 'Monthly returns & shipments',
        stages: [
          {
            label: 'Bronze',
            title: 'Ingest two independent feeds',
            detail:
              'Returns and shipments have separate ADLS landing folders, Bronze tables, and Auto Loader checkpoints.',
          },
          {
            label: 'Silver',
            title: 'Standardize and merge',
            detail:
              'Clean dates, return reasons, and carrier names. Use an insert-only merge keyed by order ID, order date, and return timestamp for returns, and by shipment ID for shipments.',
          },
          {
            label: 'Gold',
            title: 'Enrich and verify',
            detail:
              'The return table adds 15-day policy flags. The shipment table adds carrier groups and a weekend flag based on order date because the source has no shipment date.',
          },
        ],
      },
    ],
    decisions: [
      {
        title: 'Track files and records separately',
        detail:
          'A checkpoint remembers ingested files. Business keys in Silver and Gold deal with repeated records that arrive in separate files.',
      },
      {
        title: 'Keep the monthly workflow independent',
        detail:
          'Returns and shipments use a separate Bronze → Silver → Gold job. Both the daily and monthly schedules were configured and paused after manual testing.',
      },
    ],
    checks: [
      {
        title: 'Rerun without new files',
        detail:
          'A fresh manual monthly run completed all three tasks and left both Gold row counts unchanged.',
      },
      {
        title: 'Gold rules',
        detail:
          'Validation found zero rule mismatches and zero negative return durations.',
      },
    ],
  },
  {
    slug: 'careplus',
    title: 'CarePlus',
    label: 'AWS data engineering',
    kind: 'data-engineering',
    category: 'data-engineering',
    summary:
      'A serverless ETL pipeline that brings support tickets and logs together for SQL analysis.',
    problem:
      'Support tickets lived in MySQL and support logs were kept in local files, making them difficult to analyze together.',
    contribution:
      'I built the pipeline to land both sources in S3, transform uploaded files with Lambda and pandas, and load the processed data into Redshift.',
    stack: [
      'MySQL',
      'Amazon S3',
      'AWS Lambda',
      'pandas',
      'Parquet',
      'Amazon Redshift',
    ],
    repo: 'https://github.com/vivekrokadi/care-plus-etl-aws',
    flows: [
      {
        label: 'Support data pipeline',
        stages: [
          {
            label: 'Sources',
            title: 'Bring two sources together',
            detail:
              'The inputs are MySQL support tickets and support logs from local files.',
          },
          {
            label: 'S3',
            title: 'Land the raw files',
            detail:
              'Both sources are uploaded to S3. The raw folder holds the original inputs.',
          },
          {
            label: 'Lambda',
            title: 'Transform to Parquet',
            detail:
              'An S3 upload triggers AWS Lambda. pandas cleans the input and writes processed Parquet to S3.',
          },
          {
            label: 'Redshift',
            title: 'Load for analytics',
            detail:
              'Processed data is loaded into Redshift for SQL queries. The Redshift load is separate from the S3-triggered transformation.',
          },
        ],
      },
    ],
    decisions: [
      {
        title: 'Separate raw from processed data',
        detail:
          'Keeping the original uploads makes it possible to inspect the source or reprocess it later.',
      },
      {
        title: 'Trigger transformations on file arrival',
        detail:
          'S3 starts Lambda when raw data arrives. The pipeline does not need to poll the bucket continuously.',
      },
    ],
  },
  {
    slug: 'finwise',
    title: 'FinWise',
    label: 'Final-year team project · Backend contribution',
    kind: 'full-stack',
    category: 'full-stack',
    summary:
      'A personal finance app for tracking accounts, transactions, budgets, and spending.',
    problem:
      'The project needed a shared backend for storing financial records, calculating spending summaries, and accepting receipt images.',
    contribution:
      'My contribution was to the backend of this final-year team project. The frontend is part of the product, not something I claim as my individual work.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Gemini API'],
    repo: 'https://github.com/vivekrokadi/FinWise',
    flows: [
      {
        label: 'Backend architecture',
        stages: [
          {
            label: 'API',
            title: 'Accept finance requests',
            detail:
              'The client calls protected Express routes for accounts, transactions, and budgets.',
          },
          {
            label: 'MongoDB',
            title: 'Store and summarize',
            detail:
              'MongoDB stores the financial records. Aggregation queries calculate totals, category breakdowns, and budget usage.',
          },
          {
            label: 'Receipts',
            title: 'Extract receipt fields',
            detail:
              'A backend endpoint accepts an image and uses Gemini to return structured expense fields.',
          },
        ],
      },
    ],
    decisions: [
      {
        title: 'Keep aggregates on the backend',
        detail:
          'The client requests spending summaries without needing to download all transaction records and calculate them in the browser.',
      },
    ],
  },
  {
    slug: 'teamflow',
    title: 'TeamFlow',
    label: 'Personal full-stack project',
    kind: 'full-stack',
    category: 'full-stack',
    summary: 'A task manager with separate admin and employee workflows.',
    problem:
      'Admins needed to assign and track work while employees needed a view limited to their own assignments.',
    contribution:
      'I built both the React frontend and the Express backend as a personal project. The repository link below points to the backend only.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    repo: 'https://github.com/vivekrokadi/TeamFlow-Backend',
    flows: [
      {
        label: 'Task lifecycle',
        stages: [
          {
            label: 'Assign',
            title: 'Create and assign a task',
            detail:
              'An admin submits task details, assignee, priority, and due date from the React dashboard.',
          },
          {
            label: 'Store',
            title: 'Persist the task and its ownership',
            detail:
              'MongoDB stores the task with references to the assignee and the user who assigned it.',
          },
          {
            label: 'Update',
            title: 'Track assigned work',
            detail:
              'Employees can view their own tasks and update status. The admin dashboard shows the latest state after fetching the tasks again.',
          },
        ],
      },
    ],
    decisions: [
      {
        title: 'Enforce roles in the API',
        detail:
          'The backend verifies role and task ownership. Employee changes are restricted to the status of their assigned tasks.',
      },
    ],
  },
] 