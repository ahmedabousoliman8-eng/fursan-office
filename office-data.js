// Live data for office.html ("شركة الفرسان" live office).
// Rewritten by the hourly WorkHub watch task from list_scheduled_tasks / list_task_runs.
// status: running | needs_input | succeeded | failed | stopped | paused | manual | scheduled
window.OFFICE = {
  proposals: [
    {
      "n": 7,
      "name": "تحويل الصور وملفات PDF المتصورة لنص وWord (OCR)",
      "why": "أداتين OCR جداد وصلوا 259 و184 مستخدم في أقل من 3 شهور، وإحنا أرخص 3-10 مرات ومعانا Word عربي",
      "buyer": "مطورين AI وأتمتة، مكاتب ومحاسبين بيحوّلوا أرشيف ورق، ووكلاء MCP",
      "price": "0.0015$ للصفحة (حوالي 28$ أول شهر)",
      "hours": 8,
      "confidence": "عالية"
    },
    {
      "n": 8,
      "name": "ريفيوهات App Store وGoogle Play في run واحد",
      "why": "سوق 4,000 مستخدم في الشهر، وأداة جديدة وصلت 327 مستخدم من غير تقييمات، وإحنا الستورين في run واحد",
      "buyer": "مديرين منتج ووكالات ASO وشركات تطبيقات في الخليج ومصر وبرا",
      "price": "0.0002$ للريفيو (حوالي 31$ أول شهر)",
      "hours": 8,
      "confidence": "عالية"
    },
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
  updated: "2026-12-22T16:13:00Z",
  departments: [
    {
      id: "rnd", name: "البحث والتطوير (أدوات الاستور)", icon: "♛",
      staff: [
        { id: "tool-inventor", name: "مخترع الأدوات", role: "مبرمج خبير: يدوّر على طلب حقيقي، ويقترح أدوات جديدة لاستورك بأسبابها، ومايبنيش غير بعد موافقتك", every: "كل يوم 1 الضهر",
          status: "needs_input", lastRun: "2026-12-15T23:34:16Z", nextRun: null, runs: 4,
          summary: "3 أدوات جديدة مستنية موافقتك: OCR للصور وPDF، ريفيوهات الستورين، وفريمات الفيديو للـ AI" }
      ]
    },
    {
      id: "mgmt", name: "الإدارة", icon: "♚",
      staff: [
        { id: "workhub-manager-daily", name: "مدير الشركة", role: "يراجع كل مصادر الدخل كل يوم، يقدّم العروض، ويكتب التقرير اليومي", every: "كل يوم 9 الصبح",
          status: "needs_input", lastRun: "2026-12-22T16:09:15.932Z", nextRun: "2026-12-23T07:05:32.000Z", runs: 24,
          summary: "مستني ردك في جلسته" },
        { id: "workhub-watch-hourly", name: "مراقب الفرص", role: "بيلف على كل الفرص كل ساعة، ويصحّي المدير لو لقى شغل مدفوع", every: "كل ساعة 8ص–12م",
          status: "running", lastRun: "2026-12-22T16:09:26.047Z", nextRun: "2026-12-22T16:52:11.000Z", runs: 133,
          summary: "اللفة خلصت من غير تنبيهات، فالمدير ماصحيش" }
      ]
    },
    {
      id: "sales", name: "المبيعات والعملاء", icon: "♞",
      staff: [
        { id: "mostaql-agent", name: "مندوب مستقل", role: "يتابع ردود العملاء ويجهز عروض للمشاريع الجديدة على مستقل", every: "كل نص ساعة 8ص–12م",
          status: "running", lastRun: "2026-12-22T16:11:46.859Z", nextRun: "2026-12-22T16:31:20.000Z", runs: 133,
          summary: "مفيش ردود ولا إشعارات ولا إيميلات، والعروض زي ما هي (5 مستنية موافقتك)" },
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
          status: "running", lastRun: "2026-12-22T16:09:26.332Z", nextRun: "2026-12-23T08:04:51.000Z", runs: 26,
          summary: "ديسمبر: 396 زيارة و30 تشغيل، وIBAN Validator عليها 2 مستخدمين مجانا (واحد غالبا من برا)" },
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
          status: "succeeded", lastRun: "2026-12-22T00:43:27.075Z", nextRun: "2026-12-22T16:28:33.000Z", runs: 180,
          summary: "بس إيميلات Bybit وKAST، مفيش حاجة من مستقل ولا GitHub ولا PayPal ولا HackerOne" },
        { id: "check-42-abudhabi-reply", name: "متابع 42 أبوظبي", role: "مستني ردهم على إيميل الهاكاثون", every: "كل ساعة",
          status: "succeeded", lastRun: "2026-12-22T01:04:13.074Z", nextRun: "2026-12-22T17:03:46.000Z", runs: 215,
          summary: "لسه مفيش رد" }
      ]
    },
    {
      id: "ops", name: "التشغيل", icon: "♟",
      staff: [
        { id: "office-decisions", name: "موظف القرارات", role: "بينفّذ زراير وافق وسكيب من صفحة الشركة", status: "stopped", schedule: "كل 5 دقايق", summary: "مستني ردك في جلسته", lastRun: "2026-12-22T00:43:28.428Z", nextRun: "2026-12-22T16:17:23.000Z", runs: 12 },
        { id: "office-publisher", name: "مسؤول النشر الأونلاين", role: "يرفع آخر تحديث لصفحة الشركة على GitHub كل ساعة", every: "كل ساعة مع المراقب",
          status: "succeeded", lastRun: "2026-12-16T10:52:50Z", nextRun: null, runs: null,
          summary: "رفعت آخر تحديث على صفحة الشركة الأونلاين" },
        { id: "daily-archive-old-sessions", name: "مسؤول الأرشيف", role: "يأرشف الجلسات القديمة عشان التطبيق يفضل نضيف", every: "كل يوم 11 بالليل",
          status: "failed", lastRun: "2026-12-21T23:20:53.979Z", nextRun: "2026-12-22T21:07:09.000Z", runs: 14,
          summary: "ماشتغلش: اشتراك Claude فيه مشكلة دفع" }
      ]
    }
  ]
};
