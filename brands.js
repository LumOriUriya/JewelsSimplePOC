// Brands this site can show. Everything brand-specific lives here; the rest of the code is generic.
// Pick one with ?shop=<id> (default: the first). The admin panel ("הגדרות אתר") stores overrides in
// <schema>.settings, which win over these defaults at load time: logo, business name, phone, WhatsApp, address.
window.BRANDS = {
  "hanut-zahav": {
    id: "hanut-zahav",
    schema: "hanut_zahav",
    bucket: "hanut-zahav",
    langs: ["he", "en", "ru", "ar"],
    palette: "noir",           // black + gold
    // keep: the default logo is gold and is shown as is; an uploaded logo is treated as one-colour (white on dark)
    logo: { img: "img/logo-hanut-zahav-gold.png", text: "HANUT ZAHAV", keep: true },
    phone: "09-766-2535",
    whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
    mapsQuery: "חנות זהב ויצמן 84 כפר סבא",
    rating: { value: 4.7, count: 150 },
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10",
    hero: {
      full: true,              // the image is the whole hero background
      dark: { img: "img/zahav-hero.jpg", focus: ".54,.76", mfocus: ".6,.47" },
      light: { img: "img/zahav-hero.jpg", focus: ".54,.76", mfocus: ".6,.47" },
    },
    images: { bespoke: "img/dark4.jpg", about: "img/store1.jpg" },
    text: {
      he: {
        name: "חנות זהב", short: "חנות זהב", address: "ויצמן 84, כפר סבא", street: "ויצמן 84", city: "כפר סבא",
        tagline: "תכשיטי זהב ויהלומים בלב כפר סבא",
        heroTitle: "זהב אמיתי.\nלרגעים שנשארים.",
        heroText: "טבעות אירוסין, טבעות נישואין ותכשיטי זהב ויהלומים, נבחרים ביד, עם ייעוץ אישי בחנות.",
        about: "חנות זהב היא חנות תכשיטים משפחתית ברחוב ויצמן בכפר סבא. אצלנו תמצאו זהב 14K ו-18K, יהלומים וטבעות נישואין, וגם תיקונים, הגדלות והתאמות. הכל במקום אחד, עם שירות אישי ובלי לחץ.",
        a11yContact: "צוות החנות",
      },
      en: {
        name: "Hanut Zahav", short: "Hanut Zahav", address: "84 Weizmann St., Kfar Saba", street: "84 Weizmann St.", city: "Kfar Saba",
        tagline: "Gold and diamond jewelry in the heart of Kfar Saba",
        heroTitle: "Real gold.\nFor the moments that stay.",
        heroText: "Engagement rings, wedding bands and gold and diamond jewelry, hand-picked, with personal advice in store.",
        about: "Hanut Zahav is a family jewelry store on Weizmann Street in Kfar Saba. You will find 14K and 18K gold, diamonds and wedding bands, plus repairs, resizing and adjustments. All in one place, with personal service and no pressure.",
        a11yContact: "The store team",
      },
      ru: {
        name: "Hanut Zahav", short: "Ханут Захав", address: "ул. Вейцман 84, Кфар-Саба", street: "ул. Вейцман 84", city: "Кфар-Саба",
        tagline: "Украшения из золота и бриллиантов в центре Кфар-Сабы",
        heroTitle: "Настоящее золото.\nДля моментов, которые остаются.",
        heroText: "Помолвочные и обручальные кольца, украшения из золота и бриллиантов, подобранные вручную, с личной консультацией в магазине.",
        about: "Ханут Захав — семейный ювелирный магазин на улице Вейцман в Кфар-Сабе. У нас золото 14K и 18K, бриллианты и обручальные кольца, а также ремонт, подгонка размера и доработка. Всё в одном месте, с личным обслуживанием и без давления.",
        a11yContact: "Команда магазина",
      },
      ar: {
        name: "حانوت زهاف", short: "حانوت زهاف", address: "شارع وايزمان 84، كفار سابا", street: "شارع وايزمان 84", city: "كفار سابا",
        tagline: "مجوهرات ذهب وألماس في قلب كفار سابا",
        heroTitle: "ذهب حقيقي.\nللّحظات التي تبقى.",
        heroText: "خواتم خطوبة وزفاف ومجوهرات ذهب وألماس، مختارة بعناية، مع استشارة شخصية في المتجر.",
        about: "حانوت زهاف متجر مجوهرات عائلي في شارع وايزمان في كفار سابا. ستجدون لدينا ذهب 14 و18 قيراطًا وألماسًا وخواتم زفاف، إضافة إلى التصليح وتعديل المقاسات. كل شيء في مكان واحد، بخدمة شخصية ومن دون ضغط.",
        a11yContact: "فريق المتجر",
      },
    },
    products: window.PRODUCT_TR,
  },

  smadar: {
    id: "smadar",
    schema: "smadar",
    bucket: "smadar",
    langs: ["he", "en", "ru", "ar"],
    palette: "emerald",        // deep emerald + gold
    logo: { img: "img/logo-smadar.png", text: "SMADAR" }, // black logo: shown white over dark backgrounds
    phone: "09-741-9198",
    whatsapp: "",
    mapsQuery: "סמדר תכשיטים אחוזה 109 רעננה",
    rating: { value: 4.5, count: 42 },
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10",
    hero: {
      dark: { img: "img/dark1.jpg", focus: ".29,.43", mfocus: ".5,.2" },
      light: { img: "img/neck2.jpg", focus: ".3,.7", mfocus: ".6,.34" },
    },
    images: { bespoke: "img/dark4.jpg", about: "img/store1.jpg" },
    text: {
      he: {
        name: "סמדר תכשיטים", short: "סמדר", address: "אחוזה 109, רעננה", street: "אחוזה 109", city: "רעננה",
        tagline: "תכשיטי זהב ועיצוב אישי ברעננה",
        heroTitle: "תכשיט שמספר\nאת הסיפור שלך.",
        heroText: "מבחר רחב של תכשיטי זהב ויהלומים, ועיצוב אישי לפי בקשה, ברחוב אחוזה ברעננה.",
        about: "סמדר תכשיטים מלווה את רעננה כבר שנים, עם מבחר רחב של תכשיטי זהב ויהלומים ואפשרות לעצב תכשיט אישי מאפס. בואו לראות, למדוד ולהתייעץ.",
        a11yContact: "צוות החנות",
      },
      en: {
        name: "Smadar Jewelry", short: "Smadar", address: "109 Ahuza St., Ra'anana", street: "109 Ahuza St.", city: "Ra'anana",
        tagline: "Gold jewelry and bespoke design in Ra'anana",
        heroTitle: "Jewelry that tells\nyour story.",
        heroText: "A wide selection of gold and diamond jewelry, and bespoke design on request, on Ahuza Street in Ra'anana.",
        about: "Smadar Jewelry has served Ra'anana for years, with a wide selection of gold and diamond jewelry and the option to design a personal piece from scratch. Come to see, try on and get advice.",
        a11yContact: "The store team",
      },
      ru: {
        name: "Smadar Jewelry", short: "Смадар", address: "ул. Ахуза 109, Раанана", street: "ул. Ахуза 109", city: "Раанана",
        tagline: "Золотые украшения и индивидуальный дизайн в Раанане",
        heroTitle: "Украшение, которое\nрасскажет вашу историю.",
        heroText: "Широкий выбор украшений из золота и бриллиантов и индивидуальный дизайн по запросу — на улице Ахуза в Раанане.",
        about: "Smadar Jewelry уже много лет работает в Раанане: широкий выбор украшений из золота и бриллиантов и возможность создать личное украшение с нуля. Приходите посмотреть, примерить и посоветоваться.",
        a11yContact: "Команда магазина",
      },
      ar: {
        name: "مجوهرات سمدار", short: "سمدار", address: "شارع أحوزا 109، رعنانا", street: "شارع أحوزا 109", city: "رعنانا",
        tagline: "مجوهرات ذهبية وتصميم خاص في رعنانا",
        heroTitle: "قطعة تحكي\nقصتك.",
        heroText: "تشكيلة واسعة من مجوهرات الذهب والألماس، وتصميم خاص حسب الطلب، في شارع أحوزا في رعنانا.",
        about: "ترافق مجوهرات سمدار رعنانا منذ سنوات، مع تشكيلة واسعة من مجوهرات الذهب والألماس وإمكانية تصميم قطعة شخصية من الصفر. تعالوا لتشاهدوا وتجرّبوا وتستشيروا.",
        a11yContact: "فريق المتجر",
      },
    },
    products: window.PRODUCT_TR,
  },
};
(function () {
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  // the admin panel lists every brand as a shop tab
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img }]));
})();
