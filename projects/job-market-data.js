/*
 * DataInsideLab — India Data & AI Job Market Dataset (Dec 2026 Snapshot)
 *
 * Copyright & Data Hygiene Notice:
 * - Contains ONLY synthesized factual statistics, publicly reported salary/rent ranges,
 *   nominative employer/role identifiers, brief skill tags, and outward redirect URLs.
 * - Zero mirrored third-party job listing tables, zero individual scraped job IDs,
 *   zero job descriptions (JDs), zero third-party logos, and zero reproduced proprietary prose.
 * - Sources: PrepNPlaced (https://prepnplaced.com/), PayMetric Labs (https://paymetriclabs.com/),
 *   Numbeo (https://www.numbeo.com/), official State Professional Tax acts, and outward links
 *   to official employer career pages and public job-search portals.
 */

window.DM_DATA = (function () {
  const CITIES = [
    {
      id: 'Hyderabad',
      short: 'HYD',
      state: 'Telangana',
      color: '#0f766e',
      hiristSlug: 'hyderabad',
      naukriSlug: 'hyderabad',
      cutshortSlug: 'hyderabad',
      prepNPlacedPostings: 2711,
      rent1Out: 14110, // Numbeo 1 Bed Outside Centre
      rent1Ctr: 22372, // Numbeo 1 Bed City Centre
      rent3Out: 32555, // Numbeo 3 Bed Outside Centre (shared = 1/3)
      colIndexMin: 21.5,
      colIndexMax: 23.8,
      ptMonthly: 200, // Telangana PT Act: active ₹200/mo above ₹20k/mo (₹2,400/yr)
      ptNote: '₹200/mo (>₹20k/mo, Telangana PT active)',
      hubTag: 'GCC & Cloud Infra Hub',
      corridors: 'HITEC City, Gachibowli, Kondapur, Financial District',
      summary: 'Second-largest Indian tech hiring volume (2,711 PrepNPlaced postings). Deep concentration of healthcare, BFSI, and cloud infrastructure GCCs plus strong Azure/Databricks demand and lower rents than Bengaluru or Mumbai.'
    },
    {
      id: 'Bengaluru',
      short: 'BLR',
      state: 'Karnataka',
      color: '#2563eb',
      hiristSlug: 'bangalore',
      naukriSlug: 'bengaluru',
      cutshortSlug: 'bangalore',
      prepNPlacedPostings: 6801,
      rent1Out: 18220,
      rent1Ctr: 29244,
      rent3Out: 48968,
      colIndexMin: 21.8,
      colIndexMax: 25.0,
      ptMonthly: 208, // ₹200 × 11 + ₹300 Feb = ₹2,500/yr
      ptNote: '₹200/mo (₹300 Feb; >₹24,999/mo)',
      hubTag: 'Product & AI Startup Capital',
      corridors: 'ORR (Bellandur), Whitefield, Indiranagar, Electronic City',
      summary: 'Leads India with 6,801 postings—more than Hyderabad, Pune, and Mumbai combined. Highest ceiling for Product/Unicorn RSUs and GenAI/ML startups, paired with higher tech-corridor housing costs.'
    },
    {
      id: 'Pune',
      short: 'PNQ',
      state: 'Maharashtra',
      color: '#c77a1b',
      hiristSlug: 'pune',
      naukriSlug: 'pune',
      cutshortSlug: 'pune',
      prepNPlacedPostings: 2159,
      rent1Out: 17128,
      rent1Ctr: 24331,
      rent3Out: 38907,
      colIndexMin: 22.2,
      colIndexMax: 24.9,
      ptMonthly: 208, // Maharashtra: ₹200 × 11 + ₹300 Feb = ₹2,500/yr (women exempt <=₹25k)
      ptNote: '₹200/mo (₹300 Feb; women exempt ≤₹25k/mo)',
      hubTag: 'Engineering & BFSI Captive Hub',
      corridors: 'Hinjewadi, Kharadi, Magarpatta, Baner',
      summary: 'Ranks #3 in India (2,159 postings). Balanced ecosystem combining automotive/manufacturing tech, BFSI captives, mid-market SaaS, and major IT services delivery campuses.'
    },
    {
      id: 'Mumbai',
      short: 'MUM',
      state: 'Maharashtra',
      color: '#7c3aed',
      hiristSlug: 'mumbai',
      naukriSlug: 'mumbai',
      cutshortSlug: 'mumbai',
      prepNPlacedPostings: 1136,
      rent1Out: 34400,
      rent1Ctr: 56876,
      rent3Out: 88000,
      colIndexMin: 25.8,
      colIndexMax: 27.4,
      ptMonthly: 208,
      ptNote: '₹200/mo (₹300 Feb; women exempt ≤₹25k/mo)',
      hubTag: 'BFSI, FinTech & Analytics Capital',
      corridors: 'Powai, BKC, Goregaon, Andheri, Navi Mumbai',
      summary: 'India’s financial hub (1,136 postings). Strongest market for credit-risk, banking, capital-markets BA/DS, and consulting analytics (Fractal, JPMC, ICICI), offset by the highest housing rent in India.'
    },
    {
      id: 'Noida',
      short: 'NOI',
      state: 'Uttar Pradesh',
      color: '#0891b2',
      hiristSlug: 'noida',
      naukriSlug: 'noida',
      cutshortSlug: 'noida',
      prepNPlacedPostings: 501,
      rent1Out: 18276,
      rent1Ctr: 22246,
      rent3Out: 36000,
      colIndexMin: 20.9,
      colIndexMax: 23.0,
      ptMonthly: 0, // No Professional Tax in Uttar Pradesh
      ptNote: '₹0/mo (no Professional Tax in UP)',
      hubTag: 'Enterprise Software & NCR Tech',
      corridors: 'Sector 62, Sector 137, Noida Expressway',
      summary: 'Tracks 501 postings in PrepNPlaced (separate from Gurugram’s 1,043 NCR postings). Strong Adobe/UKG/HCLTech/Coforge footprint with zero state Professional Tax and spacious expressway apartments.'
    },
    {
      id: 'Chennai',
      short: 'CHN',
      state: 'Tamil Nadu',
      color: '#be185d',
      hiristSlug: 'chennai',
      naukriSlug: 'chennai',
      cutshortSlug: 'chennai',
      prepNPlacedPostings: 1549,
      rent1Out: 12494,
      rent1Ctr: 19133,
      rent3Out: 33865,
      colIndexMin: 20.9,
      colIndexMax: 22.2,
      ptMonthly: 208, // ₹1,250 half-yearly = ₹2,500/yr
      ptNote: '₹1,250 / half-year (~₹208/mo avg)',
      hubTag: 'SaaS, Auto & Supply Chain Hub',
      corridors: 'OMR (Sholinganallur/Taramani), Guindy, Velachery',
      summary: 'Solid #4 hub (1,549 postings). Combines the lowest average living costs among the 6 cities with strong SaaS, automotive, supply-chain analytics, and pure-play analytics centers (LatentView, Tiger, PayPal, Ford).'
    }
  ];

  // Role definitions, benchmarks, verified skill frequencies, and salary bands
  const ROLES = [
    {
      id: 'Data Engineer',
      code: 'DE',
      color: '#0f766e',
      bgTint: '#e6f5f2',
      hiristSlug: 'data-engineer',
      naukriSlug: 'data-engineer',
      cutshortSlug: 'data-engineering',
      corpusShareLabel: '7.7%–8.0%',
      corpusShareNum: 8.0,
      corpusNote: '1,419–1,449 live postings (PrepNPlaced 2026)',
      naukriVolume: '~20,000+ active (pan-India)',
      medianLabel: '₹21.1 LPA',
      medianSub: 'PayMetric Labs India mid-level median (product/GCC bands higher)',
      seniorityTilt: 'Mid-to-Senior heavy (avg ~5–10+ yrs)',
      fresherNote: 'Fewer direct fresher seats; many enter via SQL/BI/ETL roles in IT services.',
      skillsMeta: 'PrepNPlaced India corpus (n=1,419 DE postings, late 2026)',
      skills: [
        { name: 'Python', pct: 43.1, cat: 'Core', note: '612 of 1,419 postings' },
        { name: 'SQL', pct: 42.8, cat: 'Core', note: '608 of 1,419 postings' },
        { name: 'Azure', pct: 34.5, cat: 'Cloud/Infra', note: '489 postings — leads Indian GCCs' },
        { name: 'AWS', pct: 28.0, cat: 'Cloud/Infra', note: '398 postings — strong in product' },
        { name: 'Databricks', pct: 18.5, cat: 'Data/BI', note: '262 postings — Delta Lake / Unity' },
        { name: 'GCP', pct: 17.1, cat: 'Cloud/Infra', note: '243 postings — BigQuery / Dataflow' },
        { name: 'ML Overlap', pct: 16.5, cat: 'ML/GenAI', note: '234 postings — feature pipelines' },
        { name: 'Spark / PySpark', pct: 16.3, cat: 'Data/BI', note: 'Distributed batch/stream compute' },
        { name: 'Snowflake', pct: 16.1, cat: 'Data/BI', note: '13.2%–16.1% across snapshots' },
        { name: 'Apache Kafka', pct: 10.9, cat: 'Cloud/Infra', note: '9.8%–10.9% real-time streaming' },
        { name: 'Apache Airflow', pct: 8.5, cat: 'Cloud/Infra', note: '7.6%–8.5% orchestration' },
        { name: 'dbt', pct: 6.3, cat: 'Data/BI', note: '5.0%–6.3% analytics transformation' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [4, 8], gcc: [8, 15], prod: [8, 15] },
        { exp: '3–5 yrs (Mid)', svc: [8, 15], gcc: [15, 25], prod: [15, 28] },
        { exp: '6–9 yrs (Senior)', svc: [15, 25], gcc: [25, 42], prod: [25, 48] },
        { exp: '10+ yrs (Lead/Arch)', svc: [22, 35], gcc: [36, 58], prod: [40, 100], plus: true }
      ],
      cityRanges: {
        Bengaluru: { general: '₹7–20L', high: '₹22–50+L', midMid: 22.5, lowBar: 7, highBar: 50 },
        Hyderabad: { general: '₹6–19L', high: '₹20–45+L', midMid: 21.1, lowBar: 6, highBar: 45 },
        Mumbai: { general: '₹6–18L', high: '₹20–42+L', midMid: 18.0, lowBar: 6, highBar: 42 },
        Noida: { general: '₹6–18L', high: '₹20–40L', midMid: 17.5, lowBar: 6, highBar: 40 },
        Pune: { general: '₹5.5–17L', high: '₹18–38L', midMid: 16.5, lowBar: 5.5, highBar: 38 },
        Chennai: { general: '₹5.5–16L', high: '₹17–35L', midMid: 15.5, lowBar: 5.5, highBar: 35 }
      }
    },
    {
      id: 'Data Analyst',
      code: 'DA',
      color: '#2563eb',
      bgTint: '#eff6ff',
      hiristSlug: 'data-analyst',
      naukriSlug: 'data-analyst',
      cutshortSlug: 'data-analytics',
      corpusShareLabel: '~13.5%',
      corpusShareNum: 13.5,
      corpusNote: '2,534–2,594 live postings (largest data track)',
      naukriVolume: '~27,000+ active (pan-India)',
      medianLabel: '₹9.0 LPA',
      medianSub: 'PayMetric Labs national median (₹7.9–9.5L typical; broad avg ₹6.5–7.4L)',
      seniorityTilt: 'Junior-to-Mid friendly (0–5 yrs core)',
      fresherNote: 'Primary entry gateway into India’s data/AI career track for freshers.',
      skillsMeta: 'PrepNPlaced (n=2,594 DA postings) + India portal benchmark ranges',
      skills: [
        { name: 'SQL (PrepNPlaced)', pct: 33.2, cat: 'Core', note: 'PrepNPlaced n=2,594 (broader portal est. 60–75%)' },
        { name: 'Excel (PrepNPlaced)', pct: 26.4, cat: 'Core', note: 'PrepNPlaced n=2,594 (broader portal est. 80–85%)' },
        { name: 'Python (PrepNPlaced)', pct: 20.3, cat: 'Core', note: 'PrepNPlaced n=2,594 — automation & pandas' },
        { name: 'Power BI (PrepNPlaced)', pct: 19.9, cat: 'Data/BI', note: 'PrepNPlaced n=2,594 (broader est. 40–50%)' },
        { name: 'Tableau (PrepNPlaced)', pct: 13.4, cat: 'Data/BI', note: 'PrepNPlaced n=2,594 (broader est. 25–35%)' },
        { name: 'Excel (Broad Est.)', pct: 82.5, cat: 'Core', note: 'India portal mid-range (80%–85%)' },
        { name: 'SQL (Broad Est.)', pct: 67.5, cat: 'Core', note: 'India portal mid-range (60%–75%)' },
        { name: 'Power BI (Broad Est.)', pct: 45.0, cat: 'Data/BI', note: 'India portal mid-range (40%–50%)' },
        { name: 'Tableau (Broad Est.)', pct: 30.0, cat: 'Data/BI', note: 'India portal mid-range (25%–35%)' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [3.5, 5.5], gcc: [4.5, 8.5], prod: [7, 12] },
        { exp: '3–5 yrs (Mid)', svc: [6, 10], gcc: [11, 19], prod: [15, 26] },
        { exp: '6–9 yrs (Senior)', svc: [10, 16], gcc: [20, 32], prod: [24, 38] },
        { exp: '10+ yrs (Manager)', svc: [16, 24], gcc: [30, 48], prod: [36, 55] }
      ],
      cityRanges: {
        Bengaluru: { general: '₹4.5–15L', high: '₹18–30+L', midMid: 11.5, lowBar: 4.5, highBar: 30 },
        Hyderabad: { general: '₹4–13L', high: '₹15–26+L', midMid: 10.2, lowBar: 4, highBar: 26 },
        Mumbai: { general: '₹3.5–13L', high: '₹15–28L', midMid: 10.0, lowBar: 3.5, highBar: 28 },
        Noida: { general: '₹3.5–12L', high: '₹14–26L', midMid: 9.6, lowBar: 3.5, highBar: 26 },
        Pune: { general: '₹3.5–12L', high: '₹14–24L', midMid: 9.4, lowBar: 3.5, highBar: 24 },
        Chennai: { general: '₹3.5–11L', high: '₹13–20L', midMid: 8.5, lowBar: 3.5, highBar: 20 }
      }
    },
    {
      id: 'Business Analyst',
      code: 'BA',
      color: '#c77a1b',
      bgTint: '#fef6ea',
      hiristSlug: 'business-analyst',
      naukriSlug: 'business-analyst',
      cutshortSlug: 'business-analysis',
      corpusShareLabel: 'Core Track',
      corpusShareNum: 9.0,
      corpusNote: 'Not split separately in PrepNPlaced headline table',
      naukriVolume: 'High volume (350+ curated on Cutshort)',
      medianLabel: '₹9.5–11.0 LPA',
      medianSub: 'India national mid-range (broad overall ₹6.5–18L; tech-heavy BAs higher)',
      seniorityTilt: 'Balanced Mid-to-Senior (3–8 yrs)',
      fresherNote: 'Openings exist for domain graduates; SQL + BI tools lift offers markedly.',
      skillsMeta: 'Midpoints of reported India BA/DA job posting ranges (AccioJob / VSkills / Cutshort)',
      skills: [
        { name: 'Excel / Modeling', pct: 82.5, cat: 'Core', note: '80%–85% est. baseline requirement' },
        { name: 'SQL', pct: 67.5, cat: 'Core', note: '60%–75% — key technical pay filter' },
        { name: 'Power BI', pct: 45.0, cat: 'Data/BI', note: '40%–50% enterprise dashboarding' },
        { name: 'Agile / Scrum', pct: 35.0, cat: 'Process', note: '30%–40% est. sprint & BRD workflows' },
        { name: 'JIRA', pct: 30.0, cat: 'Process', note: '25%–35% est. story/backlog tracking' },
        { name: 'Tableau', pct: 30.0, cat: 'Data/BI', note: '25%–35% product & consulting BI' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [4, 6.5], gcc: [5, 9], prod: [7, 12] },
        { exp: '3–5 yrs (Mid)', svc: [7, 11], gcc: [12, 18], prod: [14, 22] },
        { exp: '6–9 yrs (Senior)', svc: [12, 18], gcc: [22, 32], prod: [25, 36] },
        { exp: '10+ yrs (Lead/Mgr)', svc: [18, 28], gcc: [32, 48], prod: [38, 60] }
      ],
      cityRanges: {
        Bengaluru: { general: '₹10.5–16L', high: '₹20–35+L', midMid: 13.2, lowBar: 5, highBar: 35 },
        Hyderabad: { general: '₹10.5–15L', high: '₹18–32L', midMid: 12.7, lowBar: 5, highBar: 32 },
        Mumbai: { general: '₹10–15L', high: '₹18–34L', midMid: 12.5, lowBar: 5, highBar: 34 },
        Noida: { general: '₹10–14.5L', high: '₹18–30L', midMid: 12.2, lowBar: 4.5, highBar: 30 },
        Pune: { general: '₹10–14L', high: '₹16–28L', midMid: 12.0, lowBar: 4.5, highBar: 28 },
        Chennai: { general: '₹10–13L', high: '₹15–26L', midMid: 11.5, lowBar: 4.5, highBar: 26 }
      }
    },
    {
      id: 'Data Scientist',
      code: 'DS',
      color: '#7c3aed',
      bgTint: '#f5f0ff',
      hiristSlug: 'data-scientist',
      naukriSlug: 'data-scientist',
      cutshortSlug: 'datascience',
      corpusShareLabel: '~4.4%',
      corpusShareNum: 4.4,
      corpusNote: '834 live postings (PrepNPlaced Oct/Nov corpus)',
      naukriVolume: '~3,300–9,700+ (combined w/ AI tags)',
      medianLabel: '₹12–16 LPA',
      medianSub: 'India aggregate CTC (PayMetric baseline ₹10.1–14.0L; top product ₹25–50+L)',
      seniorityTilt: 'Mid-to-Senior heavy (3–10 yrs)',
      fresherNote: 'Pure fresher DS seats are scarce; SQL/DA experience helps bridge in.',
      skillsMeta: 'Estimated mention rates in India DS job descriptions (midpoints of cited ranges)',
      skills: [
        { name: 'Python', pct: 90, cat: 'Core', note: 'Core modeling & EDA language' },
        { name: 'SQL', pct: 80, cat: 'Core', note: 'Warehouse extraction & feature joins' },
        { name: 'Scikit-learn / XGBoost', pct: 70, cat: 'ML/GenAI', note: 'Classical tabular ML stack' },
        { name: 'Stats / Hypothesis Test', pct: 65, cat: 'Core', note: 'Experimentation & causal inference' },
        { name: 'Cloud / MLOps', pct: 45, cat: 'Cloud/Infra', note: 'Production deployment & monitoring' },
        { name: 'RAG / GenAI', pct: 38, cat: 'ML/GenAI', note: 'Fast-rising LLM overlap in 2026' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [4, 6], gcc: [8, 14], prod: [9, 15] },
        { exp: '3–5 yrs (Mid)', svc: [9, 14], gcc: [18, 28], prod: [22, 38] },
        { exp: '6–9 yrs (Senior)', svc: [16, 22], gcc: [28, 48], prod: [35, 58] },
        { exp: '10+ yrs (Lead/Prin.)', svc: [22, 32], gcc: [45, 70], prod: [55, 90], plus: true }
      ],
      cityRanges: {
        Bengaluru: { general: '₹7–24L', high: '₹28–50+L', midMid: 19.0, lowBar: 7, highBar: 50 },
        Noida: { general: '₹6–22L', high: '₹25–45L', midMid: 17.0, lowBar: 6, highBar: 45 },
        Mumbai: { general: '₹6–20L', high: '₹22–42L', midMid: 16.0, lowBar: 6, highBar: 42 },
        Hyderabad: { general: '₹6–20L', high: '₹24–42L', midMid: 16.0, lowBar: 6, highBar: 42 },
        Pune: { general: '₹5.5–19L', high: '₹22–40L', midMid: 15.0, lowBar: 5.5, highBar: 40 },
        Chennai: { general: '₹5.5–19L', high: '₹22–40L', midMid: 15.0, lowBar: 5.5, highBar: 40 }
      }
    },
    {
      id: 'ML Engineer',
      code: 'ML',
      color: '#0891b2',
      bgTint: '#ecfeff',
      hiristSlug: 'machine-learning',
      naukriSlug: 'machine-learning-engineer',
      cutshortSlug: 'machine-learning-ml',
      corpusShareLabel: 'High Growth',
      corpusShareNum: 4.0,
      corpusNote: '700+ ML/AI listings on Cutshort; rapid MLOps expansion',
      naukriVolume: 'Growing (+15.5% YoY wage growth)',
      medianLabel: '₹14.7 LPA',
      medianSub: 'PayMetric Labs India ML/AI median (₹14.2–15.4L; senior product ₹35–80+L)',
      seniorityTilt: 'Mid-heavy (3–7 yrs production focus)',
      fresherNote: 'Requires strong software engineering & deployment basics beyond notebooks.',
      skillsMeta: 'Estimated mention rates in India ML Engineer postings (midpoints of cited ranges)',
      skills: [
        { name: 'Python', pct: 95, cat: 'Core', note: 'Primary production ML language' },
        { name: 'PyTorch / TensorFlow', pct: 65, cat: 'ML/GenAI', note: 'Deep learning & training frameworks' },
        { name: 'SQL / Data Pipelines', pct: 60, cat: 'Core', note: 'Feature stores & data prep' },
        { name: 'MLOps / Cloud / Docker', pct: 50, cat: 'Cloud/Infra', note: 'MLflow, Kubeflow, AWS/GCP/Azure' },
        { name: 'Model Serving / APIs', pct: 45, cat: 'Cloud/Infra', note: 'FastAPI, latency optimization' },
        { name: 'LLM Fine-tuning', pct: 38, cat: 'ML/GenAI', note: 'LoRA/PEFT, evals & quantization' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [4, 8.5], gcc: [10, 18], prod: [12, 22] },
        { exp: '3–5 yrs (Mid)', svc: [12, 18], gcc: [25, 42], prod: [32, 55] },
        { exp: '6–9 yrs (Senior)', svc: [20, 28], gcc: [40, 68], prod: [48, 80] },
        { exp: '10+ yrs (Lead/Staff)', svc: [28, 38], gcc: [58, 90], prod: [65, 110], plus: true }
      ],
      cityRanges: {
        Bengaluru: { general: '₹8–24L', high: '₹28–60+L', midMid: 20.0, lowBar: 8, highBar: 60 },
        Hyderabad: { general: '₹7–20L', high: '₹24–52L', midMid: 17.5, lowBar: 7, highBar: 52 },
        Mumbai: { general: '₹7–20L', high: '₹24–50L', midMid: 17.0, lowBar: 7, highBar: 50 },
        Noida: { general: '₹6.5–18L', high: '₹20–42L', midMid: 15.0, lowBar: 6.5, highBar: 42 },
        Pune: { general: '₹6.5–17L', high: '₹19–40L', midMid: 14.5, lowBar: 6.5, highBar: 40 },
        Chennai: { general: '₹6–16L', high: '₹18–38L', midMid: 13.5, lowBar: 6, highBar: 38 }
      }
    },
    {
      id: 'AI Engineer',
      code: 'AI',
      color: '#be185d',
      bgTint: '#fdf2f8',
      hiristSlug: 'generative-ai',
      naukriSlug: 'ai-engineer',
      cutshortSlug: 'artificial-intelligence-ai',
      corpusShareLabel: 'Fastest Rising',
      corpusShareNum: 4.2,
      corpusNote: '32%–59% YoY surge in AI/GenAI descriptions',
      naukriVolume: 'High scarcity (~53% reported skill deficit)',
      medianLabel: '₹18–25 LPA',
      medianSub: 'India GenAI/LLM median range (+20–40% premium over classical ML)',
      seniorityTilt: 'Mid-to-Senior heavy (3–12+ yrs)',
      fresherNote: 'Fewer pure fresher postings; shipped RAG/agent portfolios stand out sharply.',
      skillsMeta: 'Estimated mention rates in India AI / GenAI Engineer postings (2026 trends)',
      skills: [
        { name: 'Python', pct: 95, cat: 'Core', note: 'Primary GenAI orchestration language' },
        { name: 'RAG & Vector DBs', pct: 60, cat: 'ML/GenAI', note: 'Pinecone, Chroma, Milvus, FAISS' },
        { name: 'LangChain / LlamaIndex', pct: 50, cat: 'ML/GenAI', note: 'LLM pipelines & agentic graphs' },
        { name: 'PyTorch (Fine-tuning)', pct: 45, cat: 'ML/GenAI', note: 'Model adaptation & inference' },
        { name: 'Agentic AI / LangGraph', pct: 38, cat: 'ML/GenAI', note: 'Multi-agent workflows, CrewAI/AutoGen' },
        { name: 'LLMOps / Cloud APIs', pct: 35, cat: 'Cloud/Infra', note: 'Eval, guardrails, AWS/Azure/GCP' }
      ],
      bands: [
        { exp: '0–2 yrs (Entry)', svc: [5, 9], gcc: [12, 20], prod: [12, 22] },
        { exp: '3–5 yrs (Mid)', svc: [12, 18], gcc: [24, 42], prod: [35, 60] },
        { exp: '6–9 yrs (Senior)', svc: [20, 30], gcc: [45, 75], prod: [50, 85] },
        { exp: '10+ yrs (Architect)', svc: [28, 42], gcc: [65, 110], prod: [80, 140], plus: true }
      ],
      cityRanges: {
        Bengaluru: { general: '₹10–28L', high: '₹32–80+L', midMid: 24.0, lowBar: 10, highBar: 80 },
        Hyderabad: { general: '₹9–24L', high: '₹28–65+L', midMid: 21.0, lowBar: 9, highBar: 65 },
        Mumbai: { general: '₹9–24L', high: '₹26–65L', midMid: 20.5, lowBar: 9, highBar: 65 },
        Noida: { general: '₹8–22L', high: '₹24–55L', midMid: 18.5, lowBar: 8, highBar: 55 },
        Pune: { general: '₹8–20L', high: '₹22–50L', midMid: 17.5, lowBar: 8, highBar: 50 },
        Chennai: { general: '₹7.5–18L', high: '₹20–45L', midMid: 16.0, lowBar: 7.5, highBar: 45 }
      }
    }
  ];

  // Skill offer premiums across India (PayMetric Labs & synthesized market tiers)
  const SKILL_PREMIUMS = [
    { skill: 'GenAI / RAG / LLMs', tier: 'Tier 1', val: 48, range: '+40% to +56%', note: 'Steepest scarcity premium over generalist IT roles' },
    { skill: 'MLOps / LLMOps', tier: 'Tier 1', val: 25, range: '+15% to +35%', note: 'Production serving, monitoring & CI/CD for ML' },
    { skill: 'Databricks', tier: 'Tier 2', val: 19, range: '+19%', note: 'Lakehouse architecture & Unity Catalog (PayMetric)' },
    { skill: 'Apache Kafka', tier: 'Tier 2', val: 18, range: '+18%', note: 'Real-time event streaming pipelines (PayMetric)' },
    { skill: 'Snowflake', tier: 'Tier 2', val: 16, range: '+12% to +20%', note: 'Cloud data warehouse optimization (PayMetric)' },
    { skill: 'dbt', tier: 'Tier 2', val: 15.5, range: '+15% to +16%', note: 'Modern analytics engineering layer (PayMetric)' },
    { skill: 'Apache Spark', tier: 'Tier 2', val: 14, range: '+14%', note: 'Distributed PySpark / big data (PayMetric)' },
    { skill: 'SQL / Python / Power BI', tier: 'Tier 3', val: 15, range: '+10% to +20%', note: 'Foundational analyst stack baseline lift' }
  ];

  const ARCHETYPE_PROFILES = [
    {
      type: 'Service',
      title: 'IT Services & Consulting',
      color: '#64748b',
      pay: 'Mid (3–5y): DE ₹8–15L · DA ₹6–10L · AI/ML ₹12–18L',
      focus: 'Client delivery, cloud migrations, enterprise BI/ETL modernization, and managed AI integrations.',
      growth: 'High hiring volume and structured bands; typical annual increments 4.5%–9% unless moving up tiers.',
      citySplit: 'National pay bands across all 6 hubs (TCS, Infosys, Wipro, HCLTech, Cognizant, Capgemini, Persistent, Coforge).',
      skills: ['SQL', 'Python', 'Azure / ADF', 'PySpark', 'Databricks', 'Snowflake', 'Power BI', 'ETL']
    },
    {
      type: 'GCC',
      title: 'GCCs / Captives',
      color: '#2563eb',
      pay: 'Mid (3–5y): DE ₹15–25L · DA ₹11–19L · AI/ML ₹24–42L',
      focus: 'Global internal platforms for BFSI, healthcare, retail, automotive & semiconductor leaders. ~64% of new GCC roles cite AI/data.',
      growth: 'Strong fixed cash + steady bonuses; senior bands often include parent-company RSUs and stronger WLB.',
      citySplit: 'HYD leads healthcare/BFSI captives; BLR leads retail/tech; Pune leads auto/BFSI; MUM leads banking; CHN leads auto/SaaS; NOI leads enterprise software.',
      skills: ['Azure / AWS / GCP', 'Databricks', 'Snowflake', 'Kafka', 'Airflow', 'Python', 'MLOps', 'GenAI / RAG']
    },
    {
      type: 'Product',
      title: 'Product / Big Tech / Unicorns',
      color: '#0f766e',
      pay: 'Mid (3–5y): DE ₹15–28L · DA ₹15–26L · AI/ML ₹32–60+L',
      focus: 'High-scale consumer products, real-time analytics, low-latency ML inference, and core GenAI/agentic platforms.',
      growth: 'Highest total-comp ceilings driven by RSUs and ESOPs; moving from IT Services → Product/GCC can yield 60%–150% jumps.',
      citySplit: 'Bengaluru holds the top volume & RSU ceiling, followed by Hyderabad, NCR/Noida, and Mumbai FinTech.',
      skills: ['Distributed Systems', 'Spark / Kafka', 'PyTorch', 'RAG / LLMs', 'dbt', 'Snowflake / BigQuery', 'MLOps', 'Product Analytics']
    }
  ];

  // Live portal URL builders with optional weekly freshness filter (days: '7' | '15' | '30' | 'all')
  // Verified URL parameters:
  // - Naukri: jobAge=7|15|30
  // - LinkedIn: f_TPR=r604800 (7d) | r1209600 (14d) | r2592000 (30d)
  // - Indeed India: fromage=7|14|30
  // - Hirist & Cutshort: clean role/city listing slugs (no undocumented query params appended)
  function getPortalLinks(roleId, cityId, daysWindow) {
    const r = ROLES.find(x => x.id === roleId);
    const c = CITIES.find(x => x.id === cityId);
    const win = daysWindow || 'all';

    const roleKeyword = r ? r.id : 'Data AI Analytics';
    const cityKeyword = c ? c.id : 'India';

    const hiristUrl = r && c
      ? `https://www.hirist.com/${r.hiristSlug}-jobs-in-${c.hiristSlug}`
      : r
        ? `https://www.hirist.com/k/${r.hiristSlug}-jobs`
        : 'https://www.hirist.com/c/data-engineering';

    const naukriBase = r && c
      ? `https://www.naukri.com/${r.naukriSlug}-jobs-in-${c.naukriSlug}`
      : r
        ? `https://www.naukri.com/${r.naukriSlug}-jobs`
        : 'https://www.naukri.com/data-engineer-jobs';
    const nParams = new URLSearchParams();
    if (r && c) {
      nParams.set('k', r.id.toLowerCase());
      nParams.set('l', c.naukriSlug);
    }
    if (win === '7' || win === '15' || win === '30') nParams.set('jobAge', win);
    const naukriUrl = nParams.toString() ? `${naukriBase}?${nParams.toString()}` : naukriBase;

    const cutshortUrl = r && c
      ? `https://cutshort.io/jobs/${r.cutshortSlug}-jobs-in-${c.cutshortSlug}`
      : r
        ? `https://cutshort.io/jobs/${r.cutshortSlug}-jobs`
        : 'https://cutshort.io/jobs/data-engineering-jobs';

    const liParams = new URLSearchParams({
      keywords: roleKeyword,
      location: cityKeyword === 'India' ? 'India' : cityKeyword + ', India',
      sortBy: 'DD'
    });
    if (win === '7') liParams.set('f_TPR', 'r604800');
    else if (win === '15') liParams.set('f_TPR', 'r1209600');
    else if (win === '30') liParams.set('f_TPR', 'r2592000');
    const linkedinUrl = `https://www.linkedin.com/jobs/search/?${liParams.toString()}`;

    const inParams = new URLSearchParams({
      q: roleKeyword,
      l: cityKeyword === 'India' ? 'India' : cityKeyword
    });
    if (win === '7') inParams.set('fromage', '7');
    else if (win === '15') inParams.set('fromage', '14');
    else if (win === '30') inParams.set('fromage', '30');
    const indeedUrl = `https://in.indeed.com/jobs?${inParams.toString()}`;

    return { hiristUrl, naukriUrl, cutshortUrl, linkedinUrl, indeedUrl };
  }

  // Verified 6-city Employer Directory (nominative identification only; links go straight to public portals/careers)
  const EMPLOYERS = [
    // IT Services & Consulting
    { name: 'TCS', type: 'Service', cities: ['Mumbai', 'Pune', 'Hyderabad', 'Bengaluru', 'Chennai', 'Noida'], roles: ['DE', 'DA', 'BA', 'DS', 'ML', 'AI'], compText: 'DE ₹6.8–7.5L avg · Mid ₹8–13L', compSort: 7, basis: 'Reported', skills: ['SQL', 'Python', 'AWS', 'Azure', 'Spark', 'ETL'], url: 'https://www.tcs.com/careers' },
    { name: 'Infosys', type: 'Service', cities: ['Bengaluru', 'Pune', 'Hyderabad', 'Chennai', 'Noida', 'Mumbai'], roles: ['DE', 'DA', 'BA', 'DS', 'ML', 'AI'], compText: 'DE ₹7.8–8.7L avg · Mid ₹8–13L', compSort: 8, basis: 'Reported', skills: ['Python', 'SQL', 'PySpark', 'Azure', 'ETL'], url: 'https://www.infosys.com/careers.html' },
    { name: 'Wipro', type: 'Service', cities: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Noida', 'Mumbai'], roles: ['DE', 'DA', 'BA', 'DS', 'ML', 'AI'], compText: 'DE ₹5.5–8.5L avg', compSort: 6.5, basis: 'Reported', skills: ['SQL', 'Python', 'ETL', 'Azure', 'Power BI'], url: 'https://careers.wipro.com/' },
    { name: 'HCLTech', type: 'Service', cities: ['Noida', 'Chennai', 'Bengaluru', 'Hyderabad', 'Pune'], roles: ['DE', 'DA', 'BA', 'DS', 'AI'], compText: '₹6–15L (Service Tier Ref.)', compSort: 8, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'Azure', 'AWS', 'Power BI'], url: 'https://www.hcltech.com/careers' },
    { name: 'Cognizant', type: 'Service', cities: ['Chennai', 'Pune', 'Hyderabad', 'Bengaluru', 'Mumbai', 'Noida'], roles: ['DE', 'DA', 'BA', 'DS', 'ML'], compText: 'DE ₹7.7–8.5L avg (mid ₹11–14L)', compSort: 8.2, basis: 'Reported', skills: ['SQL', 'Python', 'AWS', 'Azure', 'Spark'], url: 'https://careers.cognizant.com/india-en/' },
    { name: 'Capgemini', type: 'Service', cities: ['Mumbai', 'Pune', 'Bengaluru', 'Hyderabad', 'Chennai', 'Noida'], roles: ['DE', 'DA', 'BA', 'DS', 'AI'], compText: 'DE ₹8.3–9.2L avg (sr up to ₹27.5L)', compSort: 9, basis: 'Reported', skills: ['Python', 'PySpark', 'SQL', 'Azure', 'Databricks'], url: 'https://www.capgemini.com/in-en/careers/' },
    { name: 'LTIMindtree', type: 'Service', cities: ['Mumbai', 'Pune', 'Bengaluru', 'Hyderabad', 'Chennai'], roles: ['DE', 'DA', 'DS', 'AI'], compText: '₹8–22L (Service Tier Ref.)', compSort: 12, basis: 'Tier Ref.', skills: ['Azure', 'GCP', 'Databricks', 'GenAI'], url: 'https://www.ltimindtree.com/careers/' },
    { name: 'Accenture', type: 'Service', cities: ['Bengaluru', 'Hyderabad', 'Mumbai', 'Pune', 'Chennai', 'Noida'], roles: ['DE', 'DA', 'BA', 'DS', 'ML', 'AI'], compText: 'DE ₹9–10L avg (mid ₹12–15L)', compSort: 9.5, basis: 'Reported', skills: ['Python', 'SQL', 'PySpark', 'AWS', 'Azure', 'Databricks'], url: 'https://www.accenture.com/in-en/careers' },
    { name: 'Deloitte', type: 'Service', cities: ['Hyderabad', 'Bengaluru', 'Mumbai', 'Pune', 'Chennai'], roles: ['DE', 'DA', 'BA', 'DS', 'AI'], compText: 'DE ₹13.3–14.7L avg (5+y ₹18–25L)', compSort: 14, basis: 'Reported', skills: ['Snowflake', 'Databricks', 'SQL', 'Python', 'Power BI'], url: 'https://www2.deloitte.com/in/en/careers.html' },
    { name: 'Persistent Systems', type: 'Service', cities: ['Pune', 'Hyderabad', 'Bengaluru', 'Mumbai'], roles: ['DE', 'DA', 'AI'], compText: 'Sr DE ₹14–20L (Tier Ref.)', compSort: 14, basis: 'Tier Ref.', skills: ['GCP', 'BigQuery', 'IICS', 'Python', 'GenAI'], url: 'https://www.persistent.com/careers/' },
    { name: 'Coforge', type: 'Service', cities: ['Noida', 'Hyderabad', 'Pune', 'Bengaluru'], roles: ['DE', 'AI', 'ML'], compText: 'Sr DE up to ₹27.5L', compSort: 18, basis: 'Reported', skills: ['Azure', 'AWS', 'SQL', 'GenAI', 'RAG'], url: 'https://www.coforge.com/careers' },
    { name: 'Fractal Analytics', type: 'Service', cities: ['Mumbai', 'Bengaluru', 'Pune', 'Noida', 'Chennai'], roles: ['DA', 'DS', 'ML', 'AI', 'DE'], compText: '₹12–35L (Analytics Cons. Ref.)', compSort: 18, basis: 'Tier Ref.', skills: ['Python', 'SQL', 'ML', 'GenAI', 'Cloud'], url: 'https://fractal.ai/careers/' },
    { name: 'Tiger Analytics', type: 'Service', cities: ['Chennai', 'Hyderabad', 'Bengaluru', 'Mumbai'], roles: ['DA', 'BA', 'DS', 'DE', 'AI'], compText: '₹12–35L (Analytics Cons. Ref.)', compSort: 17, basis: 'Tier Ref.', skills: ['Python', 'SQL', 'PySpark', 'GenAI', 'Pricing'], url: 'https://www.tigeranalytics.com/careers/' },
    { name: 'LatentView Analytics', type: 'Service', cities: ['Chennai', 'Bengaluru'], roles: ['DA', 'BA', 'DS', 'DE'], compText: '₹8–24L (Analytics Cons. Ref.)', compSort: 13, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'Power BI', 'ML'], url: 'https://www.latentview.com/careers/' },
    { name: 'EXL Service', type: 'Service', cities: ['Noida', 'Pune', 'Bengaluru', 'Hyderabad', 'Chennai'], roles: ['DA', 'BA', 'DS', 'DE'], compText: '₹8–24L (Analytics Cons. Ref.)', compSort: 13, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'AWS', 'Power BI', 'ML'], url: 'https://www.exlservice.com/careers' },
    { name: 'Genpact', type: 'Service', cities: ['Noida', 'Hyderabad', 'Bengaluru', 'Mumbai', 'Pune'], roles: ['DA', 'BA', 'DS', 'DE', 'AI'], compText: '₹7–22L (Analytics Cons. Ref.)', compSort: 12, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'Excel', 'Azure', 'GenAI'], url: 'https://www.genpact.com/careers' },
    { name: 'Nagarro', type: 'Service', cities: ['Noida', 'Pune', 'Bengaluru', 'Hyderabad'], roles: ['DE', 'DS', 'ML', 'AI'], compText: '₹12–28L (Tier Ref.)', compSort: 15, basis: 'Tier Ref.', skills: ['Python', 'Cloud', 'Databricks', 'GenAI'], url: 'https://www.nagarro.com/en/careers' },
    { name: 'KPMG India', type: 'Service', cities: ['Pune', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Noida', 'Chennai'], roles: ['DE', 'DA', 'BA', 'AI'], compText: '₹12–28L (Advisory Ref.)', compSort: 15, basis: 'Tier Ref.', skills: ['Azure', 'Microsoft Fabric', 'Databricks', 'PySpark'], url: 'https://kpmg.com/in/en/home/careers.html' },

    // GCCs / Captives
    { name: 'Walmart Global Tech', type: 'GCC', cities: ['Bengaluru', 'Chennai'], roles: ['DE', 'DA', 'DS', 'ML', 'AI'], compText: 'DE ₹32–50L TC (Base ₹25–36L)', compSort: 32, basis: 'Reported', skills: ['Spark', 'Kafka', 'GCP', 'Azure', 'Python'], url: 'https://careers.walmart.com/' },
    { name: 'JPMorgan Chase', type: 'GCC', cities: ['Mumbai', 'Bengaluru', 'Hyderabad'], roles: ['DE', 'DA', 'BA', 'DS', 'ML'], compText: 'DE ₹22–38L TC (VP ₹40–50+L)', compSort: 22, basis: 'Reported', skills: ['Python', 'SQL', 'Spark', 'AWS', 'Kafka'], url: 'https://careers.jpmorgan.com/' },
    { name: 'Wells Fargo', type: 'GCC', cities: ['Hyderabad', 'Bengaluru', 'Chennai'], roles: ['DE', 'DA', 'BA', 'DS', 'ML'], compText: 'DE ₹18–35L TC', compSort: 18, basis: 'Reported', skills: ['Spark', 'Kafka', 'SQL', 'AWS', 'Azure'], url: 'https://www.wellsfargojobs.com/' },
    { name: 'Morgan Stanley', type: 'GCC', cities: ['Mumbai', 'Bengaluru'], roles: ['DE', 'DA', 'DS', 'ML'], compText: '₹22–45L (GCC Tier Ref.)', compSort: 26, basis: 'Tier Ref.', skills: ['Python', 'SQL', 'Spark', 'Risk ML'], url: 'https://www.morganstanley.com/people-opportunities' },
    { name: 'Barclays', type: 'GCC', cities: ['Pune', 'Mumbai', 'Chennai'], roles: ['DE', 'DA', 'BA', 'DS'], compText: '₹18–36L (GCC Tier Ref.)', compSort: 20, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'AWS', 'PySpark', 'Risk'], url: 'https://home.barclays/careers/' },
    { name: 'HSBC', type: 'GCC', cities: ['Pune', 'Hyderabad', 'Bengaluru'], roles: ['DE', 'DA', 'BA', 'DS'], compText: '₹16–32L (GCC Tier Ref.)', compSort: 18, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'GCP', 'Azure', 'Power BI'], url: 'https://www.hsbc.com/careers' },
    { name: 'BNY Mellon', type: 'GCC', cities: ['Pune', 'Chennai'], roles: ['DE', 'DA', 'BA', 'DS', 'AI'], compText: '₹16–34L (GCC Tier Ref.)', compSort: 19, basis: 'Tier Ref.', skills: ['Python', 'SQL', 'Snowflake', 'AI/ML'], url: 'https://www.bny.com/corporate/global/en/careers.html' },
    { name: 'Mastercard', type: 'GCC', cities: ['Pune', 'Mumbai'], roles: ['DE', 'DA', 'DS', 'ML', 'AI'], compText: '₹20–42L (GCC Tier Ref.)', compSort: 24, basis: 'Tier Ref.', skills: ['Spark', 'Kafka', 'Python', 'SQL', 'ML'], url: 'https://careers.mastercard.com/' },
    { name: 'John Deere', type: 'GCC', cities: ['Pune'], roles: ['DE', 'DA', 'DS', 'ML'], compText: '₹15–32L (GCC Tier Ref.)', compSort: 17, basis: 'Tier Ref.', skills: ['AWS', 'Databricks', 'Python', 'SQL'], url: 'https://careers.deere.com/' },
    { name: 'Standard Chartered GBS', type: 'GCC', cities: ['Chennai', 'Bengaluru', 'Mumbai'], roles: ['DE', 'DA', 'BA', 'DS'], compText: '₹16–34L (GCC Tier Ref.)', compSort: 19, basis: 'Tier Ref.', skills: ['SQL', 'Python', 'AWS', 'Kafka', 'BI'], url: 'https://www.sc.com/en/careers/' },
    { name: 'Ford India', type: 'GCC', cities: ['Chennai'], roles: ['DE', 'DA', 'DS', 'ML'], compText: '₹15–30L (GCC Tier Ref.)', compSort: 17, basis: 'Tier Ref.', skills: ['GCP', 'BigQuery', 'Python', 'SQL'], url: 'https://corporate.ford.com/careers.html' },
    { name: 'PayPal', type: 'GCC', cities: ['Chennai', 'Bengaluru'], roles: ['DE', 'DA', 'DS', 'ML', 'AI'], compText: '₹24–48L (GCC Tier Ref.)', compSort: 28, basis: 'Tier Ref.', skills: ['Spark', 'Kafka', 'Python', 'SQL', 'ML'], url: 'https://careers.pypl.com/' },
    { name: 'Optum (UHG)', type: 'GCC', cities: ['Hyderabad', 'Noida', 'Bengaluru', 'Pune', 'Chennai'], roles: ['DE', 'DA', 'BA', 'DS', 'AI'], compText: 'DE ₹16–30L TC', compSort: 16, basis: 'Reported', skills: ['Azure', 'AWS', 'Databricks', 'SQL', 'GenAI'], url: 'https://careers.unitedhealthgroup.com/' },
    { name: 'Vanguard', type: 'GCC', cities: ['Hyderabad'], roles: ['DE', 'DA', 'DS'], compText: 'DE ₹18–32L TC', compSort: 18, basis: 'Reported', skills: ['AWS', 'Python', 'SQL', 'Spark'], url: 'https://www.vanguardjobs.com/' },
    { name: 'The Hartford', type: 'GCC', cities: ['Hyderabad'], roles: ['DE', 'DS', 'ML', 'AI'], compText: '₹14–55L (GCC Tier Ref.)', compSort: 20, basis: 'Tier Ref.', skills: ['Python', 'ML', 'AI / LLM', 'Data Engineering'], url: 'https://www.thehartford.com/careers' },
    { name: 'Bristol Myers Squibb', type: 'GCC', cities: ['Hyderabad'], roles: ['DE', 'DA', 'DS'], compText: '₹14–25L (GCC Tier Ref.)', compSort: 16, basis: 'Tier Ref.', skills: ['AWS', 'Databricks', 'PySpark', 'Python', 'SQL'], url: 'https://careers.bms.com/' },
    { name: 'Amgen', type: 'GCC', cities: ['Hyderabad'], roles: ['DE', 'BA', 'DS'], compText: '₹20–35L (GCC Tier Ref.)', compSort: 20, basis: 'Tier Ref.', skills: ['AWS', 'Python', 'SQL', 'Salesforce'], url: 'https://careers.amgen.com/' },
    { name: 'TIAA Global Business Services', type: 'GCC', cities: ['Pune', 'Mumbai'], roles: ['BA', 'AI', 'ML', 'DE'], compText: '₹18–40L (GCC Tier Ref.)', compSort: 22, basis: 'Tier Ref.', skills: ['GenAI', 'ML', 'SQL', 'Agile'], url: 'https://careers.tiaa.org/' },
    { name: 'Expedia Group', type: 'GCC', cities: ['Noida', 'Bengaluru'], roles: ['DE', 'DA', 'DS', 'ML'], compText: '₹22–48L (GCC Tier Ref.)', compSort: 26, basis: 'Tier Ref.', skills: ['Python', 'SQL', 'Spark', 'AWS', 'ML'], url: 'https://lifeatexpediagroup.com/' },
    { name: 'Intel', type: 'GCC', cities: ['Bengaluru'], roles: ['DE', 'ML', 'AI'], compText: '₹23–40L (GCC Tier Ref.)', compSort: 24, basis: 'Tier Ref.', skills: ['Azure', 'Databricks', 'Python', 'AI/ML'], url: 'https://jobs.intel.com/' },
    { name: 'KLA', type: 'GCC', cities: ['Chennai'], roles: ['ML', 'AI', 'DS'], compText: '₹22–45L (GCC Tier Ref.)', compSort: 25, basis: 'Tier Ref.', skills: ['Deep Learning', 'Computer Vision', 'RAG', 'LLMs'], url: 'https://www.kla.com/careers' },

    // Product / Big Tech / Unicorns
    { name: 'Google', type: 'Product', cities: ['Bengaluru', 'Hyderabad', 'Mumbai', 'Pune'], roles: ['DE', 'DA', 'DS', 'ML', 'AI'], compText: 'DE ₹50–70+L TC (Base ₹35–45L)', compSort: 50, basis: 'Reported', skills: ['GCP', 'BigQuery', 'Spark', 'Python', 'AI / LLM'], url: 'https://www.google.com/about/careers/applications/' },
    { name: 'Microsoft', type: 'Product', cities: ['Hyderabad', 'Bengaluru', 'Noida'], roles: ['DE', 'DA', 'DS', 'ML', 'AI'], compText: 'DE ₹50–65+L TC (Sr Base ₹38–48L)', compSort: 50, basis: 'Reported', skills: ['Azure', 'Databricks', 'SQL', 'Python', 'GenAI'], url: 'https://careers.microsoft.com/' },
    { name: 'Amazon', type: 'Product', cities: ['Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Mumbai'], roles: ['DE', 'DA', 'BA', 'DS', 'ML', 'AI'], compText: 'DE ₹45–55+L TC (L5 Base ₹35–42L)', compSort: 45, basis: 'Reported', skills: ['AWS', 'Spark', 'SQL', 'Python', 'Redshift'], url: 'https://www.amazon.jobs/en/locations/india' },
    { name: 'Adobe', type: 'Product', cities: ['Noida', 'Bengaluru'], roles: ['DE', 'DS', 'ML', 'AI'], compText: '₹30–65+L (Product Tier Ref.)', compSort: 36, basis: 'Tier Ref.', skills: ['Python', 'PyTorch', 'GenAI', 'LLMs', 'Cloud'], url: 'https://careers.adobe.com/' },
    { name: 'Apple Inc.', type: 'Product', cities: ['Hyderabad', 'Bengaluru'], roles: ['DE', 'ML', 'AI'], compText: '₹45–80+L (Product Tier Ref.)', compSort: 45, basis: 'Tier Ref.', skills: ['Spark', 'Distributed Systems', 'Python'], url: 'https://jobs.apple.com/en-in/search' },
    { name: 'Flipkart', type: 'Product', cities: ['Bengaluru'], roles: ['DE', 'DA', 'BA', 'DS', 'ML'], compText: 'DE ₹18–55+L TC (w/ RSUs)', compSort: 25, basis: 'Reported', skills: ['Spark', 'Flink', 'Kafka', 'Airflow', 'Python'], url: 'https://www.flipkartcareers.com/' },
    { name: 'Swiggy', type: 'Product', cities: ['Bengaluru'], roles: ['DE', 'DA', 'DS', 'ML'], compText: 'DE ₹18–55+L TC (w/ RSUs)', compSort: 25, basis: 'Reported', skills: ['Spark', 'Kafka', 'Airflow', 'Snowflake', 'Python'], url: 'https://careers.swiggy.com/' },
    { name: 'PhonePe', type: 'Product', cities: ['Bengaluru', 'Pune'], roles: ['DE', 'DA', 'DS', 'ML'], compText: 'DE ₹18–55+L TC (w/ ESOPs)', compSort: 26, basis: 'Reported', skills: ['Kafka', 'Spark', 'Flink', 'Airflow', 'dbt'], url: 'https://www.phonepe.com/careers/' },
    { name: 'Razorpay', type: 'Product', cities: ['Bengaluru'], roles: ['DE', 'DA', 'DS', 'ML'], compText: 'DE ₹18–55+L TC (w/ ESOPs)', compSort: 26, basis: 'Reported', skills: ['Kafka', 'Spark', 'Airflow', 'dbt', 'AWS'], url: 'https://razorpay.com/jobs/' },
    { name: 'UKG', type: 'Product', cities: ['Noida', 'Pune'], roles: ['DS', 'ML', 'AI', 'DE'], compText: '₹22–48L (Product Tier Ref.)', compSort: 26, basis: 'Tier Ref.', skills: ['Data Science', 'Machine Learning', 'AI', 'Python'], url: 'https://www.ukg.com/careers' },
    { name: 'ServiceTitan', type: 'Product', cities: ['Bengaluru'], roles: ['DE', 'DA'], compText: '₹32–55+L (Product Tier Ref.)', compSort: 32, basis: 'Tier Ref.', skills: ['Snowflake', 'Distributed Systems'], url: 'https://www.servicetitan.com/careers' },
    { name: 'MakeMyTrip', type: 'Product', cities: ['Bengaluru', 'Noida'], roles: ['DE', 'DA', 'DS'], compText: '₹28–45L (Product Tier Ref.)', compSort: 28, basis: 'Tier Ref.', skills: ['Spark', 'SQL', 'Python'], url: 'https://careers.makemytrip.com/' },
    { name: 'Mindtickle', type: 'Product', cities: ['Pune', 'Bengaluru'], roles: ['ML', 'AI', 'DS', 'DE'], compText: '₹20–45L (Product Tier Ref.)', compSort: 24, basis: 'Tier Ref.', skills: ['ML', 'RAG', 'LLMs', 'FastAPI'], url: 'https://www.mindtickle.com/careers/' }
  ];

  // Snapshot metadata (weekly cadence excluding the latest 2 volatile days)
  const SNAPSHOT_META = {
    weekLabel: 'Dec 15–22, 2026',
    updatedDate: '2026-12-22',
    cadenceNote: 'Weekly snapshot (excludes latest 2 days). Outbound Apply links redirect straight to official career pages and live public job-search portals.'
  };

  return {
    SNAPSHOT_META,
    CITIES,
    ROLES,
    SKILL_PREMIUMS,
    ARCHETYPE_PROFILES,
    EMPLOYERS,
    getPortalLinks
  };
})();
