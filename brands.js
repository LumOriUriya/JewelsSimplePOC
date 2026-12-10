// The site's demo brand. Everything brand-specific lives here; the rest of the code is generic.
// No real shop's name, logo, address, phone or rating may appear on this site: the brand is a neutral demo.
// The admin panel ("הגדרות אתר") can override the name, address, phone and WhatsApp from <schema>.settings.
window.BRANDS = {
  jewelry: {
    id: "jewelry",
    schema: "hanut_zahav",      // Supabase schema (technical name only, never shown)
    bucket: "hanut-zahav",
    langs: ["he", "en", "ru", "ar"],
    palette: "noir",           // black + gold
    // keep: the default logo is gold and is shown as is; an uploaded logo is treated as one-colour (white on dark)
    logo: { img: "", text: "JEWELRY" },
    phone: "03-000-0000",
    whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
    mapsQuery: "תל אביב",
    rating: null,
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10",
    hero: {
      full: true,              // the image is the whole hero background
      dark: { img: "img/hero-couple.jpg", focus: ".54,.76", mfocus: ".6,.47" },
      light: { img: "img/hero-couple.jpg", focus: ".54,.76", mfocus: ".6,.47" },
    },
    images: { bespoke: "img/dark4.jpg", about: "img/store1.jpg" },
    text: {
      he: {
        name: "חנות תכשיטים", short: "חנות תכשיטים", address: "רחוב הדוגמה 1, תל אביב", street: "רחוב הדוגמה 1", city: "תל אביב",
        tagline: "תכשיטי זהב ויהלומים בתל אביב",
        heroTitle: "זהב אמיתי.\nלרגעים שנשארים.",
        heroText: "טבעות אירוסין, טבעות נישואין ותכשיטי זהב ויהלומים, נבחרים ביד, עם ייעוץ אישי בחנות.",
        about: "חנות תכשיטים עם מבחר של זהב 14K ו-18K, יהלומים וטבעות נישואין, וגם תיקונים, הגדלות והתאמות. הכל במקום אחד, עם שירות אישי.",
        a11yContact: "צוות החנות",
      },
      en: {
        name: "Jewelry Store", short: "Jewelry Store", address: "1 Example St., Tel Aviv", street: "1 Example St.", city: "Tel Aviv",
        tagline: "Gold and diamond jewelry in Tel Aviv",
        heroTitle: "Real gold.\nFor the moments that stay.",
        heroText: "Engagement rings, wedding bands and gold and diamond jewelry, hand-picked, with personal advice in store.",
        about: "A jewelry store with 14K and 18K gold, diamonds and wedding bands, plus repairs, resizing and adjustments. All in one place, with personal service.",
        a11yContact: "The store team",
      },
      ru: {
        name: "Ювелирный магазин", short: "Ювелирный магазин", address: "ул. Примерная 1, Тель-Авив", street: "ул. Примерная 1", city: "Тель-Авив",
        tagline: "Украшения из золота и бриллиантов в Тель-Авиве",
        heroTitle: "Настоящее золото.\nДля моментов, которые остаются.",
        heroText: "Помолвочные и обручальные кольца, украшения из золота и бриллиантов, подобранные вручную, с личной консультацией в магазине.",
        about: "Ювелирный магазин: золото 14K и 18K, бриллианты и обручальные кольца, а также ремонт, подгонка размера и доработка. Всё в одном месте, с личным обслуживанием.",
        a11yContact: "Команда магазина",
      },
      ar: {
        name: "متجر مجوهرات", short: "متجر مجوهرات", address: "شارع المثال 1، تل أبيب", street: "شارع المثال 1", city: "تل أبيب",
        tagline: "مجوهرات ذهب وألماس في تل أبيب",
        heroTitle: "ذهب حقيقي.\nللّحظات التي تبقى.",
        heroText: "خواتم خطوبة وزفاف ومجوهرات ذهب وألماس، مختارة بعناية، مع استشارة شخصية في المتجر.",
        about: "متجر مجوهرات فيه ذهب 14 و18 قيراطًا وألماس وخواتم زفاف، إضافة إلى التصليح وتعديل المقاسات. كل شيء في مكان واحد، بخدمة شخصية.",
        a11yContact: "فريق المتجر",
      },
    },
    products: window.PRODUCT_TR,
  },
};
(function () {
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  // the admin panel lists every brand as a tab
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img }]));
})();
