// Live data for office.html ("شركة الفرسان" live office).
// Rewritten by the hourly WorkHub watch task from list_scheduled_tasks / list_task_runs.
// status: running | needs_input | succeeded | failed | stopped | paused | manual | scheduled
window.OFFICE = {
  proposals: [
    {
      "n": 9,
      "name": "استخراج فريمات ومشاهد الفيديو للذكاء الاصطناعي",
      "why": "أداة جديدة وصلت 389 مستخدم في الشهر (132 في آخر أسبوع)، وإحنا بنص سعرها",
      "buyer": "مطورين AI بيحللوا فيديوهات، فرق datasets، ومحررين فيديو",
      "price": "0.001$ للفريم (حوالي 22$ أول شهر)",
      "hours": 6,
      "confidence": "عالية"
    }
  ],
  updated: "2026-12-26T16:53:22.627Z",
  departments: [
    {
      id: "rnd", name: "البحث والتطوير (أدوات الاستور)", icon: "♛",
      staff: [
        { id: "tool-inventor", name: "مخترع الأدوات", role: "مبرمج خبير: يدوّر على طلب حقيقي، ويقترح أدوات جديدة لاستورك بأسبابها، ومايبنيش غير بعد موافقتك", every: "كل يوم 1 الضهر",
          status: "running", lastRun: "2026-12-26T03:00:32.000Z", nextRun: null, runs: 5,
          summary: "بيبني أداة جديدة لـ 2027، تفاصيلها سرية" }
      ]
    },
    {
      id: "mgmt", name: "الإدارة", icon: "♚",
      staff: [
        { id: "workhub-manager-daily", name: "مدير الشركة", role: "يراجع كل مصادر الدخل كل يوم، يقدّم العروض، ويكتب التقرير اليومي", every: "كل يوم 9 الصبح",
          status: "failed", lastRun: "2026-12-26T14:59:41.038Z", nextRun: "2026-12-27T07:05:32.000Z", runs: 28,
          summary: "ماشتغلش: حد استخدام Claude الأسبوعي كان خلص" },
        { id: "workhub-watch-hourly", name: "مراقب الفرص", role: "بيلف على كل الفرص كل ساعة، ويصحّي المدير لو لقى شغل مدفوع", every: "كل ساعة 8ص–12م",
          status: "running", lastRun: "2026-12-26T16:52:50.959Z", nextRun: "2026-12-26T17:52:11.000Z", runs: 163,
          summary: "اللفة خلصت من غير تنبيهات، فالمدير ماصحيش" }
      ]
    },
    {
      id: "sales", name: "المبيعات والعملاء", icon: "♞",
      staff: [
        { id: "mostaql-agent", name: "مندوب مستقل", role: "يتابع ردود العملاء ويجهز عروض للمشاريع الجديدة على مستقل", every: "كل نص ساعة 8ص–12م",
          status: "succeeded", lastRun: "2026-12-26T16:31:59.850Z", nextRun: "2026-12-26T17:01:20.000Z", runs: 186,
          summary: "مفيش ردود جديدة على مستقل، و3 عروض لسه بانتظار الموافقة" },
        { id: "mostaql-fresh-scout", name: "صياد المشاريع الجديدة", role: "يصطاد مشاريع مستقل اللي عليها أقل من 10 عروض", every: "كل ساعة",
          status: "paused", lastRun: "2026-12-05T15:20:41.540Z", nextRun: null, runs: 23,
          summary: "متوقف، شغله اتدمج في مندوب مستقل" },
        { id: "expensify-bounty-hunter", name: "صياد مكافآت Expensify", role: "يلاقي مكافآت 250$ ويكتب مقترح الحل", every: "يدوي",
          status: "manual", lastRun: null, nextRun: null, runs: null,
          summary: "بيشتغل لما تطلبه" }
      ]
    },
    {
      id: "products", name: "المنتجات (أدوات Apify)", icon: "♜",
      staff: [
        { id: "apify-actors-daily-stats", name: "محلل الاستخدام", role: "يشوف مين استخدم أدواتك وكام دخل", every: "كل يوم 10 الصبح",
          status: "failed", lastRun: "2026-12-26T14:59:41.509Z", nextRun: "2026-12-27T08:04:51.000Z", runs: 30,
          summary: "ماشتغلش: حد استخدام Claude الأسبوعي كان خلص" },
        { id: "apify-weekly-report", name: "كاتب التقرير الأسبوعي", role: "تقرير المستخدمين والدخل والزيارات كل اتنين", every: "كل اتنين 9 الصبح",
          status: "failed", lastRun: "2026-12-21T23:20:32.991Z", nextRun: "2026-12-28T07:02:16.000Z", runs: 5,
          summary: "ماشتغلش: اشتراك Claude فيه مشكلة دفع" },
        { id: "publish-china-recall-actor", name: "مسؤول النشر", role: "ينشر أداة سحب المنتجات الصينية ورادار الدومينات", every: "مرة واحدة",
          status: "succeeded", lastRun: "2026-12-15T17:00:58.868Z", nextRun: null, runs: 1,
          summary: "ماتنشرتش ولا أداة من الاتنين" },
        { id: "publish-merge-tool-and-message-the client", name: "مسؤول النشر 2", role: "ينشر أداة دمج ملفات الفروع", every: "مرة واحدة",
          status: "failed", lastRun: "2026-12-21T23:20:32.403Z", nextRun: null, runs: 1,
          summary: "ماشتغلش: اشتراك Claude فيه مشكلة دفع" },
        { id: "apify-growth", name: "مسوّق المتجر", role: "يحسّن صفحات الأدوات والكلمات والأسعار", every: "يدوي",
          status: "succeeded", lastRun: "2026-12-15T23:26:00Z", nextRun: null, runs: 2,
          summary: "اتطبّقت عناوين ووصف وSEO جداد لـ Colorado وTruck Insurance وBank Reconciliation بموافقة أحمد. 6 بوستات جاهزة ومانتشرتش" }
      ]
    },
    {
      id: "inbox", name: "البريد والمتابعة", icon: "♝",
      staff: [
        { id: "money-email-watch", name: "مراقب إيميلات الفلوس", role: "مستقل، GitHub، PayPal، HackerOne", every: "كل ساعة",
          status: "succeeded", lastRun: "2026-12-26T16:29:12.786Z", nextRun: "2026-12-26T17:28:33.000Z", runs: 234,
          summary: "مفيش فلوس ولا ردود جديدة من المنصات اللي بنتابعها" },
        { id: "check-42-abudhabi-reply", name: "متابع 42 أبوظبي", role: "مستني ردهم على إيميل الهاكاثون", every: "كل ساعة",
          status: "needs_input", lastRun: "2026-12-26T16:04:25.751Z", nextRun: "2026-12-26T17:03:46.000Z", runs: 271,
          summary: "مستني ردك في جلسته" }
      ]
    },
    {
      id: "ops", name: "التشغيل", icon: "♟",
      staff: [
        { id: "office-decisions", name: "موظف القرارات", role: "بينفّذ زراير وافق وسكيب من صفحة الشركة", status: "running", schedule: "كل 5 دقايق", summary: "اقتراح 8 (ريفيوهات الستورين) اتبنى نسخة خاصة، والنشر متوقف بقرارك بسبب شروط Google وApple", lastRun: "2026-12-25T23:27:28.162Z", nextRun: "2026-12-26T16:57:23.000Z", runs: 85 },
        { id: "office-publisher", name: "مسؤول النشر الأونلاين", role: "يرفع آخر تحديث لصفحة الشركة على GitHub كل ساعة", every: "كل ساعة مع المراقب",
          status: "succeeded", lastRun: "2026-12-25T21:52:54.622Z", nextRun: null, runs: null,
          summary: "رفعت آخر تحديث على صفحة الشركة الأونلاين" },
        { id: "daily-archive-old-sessions", name: "مسؤول الأرشيف", role: "يأرشف الجلسات القديمة عشان التطبيق يفضل نضيف", every: "كل يوم 11 بالليل",
          status: "succeeded", lastRun: "2026-12-25T21:07:13.169Z", nextRun: "2026-12-26T21:07:09.000Z", runs: 18,
          summary: "أرشف 30 جلسة قديمة متكررة وساب أحدث جلسة من كل عنوان" }
      ]
    }
  ]
};
