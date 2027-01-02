/* ============================================================
   TAREK HOSSAM — PORTFOLIO v3 — CONTENT FILE
   This is the only file you edit to change words.
   Every text has "en" and "ar". Change both.
   To add a project, copy one object in work.items and edit it.
   ============================================================ */

window.SITE = {

  brand: {
    name: { en: "Tarek Hossam", ar: "طارق حسام" },
    role: { en: "Websites & shops", ar: "مواقع ومتاجر" },
    mark: "TH"
  },

  nav: [
    { label: { en: "Work", ar: "الشغل" }, href: "#work" },
    { label: { en: "Studio", ar: "عنّي" }, href: "#studio" },
    { label: { en: "Prices", ar: "الأسعار" }, href: "#services" },
    { label: { en: "Process", ar: "طريقة الشغل" }, href: "#process" }
  ],

  navCta: { en: "Start a project", ar: "ابدأ مشروع" },
  langLabel: { en: "AR", ar: "EN" },

  intro: {
    place: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    foot: { en: "Portfolio — 2026", ar: "بورتفوليو — ٢٠٢٦" },
    foot2: { en: "Websites & shops", ar: "مواقع ومتاجر" }
  },

  hero: {
    place: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    status: { en: "Open for projects", ar: "متاح لمشاريع" },
    lines: [
      { en: "Websites that", ar: "مواقع بتخلي" },
      { en: "make people", ar: "الناس" },
      { en: "order.", ar: "تطلب." }
    ],
    lead: {
      en: "I build Arabic-first websites, online shops and menu pages for small businesses in Egypt. Fast on a phone, clear prices, and an order button that actually works.",
      ar: "ببني مواقع ومتاجر وصفحات منيو بالعربي للمشاريع الصغيرة في مصر. سريعة على الموبايل، بأسعار واضحة، وزرار طلب بيشتغل فعلًا."
    },
    btn1: { en: "See the work", ar: "شوف الشغل" },
    btn2: { en: "Prices", ar: "الأسعار" },
    portraitCap: { en: "Tarek Hossam — built, shipped, handed over", ar: "طارق حسام — بيتعمل، بينزل، بيتسلّم" },
    foot: { en: "Selected work 2026", ar: "شغل مختار ٢٠٢٦" },
    cue: { en: "Scroll", ar: "انزل" }
  },

  tools: {
    eyebrow: { en: "The kit", ar: "العدة" },
    note: { en: "What I actually build with — no template, no page builder left in the handover.", ar: "اللي ببني بيه فعلًا — من غير قوالب ومن غير بانل بيلدر بيفضل في التسليم." },
    items: [
      { name: "ChatGPT", logo: "openai" },
      { name: "Claude", logo: "anthropic" },
      { name: "Gemini", logo: "gemini" },
      { name: "Lovable", logo: "lovable" },
      { name: "Manus", logo: "manus" },
      { name: "GitHub", logo: "github" },
      { name: "Vercel", logo: "vercel" },
      { name: "Netlify", logo: "netlify" },
      { name: "Supabase", logo: "supabase" },
      { name: "Google Sheets", logo: "sheets" }
    ]
  },

  work: {
    eyebrow: { en: "01 — Selected work", ar: "٠١ — شغل مختار" },
    title: { en: "Built, shipped, live.", ar: "اتعمل، ونزل، وشغّال." },
    hint: { en: "Scroll down — the row moves sideways. Drag it too.", ar: "انزل لتحت — الصف بيتحرك بالعرض. واسحبه بإيدك كمان." },
    drag: { en: "Drag", ar: "اسحب" },
    linkLabel: { en: "Open live site", ar: "افتح الموقع" },
    share: { en: "Copy link", ar: "انسخ اللينك" },
    copied: { en: "Link copied", ar: "اتنسخ" },
    clips: ["zlevel", "fatak", "reghef", "donuts", "burger"],
    items: [
      {
        id: "market",
        n: "01",
        shape: "wide",
        name: { en: "Market Online", ar: "ماركت أونلاين" },
        meta: { en: "Delivery marketplace · client work · live", ar: "ماركت توصيل · شغل عميل · لايف" },
        blurb: {
          en: "A local delivery business that ran on a Facebook page and WhatsApp. I built the shop, the ordering system, the market panels, the admin and the courier sign-up on a real database, and delivered it in six hours.",
          ar: "شغل توصيل محلي كان ماشي على صفحة فيسبوك وواتساب. عملت المتجر ونظام الطلبات وبانل الماركتات والإدارة وتسجيل المناديب على قاعدة بيانات حقيقية، وسلّمته في ٦ ساعات."
        },
        tags: {
          en: ["Cart & orders", "Market panels", "Courier sign-up", "Arabic"],
          ar: ["سلة وأوردرات", "بانل للماركتات", "تسجيل مناديب", "عربي"]
        },
        img: "card-market.jpg",
        link: "https://market-online-three.vercel.app"
      },
      {
        id: "alamy",
        n: "02",
        shape: "wide",
        name: { en: "El Alamy", ar: "العالمي" },
        meta: { en: "Teaching platform · client work · live", ar: "منصة تعليمية · شغل عميل · لايف" },
        blurb: {
          en: "A teaching platform for a social-studies teacher in Alexandria: courses and groups, a notes and revision library, booking the admin confirms, student accounts, exams, notifications and a full dashboard.",
          ar: "منصة تعليمية لمدرس دراسات اجتماعية في الإسكندرية: كورسات ومجموعات، ومكتبة مذكرات ومراجعات، وحجز الإدارة بتأكده، وحسابات طلاب، وامتحانات وإشعارات، ولوحة إدارة كاملة."
        },
        tags: {
          en: ["Courses & groups", "Booking", "Student accounts", "Admin dashboard"],
          ar: ["كورسات ومجموعات", "حجز", "حسابات طلاب", "لوحة إدارة"]
        },
        img: "card-alamy.jpg",
        link: "https://el-alamy.vercel.app"
      },
      {
        id: "lavera",
        n: "03",
        shape: "wide",
        name: { en: "LAVÉRA", ar: "LAVÉRA" },
        meta: { en: "Marketplace · client work · live", ar: "ماركت · شغل عميل · لايف" },
        blurb: {
          en: "A women's lifestyle and wedding marketplace: a directory for halls, salons and photographers plus a shop for fashion and bridal, with vendor and admin dashboards, bookings and a cashback wallet. Arabic RTL first. Sample data until the owner opens it.",
          ar: "ماركت لايف ستايل وأفراح: دليل لقاعات وصالونات ومصورين، ومتجر موضة وفساتين، مع لوحة تاجر ولوحة إدارة، وحجز، ومحفظة كاش باك. عربي RTL الأول. بيانات تجريبية لحد ما صاحب المشروع يفتحها."
        },
        tags: {
          en: ["Directory + shop", "Vendor & admin", "Cashback", "Arabic RTL"],
          ar: ["دليل ومتجر", "تاجر وإدارة", "كاش باك", "عربي RTL"]
        },
        img: "card-lavera.jpg",
        link: "https://lavera-lac.vercel.app"
      },
      {
        id: "zlevel",
        n: "04",
        shape: "wide",
        name: { en: "Z-Level", ar: "Z-Level" },
        meta: { en: "Product · engineering learning platform · live", ar: "منتج · منصة تعلّم هندسة · لايف" },
        blurb: {
          en: "A learning platform for telecom and networking: 28 interactive tools, 13 working virtual labs, an AI study assistant and a points system. Entered in the Genovate hackathon and reached the preliminary presentation stage.",
          ar: "منصة تعلّم للاتصالات والشبكات: ٢٨ أداة تفاعلية، و١٣ معمل افتراضي شغّال، ومساعد مذاكرة بالذكاء الاصطناعي، ونظام نقاط. دخلت هاكاثون Genovate ووصلت لمرحلة العرض التمهيدي."
        },
        tags: {
          en: ["28 tools", "13 labs", "AI assistant", "AR + EN"],
          ar: ["٢٨ أداة", "١٣ معمل", "مساعد AI", "عربي وإنجليزي"]
        },
        img: "z-level.jpg",
        link: "https://tarek-hossam-telecom.github.io/"
      },
      {
        id: "hodoor",
        n: "05",
        shape: "wide",
        name: { en: "Hodoor", ar: "حضور" },
        meta: { en: "Own product · attendance system · live", ar: "منتج خاص · سيستم حضور · لايف" },
        blurb: {
          en: "An attendance and absence (حرمان) system for institutes and colleges, built to be sold: every institute signs up on its own with its students, groups, schedule, attendance, fees, receipts, parent messages and reports, plus a separate panel for the platform owner.",
          ar: "سيستم حضور وغياب (حرمان) للمعاهد والكليات، معمول للبيع: كل معهد بيسجل لوحده وبقى ليه طلبته ومجموعاته وجدوله وحضوره ورسومه وإيصالاته ورسائل أولياء الأمور وتقاريره، ولوحة منفصلة لصاحب المنصة."
        },
        tags: {
          en: ["Multi-institute", "Attendance", "Fees & receipts", "Reports"],
          ar: ["معاهد متعددة", "حضور", "رسوم وإيصالات", "تقارير"]
        },
        img: "card-hodoor.jpg",
        link: "https://hodoor.onrender.com"
      },
      {
        id: "amessa",
        n: "06",
        shape: "phone",
        name: { en: "Am Essa", ar: "عم عيسى" },
        meta: { en: "Menu site · charcoal grill · live", ar: "موقع منيو · مشويات · لايف" },
        blurb: {
          en: "A charcoal-grill restaurant with two branches. 80 dishes across 12 sections, rebuilt for a phone: weights and portions on the grill platters, prices kept as they are on the printed menu, and an order that arrives in WhatsApp already written.",
          ar: "مطعم مشويات على الفحم بفرعين. ٨٠ صنف في ١٢ قسم، اتعملوا من جديد للموبايل: الأوزان والتقطيع على أطباق المشويات، والأسعار زي المنيو المطبوع، وأوردر بيوصل واتساب مكتوب جاهز."
        },
        tags: { en: ["80 dishes", "12 sections", "2 branches"], ar: ["٨٠ صنف", "١٢ قسم", "فرعين"] },
        img: "card-amessa.jpg",
        link: "https://tarek-hossam-telecom.github.io/am-essa/"
      },
      {
        id: "marroosh",
        n: "07",
        shape: "phone",
        name: { en: "Marroosh", ar: "مروش" },
        meta: { en: "Café menu · live", ar: "منيو كافيه · لايف" },
        blurb: {
          en: "A café in the first residential district of Borg El Arab. 61 items across 6 sections on a black and silver menu built to be read one-handed.",
          ar: "كافيه في الحي السكني الأول ببرج العرب. ٦١ صنف في ٦ أقسام على منيو أسود وسيلفر بيتقري بإيد واحدة."
        },
        tags: { en: ["61 items", "6 sections", "Café"], ar: ["٦١ صنف", "٦ أقسام", "كافيه"] },
        img: "card-marroosh.jpg",
        link: "https://tarek-hossam-telecom.github.io/marroosh/"
      },
      {
        id: "fatak",
        n: "08",
        shape: "phone",
        name: { en: "Fatak", ar: "فتّاك" },
        meta: { en: "Menu site · concept · live", ar: "موقع منيو · نموذج · لايف" },
        blurb: {
          en: "A burger place on the Corniche. Every item with its price, categories that scroll fast, and an order that lands in WhatsApp already written.",
          ar: "مطعم برجر على الكورنيش. كل صنف بسعره، وأقسام بتتقلب بسرعة، وأوردر بيوصل واتساب مكتوب جاهز."
        },
        tags: { en: ["Menu", "WhatsApp order", "Installable"], ar: ["منيو", "طلب واتساب", "يتثبت على الشاشة"] },
        img: "fatak.jpg",
        link: "https://tarek-hossam-telecom.github.io/fatak/"
      },
      {
        id: "reghef",
        n: "09",
        shape: "phone",
        name: { en: "Fe Reghef", ar: "في رغيف" },
        meta: { en: "Menu site · concept · live", ar: "موقع منيو · نموذج · لايف" },
        blurb: {
          en: "68 items in 9 sections, taken off a printed menu and put on a phone screen with the prices intact.",
          ar: "٦٨ صنف في ٩ أقسام، اتاخدوا من منيو مطبوع واتحطوا على شاشة موبايل بأسعارهم."
        },
        tags: { en: ["68 items", "9 sections", "Arabic"], ar: ["٦٨ صنف", "٩ أقسام", "عربي"] },
        img: "reghef.jpg",
        link: "https://tarek-hossam-telecom.github.io/fe-reghef/"
      },
      {
        id: "donuts",
        n: "10",
        shape: "phone",
        name: { en: "OH! Donuts", ar: "أوه دونتس" },
        meta: { en: "Menu site · concept · live", ar: "موقع منيو · نموذج · لايف" },
        blurb: {
          en: "Two branches, a full doughnut and croissant menu, and a page that installs to the home screen like an app.",
          ar: "فرعين، ومنيو دوناتس وكرواسون كامل، وصفحة بتتثبت على الشاشة زي أي أبليكيشن."
        },
        tags: { en: ["2 branches", "Installable", "24h"], ar: ["فرعين", "يتثبت", "٢٤ ساعة"] },
        img: "donuts.jpg",
        link: "https://tarek-hossam-telecom.github.io/oh-donuts/"
      },
      {
        id: "burger",
        n: "11",
        shape: "phone",
        name: { en: "Za Burger", ar: "ذا برجر" },
        meta: { en: "Menu site · concept · live", ar: "موقع منيو · نموذج · لايف" },
        blurb: {
          en: "59 items and four boxes, rebuilt from Facebook photos into a menu people can actually read and order from.",
          ar: "٥٩ صنف وأربع بوكسات، اتعملوا من صور فيسبوك لمنيو الناس تقدر تقراه وتطلب منه."
        },
        tags: { en: ["59 items", "4 boxes", "WhatsApp order"], ar: ["٥٩ صنف", "٤ بوكسات", "طلب واتساب"] },
        img: "burger.jpg",
        link: "https://tarek-hossam-telecom.github.io/za-burger/"
      },
      {
        id: "learncenter",
        n: "12",
        shape: "wide",
        name: { en: "Learn Center", ar: "Learn Center" },
        meta: { en: "Sample platform · learning centre", ar: "منصة تجريبية · سنتر تعليمي" },
        blurb: {
          en: "A learning centre with three branches in Cairo and Giza: 21 courses across the 12 school years, 63 groups with fixed times, booking that ends with a booking number, and a full admin dashboard. Sample content.",
          ar: "سنتر تعليمي بثلاث فروع في القاهرة والجيزة: ٢١ كورس للـ١٢ صف، و٦٣ مجموعة بمواعيد ثابتة، وحجز بينتهي برقم حجز، ولوحة إدارة كاملة. محتوى تجريبي."
        },
        tags: { en: ["21 courses", "3 branches", "Booking", "Admin"], ar: ["٢١ كورس", "٣ فروع", "حجز", "إدارة"] },
        img: "card-learncenter.jpg",
        link: "https://learn-center-eg.vercel.app"
      },
      {
        id: "drahmed",
        n: "13",
        shape: "wide",
        name: { en: "Dr. Ahmed ElSayed", ar: "د. أحمد السيد" },
        meta: { en: "Sample platform · biology & geology", ar: "منصة تجريبية · أحياء وجيولوجيا" },
        blurb: {
          en: "A platform for a third-secondary biology and geology teacher: courses, a PDF library that opens inside the page, an exam hall whose questions come from the database, booking, and separate dashboards for the student and the parent. Sample content.",
          ar: "منصة لمدرس أحياء وجيولوجيا تالتة ثانوي: كورسات، ومكتبة PDF بتفتح جوه الصفحة، وقاعة امتحانات أسئلتها من الداتابيز، وحجز، ولوحة للطالب ولوحة لولي الأمر. محتوى تجريبي."
        },
        tags: { en: ["Courses", "PDF library", "Exams", "Parent dashboard"], ar: ["كورسات", "مكتبة PDF", "امتحانات", "لوحة ولي الأمر"] },
        img: "card-drahmed.jpg",
        link: "https://dr-ahmed-elsayed.vercel.app"
      },
      {
        id: "icongym",
        n: "14",
        shape: "wide",
        name: { en: "ICON Gym", ar: "ICON Gym" },
        meta: { en: "Sample site · gym", ar: "موقع تجريبي · جيم" },
        blurb: {
          en: "A gym in Ibrahimia, Alexandria: plans, classes, coaches and a join form, in black and green like the place itself. An unofficial preview, not their official page.",
          ar: "جيم في إبراهيمية الإسكندرية: باقات وكلاسات ومدربين وفورم انضمام، أسود وأخضر على روح المكان. معاينة غير رسمية، مش صفحتهم الرسمية."
        },
        tags: { en: ["Plans", "Classes", "Join form"], ar: ["باقات", "كلاسات", "فورم انضمام"] },
        img: "card-icongym.jpg",
        link: "https://tarek-hossam-telecom.github.io/icon-gym/"
      }
    ]
  },

  studio: {
    eyebrow: { en: "02 — The studio", ar: "٠٢ — الشغل" },
    title: { en: "One person, from the first line of code to the handover.", ar: "شخص واحد، من أول سطر كود لحد التسليم." },
    p1: {
      en: "I'm Tarek. I design and build small websites: shops, restaurants, delivery services, clinics. Most of them are Arabic-first and most visits come from a phone, so that is the screen I design on.",
      ar: "أنا طارق، ببصمم وببني مواقع صغيرة: محلات، مطاعم، خدمات توصيل، عيادات. أغلبها بالعربي، وأغلب الزيارات من موبايل، فدي الشاشة اللي ببصمم عليها."
    },
    p2: {
      en: "I came from networks and cabling before I moved to the screen, and that order still shows: I care about what happens behind the page as much as the page. You talk to me, not to a studio, and nothing gets lost in between.",
      ar: "بدأت من الشبكات والكابلات قبل ما أدخل على الشاشة، والترتيب ده لسه باين: بيهمني اللي بيحصل ورا الصفحة زي الصفحة. بتكلمني أنا، مش استوديو، ومفيش حاجة بتضيع في النص."
    },
    list: {
      en: ["One-page sites", "Online shops", "Menu & ordering pages", "Booking pages", "Domain & hosting", "Google Maps setup"],
      ar: ["مواقع صفحة واحدة", "متاجر أونلاين", "منيو وصفحات طلب", "صفحات حجز", "دومين واستضافة", "ظهور على خرائط جوجل"]
    },
    stats: [
      { n: "6", unit: { en: "h", ar: "س" }, label: { en: "First client shop, built and delivered", ar: "أول متجر عميل، اتعمل واتسلّم" } },
      { n: "28", unit: "", label: { en: "Interactive tools inside Z-Level", ar: "أداة تفاعلية جوه Z-Level" } },
      { n: "13", unit: "", label: { en: "Working virtual labs", ar: "معمل افتراضي شغّال" } },
      { n: "5,500", unit: { en: "EGP", ar: "ج" }, label: { en: "Starting price, one-page site", ar: "بداية السعر، موقع صفحة واحدة" } }
    ]
  },

  services: {
    eyebrow: { en: "03 — Prices", ar: "٠٣ — الأسعار" },
    title: { en: "Clear work. Clear prices.", ar: "شغل واضح، وأسعار واضحة." },
    note: {
      en: "The final price is fixed after a short WhatsApp call and written down before I start. Domain and hosting are separate, about 2,500 EGP a year.",
      ar: "السعر النهائي بيتحدد بعد مكالمة واتساب قصيرة وبيتكتب قبل ما أبدأ. الدومين والاستضافة لوحدهم، حوالي ٢,٥٠٠ ج في السنة."
    },
    excl: {
      en: "Not included: payment gateways, mobile apps, copywriting, product photography, ad management.",
      ar: "مش داخل: بوابات الدفع، تطبيق موبايل، كتابة المحتوى، تصوير المنتجات، إدارة الإعلانات."
    },
    items: [
      {
        feat: true,
        t: { en: "One-page website", ar: "موقع صفحة واحدة" },
        d: { en: "A phone-first Arabic page: your business, services, photos, prices, hours, map, WhatsApp and call buttons.", ar: "صفحة عربية للموبايل: شغلك، خدماتك، صور، أسعار، مواعيد، خريطة، وزرار واتساب واتصال." },
        price: { en: "5,500", ar: "٥,٥٠٠" },
        cur: { en: "EGP", ar: "ج" },
        time: { en: "4–5 days", ar: "٤–٥ أيام" }
      },
      {
        t: { en: "Business website", ar: "موقع شركة أو نشاط" },
        d: { en: "Several pages — home, services, prices, about, contact — with domain and Google Maps set up.", ar: "أكثر من صفحة: رئيسية، خدمات، أسعار، عننا، تواصل، مع الدومين وخرائط جوجل." },
        price: { en: "12,000", ar: "١٢,٠٠٠" },
        cur: { en: "EGP", ar: "ج" },
        time: { en: "7–10 days", ar: "٧–١٠ أيام" }
      },
      {
        t: { en: "Online shop", ar: "متجر أونلاين" },
        d: { en: "Products, cart, orders, cash on delivery, order tracking and an admin panel.", ar: "منتجات، سلة، أوردرات، دفع عند الاستلام، تتبع الطلب، ولوحة إدارة." },
        price: { en: "20,000", ar: "٢٠,٠٠٠" },
        cur: { en: "EGP", ar: "ج" },
        time: { en: "2–3 weeks", ar: "٢–٣ أسابيع" }
      },
      {
        t: { en: "Monthly care", ar: "متابعة شهرية" },
        d: { en: "Two edits every month plus WhatsApp support, cancel anytime.", ar: "تعديلين كل شهر ودعم على واتساب، وتوقف في أي وقت." },
        price: { en: "1,500", ar: "١,٥٠٠" },
        cur: { en: "EGP / mo", ar: "ج / شهر" },
        time: { en: "Optional", ar: "اختياري" }
      }
    ]
  },

  process: {
    eyebrow: { en: "04 — How it works", ar: "٠٤ — طريقة الشغل" },
    title: { en: "Four steps, no guessing.", ar: "أربع خطوات، من غير تخمين." },
    steps: [
      { n: "01", t: { en: "You tell me the business", ar: "تحكيلي عن الشغل" }, d: { en: "One WhatsApp message: what you sell, who buys it, what you want people to do on the page.", ar: "رسالة واتساب واحدة: بتبيع إيه، مين بيشتري، وعايز الناس تعمل إيه على الصفحة." } },
      { n: "02", t: { en: "I send a free sample", ar: "أبعتلك نموذج مجاني" }, d: { en: "A real first page for your business, before any payment.", ar: "أول صفحة حقيقية لشغلك، قبل أي دفع." } },
      { n: "03", t: { en: "Half, and I start", ar: "النص، وأبدأ" }, d: { en: "If you like it: half up front, price and date written down.", ar: "لو عجبك: نص مقدم، والسعر والميعاد مكتوبين." } },
      { n: "04", t: { en: "You get it, on time", ar: "تستلمه في الميعاد" }, d: { en: "Two review rounds, then it goes live on your domain, with support after.", ar: "مراجعتين، وبعدها ينزل على دومينك، ومعاه دعم بعد كده." } }
    ]
  },

  contact: {
    eyebrow: { en: "05 — Contact", ar: "٠٥ — تواصل" },
    title: { en: "Tell me what you sell.", ar: "قولي بتبيع إيه." },
    sub: {
      en: "I'll build you a real page for it and send it over before you pay anything. If you don't like it, you keep nothing and owe nothing.",
      ar: "هعملك صفحة حقيقية ليه وأبعتهالك قبل ما تدفع أي حاجة. لو معجبكش، مفيش حاجة عليك ومفيش حاجة تدفعها."
    },
    btn1: { en: "WhatsApp me", ar: "كلّمني على واتساب" },
    btn2: { en: "Send an email", ar: "ابعت إيميل" },
    cards: [
      { label: "WhatsApp", value: "01555380638", href: "https://wa.me/201555380638" },
      { label: { en: "Email", ar: "إيميل" }, value: "tarekhossamb@gmail.com", href: "mailto:tarekhossamb@gmail.com" },
      { label: "LinkedIn", value: { en: "tarek-hossam-telecom", ar: "tarek-hossam-telecom" }, href: "https://www.linkedin.com/in/tarek-hossam-telecom" }
    ],
    qrTitle: { en: "Pay by QR", ar: "دفع بالكود" },
    qr: [
      { img: "instapay-qr.webp", caption: { en: "InstaPay", ar: "إنستاباي" } },
      { img: "vodafone-qr.webp", caption: { en: "Vodafone Cash", ar: "فودافون كاش" } }
    ]
  },

  footer: {
    tag: { en: "Websites for small businesses", ar: "مواقع للمشاريع الصغيرة" },
    place: { en: "Alexandria, Egypt — working everywhere", ar: "الإسكندرية، مصر — وبشتغل مع أي مكان" },
    clock: { en: "Local time", ar: "التوقيت المحلي" },
    rights: { en: "© 2027 — built by me", ar: "© ٢٠٢٧ — اتعمل بإيدي" }
  },

  links: {
    whatsapp: "https://wa.me/201555380638",
    email: "mailto:tarekhossamb@gmail.com"
  }
};

