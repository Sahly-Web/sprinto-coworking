/* Sprinto i18n: one dictionary per language, keys not sentences. */
(function(){
  const DICT = {
    ar: {
      "hero.rating.line":"4.8 من 95 تقييم على جوجل",
      "why.h":"ليه سبرينتو؟",
      "foot.contact":"تواصل",
      "nav.card":"بطاقة العضوية",
      "foot.links":"روابط",
      "foot.whatsapp":"واتساب",
      "foot.credit":"تصميم وتطوير",
      "meta.title":"Sprinto Coworking Space — مساحة عمل في العجمي، الإسكندرية",
      "meta.desc":"سبيرنتو كووركينج سبيس: مساحة عمل مشتركة ومكاتب خاصة وقاعات اجتماعات ومحاضرات وواي فاي سريع وبوفيه في العجمي، أبو يوسف، الإسكندرية.",
      "sec.buffet.h2":"قهوة، سناكس، وطلب على واتساب",
      "sec.services.h2":"كل اللي المكان بيقدمه",
      "sec.halls.h2":"القاعات والمساحات",
      "sec.courses.h2":"كورسات وورش",
      "sec.prices.h2":"أسعار واضحة من غير مفاجآت",
      "sec.partners.h2":"شركاء النجاح",
      "sec.events.h2":"فعاليات في المكان",
      "sec.contact.h2":"تعالى شوف المكان بنفسك",
      "page.services.h1":"الخدمات",
      "page.halls.h1":"القاعات",
      "page.courses.h1":"الكورسات",
      "page.events.h1":"الأكتيفيتي والإيفنتس",
      "page.prices.h1":"الأسعار",
      "page.course.h1":"تفاصيل الكورس",
      "page.account.h1":"حسابي",
      "nav.partners":"الشراكات","nav.contact":"تواصل",
      "lang.name":"العربية","lang.other":"English","lang.label":"اللغة",
      "nav.home":"الرئيسية","nav.services":"الخدمات","nav.halls":"القاعات","nav.courses":"الكورسات",
      "nav.events":"الأكتيفيتي","nav.prices":"الأسعار","nav.account":"حسابي","nav.join":"انضم لعيلة سبرينتو",
      "hero.coworking.t":"Sprinto Co-working","hero.coworking.en":"Co-working Space",
      "hero.coworking.desc":"الشغل اليومي: مساحة مشتركة، مكاتب، كورسات وورش، وبوفيه في المكان.",
      "hero.business.t":"Sprinto Business Hub","hero.business.en":"Business Hub",
      "hero.business.desc":"نص الاجتماعات والشغل الرسمي: قاعات اجتماعات، قاعة محاضرات، ومكاتب باب.",
      "hero.hub":"Business HUB","hero.rating":"تقييم على جوجل",
      "sec.services":"الخدمات","sec.halls":"القاعات","sec.courses":"الكورسات","sec.buffet":"البوفيه",
      "sec.prices":"الأسعار","sec.events":"الأكتيفيتي والإيفنتس","sec.about":"عن المكان","sec.contact":"تواصل",
      "sec.services.lead":"كل اللي بنقدّمه في المكان، بالتفصيل.",
      "sec.halls.lead":"القاعات بمساحاتها وإمكاناتها وصورها.",
      "sec.courses.lead":"الكورسات والورش المتاحة، وكل كورس بيفتح صفحته.",
      "sec.prices.lead":"اسعار القاعات والمساحات في المكان.",
      "sec.events.lead":"الانشطة والايفنتس اللي اتعملت في المكان.",
      "buffet.range":"اسعار البوفيه من {min} - {max} جنيه",
      "cta.join":"انضم لعيلة سبرينتو","cta.whatsapp":"كلّمنا واتساب","cta.card":"بطاقة العضوية",
      "foot.rights":"كل الحقوق محفوظة"
    },
    en: {
      "hero.rating.line":"4.8 from 95 Google reviews",
      "why.h":"Why Sprinto?",
      "foot.contact":"Contact",
      "nav.card":"Membership card",
      "foot.links":"Links",
      "foot.whatsapp":"WhatsApp",
      "foot.credit":"Design and development",
      "meta.title":"Sprinto Coworking Space — a workspace in Agami, Alexandria",
      "meta.desc":"Sprinto Coworking Space: shared desks, private offices, meeting and lecture rooms, fast Wi-Fi and a buffet in Agami, Abu Youssef, Alexandria.",
      "sec.buffet.h2":"Coffee, snacks, and ordering on WhatsApp",
      "sec.services.h2":"Everything the space offers",
      "sec.halls.h2":"Rooms and spaces",
      "sec.courses.h2":"Courses and workshops",
      "sec.prices.h2":"Clear prices, no surprises",
      "sec.partners.h2":"Our partners",
      "sec.events.h2":"Events at the space",
      "sec.contact.h2":"Come see the space",
      "page.services.h1":"Services",
      "page.halls.h1":"Rooms",
      "page.courses.h1":"Courses",
      "page.events.h1":"Events",
      "page.prices.h1":"Prices",
      "page.course.h1":"Course details",
      "page.account.h1":"My account",
      "nav.partners":"Partners","nav.contact":"Contact",
      "lang.name":"English","lang.other":"العربية","lang.label":"Language",
      "nav.home":"Home","nav.services":"Services","nav.halls":"Rooms","nav.courses":"Courses",
      "nav.events":"Events","nav.prices":"Prices","nav.account":"My account","nav.join":"Join Sprinto",
      "hero.coworking.t":"Sprinto Co-working","hero.coworking.en":"Co-working Space",
      "hero.coworking.desc":"Your everyday work: shared desks, private offices, courses and a buffet in the space.",
      "hero.business.t":"Sprinto Business Hub","hero.business.en":"Business Hub",
      "hero.business.desc":"Meetings and formal work: meeting rooms, a lecture room and private offices.",
      "hero.hub":"Business HUB","hero.rating":"Google rating",
      "sec.services":"Services","sec.halls":"Rooms","sec.courses":"Courses","sec.buffet":"Buffet",
      "sec.prices":"Prices","sec.events":"Events","sec.about":"About the space","sec.contact":"Contact",
      "sec.services.lead":"Everything we offer, in detail.",
      "sec.halls.lead":"Rooms with their space, capacity and photos.",
      "sec.courses.lead":"Available courses and workshops. Each course opens its own page.",
      "sec.prices.lead":"Room and space prices.",
      "sec.events.lead":"Activities and events held at the space.",
      "buffet.range":"Buffet prices from {min} to {max} EGP",
      "cta.join":"Join Sprinto","cta.whatsapp":"WhatsApp us","cta.card":"Membership card",
      "foot.rights":"All rights reserved"
    },
    zh: {
      "hero.rating.line":"谷歌评分 4.8，共 95 条评价",
      "why.h":"为什么选择 Sprinto？",
      "foot.contact":"联系我们",
      "nav.card":"会员卡",
      "foot.links":"链接",
      "foot.whatsapp":"WhatsApp",
      "foot.credit":"设计与开发",
      "meta.title":"Sprinto 共享办公 — 亚历山德里亚阿加米的工作空间",
      "meta.desc":"Sprinto 共享办公：共享工位、独立办公室、会议室与讲堂、高速 Wi-Fi 和咖啡吧，位于阿加米。",
      "sec.buffet.h2":"咖啡、小食与 WhatsApp 点单",
      "sec.services.h2":"这里提供的一切",
      "sec.halls.h2":"场地与空间",
      "sec.courses.h2":"课程与工作坊",
      "sec.prices.h2":"价格透明，没有意外",
      "sec.partners.h2":"合作伙伴",
      "sec.events.h2":"场地活动",
      "sec.contact.h2":"欢迎来参观",
      "page.services.h1":"服务",
      "page.halls.h1":"场地",
      "page.courses.h1":"课程",
      "page.events.h1":"活动",
      "page.prices.h1":"价格",
      "page.course.h1":"课程详情",
      "page.account.h1":"我的账户",
      "nav.partners":"合作伙伴","nav.contact":"联系我们",
      "lang.name":"中文","lang.other":"العربية","lang.label":"语言",
      "nav.home":"首页","nav.services":"服务","nav.halls":"场地","nav.courses":"课程",
      "nav.events":"活动","nav.prices":"价格","nav.account":"我的账户","nav.join":"加入 Sprinto",
      "hero.coworking.t":"Sprinto 共享办公","hero.coworking.en":"Co-working Space",
      "hero.coworking.desc":"日常办公：共享工位、独立办公室、课程与工作坊，以及店内咖啡吧。",
      "hero.business.t":"Sprinto 商务中心","hero.business.en":"Business Hub",
      "hero.business.desc":"会议与正式办公：会议室、讲堂和带独立门的办公室。",
      "hero.hub":"商务中心","hero.rating":"谷歌评分",
      "sec.services":"服务","sec.halls":"场地","sec.courses":"课程","sec.buffet":"咖啡吧",
      "sec.prices":"价格","sec.events":"活动","sec.about":"关于我们","sec.contact":"联系我们",
      "sec.services.lead":"我们提供的全部服务，详细介绍。",
      "sec.halls.lead":"场地面积、容纳人数与实景照片。",
      "sec.courses.lead":"现有课程与工作坊，每门课程都有自己的页面。",
      "sec.prices.lead":"场地与空间价格。",
      "sec.events.lead":"在这里举办过的活动。",
      "buffet.range":"咖啡吧价格 {min} 至 {max} 埃镑",
      "cta.join":"加入 Sprinto","cta.whatsapp":"WhatsApp 联系","cta.card":"会员卡",
      "foot.rights":"版权所有"
    },
    ja: {
      "hero.rating.line":"Google の評価 4.8（95 件）",
      "why.h":"Sprinto が選ばれる理由",
      "foot.contact":"お問い合わせ",
      "nav.card":"メンバーカード",
      "foot.links":"リンク",
      "foot.whatsapp":"WhatsApp",
      "foot.credit":"デザイン・開発",
      "meta.title":"Sprinto コワーキング — アレクサンドリア・アガミのワークスペース",
      "meta.desc":"Sprinto コワーキング：共用デスク、個室オフィス、会議室と講義室、高速 Wi-Fi、カフェを完備。",
      "sec.buffet.h2":"コーヒー、軽食、WhatsApp でのご注文",
      "sec.services.h2":"当施設のすべて",
      "sec.halls.h2":"スペース",
      "sec.courses.h2":"コースとワークショップ",
      "sec.prices.h2":"わかりやすい料金",
      "sec.partners.h2":"パートナー",
      "sec.events.h2":"イベント",
      "sec.contact.h2":"ぜひ見に来てください",
      "page.services.h1":"サービス",
      "page.halls.h1":"スペース",
      "page.courses.h1":"コース",
      "page.events.h1":"イベント",
      "page.prices.h1":"料金",
      "page.course.h1":"コース詳細",
      "page.account.h1":"マイページ",
      "nav.partners":"パートナー","nav.contact":"お問い合わせ",
      "lang.name":"日本語","lang.other":"العربية","lang.label":"言語",
      "nav.home":"ホーム","nav.services":"サービス","nav.halls":"スペース","nav.courses":"コース",
      "nav.events":"イベント","nav.prices":"料金","nav.account":"マイページ","nav.join":"Sprinto に参加",
      "hero.coworking.t":"Sprinto コワーキング","hero.coworking.en":"Co-working Space",
      "hero.coworking.desc":"毎日の仕事に：共用デスク、個室オフィス、コースやワークショップ、館内カフェ。",
      "hero.business.t":"Sprinto ビジネスハブ","hero.business.en":"Business Hub",
      "hero.business.desc":"会議や正式な仕事に：会議室、講義室、扉付きの個室オフィス。",
      "hero.hub":"ビジネスハブ","hero.rating":"Google の評価",
      "sec.services":"サービス","sec.halls":"スペース","sec.courses":"コース","sec.buffet":"カフェ",
      "sec.prices":"料金","sec.events":"イベント","sec.about":"施設について","sec.contact":"お問い合わせ",
      "sec.services.lead":"当施設で提供しているすべてのサービス。",
      "sec.halls.lead":"各スペースの広さ、収容人数、写真。",
      "sec.courses.lead":"受講できるコースとワークショップ。各コースに専用ページがあります。",
      "sec.prices.lead":"スペースの料金。",
      "sec.events.lead":"当施設で開催されたイベント。",
      "buffet.range":"カフェの価格 {min}〜{max} エジプトポンド",
      "cta.join":"Sprinto に参加","cta.whatsapp":"WhatsApp で連絡","cta.card":"メンバーカード",
      "foot.rights":"無断転載を禁じます"
    },
    hi: {
      "hero.rating.line":"Google पर 4.8, 95 समीक्षाओं से",
      "why.h":"Sprinto ही क्यों?",
      "foot.contact":"संपर्क",
      "nav.card":"सदस्यता कार्ड",
      "foot.links":"लिंक",
      "foot.whatsapp":"WhatsApp",
      "foot.credit":"डिज़ाइन और विकास",
      "meta.title":"Sprinto को-वर्किंग — अगामी, अलेक्ज़ेंड्रिया में कार्यस्थल",
      "meta.desc":"Sprinto को-वर्किंग: साझा डेस्क, निजी ऑफ़िस, मीटिंग और लेक्चर रूम, तेज़ Wi-Fi और कैफ़े।",
      "sec.buffet.h2":"कॉफ़ी, स्नैक्स और WhatsApp पर ऑर्डर",
      "sec.services.h2":"यहाँ मिलने वाली हर सुविधा",
      "sec.halls.h2":"कमरे और जगह",
      "sec.courses.h2":"कोर्स और वर्कशॉप",
      "sec.prices.h2":"साफ़ कीमतें, कोई surprise नहीं",
      "sec.partners.h2":"हमारे साझेदार",
      "sec.events.h2":"यहाँ के इवेंट",
      "sec.contact.h2":"आकर जगह देखिए",
      "page.services.h1":"सेवाएँ",
      "page.halls.h1":"कमरे",
      "page.courses.h1":"कोर्स",
      "page.events.h1":"इवेंट",
      "page.prices.h1":"कीमतें",
      "page.course.h1":"कोर्स विवरण",
      "page.account.h1":"मेरा खाता",
      "nav.partners":"साझेदार","nav.contact":"संपर्क",
      "lang.name":"हिन्दी","lang.other":"العربية","lang.label":"भाषा",
      "nav.home":"होम","nav.services":"सेवाएँ","nav.halls":"कमरे","nav.courses":"कोर्स",
      "nav.events":"इवेंट","nav.prices":"कीमतें","nav.account":"मेरा खाता","nav.join":"Sprinto से जुड़ें",
      "hero.coworking.t":"Sprinto को-वर्किंग","hero.coworking.en":"Co-working Space",
      "hero.coworking.desc":"रोज़ के काम के लिए: साझा डेस्क, निजी ऑफ़िस, कोर्स और वर्कशॉप, और अंदर कैफ़े।",
      "hero.business.t":"Sprinto बिज़नेस हब","hero.business.en":"Business Hub",
      "hero.business.desc":"मीटिंग और औपचारिक काम के लिए: मीटिंग रूम, लेक्चर रूम और अलग दरवाज़े वाले ऑफ़िस।",
      "hero.hub":"बिज़नेस हब","hero.rating":"Google रेटिंग",
      "sec.services":"सेवाएँ","sec.halls":"कमरे","sec.courses":"कोर्स","sec.buffet":"कैफ़े",
      "sec.prices":"कीमतें","sec.events":"इवेंट","sec.about":"जगह के बारे में","sec.contact":"संपर्क",
      "sec.services.lead":"हम जो भी देते हैं, पूरी जानकारी के साथ।",
      "sec.halls.lead":"कमरों का आकार, क्षमता और तस्वीरें।",
      "sec.courses.lead":"उपलब्ध कोर्स और वर्कशॉप। हर कोर्स का अपना पेज है।",
      "sec.prices.lead":"कमरों और जगह की कीमतें।",
      "sec.events.lead":"इस जगह पर हुए इवेंट।",
      "buffet.range":"कैफ़े की कीमतें {min} से {max} मिस्र पाउंड",
      "cta.join":"Sprinto से जुड़ें","cta.whatsapp":"WhatsApp करें","cta.card":"सदस्यता कार्ड",
      "foot.rights":"सर्वाधिकार सुरक्षित"
    }
  };

  const RTL = { ar: true };
  const ARAB_COUNTRIES = ["EG","SA","AE","KW","QA","BH","OM","JO","LB","SY","IQ","PS","YE","SD","LY","TN","DZ","MA","MR","SO","DJ","KM"];
  const GEO_MAP = c => {
    if (!c) return null;
    if (ARAB_COUNTRIES.includes(c)) return "ar";
    if (["CN","HK","TW","MO"].includes(c)) return "zh";
    if (c === "JP") return "ja";
    if (c === "IN") return "hi";
    return "en";
  };

  const I18N = {
    lang: "ar",
    t: function(key, vars){
      const d = DICT[this.lang] || DICT.ar;
      let s = d[key] != null ? d[key] : (DICT.ar[key] != null ? DICT.ar[key] : key);
      if (vars) Object.keys(vars).forEach(k => { s = s.replace("{" + k + "}", vars[k]); });
      return s;
    },
    dir: function(){ return RTL[this.lang] ? "rtl" : "ltr"; },
    apply: function(){
      const lang = this.lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = this.dir();
      document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = this.t(el.getAttribute("data-i18n"));
      });
      document.querySelectorAll("[data-i18n-attr]").forEach(el => {
        const parts = el.getAttribute("data-i18n-attr").split(":");
        if (parts.length === 2) el.setAttribute(parts[0], this.t(parts[1]));
      });
      document.querySelectorAll("[data-i18n-ph]").forEach(el => {
        el.setAttribute("placeholder", this.t(el.getAttribute("data-i18n-ph")));
      });
      const titleKey = document.querySelector("meta[name=page-title-key]");
      if (titleKey) document.title = this.t(titleKey.getAttribute("content"));
      document.dispatchEvent(new CustomEvent("i18n:changed", { detail: { lang: lang } }));
    },
    setLang: function(l){
      if (!DICT[l]) return;
      this.lang = l;
      try { localStorage.setItem("sprinto_lang", l); } catch(e){}
      this.apply();
    },
    init: async function(){
      const q = new URLSearchParams(location.search).get("lang");
      let saved = null;
      try { saved = localStorage.getItem("sprinto_lang"); } catch(e){}
      if (q && DICT[q]) { this.lang = q; }
      else if (saved && DICT[saved]) { this.lang = saved; }
      else {
        let country = null;
        try {
          const r = await fetch("https://ipapi.co/json/", { cache: "no-store" });
          if (r.ok) country = (await r.json()).country_code;
        } catch(e){}
        if (!country) {
          const bl = (navigator.language || "ar").slice(0,2).toLowerCase();
          this.lang = DICT[bl] ? bl : "ar";
        } else {
          this.lang = GEO_MAP(country) || "ar";
        }
      }
      this.apply();
    }
  };

  window.I18N = I18N;
})();
