// The company, its four AI staff, and the enquiries they work through.
// All copy is written for the demo: a houseplant shop in Cairo called Nabta.

export const AGENTS = [
  {
    id: "support",
    name: { ar: "سارة", en: "Sara" },
    role: { ar: "خدمة العملاء", en: "Customer service" },
    color: "#0f766e", bg: "#ccfbf1", initial: "S",
  },
  {
    id: "sales",
    name: { ar: "ياسمين", en: "Yasmin" },
    role: { ar: "المبيعات", en: "Sales" },
    color: "#b45309", bg: "#fef3c7", initial: "Y",
  },
  {
    id: "content",
    name: { ar: "عمر", en: "Omar" },
    role: { ar: "المحتوى", en: "Content" },
    color: "#6d28d9", bg: "#ede9fe", initial: "O",
  },
  {
    id: "followup",
    name: { ar: "ليلى", en: "Layla" },
    role: { ar: "المتابعة", en: "Follow-up" },
    color: "#1d4ed8", bg: "#dbeafe", initial: "L",
  },
];

export const CHANNELS = {
  whatsapp: { ar: "واتساب", en: "WhatsApp", color: "#128c7e" },
  instagram: { ar: "إنستجرام", en: "Instagram", color: "#c13584" },
  email: { ar: "إيميل", en: "Email", color: "#475569" },
  web: { ar: "الموقع", en: "Website", color: "#0f766e" },
};

// Each enquiry: who wrote, on which channel, what they said, and the steps the
// staff take. A step's kind drives the status chip; a reply is the message sent.
export const ENQUIRIES = [
  {
    id: "e1", channel: "whatsapp", intent: "support",
    customer: { ar: "مريم عبد الرحمن", en: "Mariam Abdelrahman" },
    text: {
      ar: "صباح الخير، اشتريت مونستيرا من عندكم الشهر اللي فات، ودلوقتي ورقتين بقوا أصفر من تحت. ده طبيعي ولا فيه حاجة غلط؟",
      en: "Morning! I bought a monstera from you last month. Two leaves at the bottom have turned yellow. Is that normal or is something wrong?",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "صباح النور يا مريم 🌿 الاصفرار من تحت غالبًا ريّ زيادة. سيبي أول ٣ سم من التربة تنشف قبل الرية الجاية، وتأكدي إن الأصيص فيه تصريف والمية مش واقفة في الطبق. ابعتيلنا صورة للنبتة وللأصيص من تحت وهنقولك بالظبط لو محتاجة نقل أصيص.",
          en: "Morning Mariam 🌿 Yellowing at the bottom is usually overwatering. Let the top 3 cm of soil dry before the next watering, and check that the pot drains and no water sits in the saucer. Send a photo of the plant and of the pot's base and we'll tell you exactly whether it needs repotting.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "نشر بوست إنستجرام: «٣ علامات إن المونستيرا عايزة ريّ أقل» — بنى الشرح على حالة مريم من غير ما يذكر اسمها.",
          en: "Published an Instagram post: '3 signs your monstera wants less water', built on Mariam's case without naming her.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "جدول متابعة يوم ٢٦ ديسمبر: يسأل مريم عن الورق الجديد ويعرض عليها خدمة نقل الأصيص لو لسه محتاجة.",
          en: "Scheduled a follow-up for 26 December: ask Mariam about new growth and offer repotting if she still needs it.",
        },
      },
    ],
  },
  {
    id: "e2", channel: "email", intent: "sales",
    customer: { ar: "شركة الأفق للاستشارات", en: "Horizon Consulting" },
    text: {
      ar: "مساء الخير، بنجهّز مكتب جديد في القاهرة الجديدة ومحتاجين ٢٤ نبتة داخلية للمكاتب وقاعة الاجتماعات بالأصص. ممكن عرض سعر شامل التركيب وفاتورة ضريبية؟",
      en: "Good evening. We're fitting out a new office in New Cairo and need 24 indoor plants for desks and the meeting room, pots included. Could you send a full quote with installation and a tax invoice?",
    },
    steps: [
      {
        agent: "support", kind: "handoff",
        reply: {
          ar: "أهلًا بيكم، الاستفسار وصل وحوّلته لفريق المبيعات المختص بالمكاتب. هيرد عليكم خلال دقايق بعرض كامل بالتركيب والفاتورة.",
          en: "Thanks for reaching out. I've passed this to our corporate sales desk; you'll have a full quote with installation and invoice within minutes.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "بعت عرض سعر: ٢٤ نبتة مقاومة للإضاءة المكتبية (زئبق، بوتس، سانسيفيريا) بأصص سيراميك، ٨٤٠ ج.م للنبتة شاملة الأصيص والتركيب = ٢٠٬١٦٠ ج.م، خصم مكاتب ١٠٪ = ١٨٬١٤٤ ج.م. تسليم وتركيب في ٤ أيام عمل، فاتورة ١٤٪، وضمان استبدال ٣٠ يوم.",
          en: "Sent the quote: 24 low-light office plants (ZZ, pothos, sansevieria) in ceramic pots, EGP 840 each including pot and installation = EGP 20,160, 10% office discount = EGP 18,144. Delivery and setup in 4 working days, 14% tax invoice, 30-day replacement guarantee.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "جهّز قسم «نباتات المكاتب» على الموقع بالباقة دي كدراسة حالة، بصور من تركيب سابق في مكتب بالتجمع الخامس.",
          en: "Built the 'office plants' section of the site around this package as a case study, with photos from an earlier install in a Tagamoa office.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "حط متابعة يوم ٢١ ديسمبر: يتصل بشركة الأفق يسأل عن قرار الشراء ويعرض جولة في المشتل.",
          en: "Set a follow-up for 21 December: call Horizon about the decision and offer a walkthrough at the nursery.",
        },
      },
    ],
  },
  {
    id: "e3", channel: "web", intent: "support",
    customer: { ar: "أحمد شاكر", en: "Ahmed Shaker" },
    text: {
      ar: "طلبي رقم NB-2841 كان المفروض يوصل امبارح ومحدش كلّمني. محتاج النباتات بكرة الصبح قبل ما أسافر.",
      en: "Order NB-2841 was due yesterday and nobody called me. I need the plants tomorrow morning before I travel.",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "أهلًا يا أحمد، آسفين على التأخير. راجعت الشحنة: المندوب حاول التوصيل مرتين والعنوان كان مقفول. جدولتلك توصيل بكرة من ٩ لـ١١، وضفت كود خصم ١٠٪ على الطلب الجاي، والمنسّق هيكلّمك ٨:٣٠ يأكد الميعاد.",
          en: "Hi Ahmed, sorry about the delay. I checked the shipment: the courier tried twice and the address was closed. I've booked delivery for tomorrow 9–11, added a 10% code for your next order, and the dispatcher will call you at 8:30 to confirm.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "حط تنبيه الساعة ٨:١٥ بكرة: يتأكد إن التوصيل اتقفل فعلًا ويتصل بأحمد لو حصل أي تغيير.",
          en: "Set an 8:15 alert for tomorrow: confirm the delivery actually locked and call Ahmed if anything changed.",
        },
      },
    ],
  },
  {
    id: "e4", channel: "instagram", intent: "support",
    customer: { ar: "سلمى فؤاد", en: "Salma Fouad" },
    text: {
      ar: "هاي، اشتريت منكم ٦ عصاريات في سبتمبر وبقوا كبار شوية. محتاجة أعرف هل لازم أنقلهم أصيص؟",
      en: "Hi! I bought six succulents from you in September and they've grown. Do they need repotting?",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "أهلاً سلمى 🌵 لو الجذور باينة من فتحة التصريف أو التربة بتنشف في يومين، يبقى وقت النقل جه. عندنا خدمة نقل أصيص في الفرع بـ٧٥ ج.م للنبتة، وتقدري تجيبي أصيصك معاك.",
          en: "Hi Salma 🌵 If roots show at the drainage hole, or the soil dries in two days, it's time. We repot in store for EGP 75 per plant, and you're welcome to bring your own pot.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "ضاف باقة «نقل أصيص + تربة جاهزة»: ٦ نباتات بـ٤٠٠ ج.م، وحجز لسلمى ميعاد السبت ٢ الظهر.",
          en: "Added the 'repot + ready soil' bundle: 6 plants for EGP 400, and booked Salma for Saturday at 2 pm.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "نشر ريل: «امتى تنقل النبتة أصيص؟ ٣ علامات» وحط لينك حجز الخدمة في الوصف.",
          en: "Published a reel: 'When to repot: 3 signs', with the service booking link in the caption.",
        },
      },
    ],
  },
  {
    id: "e5", channel: "email", intent: "sales",
    customer: { ar: "مشاتل الزمالك", en: "Zamalek Nurseries" },
    text: {
      ar: "إحنا مشتل في الزمالك ومهتمين نشتري منكم بكميات: ٢٠٠ نبتة شهريًا بأسعار الجملة. ممكن تبعتوا قائمة الأسعار والحد الأدنى للطلب؟",
      en: "We're a nursery in Zamalek interested in buying in volume: 200 plants a month at wholesale. Could you send your price list and minimum order?",
    },
    steps: [
      {
        agent: "support", kind: "handoff",
        reply: {
          ar: "أهلًا بيكم، حوّلت الطلب لقسم الجملة، وحد من الفريق هيرد بقائمة الأسعار وشروط الشراكة خلال دقايق.",
          en: "Thanks for reaching out. I've passed this to our wholesale desk; you'll have the price list and partnership terms within minutes.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "بعت قائمة الجملة: خصم ٣٥٪ عن سعر التجزئة عند ٢٠٠ نبتة، حد أدنى ٥٠ نبتة للطلب، تحويل بنكي أو آجل ١٥ يوم بعد ٣ طلبات، وتوريد كل أول أسبوع.",
          en: "Sent the wholesale sheet: 35% off retail at 200 plants, 50-plant minimum per order, bank transfer or 15-day terms after three orders, supply every week.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "حط متابعة بعد ٥ أيام: يتأكد إن القائمة وصلت ويعرض عيّنة ١٠ نباتات مجانًا لتجربة الجودة.",
          en: "Set a 5-day follow-up: confirm the sheet arrived and offer 10 free plants to test quality.",
        },
      },
    ],
  },
  {
    id: "e6", channel: "whatsapp", intent: "sales",
    customer: { ar: "نورهان سامي", en: "Nourhan Samy" },
    text: {
      ar: "عندي فرح يوم ٣ يناير ومحتاجة ٤٠ نبتة صغيرة كهدايا للمعازيم، بأسماء وتغليف حلو. الأسعار إيه؟",
      en: "I have a wedding on 3 January and need 40 small plants as guest favours, with name tags and nice wrapping. What are the prices?",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "مبروك يا نورهان 🎉 باقة هدايا الأفراح: نبتة صغيرة + أصيص سيراميك + تاج كرتوني بالاسم + شريط، بـ١٢٠ ج.م للقطعة، والـ٤٠ بـ٤٬٤٠٠ ج.م. بنجهّز الطلب في ٦ أيام.",
          en: "Congratulations Nourhan 🎉 Our wedding-favour set: a small plant, ceramic pot, printed name tag and ribbon, EGP 120 each, EGP 4,400 for 40. Six days to prepare.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "بعت ٣ نماذج تغليف وطلب من نورهان تختار لون الشريط، وحدد آخر ميعاد لتأكيد الطلب: ٢٧ ديسمبر.",
          en: "Sent three wrapping mockups, asked Nourhan to pick the ribbon colour, and set the confirmation deadline: 27 December.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "نشر ألبوم «هدايا أفراح من نبات حقيقي» على إنستجرام بصور من فرح سابق.",
          en: "Posted a 'living wedding favours' album on Instagram with photos from a past wedding.",
        },
      },
    ],
  },
  {
    id: "e7", channel: "web", intent: "support",
    customer: { ar: "كريم منصور", en: "Karim Mansour" },
    text: {
      ar: "ينفع أدفع عند الاستلام؟ وفي رسوم زيادة؟ وهل بتقبلوا محفظة؟",
      en: "Can I pay cash on delivery? Is there an extra fee? Do you take wallet payments?",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "أيوه، الدفع عند الاستلام متاح في القاهرة والجيزة لحد ٥٬٠٠٠ ج.م بدون أي رسوم زيادة. وفيه إنستاباي وفودافون كاش. فوق ٥٬٠٠٠ ج.م بنقبل تحويل بنكي أو لينك دفع.",
          en: "Yes, cash on delivery across Cairo and Giza up to EGP 5,000 with no extra fee. We also take InstaPay and Vodafone Cash. Above EGP 5,000 it's bank transfer or a payment link.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "حدّث صفحة الأسئلة الشائعة على الموقع بطرق الدفع دي، وضافها في بايو إنستجرام.",
          en: "Updated the site FAQ with these payment options and added them to the Instagram bio.",
        },
      },
    ],
  },
  {
    id: "e8", channel: "email", intent: "sales",
    customer: { ar: "فندق النيل بلازا", en: "Nile Plaza Hotel" },
    text: {
      ar: "إدارة الفندق بتدور على عقد صيانة شهري لنباتات اللوبي والريسبشن (حوالي ٦٠ نبتة)، بزيارة أسبوعية واستبدال للنباتات الضعيفة.",
      en: "Our hotel is looking for a monthly care contract for lobby and reception plants (about 60), with a weekly visit and replacement of weak plants.",
    },
    steps: [
      {
        agent: "support", kind: "handoff",
        reply: {
          ar: "أهلًا بيكم، ده بيدخل تحت عقود الرعاية. حوّلت الإيميل لفريق المبيعات مع تفاصيل الاحتياج، وهيرد عليكم بالباقات.",
          en: "Thanks for reaching out. That falls under our care contracts; I've forwarded the email to sales with your requirements and you'll get the plans.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "بعت ٣ باقات رعاية: أساسي ٣٬٥٠٠ ج.م شهريًا (زيارة كل أسبوعين)، متقدم ٦٬٢٠٠ ج.م (زيارة أسبوعية + استبدال نبتتين شهريًا)، وبريميوم ٩٬٨٠٠ ج.م (زيارتين أسبوعيًا + استبدال غير محدود + تقرير شهري).",
          en: "Sent three care plans: Essential EGP 3,500/month (fortnightly visit), Advanced EGP 6,200 (weekly visit plus two replacements a month), Premium EGP 9,800 (twice-weekly visits, unlimited replacement, monthly report).",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "حجز زيارة معاينة للوبي يوم الثلاثاء ١١ الصبح، وحط متابعة بعد الزيارة بيومين.",
          en: "Booked a lobby walkthrough for Tuesday 11 am and set a follow-up two days after the visit.",
        },
      },
    ],
  },
  {
    id: "e9", channel: "instagram", intent: "support",
    customer: { ar: "هبة عادل", en: "Heba Adel" },
    text: {
      ar: "وصلت النبتة والتربة كلها في الكرتونة وفرعين مكسورين 😞",
      en: "The plant arrived with soil all over the box and two broken stems 😞",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "آسفين جدًا يا هبة، ده مش المستوى اللي بنشتغل بيه. بعتلك نبتة بديلة بكرة بدون أي تكلفة، والمنسّق هياخد المتضررة من عندك ومش محتاجة ترجّعي حاجة. لو حابة ابعتي صورة وهنسجّلها في تقرير التغليف.",
          en: "So sorry, Heba. That isn't our standard. A replacement goes out tomorrow at no cost, the courier will collect the damaged one, and you don't need to return anything. A photo helps us log it in the packing report.",
        },
      },
      {
        agent: "content", kind: "post", kpi: "posts",
        text: {
          ar: "سجّل ملاحظة للفريق في صفحة «جودة التغليف»: تعديل طريقة تثبيت النباتات الطويلة جوّه الكرتونة.",
          en: "Logged a team note on the 'packing quality' page: change how tall plants are braced inside the box.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "حط متابعة بعد ٣ أيام: يتأكد إن البديل وصل وإن هبة راضية.",
          en: "Set a 3-day follow-up: confirm the replacement arrived and Heba is happy.",
        },
      },
    ],
  },
  {
    id: "e10", channel: "whatsapp", intent: "sales",
    customer: { ar: "مصطفى الجندي", en: "Mostafa Elgendy" },
    text: {
      ar: "بشتغل من البيت ومحتاج نبتتين للمكتب، حاجة سهلة ومش عايزة شمس. الأسعار إيه؟",
      en: "I work from home and need two plants for my desk, easy ones with no direct sun. What do they cost?",
    },
    steps: [
      {
        agent: "support", kind: "reply", kpi: "replies",
        reply: {
          ar: "أحسن اختيار للمكتب: بوتس وزئبق — بيعيشوا في إضاءة داخلية ضعيفة وريّهم كل ١٠ أيام. البوتس ٢٥٠ ج.م والزئبق ٣٢٠ ج.م، بالأصيص.",
          en: "Best desk picks: pothos and ZZ plant. Both cope with low indoor light and want water every 10 days. Pothos EGP 250, ZZ EGP 320, pot included.",
        },
      },
      {
        agent: "sales", kind: "quote", kpi: "quotes",
        text: {
          ar: "عمل عرض الاتنين بـ٥٢٠ ج.م مع توصيل مجاني فوق ٥٠٠ ج.م، وبعت لينك الشراء.",
          en: "Bundled both at EGP 520 with free delivery over EGP 500, and sent the checkout link.",
        },
      },
      {
        agent: "followup", kind: "reminder", kpi: "followups",
        text: {
          ar: "جدول رسالة يوم ٢٨ ديسمبر: يسأل مصطفى عن النباتات ويبعتله دليل العناية المجاني.",
          en: "Scheduled a 28 December message: check in on the plants and send the free care guide.",
        },
      },
    ],
  },
];

export const COPY = {
  ar: {
    brand: "نبتة", brandSub: "شركة نباتات داخلية · القاهرة",
    live: "الفريق شغّال الآن", h1: "شركة كاملة، موظفوها أربعة وكلهم ذكاء اصطناعي.",
    lede: "كل واحد له وظيفة واحدة بس: المبيعات تجيب العملاء، خدمة العملاء ترد عليهم، المحتوى ينشر باسم الشركة، والمتابعة تحرّك الصفقات. الأربعة شغّالين على نفس البيانات، وده اللي بيخلّيهم يسلّموا الشغل لبعض من غير ما حد يكتب لهم إيه يعملوا.",
    newEnq: "وصّل استفسار جديد", pause: "إيقاف مؤقت", play: "تشغيل",
    team: "الفريق", showAll: "اعرض الكل", inbox: "صندوق الاستفسارات المشترك", feed: "سجل النشاط",
    foot: "بيانات تجريبية لشركة افتراضية. لا يوجد عملاء حقيقيون ولا رسائل تُرسل، وقرارات الموظفين تتنفّذ داخل الصفحة نفسها.",
    built: "نظام تشغيل شركة يعمل بالذكاء الاصطناعي",
    kInbox: "استفسارات النهارده", kReplies: "ردود اتبعتت", kQuotes: "عروض أسعار", kPosts: "محتوى اتنشر",
    queue: "في الطابور", done: "خلص", working: "شغّال دلوقتي", idle: "مستني شغل",
    status: { reply: "تم الرد", handoff: "محوّل", quote: "عرض سعر", post: "محتوى اتنشر", reminder: "متابعة مجدولة" },
    waiting: "مستني دوره", handled: "خلص", replyLabel: "الرد اللي اتبعت",
    empty: "مفيش استفسارات في الفلتر ده.",
    footerNote: "كل استفسار بيتحوّل للموظف الصح حسب اللي العميل عايزه.",
  },
  en: {
    brand: "Nabta", brandSub: "Houseplants · Cairo",
    live: "Team is live", h1: "A whole company where the staff are four AI agents.",
    lede: "Each one has a single job: sales brings in leads, customer service answers them, content publishes for the company, and follow-up keeps the pipeline moving. All four work the same data, which is why they hand work to each other without anyone telling them what to do.",
    newEnq: "Send in a new enquiry", pause: "Pause", play: "Play",
    team: "The team", showAll: "Show everyone", inbox: "Shared inbox", feed: "Activity",
    foot: "Demo data for a fictional company. No real customers, no messages are sent, and every decision the staff make runs inside this page.",
    built: "An AI-run company operating system",
    kInbox: "Enquiries today", kReplies: "Replies sent", kQuotes: "Quotes sent", kPosts: "Posts published",
    queue: "Queued", done: "Done", working: "Working now", idle: "Waiting for work",
    status: { reply: "Replied", handoff: "Handed off", quote: "Quote sent", post: "Published", reminder: "Follow-up set" },
    waiting: "Waiting", handled: "Done", replyLabel: "Reply sent",
    empty: "Nothing in this filter.",
    footerNote: "Every enquiry is routed to the agent whose job it is.",
  },
};
