// Single source of truth for site copy, EN + AR.

export type Lang = 'en' | 'ar';

export const profile = {
  name: 'Ibrahim Hamdy',
  nameAr: 'إبراهيم حمدي',
  email: 'ihamdy1552005@gmail.com',
  github: 'https://github.com/Ibrahim-Al-Jid',
  linkedin: 'https://www.linkedin.com/in/ibrahim-al-jid',
  avatar: '/assets/avatar.png',
  cvBase: '/cv',
  /** The date every number on the project pages was last checked against its
      own repository. One honest date beats 32 invented ones. */
  numbersChecked: '2026-12-30',
};

export const hero = {
  en: {
    kicker: 'Ibrahim Hamdy · AI engineer · Cairo',
    role: 'AI engineer building LLM agent systems. Cairo. Graduating 2027, open to internships and junior roles.',
    titleA: 'I build agent systems, then ',
    titleEm: 'measure',
    titleB: ' what they actually do.',
    lede:
      'Final-year computer science student in Cairo. I take LLM systems from orchestration to the API, the schema, the client and the Docker file, and I publish the evaluation numbers, including the ones that came out flat.',
    ctaWork: 'Selected work',
    ctaEmail: 'Email me',
    ctaCv: 'CV',
    facts: [
      { k: 'Based in', v: 'Cairo, Egypt' },
      { k: 'Studying', v: 'B.Sc. Data Science, Helwan National University, 2027' },
      { k: 'Building now', v: 'Basira, multi-agent security review' },
      { k: 'Open to', v: 'Internships, junior roles' },
    ],
  },
  ar: {
    kicker: 'إبراهيم حمدي · مهندس ذكاء اصطناعي · القاهرة',
    role: 'مهندس ذكاء اصطناعي بيبني أنظمة وكلاء على نماذج اللغة. القاهرة. متخرج 2027، ومتاح لتدريب أو وظيفة junior.',
    titleA: 'أبني أنظمة وكلاء، ثم ',
    titleEm: 'أقيس',
    titleB: ' ما تفعله فعلًا.',
    lede:
      'طالب سنة أخيرة في علوم الحاسب بالقاهرة. آخذ أنظمة النماذج اللغوية من التنسيق إلى الواجهة البرمجية وقاعدة البيانات وتطبيق العميل وملف Docker، وأنشر أرقام التقييم كما هي، بما فيها التي جاءت ضعيفة.',
    ctaWork: 'أعمال مختارة',
    ctaEmail: 'راسلني',
    ctaCv: 'السيرة الذاتية',
    facts: [
      { k: 'المقر', v: 'القاهرة، مصر' },
      { k: 'الدراسة', v: 'بكالوريوس علوم البيانات، جامعة حلوان الأهلية، 2027' },
      { k: 'أعمل الآن على', v: 'بصيرة، مراجعة أمنية متعددة الوكلاء' },
      { k: 'متاح لـ', v: 'التدريب والوظائف المبتدئة' },
    ],
  },
};

export type Featured = {
  slug: string;
  name: { en: string; ar: string };
  oneLiner: { en: string; ar: string };
  metric: { en: string; ar: string };
  stack: string[];
  repo?: string;
  privateRepo?: boolean;
  caseStudy: boolean;
  /** One line: what this project demonstrates about how I work. */
  proves?: { en: string; ar: string };
  stage?: Stage;
};

export type Stage = 'delivered' | 'in-progress' | 'research';

export const featured: Featured[] = [
  {
    slug: 'basira',
    name: { en: 'Basira', ar: 'بصيرة' },
    oneLiner: {
      en: 'Multi-agent security review of web projects: five LangGraph roles, a 114-check catalog, bilingual reports.',
      ar: 'مراجعة أمنية متعددة الوكلاء لمشاريع الويب: خمسة أدوار LangGraph وكتالوج من 114 فحصًا وتقارير بلغتين.',
    },
    metric: { en: '61.5% recall on a 13-file DVWA sample (development score)', ar: 'استدعاء 61.5% على عينة DVWA من 13 ملفًا (درجة تطوير)' },
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'React'],
    repo: 'https://github.com/Ibrahim-Al-Jid/Basira',
    caseStudy: true,

    proves: { en: 'Proves the orchestration works end to end: five roles, a tool-using reviewer, and a scored run on a real vulnerable app, gaps included.', ar: 'يثبت أن التنسيق يعمل من أوله لآخره: خمسة أدوار، ومراجع يستدعي الأدوات، وتشغيل مُقيَّم على تطبيق حقيقي قابل للاختراق، بفجواته.' },
  },
  {
    slug: 'tracex',
    name: { en: 'TraceX', ar: 'TraceX' },
    oneLiner: {
      en: 'Evidence-first security review of source code: every finding points at the file, line and digest behind it.',
      ar: 'مراجعة أمنية للكود المصدري تقوم على الأدلة: كل نتيجة تشير إلى الملف والسطر والبصمة التي بُنيت عليها.',
    },
    metric: { en: 'Three of four phases built; phase 4 specified, not built', ar: 'ثلاث مراحل من أربع مبنية؛ الرابعة موصوفة ولم تُبنَ' },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    repo: 'https://github.com/Ibrahim-Al-Jid/tracex',
    caseStudy: false,

    proves: { en: 'Proves I carry a system past the demo: three phases delivered, the fourth written down and marked unbuilt rather than implied.', ar: 'يثبت أنني أكمل النظام بعد العرض التجريبي: ثلاث مراحل مسلَّمة، والرابعة مكتوبة ومعلَّمة كغير مبنية بدلًا من الإيحاء بها.' },
    stage: 'in-progress',
  },
  {
    slug: 'targo',
    name: { en: 'Targo', ar: 'Targo' },
    oneLiner: {
      en: 'Field-sales platform: promoter and supervisor apps, a supervisor web app and an Arabic owner console over one API.',
      ar: 'منصة مبيعات ميدانية: تطبيقا المندوب والمشرف، وتطبيق ويب للمشرف، ولوحة مالك عربية على واجهة برمجية واحدة.',
    },
    metric: { en: '132 API test files in CI', ar: '132 ملف اختبار للـAPI في الـCI' },
    stack: ['Expo', 'React Native', 'Express', 'Prisma', 'PostgreSQL'],
    privateRepo: true,
    caseStudy: false,

    proves: { en: 'Proves I can hold one API and four clients together: two mobile apps, a web app, an Arabic console, and tests that run in CI.', ar: 'يثبت أنني أمسك واجهة برمجية واحدة وأربعة عملاء معًا: تطبيقا موبايل وتطبيق ويب ولوحة عربية واختبارات تعمل في الـCI.' },
  },
  {
    slug: 'fraud',
    name: { en: 'Credit Card Fraud Detection', ar: 'كشف الاحتيال في البطاقات' },
    oneLiner: {
      en: 'Fraud detection on 283k real transactions with a 0.17% fraud rate and a chronological split.',
      ar: 'كشف احتيال على 283 ألف معاملة حقيقية بنسبة احتيال 0.17% وتقسيم زمني.',
    },
    metric: { en: 'PR-AUC 0.803 · 76% recall at 0.8 precision', ar: 'PR-AUC 0.803 · استدعاء 76% عند دقة 0.8' },
    stack: ['LightGBM', 'scikit-learn'],
    repo: 'https://github.com/Ibrahim-Al-Jid/credit-card-fraud-detection',
    caseStudy: true,

    proves: { en: 'Proves the evaluation is real: a chronological split on 283k transactions, a baseline, and a precision-recall figure that is not flattered.', ar: 'يثبت أن التقييم حقيقي: تقسيم زمني على 283 ألف معاملة، وخط أساس، ورقم دقة-استدعاء غير مجمَّل.' },
  },
  {
    slug: 'trendora',
    name: { en: 'Trendora Control Center', ar: 'Trendora Control Center' },
    oneLiner: {
      en: 'Full-stack e-commerce platform with English and Arabic documentation and a control centre for operations.',
      ar: 'منصة تجارة إلكترونية متكاملة بتوثيق عربي وإنجليزي ولوحة تحكم للعمليات.',
    },
    metric: { en: '131 tests', ar: '131 اختبارًا' },
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'TypeScript'],
    repo: 'https://github.com/Ibrahim-Al-Jid/Trendora-Control-Center',
    caseStudy: true,

    proves: { en: 'Proves the backend discipline: schema, cache, tests and bilingual documentation in one deployable service.', ar: 'يثبت الانضباط في الخلفية: مخطط وتخزين مؤقت واختبارات وتوثيق بلغتين في خدمة واحدة قابلة للنشر.' },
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
  /** One line: what this project demonstrates about how I work. */
  proves?: { en: string; ar: string };
  /** Defaults to delivered; only the exceptions are marked on the page. */
  stage?: Stage;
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

const projectList: Project[] = [
  { slug: 'warsha', image: '', name: 'Warsha', privateRepo: true, categories: ['ai-agents'],
    oneLiner: { en: 'A software company staffed entirely by AI agents: role-based agents take one idea to a tested pull request', ar: 'شركة برمجيات يديرها وكلاء ذكاء اصطناعي: وكلاء بأدوار يحوّلون الفكرة إلى طلب دمج مختبَر' },
    proves: { en: 'Proves the agent-company idea at its weakest point too: eight migrations and rules enforced in code, not in a prompt.', ar: 'يثبت فكرة الشركة المُدارة بالوكلاء عند أضعف نقطة فيها أيضًا: ثماني ترحيلات وقواعد مفروضة في الكود لا في التعليمات.' },
    stage: 'delivered',
    metric: { en: '8 migrations · rules enforced in code', ar: '8 ترحيلات · قواعد مفروضة في الكود' }, stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'Docker'] },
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
    oneLiner: { en: 'Hub for 10 end-to-end ML projects with measured evaluation: no leakage, baselines, confidence intervals', ar: 'بوابة لعشرة مشاريع تعلم آلي متكاملة بتقييم صادق: بلا تسريب، مع خطوط أساس وفواصل ثقة' },
    metric: { en: '7 problem types', ar: '7 أنواع مسائل' }, stack: ['Python', 'scikit-learn', 'LightGBM', 'XGBoost'] },
  { slug: 'fraud', image: '/assets/projects/fraud.webp', name: 'Credit Card Fraud Detection', repo: 'https://github.com/Ibrahim-Al-Jid/credit-card-fraud-detection', categories: ['machine-learning'], featured: true,
    oneLiner: { en: 'Fraud detection on 283k real transactions, 0.17% fraud rate, chronological split', ar: 'كشف احتيال على 283 ألف معاملة حقيقية بنسبة احتيال 0.17% وتقسيم زمني' },
    metric: { en: 'PR-AUC 0.803, 76% recall at 0.8 precision', ar: 'PR-AUC 0.803 واستدعاء 76% عند دقة 0.8' }, stack: ['LightGBM', 'scikit-learn'] },
  { slug: 'churn', image: '/assets/projects/churn.webp', name: 'Telco Churn Survival Analysis', repo: 'https://github.com/Ibrahim-Al-Jid/telco-churn-survival-analysis', categories: ['machine-learning'],
    oneLiner: { en: 'Churn as a time-to-event problem: Kaplan-Meier, Cox and AFT on 7,032 customers', ar: 'فقدان العملاء كمسألة زمن-حدث: Kaplan-Meier وCox وAFT على 7,032 عميلًا' },
    proves: { en: 'Proves I pick the model for the shape of the question: churn as time-to-event, not another classifier.', ar: 'يثبت أنني أختار النموذج بحسب شكل السؤال: فقدان العملاء كزمن-حدث، لا مصنِّفًا آخر.' },
    stage: 'delivered',
    metric: { en: 'C-index 0.854', ar: 'مؤشر توافق 0.854' }, stack: ['lifelines', 'scikit-learn'] },
  { slug: 'drybean', image: '/assets/projects/drybean.webp', name: 'Dry Bean Explainability', repo: 'https://github.com/Ibrahim-Al-Jid/dry-bean-multiclass-explainability', categories: ['machine-learning'],
    oneLiner: { en: '7-class classifier with exact TreeSHAP vs permutation importance compared', ar: 'مصنف 7 فئات مع مقارنة TreeSHAP الدقيق بأهمية التبديل' },
    metric: { en: 'macro-F1 0.935 at best across five models', ar: 'متوسط F1 كلي 0.935 كأفضل نتيجة من خمسة نماذج' }, stack: ['XGBoost', 'SHAP'] },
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
    metric: { en: '71.9% without the leak (86.2% with it)', ar: '71.9% بلا تسريب (86.2% معه)' }, stack: ['scikit-learn', 'TF-IDF'] },
  { slug: 'audi', image: '/assets/projects/audi.webp', name: 'Audi Car Price Prediction', repo: 'https://github.com/Ibrahim-Al-Jid/audi-car-price-prediction', categories: ['machine-learning'],
    oneLiner: { en: 'Used-car prices with 5-fold CV across 5 models', ar: 'أسعار سيارات مستعملة بتحقق خماسي عبر 5 نماذج' },
    metric: { en: 'MAE £1,568 (6.9% MAPE)', ar: 'متوسط خطأ 1,568 جنيهًا إسترلينيًا (6.9% MAPE)' }, stack: ['scikit-learn'] },
  { slug: 'bigmart', image: '/assets/projects/bigmart.webp', name: 'BigMart Segmentation', repo: 'https://github.com/Ibrahim-Al-Jid/bigmart-customer-segmentation', categories: ['machine-learning'],
    oneLiner: { en: 'PCA + K-Means + DBSCAN into five business segments', ar: 'PCA + K-Means + DBSCAN إلى خمس شرائح أعمال' },
    metric: { en: 'silhouette 0.280', ar: 'معامل سيلويت 0.280' }, stack: ['scikit-learn'] },
  { slug: 'fashion', image: '/assets/projects/fashion.webp', name: 'Fashion-MNIST Classical Vision', repo: 'https://github.com/Ibrahim-Al-Jid/fashion-mnist-classical-vision', categories: ['machine-learning'],
    oneLiner: { en: 'Classical ML only: 8 pipelines, HOG features, McNemar tests', ar: 'تعلم آلي تقليدي فقط: 8 مسارات وخصائص HOG واختبارات McNemar' },
    metric: { en: '89.4% test accuracy', ar: 'دقة 89.4% على بيانات الاختبار' }, stack: ['scikit-learn'] },
  { slug: 'mcp-trace-guard', image: '/assets/projects/mcp-trace-guard.svg', name: 'mcp-trace-guard', repo: 'https://github.com/Ibrahim-Al-Jid/mcp-trace-guard', categories: ['security', 'machine-learning'],
    oneLiner: { en: 'Anomaly detection on MCP tool-call traces: sandbox, three detectors, held-out servers', ar: 'كشف الشذوذ في سجلات استدعاء أدوات MCP: بيئة معزولة وثلاثة كواشف وخوادم محجوزة للاختبار' },
    metric: { en: 'Synthetic attack data; results are not real-world', ar: 'بيانات هجمات اصطناعية؛ النتائج ليست من العالم الحقيقي' }, stack: ['Python'], stage: 'research' },
  { slug: 'receipt-extract-ar', image: '/assets/projects/receipt-extract-ar.svg', name: 'Arabic Receipt Extraction', repo: 'https://github.com/Ibrahim-Al-Jid/receipt-extract-ar', categories: ['machine-learning'],
    oneLiner: { en: 'Arabic-English receipt fields with calibrated confidence and an abstain-and-ask route, measured on real CORU crops', ar: 'حقول إيصالات عربية-إنجليزية بثقة معايرة ومسار امتناع وسؤال، مقاس على قصاصات CORU حقيقية' },
    metric: { en: 'line-role accuracy 0.642 on test; OCR is the bottleneck', ar: 'دقة دور السطر 0.642 في الاختبار؛ OCR هو عنق الزجاجة' }, stack: ['Python', 'Tesseract'] },
  { slug: 'egycs-bench', image: '/assets/projects/egycs-bench.svg', name: 'EgyCS-Bench', repo: 'https://github.com/Ibrahim-Al-Jid/egycs-bench', categories: ['machine-learning'],
    oneLiner: { en: 'Benchmark for Egyptian Arabic and English code-switched speech; only an Arabic control is measured so far', ar: 'معيار للكلام المصري المخلوط بالإنجليزية؛ لم يُقَس حتى الآن سوى ضابط عربي' },
    metric: { en: 'Code-switching not yet measured', ar: 'لم يُقَس التبديل اللغوي بعد' }, stack: ['Python'], stage: 'research' },
  { slug: 'produce-grade-eg', image: '/assets/projects/produce-grade-eg.svg', name: 'Produce Grading (Tomatoes)', repo: 'https://github.com/Ibrahim-Al-Jid/produce-grade-eg', categories: ['machine-learning'],
    oneLiner: { en: 'Phone-photo tomato grading with calibrated confidence; domain shift tested on a synthetic proxy, grade scale provisional', ar: 'تصنيف الطماطم من صور الهاتف بثقة معايرة؛ اختبار انزياح النطاق على بديل اصطناعي، ومقياس الدرجات مؤقت' },
    metric: { en: 'No field-condition result claimed', ar: 'لا ادعاء بنتائج ميدانية' }, stack: ['Python', 'MobileNetV3'], stage: 'research' },
  { slug: 'factory-planner', image: '/assets/projects/factory-planner.svg', name: 'Factory Planner', repo: 'https://github.com/Ibrahim-Al-Jid/factory-planner', categories: ['machine-learning'],
    oneLiner: { en: 'Predict-then-optimize production planning with OR-Tools CP-SAT, on a simulation; the main hypothesis was not supported', ar: 'تخطيط إنتاج تنبؤ ثم تحسين بـ OR-Tools CP-SAT على محاكاة؛ الفرضية الرئيسية لم تتأكد' },
    metric: { en: 'Simulation only, negative first result', ar: 'محاكاة فقط ونتيجة أولى سلبية' }, stack: ['Python', 'OR-Tools'], stage: 'research' },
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
    proves: { en: 'Proves the security model is enforced on the server: eight roles, MFA, and Arabic RTL as a first-class language.', ar: 'يثبت أن نموذج الصلاحيات مفروض على الخادم: ثمانية أدوار، وMFA، وعربية RTL كلغة أساسية.' },
    stage: 'delivered',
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

// The archive is ordered by capability, not by stack. What the work shows I can
// do comes first; the technology is a detail inside that capability, and the
// filter row is there for anyone who wants to slice by it instead.
const capabilityOrder = [
  'warsha', 'tracex',
  'mcp-trace-guard', 'secure-records', 'campus-net',
  'ml-portfolio', 'fraud', 'churn', 'drybean', 'bike', 'deposit', 'movielens', 'newsgroups', 'audi', 'bigmart', 'fashion',
  'receipt-extract-ar', 'egycs-bench', 'produce-grade-eg', 'factory-planner', 'robot-dqn',
  'margin-radar', 'catalog-doctor', 'bundle-builder', 'powerbi', 'covid', 'nile-delta-flights',
  'info-modeling', 'oracle', 'companydb',
  'trendora', 'campus', 'san3a', 'targo',
  'mashwar', 'algo',
];
export const projects: Project[] = projectList.slice().sort((a, b) => {
  const ia = capabilityOrder.indexOf(a.slug);
  const ib = capabilityOrder.indexOf(b.slug);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
});


export const skills: { group: { en: string; ar: string }; note: { en: string; ar: string } }[] = [
  {
    group: { en: 'Agent systems', ar: 'أنظمة الوكلاء' },
    note: { en: 'LangGraph · multi-agent orchestration · tool use · RAG on pgvector · OpenRouter · OpenAI · Anthropic', ar: 'LangGraph · تنسيق متعدد الوكلاء · استدعاء الأدوات · RAG على pgvector · OpenRouter · OpenAI · Anthropic' },
  },
  {
    group: { en: 'Backend', ar: 'الواجهة الخلفية' },
    note: { en: 'Python · FastAPI · PostgreSQL · Prisma · Express · Redis · Docker · nginx', ar: 'Python · FastAPI · PostgreSQL · Prisma · Express · Redis · Docker · nginx' },
  },
  {
    group: { en: 'Front end', ar: 'الواجهة الأمامية' },
    note: { en: 'TypeScript · React · Vite · Tailwind · React Native and Expo', ar: 'TypeScript · React · Vite · Tailwind · React Native وExpo' },
  },
  {
    group: { en: 'Machine learning', ar: 'تعلم الآلة' },
    note: { en: 'scikit-learn · LightGBM · XGBoost · SHAP · lifelines · pandas and NumPy · leakage and baseline discipline', ar: 'scikit-learn · LightGBM · XGBoost · SHAP · lifelines · pandas وNumPy · ضبط التسريب وخطوط الأساس' },
  },
  {
    group: { en: 'Data and BI', ar: 'البيانات وذكاء الأعمال' },
    note: { en: 'SQL across PostgreSQL, Oracle and T-SQL · Power BI and DAX · Kafka, NiFi, Spark', ar: 'SQL على PostgreSQL وOracle وT-SQL · Power BI وDAX · Kafka وNiFi وSpark' },
  },
  {
    group: { en: 'Systems and security', ar: 'الأنظمة والأمان' },
    note: { en: 'RBAC and MLS design · database security · network design · GitHub Actions', ar: 'تصميم RBAC وMLS · أمن قواعد البيانات · تصميم الشبكات · GitHub Actions' },
  },
];

export const history: { year: string; text: { en: string; ar: string } }[] = [
  { year: '2023', text: { en: 'Started a B.Sc. in Data Science at Helwan National University.', ar: 'بدأت بكالوريوس علوم البيانات في جامعة حلوان الأهلية.' } },
  { year: '2026', text: { en: 'Ten end-to-end machine learning projects, each with a baseline, a split and a written result.', ar: 'عشرة مشاريع تعلم آلي متكاملة، لكل منها خط أساس وتقسيم ونتيجة مكتوبة.' } },
  { year: '2026', text: { en: 'Basira: a five-agent security review, evaluated on DVWA and published with its gaps listed.', ar: 'بصيرة: مراجعة أمنية بخمسة وكلاء، قُيّمت على DVWA ونُشرت بفجواتها.' } },
  { year: '2027', text: { en: 'Expected graduation. GPA 3.0 (very good).', ar: 'التخرج المتوقع. معدل 3.0 (جيد جدًا).' } },
];

export const ui = {
  en: {
    nav: { work: 'Work', about: 'About', skills: 'Skills', contact: 'Contact' },
    work: {
      index: '01 — Work',
      title: 'Five projects, and an archive of the rest.',
      sub: 'Every number here comes from a run I can point at. Where a result is provisional or a phase is unfinished, the line says so.',
      archiveTitle: 'The archive',
      archiveNote: 'Thirty-two more repositories, ordered by what they show I can do. A row without a stage is built and pushed.',
      search: 'Search projects, stacks, metrics',
      all: 'All',
      showing: (n: number, total: number) => `${n} of ${total}`,
      empty: 'Nothing matches that. Try a stack name or clear the filter.',
      caseStudy: 'Case study',
      repo: 'Repository',
      privateRepo: 'Private',
      privateNote: 'Architecture walkthrough on request',
      readCase: 'Read the case study',
      stage: {
        delivered: 'Delivered',
        'in-progress': 'In progress',
        research: 'Research',
      } as Record<Stage, string>,
    },
    about: {
      index: '02 — About',
      title: 'How I work.',
      paras: [
        'I am Ibrahim Hamdy, a final-year Data Science student at Helwan National University in Cairo, graduating in 2027.',
        'I build systems where a language model is one component among several: it plans, calls tools, keeps state, and gets checked by tests and review gates before anything ships. That means the orchestration, the API behind it, the schema, the client and the container that runs it.',
        'I would rather publish a flat result than a flattering one. Basira caught eight of the thirteen vulnerable DVWA files with static checks alone; that number is on the site and in the repository, next to the fix plan.',
      ],
      capabilities: [
        {
          title: 'Agent systems',
          line: 'Multi-agent orchestration with tool use, state and review gates: Basira reviews web projects, TraceX reviews source code.',
          href: '/work/basira/',
        },
        {
          title: 'Evaluation',
          line: 'I publish the number next to the baseline: PR-AUC 0.803 and 76% recall at 0.8 precision on 283k real transactions.',
          href: '/work/fraud/',
        },
        {
          title: 'Data and backends',
          line: 'FastAPI, PostgreSQL and the pipeline behind it: Margin Radar finds 1,201 products losing money in a real Olist catalog.',
          href: '/work/margin-radar/',
        },
        {
          title: 'Arabic interfaces',
          line: 'Right to left treated as a case of its own, not a flipped layout: this site ships both languages from one set of content.',
          href: '/ar/',
        },
      ],
      principles: [
        'Architecture first: a living document and written decisions per project.',
        'Rules in code, not in prompts: permissions, budgets and review gates are enforced by the system.',
        'Tests and CI on every commit, with each project stating what was and was not run.',
        'Baselines and confidence intervals, and leaks measured and removed.',
        'English and Arabic interfaces, with RTL handled properly.',
      ],
      historyTitle: 'Timeline',
    },
    skills: { index: '03 — Stack', title: 'What I work with.', sub: 'The tools I have shipped with, grouped by the part of the product they belong to.' },
    contact: {
      index: '04 — Contact',
      title: 'Open to internships and junior roles.',
      sub: 'Email is the fastest route. I answer within a day, Cairo time (EET).',
      copyEmail: 'Copy address',
      copied: 'Copied',
      cvTitle: 'CV',
      cvNote: 'A master CV and four tailored variants.',
      downloads: 'PDF',
    },
    footer: 'Built and maintained by Ibrahim Hamdy',
    langToggle: 'العربية',
    langToggleLang: 'ar',
    menuLabel: 'Menu',
    palette: {
      open: 'Search',
      placeholder: 'Jump to a project, section or case study',
      sections: 'Sections',
      projects: 'Projects',
      studies: 'Case studies',
      hint: '↑↓ to move · Enter to open · Esc to close',
      empty: 'No match',
    },
    cs: {
      contents: 'Contents',
      back: 'All work',
      prev: 'Previous',
      next: 'Next',
      copy: 'Copy link',
      copied: 'Copied',
      stack: 'Stack',
      repo: 'Repository',
      proves: 'What this proves',
      nextProject: 'Next project',
      verified: 'Numbers checked',
    },
  },
  ar: {
    nav: { work: 'الأعمال', about: 'نبذة', skills: 'المهارات', contact: 'تواصل' },
    work: {
      index: '01 — الأعمال',
      title: 'خمسة مشاريع، وأرشيف للبقية.',
      sub: 'كل رقم هنا من تشغيل أستطيع الإشارة إليه. وحين تكون النتيجة مؤقتة أو المرحلة غير مكتملة، يذكر السطر ذلك.',
      archiveTitle: 'الأرشيف',
      archiveNote: 'اثنان وثلاثون مستودعًا آخر، مرتبة حسب ما تُثبته من قدرة. وأي صف بلا مرحلة يعني أنه مبني ومدفوع.',
      search: 'ابحث في المشاريع والتقنيات والأرقام',
      all: 'الكل',
      showing: (n: number, total: number) => `${n} من ${total}`,
      empty: 'لا شيء يطابق هذا. جرّب اسم تقنية أو امسح التصفية.',
      caseStudy: 'دراسة حالة',
      repo: 'المستودع',
      privateRepo: 'خاص',
      privateNote: 'جولة في المعمارية عند الطلب',
      readCase: 'اقرأ دراسة الحالة',
      stage: {
        delivered: 'مكتمل',
        'in-progress': 'قيد العمل',
        research: 'بحثي',
      } as Record<Stage, string>,
    },
    about: {
      index: '02 — نبذة',
      title: 'كيف أعمل.',
      paras: [
        'أنا إبراهيم حمدي، طالب سنة أخيرة في علوم البيانات بجامعة حلوان الأهلية في القاهرة، أتخرج في 2027.',
        'أبني أنظمة يكون فيها النموذج اللغوي مكوّنًا بين مكونات: يخطط ويستدعي الأدوات ويحتفظ بالحالة، وتفحصه الاختبارات وبوابات المراجعة قبل شحن أي شيء. هذا يعني التنسيق والواجهة البرمجية والمخطط وتطبيق العميل والحاوية التي تشغّله.',
        'أفضّل نشر نتيجة ضعيفة على نتيجة مجمّلة. بصيرة وجدت 8 من 13 ملفًا معرضًا للثغرات في DVWA بالفحوص الثابتة وحدها؛ والرقم موجود على الموقع وفي المستودع، بجانب خطة الإصلاح.',
      ],
      capabilities: [
        {
          title: 'أنظمة الوكلاء',
          line: 'تنسيق متعدد الوكلاء مع استدعاء أدوات وحالة وبوابات مراجعة: بصيرة بتراجع مشاريع ويب، وTraceX بيراجع كود مصدري.',
          href: '/ar/work/basira/',
        },
        {
          title: 'القياس والتقييم',
          line: 'بنشر الرقم جنب خط الأساس: PR-AUC 0.803 واستدعاء 76% عند دقة 0.8 على 283 ألف معاملة حقيقية.',
          href: '/ar/work/fraud/',
        },
        {
          title: 'البيانات والواجهات الخلفية',
          line: 'FastAPI وPostgreSQL والخط اللي وراهم: Margin Radar بيلاقي 1,201 منتج خاسر في كتالوج أوليست حقيقي.',
          href: '/ar/work/margin-radar/',
        },
        {
          title: 'واجهات عربية',
          line: 'الاتجاه من اليمين بيتعامل كحالة لوحدها مش كقلب تخطيط: الموقع ده بيطلع اللغتين من نفس المحتوى.',
          href: '/',
        },
      ],
      principles: [
        'المعمارية أولًا: وثيقة حية وقرارات مكتوبة لكل مشروع.',
        'القواعد في الكود لا في النصوص: الصلاحيات والميزانيات وبوابات المراجعة يفرضها النظام.',
        'اختبارات وCI على كل تعديل، وكل مشروع يذكر ما جُرّب وما لم يُجرَّب.',
        'خطوط أساس وفواصل ثقة وتسريبات تُقاس وتُزال.',
        'واجهات عربية وإنجليزية مع معالجة سليمة للاتجاه.',
      ],
      historyTitle: 'المسيرة',
    },
    skills: { index: '03 — التقنيات', title: 'ما أعمل به.', sub: 'الأدوات التي شحنت بها فعلًا، مرتبة حسب الجزء الذي تنتمي إليه في المنتج.' },
    contact: {
      index: '04 — تواصل',
      title: 'متاح للتدريب والوظائف المبتدئة.',
      sub: 'البريد أسرع طريق. أرد في غضون يوم، بتوقيت القاهرة (EET).',
      copyEmail: 'انسخ العنوان',
      copied: 'تم النسخ',
      cvTitle: 'السيرة الذاتية',
      cvNote: 'نسخة رئيسية وأربع نسخ مخصصة.',
      downloads: 'PDF',
    },
    footer: 'بُني ويُصان بواسطة إبراهيم حمدي',
    langToggle: 'English',
    langToggleLang: 'en',
    menuLabel: 'القائمة',
    palette: {
      open: 'بحث',
      placeholder: 'انتقل إلى مشروع أو قسم أو دراسة حالة',
      sections: 'الأقسام',
      projects: 'المشاريع',
      studies: 'دراسات الحالة',
      hint: '↑↓ للتنقل · Enter للفتح · Esc للإغلاق',
      empty: 'لا نتائج',
    },
    cs: {
      contents: 'المحتويات',
      back: 'كل الأعمال',
      prev: 'السابق',
      next: 'التالي',
      copy: 'انسخ الرابط',
      copied: 'تم النسخ',
      stack: 'التقنيات',
      repo: 'المستودع',
      proves: 'ما يثبته هذا العمل',
      nextProject: 'المشروع التالي',
      verified: 'الأرقام مُراجعة في',
    },
  },
} as const;
