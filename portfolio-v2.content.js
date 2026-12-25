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
          en: "A local delivery business that ran on a Facebook page and WhatsApp. I built the shop, the ordering system, the market panels and the admin, and delivered it in six hours.",
          ar: "شغل توصيل محلي كان ماشي على صفحة فيسبوك وواتساب. عملت المتجر ونظام الطلبات وبانل الماركتات والإدارة، وسلّمته في ٦ ساعات."
        },
        tags: {
          en: ["Cart & orders", "Market panels", "Cash on delivery", "Arabic"],
          ar: ["سلة وأوردرات", "بانل للماركتات", "دفع عند الاستلام", "عربي"]
        },
        img: "market-online.jpg",
        link: "https://amazo-xkquhwjx.manus.space/",
        note: { en: "Runs today under the Market Online name.", ar: "شغّال حاليًا باسم ماركت أونلاين." }
      },
      {
        id: "zlevel",
        n: "02",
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
        id: "fatak",
        n: "03",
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
        n: "04",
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
        n: "05",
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
        n: "06",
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
    rights: { en: "© 2026 — built by me", ar: "© ٢٠٢٦ — اتعمل بإيدي" }
  },

  links: {
    whatsapp: "https://wa.me/201555380638",
    email: "mailto:tarekhossamb@gmail.com"
  }
};

