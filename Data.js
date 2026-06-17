// ============================================================
// KM TECH — Site Data
// ============================================================

const SITE = {
  name: "KM Tech",
  tagline: "Engineering Tomorrow's Infrastructure",
  description: "We build scalable data platforms, cloud architectures, and analytics systems for businesses that run on insight.",
  email: "your-real-email@example.com",
  phone: "+91-XXXXXXXXXX",
  address: "Kalandi Muduli Tech, Kakatpur, Puri, Odisha, 752108",
  social: {
    linkedin: "#",
    github: "#",
    twitter: "#",
  },
};

const SERVICES = [
  {
    id: "data-engineering",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v4c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 9v4c0 1.66 4.03 3 9 3s9-1.34 9-3V9"/><path d="M3 13v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4"/></svg>`,
    title: "Data Engineering",
    short: "Pipelines that move, transform, and land your data reliably at any scale.",
    description: "We design and build end-to-end data pipelines using Apache Spark, dbt, Airflow, and modern lakehouse architectures. From raw ingestion to curated gold-layer tables, your data arrives clean, on time, and queryable.",
    highlights: ["ETL / ELT pipeline design", "Real-time streaming (Kafka, Flink)", "Data lakehouse (Delta, Iceberg)", "Data quality & observability"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    id: "cloud-architecture",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
    title: "Cloud Architecture",
    short: "Multi-cloud and hybrid designs built for resilience, cost control, and growth.",
    description: "We architect and migrate workloads to AWS, GCP, and Azure with infrastructure-as-code at the core. Our designs prioritise security, auto-scaling, and observable costs from day one.",
    highlights: ["AWS · GCP · Azure", "Terraform & Pulumi IaC", "FinOps & cost governance", "Zero-downtime migrations"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  },
  {
    id: "analytics",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    title: "Analytics & BI",
    short: "Dashboards and self-serve analytics that turn data into daily decisions.",
    description: "We build semantic layers, metrics stores, and executive dashboards on Looker, Metabase, and Superset — connected to a modelled warehouse that your team can query without engineering support.",
    highlights: ["Semantic layer & metrics store", "Looker · Metabase · Superset", "Self-serve SQL & exploration", "Executive reporting"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    id: "mlops",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
    title: "MLOps & AI Systems",
    short: "Ship models to production — and keep them healthy once they're there.",
    description: "From feature stores to model registries and drift monitoring, we stand up the infrastructure that makes ML reliable. We integrate with Vertex AI, SageMaker, and open-source MLflow stacks.",
    highlights: ["Feature stores (Feast, Tecton)", "Model serving & A/B testing", "Drift & performance monitoring", "LLM deployment & RAG pipelines"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
  },
  {
    id: "data-governance",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    title: "Data Governance",
    short: "Catalogues, lineage, and policies that let you trust every number.",
    description: "We implement data catalogues, column-level lineage, access controls, and PII tagging across your estate — using Datahub, Unity Catalog, or Atlan — so audits are painless and compliance is built-in.",
    highlights: ["Data catalogue & discovery", "Column-level lineage", "PII classification & masking", "GDPR / HIPAA readiness"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
  },
  {
    id: "consulting",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    title: "Strategy & Advisory",
    short: "Clear roadmaps for data teams that need direction before they need engineers.",
    description: "Data maturity assessments, architecture reviews, and hire-a-CTO engagements for scale-ups and enterprises. We help you make the right bets before you write the first line of infra.",
    highlights: ["Data maturity assessment", "Architecture & tool selection", "Team structure & hiring plan", "Fractional data leadership"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
  },
];

const PROJECTS = [
  {
    id: "fintech-lakehouse",
    tag: "Data Engineering",
    title: "Real-Time Lakehouse for a Payments Fintech",
    description: "Rebuilt a batch-heavy warehouse into a streaming Delta lakehouse, reducing reporting latency from 24 h to under 90 seconds for 4 M daily transactions.",
    metrics: [
      { value: "90s", label: "Latency (was 24 h)" },
      { value: "4 M", label: "Daily transactions" },
      { value: "61%", label: "Infra cost reduction" },
    ],
    stack: ["Apache Spark", "Delta Lake", "Kafka", "Airflow", "Snowflake"],
    color: "#2563EB",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    id: "retail-analytics",
    tag: "Analytics & BI",
    title: "Self-Serve Analytics for 300-Store Retail Chain",
    description: "Designed a semantic layer and Looker deployment that let the merchandising team answer their own questions — engineering request queue dropped by 80%.",
    metrics: [
      { value: "300", label: "Stores connected" },
      { value: "80%", label: "Fewer eng tickets" },
      { value: "6 wks", label: "Time to launch" },
    ],
    stack: ["dbt", "Looker", "BigQuery", "Fivetran"],
    color: "#7C3AED",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: "healthtech-mlops",
    tag: "MLOps",
    title: "HIPAA-Compliant ML Platform for Digital Health",
    description: "Built a feature store and model registry on AWS GovCloud, enabling the clinical AI team to iterate 3× faster while maintaining audit trails required for FDA submissions.",
    metrics: [
      { value: "3×", label: "Faster model iteration" },
      { value: "100%", label: "Audit trail coverage" },
      { value: "HIPAA", label: "Compliant from day 1" },
    ],
    stack: ["SageMaker", "Feast", "MLflow", "Terraform", "AWS GovCloud"],
    color: "#059669",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  },
  {
    id: "saas-cloud",
    tag: "Cloud Architecture",
    title: "Zero-Downtime Cloud Migration for B2B SaaS",
    description: "Migrated a monolithic on-prem PostgreSQL cluster to a multi-region Aurora setup on AWS, achieving 99.99% uptime SLA with blue-green deployments.",
    metrics: [
      { value: "99.99%", label: "Uptime SLA" },
      { value: "0", label: "Minutes of downtime" },
      { value: "2.4×", label: "Query performance gain" },
    ],
    stack: ["AWS Aurora", "Terraform", "GitHub Actions", "Datadog"],
    color: "#D97706",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
];

// Tech logos via Simple Icons CDN (svg paths)
const TECH_LOGOS = {
  "Apache Spark": "https://cdn.simpleicons.org/apachespark/E25A1C",
  "dbt": "https://cdn.simpleicons.org/dbt/FF694B",
  "Airflow": "https://cdn.simpleicons.org/apacheairflow/017CEE",
  "Kafka": "https://cdn.simpleicons.org/apachekafka/231F20",
  "Flink": "https://cdn.simpleicons.org/apacheflink/E6526F",
  "Trino": "https://cdn.simpleicons.org/trino/DD00A1",
  "AWS": "https://cdn.simpleicons.org/amazonaws/FF9900",
  "Google Cloud": "https://cdn.simpleicons.org/googlecloud/4285F4",
  "Azure": "https://cdn.simpleicons.org/microsoftazure/0078D4",
  "Terraform": "https://cdn.simpleicons.org/terraform/7B42BC",
  "Kubernetes": "https://cdn.simpleicons.org/kubernetes/326CE5",
  "Docker": "https://cdn.simpleicons.org/docker/2496ED",
  "Snowflake": "https://cdn.simpleicons.org/snowflake/29B5E8",
  "BigQuery": "https://cdn.simpleicons.org/googlebigquery/669DF6",
  "Databricks": "https://cdn.simpleicons.org/databricks/FF3621",
  "Delta Lake": "https://cdn.simpleicons.org/delta/003366",
  "Apache Iceberg": "https://cdn.simpleicons.org/apacheiceberg/1E3A5F",
  "Redshift": "https://cdn.simpleicons.org/amazonredshift/8C4FFF",
  "Looker": "https://cdn.simpleicons.org/looker/4285F4",
  "Metabase": "https://cdn.simpleicons.org/metabase/509EE3",
  "Superset": "https://cdn.simpleicons.org/apachesuperset/FF5A5F",
  "Tableau": "https://cdn.simpleicons.org/tableau/E97627",
  "Power BI": "https://cdn.simpleicons.org/powerbi/F2C811",
  "Grafana": "https://cdn.simpleicons.org/grafana/F46800",
  "MLflow": "https://cdn.simpleicons.org/mlflow/0194E2",
  "SageMaker": "https://cdn.simpleicons.org/amazonaws/FF9900",
  "Vertex AI": "https://cdn.simpleicons.org/googlecloud/4285F4",
  "Feast": "https://cdn.simpleicons.org/feast/EF4444",
  "Weights & Biases": "https://cdn.simpleicons.org/weightsandbiases/FFBE00",
  "LangChain": "https://cdn.simpleicons.org/langchain/1C3C3C",
  "Datahub": "https://cdn.simpleicons.org/linkedin/0A66C2",
  "Unity Catalog": "https://cdn.simpleicons.org/databricks/FF3621",
  "Monte Carlo": "https://cdn.simpleicons.org/montecarlodata/2563EB",
  "Great Expectations": "https://cdn.simpleicons.org/greatexpectations/FF6B6B",
  "OpenLineage": "https://cdn.simpleicons.org/openlineage/7C3AED",
  "Atlan": "https://cdn.simpleicons.org/atlan/6366F1",
};

const TECH_CATS = [
  {
    category: "Data Platforms",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v4c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 9v4c0 1.66 4.03 3 9 3s9-1.34 9-3V9"/><path d="M3 13v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4"/></svg>`,
    color: "#2563EB",
    items: ["Apache Spark", "dbt", "Airflow", "Kafka", "Flink", "Trino"],
  },
  {
    category: "Cloud & Infra",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
    color: "#7C3AED",
    items: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes", "Docker"],
  },
  {
    category: "Storage & Warehousing",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    color: "#059669",
    items: ["Snowflake", "BigQuery", "Databricks", "Delta Lake", "Apache Iceberg", "Redshift"],
  },
  {
    category: "Analytics & BI",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    color: "#D97706",
    items: ["Looker", "Metabase", "Superset", "Tableau", "Power BI", "Grafana"],
  },
  {
    category: "ML & AI",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
    color: "#EC4899",
    items: ["MLflow", "SageMaker", "Vertex AI", "Feast", "Weights & Biases", "LangChain"],
  },
  {
    category: "Governance & Observability",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    color: "#0EA5E9",
    items: ["Datahub", "Unity Catalog", "Monte Carlo", "Great Expectations", "OpenLineage", "Atlan"],
  },
];

const TEAM = [
  {
    name: "Soumya R. Muduli",
    role: "Data Engineer & Cloud Engineer",
    bio: "Expert in building scalable data pipelines and cloud-native architectures. Leads complex data engineering projects across multi-cloud environments.",
    avatar: "SM",
    color: "#2563EB",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
  },
  {
    name: "Prakash Satapathy",
    role: "Data Analytics Lead",
    bio: "Transforms raw data into actionable insights. Specialises in business intelligence, semantic layers, and self-serve analytics platforms.",
    avatar: "PS",
    color: "#7C3AED",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    name: "Manisha P. Sahoo",
    role: "HR & Projects Manager",
    bio: "Ensures every engagement runs smoothly from kickoff to delivery. Manages talent, culture, and client project coordination across all teams.",
    avatar: "MS",
    color: "#059669",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Narendra Maya",
    role: "Python & AI/ML Developer",
    bio: "Builds intelligent systems using Python, machine learning, and LLM-powered applications. Deep expertise in model deployment and AI integration.",
    avatar: "NM",
    color: "#EC4899",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
];

const STATS = [
  { value: "120+", label: "Projects delivered" },
  { value: "40+", label: "Clients worldwide" },
  { value: "98%", label: "On-time delivery" },
  { value: "8 yrs", label: "In the field" },
];