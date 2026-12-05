// Case studies, 150-300 words each: problem, role, stack, hard decision, result, next.
import type { Lang } from './content';

export type CaseStudy = {
  slug: string;
  image: string;
  title: string;
  titleAr: string;
  repo?: string;
  privateRepo?: boolean;
  stack: string[];
  sections: { heading: { en: string; ar: string }; body: { en: string; ar: string } }[];
};

const H = {
  problem: { en: 'Problem', ar: 'المشكلة' },
  role: { en: 'My role', ar: 'دوري' },
  stack: { en: 'Stack', ar: 'التقنيات' },
  hard: { en: 'The hard part', ar: 'الجزء الأصعب' },
  result: { en: 'Result', ar: 'النتيجة' },
  next: { en: 'What is next', ar: 'ما التالي' },
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'basira',
    image: '/assets/projects/basira.svg',
    title: 'Basira',
    titleAr: 'بصيرة',
    repo: 'https://github.com/Ibrahim-Al-Jid/Basira',
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    sections: [
      { heading: H.problem, body: {
        en: 'My largest project. Web security tools tend to be either shallow linters or expensive enterprise scanners. I wanted to know: can a team of LLM agents reviewing code like human reviewers actually find real vulnerabilities, and can we measure that honestly instead of claiming it?',
        ar: 'مشروعي الأكبر. أدوات أمان الويب إما فاحصات سطحية أو ماسحات مؤسسية باهظة. أردت أن أعرف: هل يستطيع فريق من وكلاء الذكاء الاصطناعي يراجع الكود كمراجعين بشريين أن يجد ثغرات حقيقية، وهل يمكن قياس ذلك بصدق بدلًا من ادعائه؟',
      }},
      { heading: H.role, body: {
        en: 'Solo project: architecture, the five-agent LangGraph pipeline, the 114-check defensive catalog, the bilingual report system, the evaluation harness, and all of the testing.',
        ar: 'مشروع فردي: المعمارية، وخط خمسة وكلاء LangGraph، وكتالوج 114 فحصًا دفاعيًا، ونظام التقارير ثنائي اللغة، وحزمة التقييم، وكل الاختبارات.',
      }},
      { heading: H.hard, body: {
        en: 'Honesty. Static checks alone found 0 of 13 vulnerable DVWA files, and 8 of 13 after I added source-code checks, which the repo labels a development score. One agent with no tools also reaches 8 of 13 but flags 5 of 13 clean files. I published those numbers with the caveats instead of rounding them up. No real-world data exists yet to measure general accuracy.',
        ar: 'الصدق. الفحوص الثابتة وحدها لم تجد أيًا من 13 وحدة معرضة للثغرات في DVWA. بدلًا من إخفاء ذلك، بنيت حزمة تقييم مثبتة ومتحققًا منها بالبصمات ونشرت الأرقام الحقيقية: وكيل واحد بلا أدوات يصل إلى 61.5% (8 من 13) بتكلفة صفر على نماذج مجانية. هذه الفجوة أصبحت خارطة الطريق: النمو الحقيقي للتغطية يعني تحليل الكود المصدري نفسه لا مزيدًا من فحوص الترويسات.',
      }},
      { heading: H.result, body: {
        en: 'A working product: provider-agnostic LLM settings (OpenRouter, OpenAI, Anthropic, Google), Arabic and English reports as HTML, JSON and PDF, a live scan UI, local analysis when the model provider is down, and 617 backend tests passed in a local run on 28 November 2026 (24 skipped). The Docker path was not run in that environment.',
        ar: 'منتج يعمل: إعدادات مستقلة عن مزود النماذج (OpenRouter وOpenAI وAnthropic وGoogle)، تقارير عربية وإنجليزية بصيغ HTML وJSON وPDF، واجهة فحص حية، تحليل محلي عند تعطل مزود النماذج، و617 اختبارًا خلفيًا نجح في تشغيل محلي بتاريخ 28 نوفمبر 2026 (24 متخطى). لم يُشغَّل مسار Docker في تلك البيئة.',
      }},
      { heading: H.next, body: {
        en: 'Expanding vulnerability coverage with code-level source analysis checks, and a step-by-step presentation mode for the live demo.',
        ar: 'توسيع تغطية الثغرات بفحوص تحليل الكود المصدري، ووضع عرض تقديمي خطوة بخطوة للديمو المباشر.',
      }},
    ],
  },
  {
    slug: 'warsha',
    image: '/assets/projects/warsha.svg',
    title: 'Warsha',
    titleAr: 'ورشة',
    privateRepo: true,
    stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'Docker'],
    sections: [
      { heading: H.problem, body: {
        en: 'Can a company of AI agents take one idea, plan it, build it, review it, test it, and open a real pull request, with humans only at the merge button? Most agent demos fake the hard parts: permissions, budgets, and quality gates live in prompts where anyone can talk past them.',
        ar: 'هل تستطيع شركة من وكلاء الذكاء الاصطناعي أخذ فكرة واحدة فتخططها وتبنيها وتراجعها وتختبرها وتفتح طلب دمج حقيقيًا، ولا يتدخل الإنسان إلا عند زر الدمج؟ معظم عروض الوكلاء تزيف الأجزاء الصعبة: الصلاحيات والميزانيات وبوابات الجودة تعيش في النصوص حيث يمكن تجاوزها بالكلام.',
      }},
      { heading: H.role, body: {
        en: 'Solo project: the event-sourced engine, the role-based agents, the FastAPI backend with WebSocket events, the live 3D office UI, and the CI.',
        ar: 'مشروع فردي: المحرك القائم على الأحداث، والوكلاء بأدوارهم، وخادم FastAPI بأحداث WebSocket، وواجهة المكتب الثلاثية الأبعاد الحية، وCI.',
      }},
      { heading: H.hard, body: {
        en: 'Rules in code. Permissions, spending budgets and review gates are enforced by the system itself; an agent literally cannot merge its own work. The LLM writes task titles and review notes, but the QA gate is deterministic: a model never gets to declare "tests passed". The model integration has a deterministic fallback so the loop does not break when the provider fails or the key is missing.',
        ar: 'القواعد في الكود. الصلاحيات وميزانيات الإنفاق وبوابات المراجعة يفرضها النظام نفسه؛ الوكيل لا يستطيع حرفيًا دمج عمله بنفسه. النموذج يكتب عناوين المهام وملاحظات المراجعة، لكن بوابة الجودة حتمية: لا يحق لنموذج أبدًا إعلان "الاختبارات نجحت". وعند فشل المزود أو غياب المفتاح، يعود النظام للوكلاء الحتميين بدلًا من أن يتعطل.',
      }},
      { heading: H.result, body: {
        en: 'A full workday scenario runs end to end against real git and a real database: 8 database migrations, bilingual PDF/JSON reports generated server-side with correct Arabic shaping, and a 3D office you can walk through with WASD. The live OpenRouter model call has not been verified; the integration is tested with a fake transport.',
        ar: 'سيناريو يوم عمل كامل يعمل من البداية للنهاية على git حقيقي وقاعدة بيانات حقيقية: 8 ترحيلات قاعدة بيانات، تقارير PDF/JSON ثنائية اللغة تُولد على الخادم بتشكيل عربي سليم، ومكتب ثلاثي الأبعاد يمكن التجول فيه بمفاتيح WASD. لم يُتحقق من نداء حي لنموذج OpenRouter؛ التكامل مختبر بنقل وهمي.',
      }},
      { heading: H.next, body: {
        en: 'The LLM writes the service code itself, guarded by the deterministic test gate.',
        ar: 'أن يكتب النموذج كود الخدمة نفسه، تحت حراسة بوابة الاختبارات الحتمية.',
      }},
    ],
  },
  {
    slug: 'trendora',
    image: '/assets/projects/trendora.svg',
    title: 'Trendora Control Center',
    titleAr: 'مركز تحكم تريندورا',
    repo: 'https://github.com/Ibrahim-Al-Jid/Trendora-Control-Center',
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker Compose'],
    sections: [
      { heading: H.problem, body: {
        en: 'E-commerce backends are where junior portfolios usually cut corners: no tests, no caching strategy, no docs. The goal was a platform that reads like production software.',
        ar: 'الواجهات الخلفية للتجارة الإلكترونية هي حيث تختصر ملفات المبتدئين عادة: بلا اختبارات وبلا استراتيجية تخزين مؤقت وبلا توثيق. كان الهدف منصة تقرأ كبرمجيات إنتاجية حقيقية.',
      }},
      { heading: H.role, body: { en: 'Solo build: API design, schema, caching, the React/TypeScript client, Docker Compose, and the test suite.', ar: 'بناء فردي: تصميم الواجهة البرمجية والمخطط والتخزين المؤقت وعميل React/TypeScript وDocker Compose وحزمة الاختبارات.' }},
      { heading: H.hard, body: {
        en: 'Keeping the test suite honest: 131 tests that run against real services in CI, not mocks that always pass. English and Arabic docs kept in sync with the code.',
        ar: 'الحفاظ على صدق حزمة الاختبارات: 131 اختبارًا يعمل على خدمات حقيقية في CI لا على محاكاة تنجح دائمًا. وتوثيق عربي وإنجليزي متزامن مع الكود.',
      }},
      { heading: H.result, body: { en: 'A full-stack e-commerce platform with FastAPI, PostgreSQL, Redis, React and TypeScript, one docker-compose up from a running system.', ar: 'منصة تجارة إلكترونية متكاملة بـ FastAPI وPostgreSQL وRedis وReact وTypeScript، على بعد أمر docker-compose up واحد من نظام يعمل.' }},
      { heading: H.next, body: { en: 'Payment provider integration and load testing.', ar: 'تكامل مزود دفع واختبارات حمل.' }},
    ],
  },
  {
    slug: 'fraud',
    image: '/assets/projects/fraud.webp',
    title: 'Credit Card Fraud Detection',
    titleAr: 'كشف احتيال بطاقات الائتمان',
    repo: 'https://github.com/Ibrahim-Al-Jid/credit-card-fraud-detection',
    stack: ['Python', 'LightGBM', 'scikit-learn', 'pandas'],
    sections: [
      { heading: H.problem, body: {
        en: 'Fraud is 0.17% of 283k real card transactions. Accuracy is meaningless here; a model that says "legit" every time scores 99.83%. The question is how much fraud you catch at a review budget the business can afford.',
        ar: 'الاحتيال يمثل 0.17% من 283 ألف معاملة حقيقية. الدقة لا تعني شيئًا هنا؛ نموذج يقول "سليم" في كل مرة يسجل 99.83%. السؤال هو كم احتيالًا تكتشفه ضمن ميزانية مراجعة تستطيع الشركة تحملها.',
      }},
      { heading: H.role, body: { en: 'Solo: the leak-free pipeline, the chronological split, model comparison, threshold analysis.', ar: 'عمل فردي: المسار الخالي من التسريب، والتقسيم الزمني، ومقارنة النماذج، وتحليل حد القرار.' }},
      { heading: H.hard, body: {
        en: 'Resisting the flattering evaluation. A random split inflates everything, so I used a chronological split with only 74 test frauds and reported a 95% confidence interval (0.715 to 0.884) instead of one clean number. I also reported where LightGBM is not clearly better than logistic regression.',
        ar: 'مقاومة التقييم المُجمّل. التقسيم العشوائي ينفخ كل شيء، فاستخدمت تقسيمًا زمنيًا به 74 احتيالًا فقط في الاختبار ونشرت فاصل ثقة 95% (من 0.715 إلى 0.884) بدلًا من رقم واحد نظيف. وذكرت أيضًا أين لا يتفوق LightGBM بوضوح على الانحدار اللوجستي.',
      }},
      { heading: H.result, body: { en: 'PR-AUC 0.803 with a 95% CI; catches 76% of fraud at 0.8 precision.', ar: 'PR-AUC 0.803 بفاصل ثقة 95%؛ يكتشف 76% من الاحتيال عند دقة 0.8.' }},
      { heading: H.next, body: { en: 'Cost-sensitive thresholds tuned to a stated review budget.', ar: 'حدود قرار حساسة للتكلفة مضبوطة على ميزانية مراجعة معلنة.' }},
    ],
  },
  {
    slug: 'churn',
    image: '/assets/projects/churn.webp',
    title: 'Telco Churn Survival Analysis',
    titleAr: 'تحليل بقاء عملاء الاتصالات',
    repo: 'https://github.com/Ibrahim-Al-Jid/telco-churn-survival-analysis',
    stack: ['Python', 'lifelines', 'scikit-learn'],
    sections: [
      { heading: H.problem, body: {
        en: '"Will this customer churn in 12 months?" throws away time. Reframed as a time-to-event problem, the same data answers "when?" and "how does risk evolve?", which is what retention teams actually need.',
        ar: 'سؤال "هل سيرحل هذا العميل خلال 12 شهرًا؟" يهدر الزمن. بإعادة صياغته كمسألة زمن-حدث، تجيب البيانات نفسها عن "متى؟" و"كيف يتطور الخطر؟"، وهو ما تحتاجه فرق الاحتفاظ فعلًا.',
      }},
      { heading: H.role, body: { en: 'Solo: survival framing, Kaplan-Meier curves, Cox and AFT models, assumption checks, honest comparison to plain classifiers.', ar: 'عمل فردي: صياغة البقاء، منحنيات Kaplan-Meier، نماذج Cox وAFT، فحص الافتراضات، ومقارنة صادقة بالمصنفات العادية.' }},
      { heading: H.hard, body: {
        en: 'Knowing when the fancier tool loses. On a plain 12-month churn label, logistic regression ranks customers slightly better (ROC-AUC 0.909 vs 0.894 for Cox). The project says so, and explains what survival analysis buys you anyway: hazard interpretation over time.',
        ar: 'معرفة متى تخسر الأداة الأكثر تعقيدًا. على تصنيف رحيل بسيط خلال 12 شهرًا، يرتب الانحدار اللوجستي العملاء بشكل أفضل قليلًا (ROC-AUC 0.909 مقابل 0.894 لـ Cox). المشروع يقول ذلك صراحة، ويشرح ما يقدمه تحليل البقاء رغم ذلك: تفسير الخطر عبر الزمن.',
      }},
      { heading: H.result, body: { en: 'Held-out C-index 0.854 on 7,032 customers, with checked proportional-hazards assumptions.', ar: 'مؤشر توافق 0.854 على بيانات محجوزة لـ 7,032 عميلًا، مع فحص افتراضات الأخطار المتناسبة.' }},
      { heading: H.next, body: { en: 'Time-dependent covariates and competing risks.', ar: 'متغيرات زمنية ومخاطر متنافسة.' }},
    ],
  },
  {
    slug: 'campus',
    image: '/assets/projects/campus.svg',
    title: 'Student Management System',
    titleAr: 'نظام إدارة الطلاب',
    privateRepo: true,
    stack: ['FastAPI', 'React 19', 'TypeScript', 'PostgreSQL', 'nginx'],
    sections: [
      { heading: H.problem, body: {
        en: 'University administration software spans admissions, credit-hour registration, attendance, grading and finance, and every role must see exactly what it is allowed to see, in Arabic and English.',
        ar: 'برمجيات الإدارة الجامعية تمتد من القبول إلى التسجيل بالساعات المعتمدة والحضور والتقييم والمالية، ويجب أن يرى كل دور بالضبط ما يُسمح له به، بالعربية والإنجليزية.',
      }},
      { heading: H.role, body: { en: 'Solo build across the stack: schema, API, permissions, the React 19 client with full RTL, background workers, deployment.', ar: 'بناء فردي عبر المكدس كاملًا: المخطط والواجهة البرمجية والصلاحيات وعميل React 19 بدعم RTL كامل والعمال الخلفيون والنشر.' }},
      { heading: H.hard, body: {
        en: 'Eight roles with server-enforced permissions. Nothing security-relevant lives in the client; every rule is checked on the server, with MFA on top.',
        ar: 'ثمانية أدوار بصلاحيات مفروضة من الخادم. لا يعيش أي شيء متعلق بالأمان في العميل؛ كل قاعدة تُفحص على الخادم، مع مصادقة ثنائية فوقها.',
      }},
      { heading: H.result, body: { en: 'A working bilingual platform covering the full student lifecycle. Private repo; architecture walkthrough on request.', ar: 'منصة ثنائية اللغة تعمل وتغطي دورة حياة الطالب كاملة. مستودع خاص؛ جولة معمارية عند الطلب.' }},
      { heading: H.next, body: { en: 'Public demo deployment with seeded data.', ar: 'نشر نسخة عرض عامة ببيانات مزروعة.' }},
    ],
  },

  {
    slug: 'margin-radar',
    image: '/assets/projects/margin-radar.svg',
    title: 'Margin Radar',
    titleAr: 'رادار الهامش',
    repo: 'https://github.com/Ibrahim-Al-Jid/margin-radar',
    stack: ['Python', 'pandas', 'Olist dataset', 'pytest'],
    sections: [
      { heading: { en: 'Problem', ar: 'المشكلة' }, body: {
        en: 'In e-commerce, freight is the line item that does not shrink with the item. A cheap product can sell every day and still lose money on every order, and the revenue report never shows it. The Olist dataset records no purchase cost anywhere, so the metric here is exactly net = price minus freight: the money left after the freight recorded on that same line. It is not profit, and nothing in the project calls it profit.',
        ar: 'في التجارة الإلكترونية، الشحن هو البند الذي لا يصغر مع صغر المنتج. منتج رخيص قد يُبَاع كل يوم ويخسر في كل طلب، وتقرير الإيراد لا يُظهر ذلك أبدًا. لا تسجل بيانات أوليست أي تكلفة شراء في أي موضع، لذلك فالمقياس هنا هو صافي = السعر ناقص الشحن بالضبط: المال المتبقي بعد الشحن المسجل على السطر نفسه. وهو ليس ربحًا، ولا يسميه المشروع ربحًا في أي موضع.',
      }},
      { heading: { en: 'What it does', ar: 'ما الذي يفعله' }, body: {
        en: 'It reads the order lines, computes net per line, per product and per category, and reports the products and categories that come out negative. Every losing product gets three numbers: the breakeven price where it stops losing, the price that clears a 20% net margin, and a suggested price rounded up to a tag ending in .90. Output is a written Markdown report, a self-contained HTML dashboard with search, sort and paging, five CSV extracts, a summary JSON, and a terminal CLI for the same views.',
        ar: 'يقرأ أسطر الطلبات، ويحسب الصافي لكل سطر ولكل منتج ولكل تصنيف، ثم يعرض المنتجات والتصنيفات التي تخرج سالبة. كل منتج خاسر يحصل على ثلاثة أرقام: سعر التعادل الذي يتوقف عنده عن الخسارة، والسعر الذي يحقق هامشًا صافيًا 20%، وسعر مقترح مقرّب إلى رقم ينتهي بـ .90. المخرجات: تقرير Markdown مكتوب، ولوحة HTML مستقلة بالبحث والفرز والتقسيم إلى صفحات، وخمسة ملفات CSV، وملف JSON ملخص، وأداة سطر أوامر للعرض نفسه في الطرفية.',
      }},
      { heading: { en: 'How it works', ar: 'كيف يعمل' }, body: {
        en: 'Load joins the Olist CSVs into one line-item frame; money is integer-cent arithmetic so totals do not drift; metrics aggregate revenue, freight and net at line, product and category level; detectors flag losing lines, losing products and thin margins; the report and dashboard generators write everything from the same numbers. Non-sales are dropped by default and counted in the report: 549 line items belong to orders that were canceled or unavailable, and they still carry a price that would inflate revenue.',
        ar: 'تُدمج ملفات أوليست في إطار واحد لأسطر الطلبات؛ والحساب المالي بالقرش الصحيح حتى لا تنزاح المجاميع؛ ثم تُجمع الإيرادات والشحن والصافي على مستوى السطر والمنتج والتصنيف؛ وتكشف الكواشف الأسطر والمنتجات الخاسرة والهوامش الضيقة؛ ويكتب مولّد التقرير واللوحة كل شيء من الأرقام نفسها. تُستبعد الطلبات غير المكتملة افتراضيًا وتُعدّ في التقرير: 549 سطرًا تنتمي إلى طلبات ملغاة أو غير متاحة، ومعها سعر كان سينفخ الإيراد.',
      }},
      { heading: { en: 'The data', ar: 'البيانات' }, body: {
        en: 'The public Olist Brazilian e-commerce dataset: 99,441 orders placed between September 2016 and October 2018. No raw data is committed. data/source.json pins the SHA-256 of every input file and margin-radar verify re-checks them, so a run proves it read the same bytes the committed numbers came from. The committed reports are the output of 112,101 line items across 98,199 orders.',
        ar: 'بيانات أوليست البرازيلية العامة للتجارة الإلكترونية: 99,441 طلبًا بين سبتمبر 2016 وأكتوبر 2018. لا تُرفَع البيانات الخام إلى المستودع. ملف data/source.json يثبّت بصمة SHA-256 لكل ملف إدخال، وأمر margin-radar verify يعيد فحصها، فيثبت التشغيل أنه قرأ البايتات نفسها التي جاءت منها الأرقام المنشورة. التقارير المرفوعة ناتجة عن 112,101 سطر طلب عبر 98,199 طلبًا.',
      }},
      { heading: { en: 'Results', ar: 'النتائج' }, body: {
        en: 'Revenue on those lines is R$13,494,400.74, with R$2,245,816.19 of freight recorded, 16.6% of price, leaving R$11,248,584.55 net, 83.4%. 4,100 line items lose money, 3.7% of lines, net minus R$27,460.30. 1,201 of 32,729 products lose money in total, also 3.7%, and pricing them at breakeven recovers R$16,708.30. 14,815 line items keep less than half their price. No category is negative, 0 of 74: the aggregate hides the rows, which is why the report works at product level. The worst single product sold 106 units at an average R$13.65 with R$15.68 of freight on each line.',
        ar: 'الإيراد على تلك الأسطر 13,494,400.74 ريالًا برازيليًا، مع 2,245,816.19 شحنًا مسجلًا، أي 16.6% من السعر، فيتبقى 11,248,584.55 صافيًا، أي 83.4%. وهناك 4,100 سطر خاسر، بنسبة 3.7% من الأسطر، بصافي سالب 27,460.30. و1,201 من 32,729 منتجًا خاسر إجمالًا، 3.7% أيضًا، وتسعيرها عند التعادل يسترد 16,708.30. و14,815 سطرًا يحتفظ بأقل من نصف سعره. لا يوجد تصنيف سالب: صفر من 74، أي أن الإجمالي يخفي الصفوف، ولهذا يعمل التقرير على مستوى المنتج. وأسوأ منتج منفرد بيع منه 106 وحدات بمتوسط 13.65 ريالًا وعليه 15.68 شحنًا في كل سطر.',
      }},
      { heading: { en: 'Limits', ar: 'الحدود' }, body: {
        en: 'There is no purchase cost in the data, so net is not profit. Freight is a proxy for cost, not a measured cost: the payments table shows customers paid price plus freight to the cent on 99.63% of the 98,665 orders that appear in both tables, but whether the seller absorbs the carrier charge is not recorded. No fees, taxes, ads or returns; one marketplace; 2016 to 2018; and a line-level detector cannot see a basket effect where one line loses money inside an order that is fine. 9,803 orders hold more than one item.',
        ar: 'لا توجد تكلفة شراء في البيانات، فالصافي ليس ربحًا. والشحن بديل عن التكلفة لا تكلفة مقاسة: جدول المدفوعات يبيّن أن العملاء دفعوا السعر زائد الشحن بالقرش في 99.63% من 98,665 طلبًا تظهر في الجدولين، لكن هل يتحمل البائع رسم الناقل أم لا، غير مسجل. ولا رسوم ولا ضرائب ولا إعلانات ولا مرتجعات؛ سوق واحد؛ من 2016 إلى 2018؛ وكاشف على مستوى السطر لا يرى أثر السلة حين يخسر سطر داخل طلب سليم. و9,803 طلبات تحمل أكثر من منتج.',
      }},
      { heading: { en: 'How to run it', ar: 'طريقة التشغيل' }, body: {
        en: 'python3 -m pip install -r requirements.txt, then python3 -m margin_radar.cli fetch-data to download and verify the CSVs, then python3 -m margin_radar.cli demo to write the report, the CSVs and the dashboard in one go. Open reports/dashboard.html. make demo and make test do the same. The suite is 53 tests, including full-dataset checks that compare totals against direct sums over the raw CSV and re-check the pinned hashes.',
        ar: 'python3 -m pip install -r requirements.txt، ثم python3 -m margin_radar.cli fetch-data لتنزيل الملفات والتحقق منها، ثم python3 -m margin_radar.cli demo لكتابة التقرير والملفات واللوحة في خطوة واحدة. افتح reports/dashboard.html. وأمرا make demo وmake test يفعلان الشيء نفسه. والحزمة 53 اختبارًا، منها فحوص على كامل البيانات تقارن المجاميع بجمع مباشر على الملف الخام وتعيد فحص البصمات المثبتة.',
      }},
    ],
  },
  {
    slug: 'catalog-doctor',
    image: '/assets/projects/catalog-doctor.svg',
    title: 'Catalog Doctor',
    titleAr: 'طبيب الكتالوج',
    repo: 'https://github.com/Ibrahim-Al-Jid/catalog-doctor',
    stack: ['Python', 'pandas', 'pytest'],
    sections: [
      { heading: { en: 'Problem', ar: 'المشكلة' }, body: {
        en: 'Catalogs rot quietly. A product with no category cannot appear on a category page. An item whose weight contradicts its own dimensions gets every freight quote wrong. The same product entered twice splits its sales history in two. None of this shows up as an error; it shows up as revenue that never arrives. The question the project asks is blunt: what is wrong with this catalog, what is it costing, and what do you fix first?',
        ar: 'الكتالوجات تتلف بهدوء. منتج بلا تصنيف لا يمكن أن يظهر في صفحة تصنيف. ومنتج يتناقض وزنه مع أبعاده يجعل كل تسعير شحن له خاطئًا. والمنتج نفسه إذا دخل مرتين انقسم تاريخ مبيعاته نصفين. لا شيء من هذا يظهر كخطأ؛ بل يظهر كإيراد لا يصل أبدًا. والسؤال الذي يطرحه المشروع صريح: ما الخطأ في هذا الكتالوج، وكم يكلف، وما الذي يُصلَح أولًا؟',
      }},
      { heading: { en: 'What it does', ar: 'ما الذي يفعله' }, body: {
        en: 'Three outputs from one run. A score from 0 to 100 with the arithmetic printed: which dimension lost how many points and which finding caused it. A ranked list of findings, each stating how many rows are affected out of what, how much revenue sits behind them, a sample of the actual rows and how to fix it. And three decisions: what to fix first, what to discontinue, what to merge. One CSV per finding lists every affected product id, so any count can be checked.',
        ar: 'ثلاثة مخرجات من تشغيل واحد. درجة من 0 إلى 100 مع طباعة الحساب: أي بُعد فقد كم نقطة وأي نتيجة سببت ذلك. وقائمة نتائج مرتبة، كل واحدة تذكر عدد الصفوف المتأثرة من إجمالي كم، والإيراد الواقع خلفها، وعينة من الصفوف الفعلية، وكيفية الإصلاح. وثلاثة قرارات: ما يُصلَح أولًا، وما يُوقف، وما يُدمج. ولكل نتيجة ملف CSV يسرد كل معرّف منتج متأثر، فيمكن التحقق من أي عدد.',
      }},
      { heading: { en: 'How it works', ar: 'كيف يعمل' }, body: {
        en: 'Thirteen checks, each with a severity and a tolerance, the share of rows at which that defect counts as fully broken. Inside a dimension only the worst finding counts, so two checks describing the same 610 rows cannot take points twice, and revenue exposure counts each flagged product once. The rules, the weights and the score formula are in docs/method.md, and the report prints the numbers so the score can be recomputed by hand. Output is Markdown, JSON and one self-contained HTML page, plus the evidence CSVs.',
        ar: 'ثلاثة عشر فحصًا، لكل منها درجة خطورة وحد تسامح، وهو نسبة الصفوف التي يُعدّ عندها العيب كارثيًا. وداخل كل بُعد تُحسب أسوأ نتيجة فقط، فلا يمكن لفحصين يصفان الصفوف الـ610 نفسها أن يخصما نقاطًا مرتين، والإيراد المعرض للخطر يُحسب لكل منتج مرة واحدة. القواعد والأوزان ومعادلة الدرجة في docs/method.md، والتقرير يطبع الأرقام فيمكن إعادة حساب الدرجة يدويًا. والمخرجات Markdown وJSON وصفحة HTML واحدة مستقلة، مع ملفات الأدلة.',
      }},
      { heading: { en: 'The data', ar: 'البيانات' }, body: {
        en: 'Built and run against the public Olist catalog: 32,951 products, 112,650 order lines, 99,441 orders and R$13,591,643.70 of item revenue. Raw data is not committed. scripts/fetch_data.py downloads five CSVs and writes their SHA-256 checksums to data/raw/checksums.json, so a report can be traced back to exact input files. The generated report is committed, so the output can be read before installing anything: open reports/catalog_report.html.',
        ar: 'بُني وشُغّل على كتالوج أوليست العام: 32,951 منتجًا و112,650 سطر طلب و99,441 طلبًا و13,591,643.70 ريالًا برازيليًا من إيراد المنتجات. والبيانات الخام غير مرفوعة. السكربت scripts/fetch_data.py ينزّل خمسة ملفات CSV ويكتب بصمات SHA-256 في data/raw/checksums.json، فيمكن تتبع أي تقرير إلى ملفات إدخاله بالضبط. أما التقرير الناتج فمرفوع، فيمكن قراءة المخرجات قبل تثبيت أي شيء: افتح reports/catalog_report.html.',
      }},
      { heading: { en: 'Results', ar: 'النتائج' }, body: {
        en: 'The catalog scores 80.2 out of 100, grade B: ten findings, three checks clean. 2,083 products carry at least one finding, holding R$592,018 of revenue, 4.36% of the catalog. 610 products have no category, and the same rows also miss name length, description length and photo count while their weight and dimensions are present, a partial import rather than 610 separate mistakes, with R$179,535 behind them. 217 products have weight and dimensions that contradict each other, R$92,061. 222 products never shipped a unit, R$57,008. 775 orders contain no line items at all. 1,158 products sit in 463 groups with identical category, content lengths, photos, weight and dimensions, R$266,460 between them. 17 products sold at prices more than 3x apart, one from R$19 to R$190. 13 products sit in 2 categories with no English translation. 2 products have no weight or dimensions and 4 weigh zero. 5,459 products sold exactly one unit with the last sale a year or more before the catalog last order date. What came back clean: no malformed product ids, no duplicate ids, and no order line pointing at a product the catalog does not have.',
        ar: 'الكتالوج يحصل على 80.2 من 100، تقدير B: عشر نتائج، وثلاثة فحوص نظيفة. 2,083 منتجًا تحمل نتيجة واحدة على الأقل، ويقف خلفها 592,018 من الإيراد، أي 4.36% من الكتالوج. و610 منتجات بلا تصنيف، والصفوف نفسها ينقصها طول الاسم وطول الوصف وعدد الصور بينما الوزن والأبعاد موجودة، أي استيراد جزئي لا 610 أخطاء منفصلة، وخلفها 179,535. و217 منتجًا وزنه وأبعاده متناقضة، 92,061. و222 منتجًا لم تُشحن منه وحدة واحدة، 57,008. و775 طلبًا بلا أسطر منتجات إطلاقًا. و1,158 منتجًا في 463 مجموعة متطابقة في التصنيف وأطوال المحتوى والصور والوزن والأبعاد، وبينها 266,460. و17 منتجًا بيعت بأسعار تتباعد أكثر من ثلاثة أضعاف، أحدها من 19 إلى 190. و13 منتجًا في تصنيفين بلا ترجمة إنجليزية. ومنتجان بلا وزن أو أبعاد و4 بوزن صفر. و5,459 منتجًا بيعت منه وحدة واحدة وكان آخر بيع قبل سنة أو أكثر من تاريخ آخر طلب في الكتالوج. وما عاد نظيفًا: لا معرّفات منتجات مشوهة، ولا معرّفات مكررة، ولا سطر طلب يشير إلى منتج غير موجود في الكتالوج.',
      }},
      { heading: { en: 'Limits', ar: 'الحدود' }, body: {
        en: 'The score is arithmetic over thirteen checks, not a measurement of how much money the store loses. The weights are a stated choice, documented in docs/method.md, and the report prints the numbers so the score can be recomputed. Tolerance thresholds and the revenue exposure are approximations. One marketplace, 2016 to 2018, and no cost data, so exposure is revenue at risk, not profit at risk.',
        ar: 'الدرجة حساب على ثلاثة عشر فحصًا، وليست قياسًا لكم المال الذي يخسره المتجر. والأوزان اختيار معلن وموثق في docs/method.md، والتقرير يطبع الأرقام فيمكن إعادة حساب الدرجة. وحدود التسامح والإيراد المعرض للخطر تقديرية. سوق واحد، من 2016 إلى 2018، وبلا بيانات تكلفة، فالتعرض إيراد في خطر لا ربح في خطر.',
      }},
      { heading: { en: 'How to run it', ar: 'طريقة التشغيل' }, body: {
        en: 'Create a virtual environment, activate it, then pip install -e ".[dev]". Run python3 scripts/fetch_data.py --out data/raw, then catalog-doctor report --data data/raw --out reports, then python3 -m pytest. make data, make scan and make test do the same three steps. The suite is 35 tests over a real 15-row slice of the catalog.',
        ar: 'أنشئ بيئة افتراضية وفعّلها، ثم pip install -e ".[dev]". شغّل python3 scripts/fetch_data.py --out data/raw، ثم catalog-doctor report --data data/raw --out reports، ثم python3 -m pytest. وأوامر make data وmake scan وmake test تفعل الخطوات الثلاث نفسها. والحزمة 35 اختبارًا على شريحة حقيقية من 15 صفًا من الكتالوج.',
      }},
    ],
  },
  {
    slug: 'bundle-builder',
    image: '/assets/projects/bundle-builder.svg',
    title: 'Bundle Builder',
    titleAr: 'باني الحزم',
    repo: 'https://github.com/Ibrahim-Al-Jid/bundle-builder',
    stack: ['Python 3.9+', 'standard library only', 'CSV and HTML output'],
    sections: [
      { heading: { en: 'Problem', ar: 'المشكلة' }, body: {
        en: 'Most bundles are invented in a meeting and priced by feel. The Olist data leaves very little to invent from: 97 of 100 orders hold a single product, and only 3,141 of 95,139 usable orders hold two or more. So the tool inverts the usual order. You declare which products may go together, and it proposes a bundle only when real customers already bought those things in the same order.',
        ar: 'معظم الحزم تُخترع في اجتماع وتُسعَّر بالإحساس. وبيانات أوليست لا تترك مجالًا كبيرًا للاختراع: 97 من كل 100 طلب تحمل منتجًا واحدًا، و3,141 فقط من 95,139 طلبًا صالحًا تحمل منتجين أو أكثر. لذلك تقلب الأداة الترتيب المعتاد: أنت تعلن أي المنتجات يمكن أن تجتمع، وهي لا تقترح حزمة إلا إذا كان عملاء حقيقيون قد اشتروا تلك المنتجات في الطلب نفسه.',
      }},
      { heading: { en: 'What it does', ar: 'ما الذي يفعله' }, body: {
        en: 'Each bundle comes with who it serves, why each item is in it, the sum of the individual prices, the proposed bundle price, the customer saving and a priority order. Output is a CSV table, a JSON file and a readable web page, plus an inspect command that prints the full reasoning for one bundle by id.',
        ar: 'كل حزمة تأتي مع من تخدمه، ولماذا كل منتج فيها، ومجموع الأسعار المنفردة، وسعر الحزمة المقترح، وتوفير العميل، وترتيب الأولوية. والمخرجات جدول CSV وملف JSON وصفحة ويب مقروءة، مع أمر inspect يطبع التبرير الكامل لحزمة واحدة بمعرّفها.',
      }},
      { heading: { en: 'How it works', ar: 'كيف يعمل' }, body: {
        en: 'prepare keeps delivered orders, drops products with no category or no size, translates category names and sets each product price to the median price it sold at. co-purchase counts how often products and categories share an order and computes lift over multi-product orders. Your rules file decides which pairs and bundles are allowed. generate seeds bundles from pairs with order evidence, adds a third item only if every pair still has evidence and passes the rules, prices the bundle and ranks it. Evidence has two tiers and the page says which one a bundle has: direct, where every pair of items was bought together in at least min_pair_orders orders, and category, where the categories co-occur above a lift threshold but the specific products were not bought together themselves. Price is the sum of prices times one minus the discount set in the rules file, in Decimal to the cent. Priority is evidence orders times bundle price.',
        ar: 'مرحلة prepare تُبقي الطلبات المسلَّمة، وتستبعد المنتجات بلا تصنيف أو بلا مقاس، وتترجم أسماء التصنيفات، وتضبط سعر كل منتج على الوسيط الذي بيع به. ومرحلة co-purchase تحسب كم مرة يشترك منتجان أو تصنيفان في طلب واحد وتحسب معامل الرفع على الطلبات متعددة المنتجات. وملف القواعد الخاص بك يقرر أي الأزواج وأي الحزم مسموح. ومرحلة generate تبني الحزم من أزواج لها دليل طلبات، وتضيف منتجًا ثالثًا فقط إذا كان كل زوج لا يزال له دليل ويجتاز القواعد، ثم تسعّر الحزمة وترتبها. والدليل درجتان والصفحة تذكر درجة كل حزمة: مباشر، حيث اشترى العملاء كل زوج منتجات معًا في عدد طلبات لا يقل عن الحد المحدد، وتصنيفي، حيث تتشارك التصنيفات الطلبات فوق حد الرفع لكن المنتجات المحددة لم تُشترَ معًا. والسعر هو مجموع الأسعار مضروبًا في واحد ناقص الخصم المحدد في ملف القواعد، بحساب عشري إلى القرش. والأولوية هي عدد طلبات الدليل مضروبًا في سعر الحزمة.',
      }},
      { heading: { en: 'The data', ar: 'البيانات' }, body: {
        en: 'Public Olist orders. scripts/download_data.sh pulls about 45 MB of CSVs into data/raw, and data/raw and data/processed are created locally and never committed. What is committed is demo/, the real output of the default and multipack runs, so the results can be read without downloading anything. 610 products had no category and a few had zero or missing size, so they were dropped. The raw files have no quantity column, and two categories have no English name.',
        ar: 'طلبات أوليست العامة. السكربت scripts/download_data.sh ينزّل نحو 45 ميغابايت من ملفات CSV إلى data/raw، والمجلدان data/raw وdata/processed يُنشآن محليًا ولا يُرفعان أبدًا. والمرفوع هو مجلد demo/، وهو الناتج الحقيقي لتشغيلي القواعد الافتراضية وقواعد الحزم المتعددة، فيمكن قراءة النتائج دون تنزيل شيء. و610 منتجات كانت بلا تصنيف وقليل منها بمقاس صفر أو مفقود، فاستُبعدت. والملفات الخام بلا عمود كمية، وتصنيفان بلا اسم إنجليزي.',
      }},
      { heading: { en: 'Results', ar: 'النتائج' }, body: {
        en: 'With the default rules the tool produces 10 bundles: 4 backed by products actually bought together, 6 backed by category pairs that show up together more than chance, lift above 1.5. Savings are 8% for pairs and 12% for triples. The strongest cross-category signals are baby plus toys plus cool_stuff with 46 orders, and home_confort plus bed_bath_table with 29 orders for one exact product pair. A second rules file allows two products from the same category and fills the 40-bundle cap, because most real demand in this data is of that kind.',
        ar: 'بالقواعد الافتراضية تنتج الأداة 10 حزم: 4 مدعومة بمنتجات اشتراها العملاء معًا فعلًا، و6 مدعومة بأزواج تصنيفات تظهر معًا أكثر من الصدفة، بمعامل رفع أعلى من 1.5. والتوفير 8% للأزواج و12% للثلاثيات. وأقوى الإشارات بين التصنيفات هي baby مع toys مع cool_stuff بـ46 طلبًا، وhome_confort مع bed_bath_table بـ29 طلبًا لزوج منتجات محدد. وملف قواعد ثانٍ يسمح بمنتجين من التصنيف نفسه ويملأ سقف الـ40 حزمة، لأن معظم الطلب الحقيقي في هذه البيانات من هذا النوع.',
      }},
      { heading: { en: 'Limits', ar: 'الحدود' }, body: {
        en: 'About 3% of orders can serve as evidence, so many bundles rest on a handful of orders; the evidence order count is printed on every bundle so it can be judged. Co-purchase is not proof that a discount will make people buy, and nothing here tests that. Prices are Brazilian reais from 2016 to 2018, and the median over a product order lines is used because prices vary by seller and date. Olist has no cost or margin data, so the discount is a decision, not something learned.',
        ar: 'نحو 3% من الطلبات يمكن أن تكون دليلًا، فكثير من الحزم يقوم على حفنة طلبات؛ وعدد طلبات الدليل مطبوع على كل حزمة ليُحكم عليه. والشراء المشترك ليس دليلًا على أن الخصم سيجعل الناس يشترون، ولا شيء هنا يختبر ذلك. والأسعار بالريال البرازيلي من 2016 إلى 2018، ويُستخدم الوسيط على أسطر طلبات المنتج لأن الأسعار تختلف بحسب البائع والتاريخ. ولا بيانات تكلفة أو هامش في أوليست، فالخصم قرار لا شيء متعلم.',
      }},
      { heading: { en: 'How to run it', ar: 'طريقة التشغيل' }, body: {
        en: 'git clone, then scripts/download_data.sh, then python3 -m bundle_builder prepare, python3 -m bundle_builder build, python3 -m bundle_builder inspect B001 and python3 -m bundle_builder serve for the page at 127.0.0.1:8000. Tests run with python3 -m unittest discover -s tests -t . and the real-data tests skip themselves until prepare has run: 26 tests, 3 skipped.',
        ar: 'git clone، ثم scripts/download_data.sh، ثم python3 -m bundle_builder prepare، ثم python3 -m bundle_builder build، ثم python3 -m bundle_builder inspect B001، وpython3 -m bundle_builder serve لصفحة على 127.0.0.1:8000. والاختبارات بـpython3 -m unittest discover -s tests -t . واختبارات البيانات الحقيقية تتخطى نفسها حتى تشغيل prepare: 26 اختبارًا، 3 متخطاة.',
      }},
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
