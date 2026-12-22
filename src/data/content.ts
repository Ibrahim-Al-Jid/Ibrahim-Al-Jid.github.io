// Single source of truth for site copy, EN + AR.
// Anything wrapped like ⟦PENDING: ...⟧ waits on Ibrahim's answer and must not ship.

export type Lang = 'en' | 'ar';

export const profile = {
  name: 'Ibrahim Hamdy',
  nameAr: 'إبراهيم حمدي',
  email: 'ihamdy1552005@gmail.com',
  github: 'https://github.com/Ibrahim-Al-Jid',
  linkedin: 'https://www.linkedin.com/in/ibrahim-al-jid',
  whatsapp: '', // ⟦PENDING: phone on site yes/no⟧
  avatar: '/assets/avatar.png',
  cvBase: '/cv', // per-track PDFs land here: /cv/ibrahim-hamdy-<track>.pdf ⟦PENDING: tracks⟧
};

export const hero = {
  en: {
    eyebrow: 'AI Engineer · Cairo, Egypt',
    titleA: 'I build AI agents',
    titleB: 'and the production software around them.',
    sub: 'Final-year student at the Faculty of Computers and Information, Helwan National University. Multi-agent systems, full-stack products, and machine learning with honest, measured results.',
    ctaWork: 'View my work',
    ctaCv: 'Download CV',
    ctaGithub: 'GitHub',
  },
  ar: {
    eyebrow: 'مهندس ذكاء اصطناعي · القاهرة، مصر',
    titleA: 'أبني وكلاء ذكاء اصطناعي',
    titleB: 'والبرمجيات الإنتاجية التي تعمل حولهم.',
    sub: 'طالب سنة نهائية بكلية الحاسبات والمعلومات، جامعة حلوان الأهلية. أنظمة متعددة الوكلاء، منتجات متكاملة، وتعلم آلي بنتائج مقاسة بصدق.',
    ctaWork: 'شاهد أعمالي',
    ctaCv: 'حمّل السيرة الذاتية',
    ctaGithub: 'جيت هاب',
  },
};

export type AgentCard = {
  slug: string;
  image: string;
  name: string;
  nameAr: string;
  badge?: { en: string; ar: string };
  privateRepo?: boolean;
  repo?: string;
  tagline: { en: string; ar: string };
  points: { en: string; ar: string }[];
  stack: string[];
  metrics: { value: number; suffix: string; label: { en: string; ar: string }; decimals?: number }[];
};

export const agents: AgentCard[] = [
  {
    slug: 'basira',
    image: '/assets/projects/basira.svg',
    name: 'Basira',
    nameAr: 'بصيرة',
    badge: { en: 'Flagship project', ar: 'المشروع الرئيسي' },
    repo: 'https://github.com/Ibrahim-Al-Jid/Basira',
    tagline: {
      en: 'Multi-agent security review for web projects',
      ar: 'مراجعة أمنية متعددة الوكلاء لمشاريع الويب',
    },
    points: [
      { en: 'Five LangGraph agent roles run a catalog of 114 defensive checks; 44 of 75 documented vulnerability subdomains are covered, and the 31 gaps are listed', ar: 'خمسة أدوار وكلاء LangGraph تنفذ كتالوجًا من 114 فحصًا دفاعيًا؛ تغطي 44 من 75 نوعًا فرعيًا موثقًا من الثغرات، والفجوات الـ31 الباقية مدرجة صراحة' },
      { en: 'Bilingual reports in Arabic and English with redacted evidence, line numbers and fixes, exported as HTML, JSON and PDF', ar: 'تقارير ثنائية اللغة بالعربية والإنجليزية بأدلة محجوبة البيانات الحساسة وأرقام الأسطر والإصلاحات، بتصدير HTML وJSON وPDF' },
      { en: 'Scans six input types: repository ZIP, HTML, HAR, OpenAPI, configuration and saved ZAP reports', ar: 'يفحص ستة أنواع من المدخلات: ZIP للمستودع وHTML وHAR وOpenAPI وملفات الإعدادات وتقارير ZAP المحفوظة' },
      { en: 'Model enrichment is optional; the scan completes with local analysis if the provider is down', ar: 'إثراء النموذج اختياري؛ ويكتمل الفحص بالتحليل المحلي إذا تعطل المزود' },
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'React'],
    metrics: [
      { value: 61.5, suffix: '%', decimals: 1, label: { en: 'recall on a 13-file DVWA sample, development score (5 of 13 clean files flagged by the one-agent run)', ar: 'استدعاء على عينة DVWA من 13 ملفًا، درجة تطوير (الوكيل الواحد أشار خطأ إلى 5 من 13 ملفًا سليمًا)' } },
      { value: 114, suffix: '', label: { en: 'defensive checks in the catalog', ar: 'فحصًا دفاعيًا في الكتالوج' } },
      { value: 617, suffix: '', label: { en: 'backend tests passed in a local run on 28 Nov 2026 (24 skipped)', ar: 'اختبارًا خلفيًا نجح في تشغيل محلي بتاريخ 28 نوفمبر 2026 (24 متخطى)' } },
    ],
  },
  {
    slug: 'warsha',
    image: '/assets/projects/warsha.svg',
    name: 'Warsha',
    nameAr: 'ورشة',
    badge: { en: 'Private repo', ar: 'مستودع خاص' },
    privateRepo: true,
    tagline: {
      en: 'A software company staffed entirely by AI agents',
      ar: 'شركة برمجيات يديرها وكلاء ذكاء اصطناعي بالكامل',
    },
    points: [
      { en: 'Role-based agents (CEO, engineers, reviewers, QA) take one idea to a tested pull request', ar: 'وكلاء بأدوار (مدير، مهندسون، مراجعون، جودة) يحولون الفكرة إلى طلب دمج مُختبَر' },
      { en: 'Rules in code: permissions, budgets and review gates enforced by the system, never asked in prompts', ar: 'القواعد في الكود: الصلاحيات والميزانيات وبوابات المراجعة يفرضها النظام لا النصوص' },
      { en: 'OpenRouter free-model integration is written and unit-tested with a fake transport; a live model call is not yet verified. A deterministic fallback keeps the loop running', ar: 'تكامل نماذج OpenRouter المجانية مكتوب ومختبر بنقل وهمي؛ ولم يُتحقق بعد من نداء حي لنموذج. وبديل حتمي يبقي الدورة تعمل' },
      { en: 'Live 3D office UI, event-sourced engine, bilingual PDF/JSON reports', ar: 'واجهة مكتب ثلاثية الأبعاد حية، محرك قائم على الأحداث، تقارير PDF/JSON بالعربية والإنجليزية' },
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'Docker'],
    metrics: [
      { value: 8, suffix: '', label: { en: 'database migrations in the schema', ar: 'ترحيلات قاعدة بيانات في المخطط' } },
    ],
  },
  {
    slug: 'data-analysis-agent',
    image: '/assets/projects/data-analysis-agent.svg',
    name: 'Data Analysis Agent',
    nameAr: 'وكيل تحليل البيانات',
    repo: 'https://github.com/Ibrahim-Al-Jid/Data-Analysis-Agent',
    tagline: {
      en: 'Chat with your CSV, an AI analyst whose every number comes from a real Pandas tool result',
      ar: 'تحدث مع ملف CSV الخاص بك، محلل ذكي كل رقم فيه ناتج عن أداة Pandas حقيقية',
    },
    points: [
      { en: 'No invented figures: the model must call tools and quote their output', ar: 'لا أرقام مخترعة: النموذج ملزم باستدعاء الأدوات واقتباس مخرجاتها' },
    ],
    stack: ['FastAPI', 'React', 'Pandas'],
    metrics: [],
  },
  {
    slug: 'remindly-agent',
    image: '/assets/projects/remindly-agent.svg',
    name: 'ReMindly Agent',
    nameAr: 'وكيل ReMindly',
    repo: 'https://github.com/Ibrahim-Al-Jid/ReMindly-Agent',
    tagline: {
      en: 'Turns raw notes and explanations into structured Markdown, with streaming, validation and a quality review step',
      ar: 'يحول الملاحظات الخام إلى Markdown منظم، مع بث مباشر وتحقق وخطوة مراجعة جودة',
    },
    points: [],
    stack: ['FastAPI'],
    metrics: [],
  },
];

export type Category =
  | 'ai-agents'
  | 'security'
  | 'data-analysis'
  | 'machine-learning'
  | 'databases'
  | 'bi'
  | 'web-backend'
  | 'data-engineering'
  | 'mobile-games';

export type Project = {
  slug: string;
  image: string;
  name: string;
  repo?: string;
  privateRepo?: boolean;
  categories: Category[];
  oneLiner: { en: string; ar: string };
  metric?: { en: string; ar: string };
  stack: string[];
  featured?: boolean;
};

export const categories: { id: Category | 'all'; en: string; ar: string }[] = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'ai-agents', en: 'AI & Agents', ar: 'وكلاء الذكاء الاصطناعي' },
  { id: 'security', en: 'Security', ar: 'الأمان' },
  { id: 'data-analysis', en: 'Data Analysis', ar: 'تحليل البيانات' },
  { id: 'machine-learning', en: 'Machine Learning', ar: 'تعلم آلي' },
  { id: 'databases', en: 'Databases', ar: 'قواعد البيانات' },
  { id: 'data-engineering', en: 'Data Engineering', ar: 'هندسة البيانات' },
  { id: 'bi', en: 'BI / Power BI', ar: 'ذكاء الأعمال' },
  { id: 'web-backend', en: 'Web & Backend', ar: 'الويب والخوادم' },
  { id: 'mobile-games', en: 'Mobile & Games', ar: 'موبايل وألعاب' },
];

export const projects: Project[] = [
  { slug: 'margin-radar', image: '/assets/projects/margin-radar.svg', name: 'Margin Radar', repo: 'https://github.com/Ibrahim-Al-Jid/margin-radar', categories: ['data-analysis'],
    oneLiner: { en: 'Reads a real Olist catalog and finds the products where freight outweighs the price, with the price each one needs to stop losing money', ar: 'يقرأ كتالوج أوليست الحقيقي ويكشف المنتجات التي يتجاوز فيها الشحن السعر، والسعر الذي يحتاجه كل منها ليتوقف عن الخسارة' },
    metric: { en: '1,201 products lose money; R$16,708 recoverable', ar: '1,201 منتجًا خاسر، و16,708 ريالًا برازيليًا قابلة للاسترداد' }, stack: ['Python', 'pandas', 'Olist'] },
  { slug: 'catalog-doctor', image: '/assets/projects/catalog-doctor.svg', name: 'Catalog Doctor', repo: 'https://github.com/Ibrahim-Al-Jid/catalog-doctor', categories: ['data-analysis'],
    oneLiner: { en: 'Audits a product catalog for data defects, scores it out of 100 with the arithmetic shown, and ranks what to fix first', ar: 'يدقق كتالوج المنتجات بحثًا عن عيوب البيانات، ويمنحه درجة من 100 مع إظهار الحساب، ويرتب ما يُصلَح أولًا' },
    metric: { en: 'Olist catalog scores 80.2/100 (grade B)', ar: 'كتالوج أوليست يحصل على 80.2 من 100 (تقدير B)' }, stack: ['Python', 'pandas', 'pytest'] },
  { slug: 'bundle-builder', image: '/assets/projects/bundle-builder.svg', name: 'Bundle Builder', repo: 'https://github.com/Ibrahim-Al-Jid/bundle-builder', categories: ['data-analysis'],
    oneLiner: { en: 'Proposes ready-to-sell bundles only where real customers already bought those items in the same order, then prices and ranks them', ar: 'يقترح حزمًا جاهزة للبيع فقط حين اشترى عملاء حقيقيون تلك المنتجات في الطلب نفسه، ثم يسعّرها ويرتبها' },
    metric: { en: '10 bundles, 4 backed by direct co-purchase', ar: '10 حزم، 4 منها مدعومة بشراء مشترك مباشر' }, stack: ['Python', 'HTML'] },
  { slug: 'tracex', image: '/assets/projects/tracex.svg', name: 'TraceX', repo: 'https://github.com/Ibrahim-Al-Jid/tracex', categories: ['security', 'web-backend'],
    oneLiner: { en: 'Evidence-first security review of source code: registered analysers run in a sandbox, and every finding points to the file, line and digest behind it', ar: 'مراجعة أمنية للكود المصدري تقوم على الأدلة: محللات مسجلة تعمل داخل بيئة معزولة، وكل نتيجة تشير إلى الملف والسطر والبصمة التي بُنيت عليها' },
    metric: { en: 'Phases 1 and 2 delivered; 3 and 4 specified', ar: 'المرحلتان 1 و2 مسلّمتان؛ 3 و4 موصوفتان' }, stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Semgrep', 'Docker'] },
  { slug: 'mashwar', image: '/assets/projects/mashwar.svg', name: 'Mashwar', repo: 'https://github.com/Ibrahim-Al-Jid/mashwar', categories: ['mobile-games'],
    oneLiner: { en: 'Offline Android delivery game set in Cairo: motorcycle, tuk-tuk and microbus through the districts, with the metro, traffic, fares and weather. No server, no account, no permissions', ar: 'لعبة توصيل أندرويد أوفلاين في القاهرة: موتوسيكل وتوك توك وميكروباص بين الأحياء، مع المترو والمرور والأجرة والطقس. بلا سيرفر ولا حساب ولا صلاحيات' },
    metric: { en: 'Phases 1 to 6 closed at v0.6.0; 135 test files', ar: 'المراحل 1 إلى 6 مقفولة عند v0.6.0؛ 135 ملف اختبار' }, stack: ['Godot', 'GDScript'] },
  { slug: 'nile-delta-flights', image: '/assets/projects/nile-delta-flights.svg', name: 'Nile Delta Flights', repo: 'https://github.com/Ibrahim-Al-Jid/nile-delta-flights', categories: ['data-engineering'],
    oneLiner: { en: 'Live aircraft traffic over Cairo and the Nile Delta: NiFi polls OpenSky every five minutes, Kafka carries one JSON message per aircraft, and Spark prints per-window counts with average altitude and velocity', ar: 'حركة الطائرات فوق القاهرة والدلتا: NiFi يسأل OpenSky كل خمس دقائق، وKafka يحمل رسالة JSON لكل طائرة، وSpark يطبع كل نافذة عدد الطائرات ومتوسط الارتفاع والسرعة' },
    metric: { en: '5-minute windows; 14 filter tests over a saved real response', ar: 'نوافذ خمس دقائق؛ 14 اختبار فلترة على استجابة حقيقية محفوظة' }, stack: ['NiFi', 'Kafka', 'Spark', 'PySpark'] },
  { slug: 'ml-portfolio', image: '/assets/projects/ml-portfolio.webp', name: 'Machine Learning Portfolio', repo: 'https://github.com/Ibrahim-Al-Jid/Machine-Learning-Portfolio', categories: ['machine-learning'], featured: true,
    oneLiner: { en: 'Hub for 10 end-to-end ML projects with honest evaluation: no leakage, baselines, confidence intervals', ar: 'بوابة لعشرة مشاريع تعلم آلي متكاملة بتقييم صادق: بلا تسريب، مع خطوط أساس وفواصل ثقة' },
    metric: { en: '7 problem types', ar: '7 أنواع مسائل' }, stack: ['Python', 'scikit-learn', 'LightGBM', 'XGBoost'] },
  { slug: 'fraud', image: '/assets/projects/fraud.webp', name: 'Credit Card Fraud Detection', repo: 'https://github.com/Ibrahim-Al-Jid/credit-card-fraud-detection', categories: ['machine-learning'], featured: true,
    oneLiner: { en: 'Fraud detection on 283k real transactions, 0.17% fraud rate, chronological split', ar: 'كشف احتيال على 283 ألف معاملة حقيقية بنسبة احتيال 0.17% وتقسيم زمني' },
    metric: { en: 'PR-AUC 0.803, 76% recall at 0.8 precision', ar: 'PR-AUC 0.803 واستدعاء 76% عند دقة 0.8' }, stack: ['LightGBM', 'scikit-learn'] },
  { slug: 'churn', image: '/assets/projects/churn.webp', name: 'Telco Churn Survival Analysis', repo: 'https://github.com/Ibrahim-Al-Jid/telco-churn-survival-analysis', categories: ['machine-learning'],
    oneLiner: { en: 'Churn as a time-to-event problem: Kaplan-Meier, Cox and AFT on 7,032 customers', ar: 'فقدان العملاء كمسألة زمن-حدث: Kaplan-Meier وCox وAFT على 7,032 عميلًا' },
    metric: { en: 'C-index 0.854', ar: 'مؤشر توافق 0.854' }, stack: ['lifelines', 'scikit-learn'] },
  { slug: 'drybean', image: '/assets/projects/drybean.webp', name: 'Dry Bean Explainability', repo: 'https://github.com/Ibrahim-Al-Jid/dry-bean-multiclass-explainability', categories: ['machine-learning'],
    oneLiner: { en: '7-class classifier with exact TreeSHAP vs permutation importance compared', ar: 'مصنف 7 فئات مع مقارنة TreeSHAP الدقيق بأهمية التبديل' },
    metric: { en: 'macro-F1 0.932', ar: 'متوسط F1 كلي 0.932' }, stack: ['XGBoost', 'SHAP'] },
  { slug: 'bike', image: '/assets/projects/bike.webp', name: 'Bike Demand Forecasting', repo: 'https://github.com/Ibrahim-Al-Jid/bike-demand-forecasting', categories: ['machine-learning'],
    oneLiner: { en: 'Hourly demand 1h and 24h ahead, leak-free lags, rolling-origin evaluation', ar: 'توقع الطلب بالساعة لساعة و24 ساعة مقدمًا بخصائص بلا تسريب وتقييم متدحرج' },
    metric: { en: '31% under baseline', ar: 'أقل من خط الأساس بنسبة 31%' }, stack: ['LightGBM'] },
  { slug: 'deposit', image: '/assets/projects/deposit.webp', name: 'Bank Term Deposit Prediction', repo: 'https://github.com/Ibrahim-Al-Jid/bank-term-deposit-prediction', categories: ['machine-learning'],
    oneLiner: { en: '41,188 contacts, profit-based threshold, time-based validation', ar: '41,188 جهة اتصال، بحد قرار مبني على الربح وتحقق زمني' },
    metric: { en: '4.7x lift in top decile', ar: 'رفع 4.7x في العشر الأعلى' }, stack: ['scikit-learn'] },
  { slug: 'movielens', image: '/assets/projects/movielens.webp', name: 'MovieLens Recommender', repo: 'https://github.com/Ibrahim-Al-Jid/movielens-recommender-system', categories: ['machine-learning'],
    oneLiner: { en: 'Hybrid ALS + ItemKNN + content, per-user time split', ar: 'هجين ALS + ItemKNN + محتوى، بتقسيم زمني لكل مستخدم' },
    metric: { en: 'NDCG@10 0.121 vs 0.079 popularity', ar: 'NDCG@10 0.121 مقابل 0.079 للشائع' }, stack: ['NumPy', 'pandas'] },
  { slug: 'newsgroups', image: '/assets/projects/newsgroups.webp', name: 'Newsgroups Text Classification', repo: 'https://github.com/Ibrahim-Al-Jid/newsgroups-text-classification', categories: ['machine-learning'],
    oneLiner: { en: '20-class NLP with a measured, removed header leak', ar: 'تصنيف نصوص 20 فئة مع قياس تسريب الترويسات وإزالته' },
    metric: { en: '71.9% honest (86.2% with leak)', ar: '71.9% بصدق (86.2% مع التسريب)' }, stack: ['scikit-learn', 'TF-IDF'] },
  { slug: 'audi', image: '/assets/projects/audi.webp', name: 'Audi Car Price Prediction', repo: 'https://github.com/Ibrahim-Al-Jid/audi-car-price-prediction', categories: ['machine-learning'],
    oneLiner: { en: 'Used-car prices with 5-fold CV across 5 models', ar: 'أسعار سيارات مستعملة بتحقق خماسي عبر 5 نماذج' },
    metric: { en: 'MAE £1,570 (6.9%)', ar: 'متوسط خطأ 1,570 جنيهًا إسترلينيًا (6.9%)' }, stack: ['scikit-learn'] },
  { slug: 'bigmart', image: '/assets/projects/bigmart.webp', name: 'BigMart Segmentation', repo: 'https://github.com/Ibrahim-Al-Jid/bigmart-customer-segmentation', categories: ['machine-learning'],
    oneLiner: { en: 'PCA + K-Means + DBSCAN into five business segments', ar: 'PCA + K-Means + DBSCAN إلى خمس شرائح أعمال' },
    metric: { en: 'silhouette 0.280', ar: 'معامل سيلويت 0.280' }, stack: ['scikit-learn'] },
  { slug: 'fashion', image: '/assets/projects/fashion.webp', name: 'Fashion-MNIST Classical Vision', repo: 'https://github.com/Ibrahim-Al-Jid/fashion-mnist-classical-vision', categories: ['machine-learning'],
    oneLiner: { en: 'Classical ML only: 8 pipelines, HOG features, McNemar tests', ar: 'تعلم آلي تقليدي فقط: 8 مسارات وخصائص HOG واختبارات McNemar' },
    metric: { en: '90.3% accuracy', ar: 'دقة 90.3%' }, stack: ['scikit-learn'] },
  { slug: 'mcp-trace-guard', image: '/assets/projects/mcp-trace-guard.svg', name: 'mcp-trace-guard', repo: 'https://github.com/Ibrahim-Al-Jid/mcp-trace-guard', categories: ['security', 'machine-learning'],
    oneLiner: { en: 'Anomaly detection on MCP tool-call traces: sandbox, three detectors, held-out servers', ar: 'كشف الشذوذ في سجلات استدعاء أدوات MCP: بيئة معزولة وثلاثة كواشف وخوادم محجوزة للاختبار' },
    metric: { en: 'Synthetic attack data; results are not real-world', ar: 'بيانات هجمات اصطناعية؛ النتائج ليست من العالم الحقيقي' }, stack: ['Python'] },
  { slug: 'receipt-extract-ar', image: '/assets/projects/receipt-extract-ar.svg', name: 'Arabic Receipt Extraction', repo: 'https://github.com/Ibrahim-Al-Jid/receipt-extract-ar', categories: ['machine-learning'],
    oneLiner: { en: 'Arabic-English receipt fields with calibrated confidence and an abstain-and-ask route, measured on real CORU crops', ar: 'حقول إيصالات عربية-إنجليزية بثقة معايرة ومسار امتناع وسؤال، مقاس على قصاصات CORU حقيقية' },
    metric: { en: 'line-role accuracy 0.642 on test; OCR is the bottleneck', ar: 'دقة دور السطر 0.642 في الاختبار؛ OCR هو عنق الزجاجة' }, stack: ['Python', 'Tesseract'] },
  { slug: 'egycs-bench', image: '/assets/projects/egycs-bench.svg', name: 'EgyCS-Bench', repo: 'https://github.com/Ibrahim-Al-Jid/egycs-bench', categories: ['machine-learning'],
    oneLiner: { en: 'Benchmark for Egyptian Arabic and English code-switched speech; only an Arabic control is measured so far', ar: 'معيار للكلام المصري المخلوط بالإنجليزية؛ لم يُقَس حتى الآن سوى ضابط عربي' },
    metric: { en: 'Code-switching not yet measured', ar: 'لم يُقَس التبديل اللغوي بعد' }, stack: ['Python'] },
  { slug: 'produce-grade-eg', image: '/assets/projects/produce-grade-eg.svg', name: 'Produce Grading (Tomatoes)', repo: 'https://github.com/Ibrahim-Al-Jid/produce-grade-eg', categories: ['machine-learning'],
    oneLiner: { en: 'Phone-photo tomato grading with calibrated confidence; domain shift tested on a synthetic proxy, grade scale provisional', ar: 'تصنيف الطماطم من صور الهاتف بثقة معايرة؛ اختبار انزياح النطاق على بديل اصطناعي، ومقياس الدرجات مؤقت' },
    metric: { en: 'No field-condition result claimed', ar: 'لا ادعاء بنتائج ميدانية' }, stack: ['Python', 'MobileNetV3'] },
  { slug: 'factory-planner', image: '/assets/projects/factory-planner.svg', name: 'Factory Planner', repo: 'https://github.com/Ibrahim-Al-Jid/factory-planner', categories: ['machine-learning'],
    oneLiner: { en: 'Predict-then-optimize production planning with OR-Tools CP-SAT, on a simulation; the main hypothesis was not supported', ar: 'تخطيط إنتاج تنبؤ ثم تحسين بـ OR-Tools CP-SAT على محاكاة؛ الفرضية الرئيسية لم تتأكد' },
    metric: { en: 'Simulation only, negative first result', ar: 'محاكاة فقط ونتيجة أولى سلبية' }, stack: ['Python', 'OR-Tools'] },
  { slug: 'robot-dqn', image: '/assets/projects/robot-dqn.svg', name: 'Robot Delivery DQN', repo: 'https://github.com/Ibrahim-Al-Jid/robot-delivery-dqn', categories: ['machine-learning'],
    oneLiner: { en: 'Grid-world delivery game with two DQN agents (small and deep) trained and compared on the same environment', ar: 'لعبة توصيل على شبكة مع وكيلي DQN (صغير وعميق) دُرّبا وقورنا على البيئة نفسها' }, stack: ['Python', 'PyTorch', 'Tkinter'] },
  { slug: 'info-modeling', image: '/assets/projects/info-modeling.svg', name: 'Information Modeling Portfolio', repo: 'https://github.com/Ibrahim-Al-Jid/Information-Modeling-Portfolio', categories: ['databases'],
    oneLiner: { en: 'Hub for ten database design projects: E-R models, 3NF tables, triggers, views and queries, each in its own repository', ar: 'بوابة لعشرة مشاريع تصميم قواعد بيانات: نماذج E-R وجداول 3NF ومشغلات وعروض واستعلامات، لكل مشروع مستودعه' },
    metric: { en: '10 projects', ar: '10 مشاريع' }, stack: ['SQL', 'SQLite'] },
  { slug: 'trendora', image: '/assets/projects/trendora.svg', name: 'Trendora Control Center', repo: 'https://github.com/Ibrahim-Al-Jid/Trendora-Control-Center', categories: ['web-backend'], featured: true,
    oneLiner: { en: 'Full-stack e-commerce platform, English and Arabic docs', ar: 'منصة تجارة إلكترونية متكاملة بتوثيق عربي وإنجليزي' },
    metric: { en: '131 tests', ar: '131 اختبارًا' }, stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker'] },
  { slug: 'campus', image: '/assets/projects/campus.svg', name: 'Student Management System', privateRepo: true, categories: ['web-backend'],
    oneLiner: { en: 'University administration: 8 roles, server-enforced permissions, MFA, EN/AR with RTL', ar: 'إدارة جامعية: 8 أدوار وصلاحيات مفروضة من الخادم وMFA وعربي/إنجليزي RTL' },
    metric: { en: '8 roles', ar: '8 أدوار' }, stack: ['FastAPI', 'React 19', 'TypeScript', 'PostgreSQL'] },
  { slug: 'san3a', image: '/assets/projects/san3a.svg', name: 'San3a', privateRepo: true, categories: ['web-backend'],
    oneLiner: { en: 'Handcrafts marketplace: buyer storefront + artisan portal', ar: 'سوق للحرف اليدوية: واجهة مشترين وبوابة حرفيين' }, stack: ['React', 'TypeScript'] },
  { slug: 'targo', image: '/assets/projects/targo.svg', name: 'Targo', privateRepo: true, categories: ['web-backend'],
    oneLiner: { en: 'Field-sales workspace: promoter and supervisor mobile apps, a supervisor web app and an Arabic owner console over one API, with traceable stock, location-aware attendance and branded reports', ar: 'مساحة عمل للمبيعات الميدانية: تطبيقا مندوب ومشرف، وتطبيق ويب للمشرف، ولوحة مالك عربية على واجهة برمجية واحدة، بمخزون قابل للتتبع وحضور بالمواقع وتقارير بهوية الشركة' },
    metric: { en: '132 API test files in CI', ar: '132 ملف اختبار للـAPI في الـCI' }, stack: ['Expo', 'React Native', 'React', 'Express', 'Prisma', 'PostgreSQL'] },
  { slug: 'powerbi', image: '/assets/projects/powerbi.webp', name: 'Power BI Analytics Portfolio', repo: 'https://github.com/Ibrahim-Al-Jid/power-bi-analytics-portfolio', categories: ['bi'], featured: true,
    oneLiner: { en: 'Five end-to-end Power BI projects with DAX measures and written findings', ar: 'خمسة مشاريع Power BI متكاملة بمقاييس DAX ونتائج مكتوبة' },
    metric: { en: '5 projects', ar: '5 مشاريع' }, stack: ['Power BI', 'DAX'] },
  { slug: 'covid', image: '/assets/projects/covid.webp', name: 'COVID-19 Global Analysis', repo: 'https://github.com/Ibrahim-Al-Jid/covid19-global-analysis', categories: ['data-analysis', 'bi'],
    oneLiner: { en: '210 countries: Lasso/RFE, hypothesis tests, PCA, Power BI dashboard', ar: '210 دول: Lasso/RFE واختبارات فرضيات وPCA ولوحة Power BI' }, stack: ['Python', 'Power BI'] },
  { slug: 'datagent', image: '/assets/projects/datagent.svg', name: 'Data Analysis Agent', repo: 'https://github.com/Ibrahim-Al-Jid/Data-Analysis-Agent', categories: ['ai-agents', 'data-analysis'],
    oneLiner: { en: 'Chat with a CSV; every number from a real Pandas tool result', ar: 'تحدث مع CSV؛ كل رقم من نتيجة أداة Pandas حقيقية' }, stack: ['FastAPI', 'Pandas'] },
  { slug: 'oracle', image: '/assets/projects/oracle.svg', name: 'Oracle University Database', repo: 'https://github.com/Ibrahim-Al-Jid/oracle-university-database', categories: ['databases'],
    oneLiner: { en: 'Oracle XE registration DB: triggers, auto grading, least-privilege users', ar: 'قاعدة تسجيل Oracle XE: مشغلات وتقييم تلقائي ومستخدمون بأقل صلاحية' },
    metric: { en: '30 self-checking tests', ar: '30 اختبارًا ذاتي التحقق' }, stack: ['PL/SQL', 'Oracle XE'] },
  { slug: 'companydb', image: '/assets/projects/companydb.webp', name: 'Company Database Design', repo: 'https://github.com/Ibrahim-Al-Jid/company-database-design', categories: ['databases'],
    oneLiner: { en: 'ERD to T-SQL: schema, seed data, 12 analytical queries', ar: 'من ERD إلى T-SQL: مخطط وبيانات أولية و12 استعلامًا تحليليًا' }, stack: ['T-SQL'] },
  { slug: 'secure-records', image: '/assets/projects/secure-records.svg', name: 'Secure Student Records', repo: 'https://github.com/Ibrahim-Al-Jid/hnu-secure-student-records-system', categories: ['security', 'databases'],
    oneLiner: { en: 'Database-centric security: RBAC, Bell-LaPadula MLS, AES-256, auditing', ar: 'أمان محوره قاعدة البيانات: RBAC وMLS بنموذج Bell-LaPadula وAES-256 وتدقيق' }, stack: ['SQL Server', 'Python'] },
  { slug: 'campus-net', image: '/assets/projects/campus-net.webp', name: 'Campus Network Design', repo: 'https://github.com/Ibrahim-Al-Jid/hnu-campus-network-packet-tracer', categories: ['security'],
    oneLiner: { en: 'Four-building campus network: 12 VLANs, /26 subnets, RIP', ar: 'شبكة حرم من أربعة مبانٍ: 12 شبكة VLAN وتقسيم /26 وبروتوكول RIP' }, stack: ['Cisco Packet Tracer'] },
  { slug: 'algo', image: '/assets/projects/algo.webp', name: 'Algorithm Problems in Python', repo: 'https://github.com/Ibrahim-Al-Jid/algorithm-problems-python', categories: [],
    oneLiner: { en: 'Ten classics with optimized solutions, complexity analysis, unit tests', ar: 'عشر مسائل كلاسيكية بحلول محسنة وتحليل تعقيد واختبارات وحدة' }, stack: ['Python'] },
];

export const skills: { group: { en: string; ar: string }; items: string[] }[] = [
  { group: { en: 'Languages', ar: 'لغات البرمجة' }, items: ['Python', 'TypeScript / JavaScript', 'SQL (PostgreSQL, Oracle, T-SQL)', 'PL/pgSQL'] },
  { group: { en: 'AI & agents', ar: 'الذكاء الاصطناعي والوكلاء' }, items: ['LangGraph', 'Multi-agent orchestration', 'LLM tool use', 'RAG / pgvector', 'OpenRouter'] },
  { group: { en: 'Data & ML', ar: 'البيانات وتعلم الآلة' }, items: ['pandas', 'NumPy', 'scikit-learn', 'LightGBM', 'XGBoost', 'SHAP', 'lifelines', 'Jupyter'] },
  { group: { en: 'Web', ar: 'الويب' }, items: ['FastAPI', 'React', 'Vite', 'Node.js / Express', 'Prisma', 'Tailwind', 'React Native / Expo'] },
  { group: { en: 'Infrastructure', ar: 'البنية التحتية' }, items: ['Docker', 'nginx', 'GitHub Actions', 'Redis'] },
  { group: { en: 'BI & fundamentals', ar: 'ذكاء الأعمال والأساسيات' }, items: ['Power BI (DAX)', 'Statistics', 'Evaluation design', 'Database design', 'RBAC / MLS', 'Networks'] },
];

export const journey: { year: { en: string; ar: string }; title: { en: string; ar: string }; text: { en: string; ar: string } }[] = [
  {
    year: { en: '2023', ar: '2023' },
    title: { en: 'Started at Helwan National University', ar: 'البداية في جامعة حلوان الأهلية' },
    text: { en: 'Started at the Faculty of Computers and Information.', ar: 'بدأت الدراسة بكلية الحاسبات والمعلومات.' },
  },
  // ⟦PENDING: ITI entry, status and track⟧
  {
    year: { en: '2026', ar: '2026' },
    title: { en: 'Machine learning portfolio', ar: 'محفظة تعلم الآلة' },
    text: { en: 'Ten end-to-end ML projects, each with honest evaluation, bilingual docs and reproducible results.', ar: 'عشرة مشاريع تعلم آلي متكاملة، كل منها بتقييم صادق وتوثيق ثنائي اللغة ونتائج قابلة لإعادة الإنتاج.' },
  },
  {
    year: { en: '2026', ar: '2026' },
    title: { en: 'Basira, multi-agent security review', ar: 'بصيرة، مراجعة أمنية متعددة الوكلاء' },
    text: { en: 'Multi-agent security review of web projects, measured honestly on real vulnerable targets.', ar: 'مراجعة أمنية متعددة الوكلاء لمشاريع الويب، مقاسة بصدق على أهداف حقيقية معرضة للثغرات.' },
  },
  {
    year: { en: '2027', ar: '2027' },
    title: { en: 'Expected graduation', ar: 'التخرج المتوقع' },
    text: { en: 'GPA 3.0 (very good). Open to opportunities.', ar: 'بمعدل تراكمي 3.0 (جيد جدًا). متاح للفرص.' },
  },
];

export const ui = {
  en: {
    nav: { work: 'Work', agents: 'AI Agents', about: 'About', skills: 'Skills', journey: 'Journey', contact: 'Contact' },
    sections: {
      agents: { eyebrow: 'Flagship work', title: 'AI agents that do real work', sub: 'Not chat boxes: agents that plan, call tools, keep state, and pass review gates before anything ships.' },
      work: { eyebrow: 'Selected work', title: 'Projects with receipts', sub: 'Every number below is measured and reproducible. Where models tie, the README says so.' },
      about: { eyebrow: 'About', title: 'The human behind the repos' },
      skills: { eyebrow: 'Skills', title: 'What I can be interviewed on' },
      journey: { eyebrow: 'Journey', title: 'How we got here' },
      contact: { eyebrow: 'Contact', title: 'Let us build something honest', sub: 'Open to internships, junior roles and collaborations. Fastest reply by email.' },
    },
    aboutParas: [
      'I am Ibrahim Hamdy, a final-year student at the Faculty of Computers and Information, Helwan National University, graduating 2027.',
      'I design systems where LLMs are software components, not chat boxes: agents that plan, call tools, keep state, and get checked by tests and review gates before anything ships. My work covers the whole product: orchestration, the API behind it, the database schema, the client, and the Docker setup that runs it.',
      'I care about architecture that is documented, tested, and honest about what is finished.',
    ],
    howIWork: [
      'Architecture first: a living document and written decisions per project',
      'Rules in code, not in prompts: permissions, budgets, review gates enforced by the system',
      'Tested and documented: automated tests, with each project stating what was and was not run',
      'Honest evaluation: baselines, confidence intervals, and leaks measured and removed',
      'Bilingual: English and Arabic interfaces and docs with proper RTL',
    ],
    privateNote: 'Private repo. Architecture walkthrough available on request.',
    viewRepo: 'Repository',
    caseStudy: 'Case study',
    footer: 'Designed and built by Ibrahim Hamdy',
    langToggle: 'العربية',
    menuLabel: 'Menu',
    cvSection: { title: 'CV downloads', note: 'A master CV plus tailored variants for each job track.', download: 'Download PDF' },
    experienceNote: '', // ⟦PENDING: experience⟧
  },
  ar: {
    nav: { work: 'الأعمال', agents: 'وكلاء الذكاء', about: 'نبذة', skills: 'المهارات', journey: 'المسيرة', contact: 'تواصل' },
    sections: {
      agents: { eyebrow: 'العمل الرئيسي', title: 'وكلاء ذكاء اصطناعي يؤدون عملًا حقيقيًا', sub: 'ليست صناديق محادثة: وكلاء يخططون ويستدعون الأدوات ويحتفظون بالحالة ويجتازون بوابات المراجعة قبل شحن أي شيء.' },
      work: { eyebrow: 'مختارات الأعمال', title: 'مشاريع بأدلة', sub: 'كل رقم أدناه مقاس وقابل لإعادة الإنتاج. وعندما تتعادل النماذج، يذكر الملف ذلك صراحة.' },
      about: { eyebrow: 'نبذة', title: 'الإنسان خلف المستودعات' },
      skills: { eyebrow: 'المهارات', title: 'ما يمكن اختباري فيه' },
      journey: { eyebrow: 'المسيرة', title: 'كيف وصلنا هنا' },
      contact: { eyebrow: 'تواصل', title: 'لنبنِ شيئًا صادقًا', sub: 'متاح للتدريب والوظائف المبتدئة والتعاون. أسرع رد عبر البريد.' },
    },
    aboutParas: [
      'أنا إبراهيم حمدي، طالب في السنة النهائية بكلية الحاسبات والمعلومات، جامعة حلوان الأهلية، تخرج 2027.',
      'أصمم أنظمة تكون فيها النماذج اللغوية مكونات برمجية لا صناديق محادثة: وكلاء يخططون ويستدعون الأدوات ويحتفظون بالحالة وتفحصهم الاختبارات وبوابات المراجعة قبل شحن أي شيء. يغطي عملي المنتج كاملًا: التنسيق والواجهة البرمجية ومخطط قاعدة البيانات وتطبيق العميل وإعداد Docker الذي يشغله.',
      'أهتم بمعمارية موثقة ومختبرة وصادقة بشأن ما اكتمل فعلًا.',
    ],
    howIWork: [
      'المعمارية أولًا: وثيقة حية وقرارات مكتوبة لكل مشروع',
      'القواعد في الكود لا في النصوص: الصلاحيات والميزانيات وبوابات المراجعة يفرضها النظام',
      'مختبَر وموثق: اختبارات آلية، وكل مشروع يذكر ما جُرّب وما لم يُجرَّب',
      'تقييم صادق: خطوط أساس وفواصل ثقة وتسريبات تقاس وتزال',
      'ثنائي اللغة: واجهات وتوثيق بالعربية والإنجليزية مع دعم RTL سليم',
    ],
    privateNote: 'مستودع خاص. جولة في المعمارية متاحة عند الطلب.',
    viewRepo: 'المستودع',
    caseStudy: 'دراسة حالة',
    footer: 'صممه وبناه إبراهيم حمدي',
    langToggle: 'English',
    menuLabel: 'القائمة',
    cvSection: { title: 'تحميل السيرة الذاتية', note: 'نسخة رئيسية ونسخ مخصصة لكل تراك وظيفي.', download: 'تحميل PDF' },
    experienceNote: '',
  },
} as const;
