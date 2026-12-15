// Live data for office.html ("شركة الفرسان" live office).
// Rewritten by the hourly WorkHub watch task from list_scheduled_tasks / list_task_runs.
// status: running | needs_input | succeeded | failed | stopped | paused | manual | scheduled
window.OFFICE = {
  proposals: [
    { n: 1, name: "تفريغ الصوت والفيديو بالعربي واللهجات", why: "5 أدوات تفريغ جديدة عليها 1,443 مستخدم في الشهر، ومفيش واحدة متخصصة في العامية", buyer: "صناع محتوى وبودكاست ومترجمين وباحثين", price: "0.004$ للدقيقة (حوالي 21$ أول شهر)", hours: 12, confidence: "عالية" },
    { n: 2, name: "الفواتير والإيصالات لإكسل مع فحص الضريبة", why: "أدوات OCR الجديدة عليها 544 مستخدم في الشهر، ومفيش أداة بتطلع الفاتورة حقول منظمة", buyer: "محاسبين وأقسام حسابات في الخليج ومصر", price: "0.03$ للصفحة (حوالي 50$ أول شهر)", hours: 16, confidence: "متوسطة" },
    { n: 3, name: "سرعة المواقع بالجملة + بيانات الزوار الحقيقيين", why: "منافس جديد وصل 240 مستخدم في الشهر، وبيانات CrUX مالهاش منافس", buyer: "متخصصين SEO ووكالات المواقع", price: "0.003$ للرابط (حوالي 33$ أول شهر)", hours: 8, confidence: "متوسطة" },
    { n: 4, name: "تحويل المواقع لـ Markdown للذكاء الاصطناعي", why: "سوق 13 ألف مستخدم في الشهر، ومنافس جديد بضعف سعرنا وصل 344 في شهر", buyer: "مطورين AI وشركات الشات بوتس", price: "1.5$ لكل 1,000 صفحة (حوالي 90$ أول شهر)", hours: 10, confidence: "عالية" },
    { n: 5, name: "تحميل ملفات بالجملة في ZIP", why: "3 أدوات جديدة كسبت 402 مستخدم في الشهر، وإحنا بنص سعرهم", buyer: "مطورين أتمتة وفرق متاجر ومكاتب", price: "1$ لكل 1,000 ملف (حوالي 55$ أول شهر)", hours: 7, confidence: "عالية" }
  ],
  updated: "2026-12-15T21:52:34Z",
  departments: [
    {
      id: "rnd", name: "البحث والتطوير (أدوات الاستور)", icon: "♛",
      staff: [
        { id: "tool-inventor", name: "مخترع الأدوات", role: "مبرمج خبير: يدوّر على طلب حقيقي، ويقترح أدوات جديدة لاستورك بأسبابها، ومايبنيش غير بعد موافقتك", every: "كل يوم 1 الضهر",
          status: "needs_input", lastRun: "2026-12-15T17:45:00Z", nextRun: null, runs: 3,
          summary: "بنيت رقم 6 (كاشف التقنيات مع سلة وزد) ورفعته private، مستني موافقتك على النشر والتسعير. و5 اقتراحات تانية مستنية رأيك" }
      ]
    },
    {
      id: "mgmt", name: "الإدارة", icon: "♚",
      staff: [
        { id: "workhub-manager-daily", name: "مدير الشركة", role: "يراجع كل مصادر الدخل كل يوم، يقدّم العروض، ويكتب التقرير اليومي", every: "كل يوم 9 الصبح",
          status: "needs_input", lastRun: "2026-12-15T10:13:00Z", nextRun: "2026-12-16T07:05:32Z", runs: 21,
          summary: "مستني ردك في جلسته" },
        { id: "workhub-watch-hourly", name: "مراقب الفرص", role: "بيلف على كل الفرص كل ساعة، ويصحّي المدير لو لقى شغل مدفوع", every: "كل ساعة 8ص–12م",
          status: "running", lastRun: "2026-12-15T21:52:11Z", nextRun: "2026-12-16T06:52:11Z", runs: 129,
          summary: "اللفة خلصت من غير تنبيهات، فالمدير ماصحيش" }
      ]
    },
    {
      id: "sales", name: "المبيعات والعملاء", icon: "♞",
      staff: [
        { id: "mostaql-agent", name: "مندوب مستقل", role: "يتابع ردود العملاء ويجهز عروض للمشاريع الجديدة على مستقل", every: "كل نص ساعة 8ص–12م",
          status: "succeeded", lastRun: "2026-12-15T21:31:20Z", nextRun: "2026-12-16T06:01:20Z", runs: 127,
          summary: "مفيش رسايل ولا إشعارات جديدة من مستقل، و5 عروض لسه مستنية الموافقة" },
        { id: "mostaql-fresh-scout", name: "صياد المشاريع الجديدة", role: "يصطاد مشاريع مستقل اللي عليها أقل من 10 عروض", every: "كل ساعة",
          status: "paused", lastRun: "2026-12-05T15:20:41Z", nextRun: null, runs: 23,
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
          status: "succeeded", lastRun: "2026-12-15T10:13:01Z", nextRun: "2026-12-16T08:04:51Z", runs: 23,
          summary: "IBAN Validator عليها مستخدم خارجي واحد غيرك" },
        { id: "apify-weekly-report", name: "كاتب التقرير الأسبوعي", role: "تقرير المستخدمين والدخل والزيارات كل اتنين", every: "كل اتنين 9 الصبح",
          status: "succeeded", lastRun: "2026-12-14T11:05:44Z", nextRun: "2026-12-21T07:02:16Z", runs: 4,
          summary: "ماشتغلش لأن Claude in Chrome ماكانش متوصل" },
        { id: "publish-china-recall-actor", name: "مسؤول النشر", role: "ينشر أداة سحب المنتجات الصينية ورادار الدومينات", every: "مرة واحدة",
          status: "succeeded", lastRun: "2026-12-15T17:00:58Z", nextRun: null, runs: 1,
          summary: "ماتنشرتش ولا أداة من الاتنين" },
        { id: "publish-merge-tool-and-message-the client", name: "مسؤول النشر 2", role: "ينشر أداة دمج ملفات الفروع", every: "مرة واحدة",
          status: "scheduled", lastRun: null, nextRun: "2026-12-16T13:00:00Z", runs: 0,
          summary: "بكرة 3 العصر. رسالة العميل مش هتتبعت لأنه رد" },
        { id: "apify-growth", name: "مسوّق المتجر", role: "يحسّن صفحات الأدوات والكلمات والأسعار", every: "يدوي",
          status: "manual", lastRun: null, nextRun: null, runs: null,
          summary: "بيشتغل لما تطلبه" }
      ]
    },
    {
      id: "inbox", name: "البريد والمتابعة", icon: "♝",
      staff: [
        { id: "money-email-watch", name: "مراقب إيميلات الفلوس", role: "مستقل، GitHub، PayPal، HackerOne", every: "كل ساعة",
          status: "succeeded", lastRun: "2026-12-15T21:28:33Z", nextRun: "2026-12-15T22:28:33Z", runs: 174,
          summary: "مفيش إيميلات جديدة عن شغل أو فلوس" },
        { id: "check-42-abudhabi-reply", name: "متابع 42 أبوظبي", role: "مستني ردهم على إيميل الهاكاثون", every: "كل ساعة",
          status: "succeeded", lastRun: "2026-12-15T21:10:00Z", nextRun: "2026-12-15T22:03:46Z", runs: 207,
          summary: "لسه مفيش رد" }
      ]
    },
    {
      id: "ops", name: "التشغيل", icon: "♟",
      staff: [
        { id: "office-decisions", name: "موظف القرارات", role: "بينفّذ زراير وافق وسكيب من صفحة الشركة", status: "scheduled", schedule: "كل 10 دقايق", summary: "مستني تفعيل المهمة بتاعته عشان يبدأ ينفّذ الزراير", lastRun: null, nextRun: "2026-12-15T22:08:23Z", runs: 0 },
        { id: "office-publisher", name: "مسؤول النشر الأونلاين", role: "يرفع آخر تحديث لصفحة الشركة على GitHub كل ساعة", every: "كل ساعة مع المراقب",
          status: "succeeded", lastRun: "2026-12-15T22:01:05Z", nextRun: null, runs: null,
          summary: "التوكن اتظبط على الكتابة، والصفحة الأونلاين بتتحدث لوحدها" },
        { id: "daily-archive-old-sessions", name: "مسؤول الأرشيف", role: "يأرشف الجلسات القديمة عشان التطبيق يفضل نضيف", every: "كل يوم 11 بالليل",
          status: "succeeded", lastRun: "2026-12-15T21:09:00Z", nextRun: "2026-12-16T21:07:09Z", runs: 13,
          summary: "أرشفت 39 جلسة قديمة مكررة" }
      ]
    }
  ]
};
