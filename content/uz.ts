const uz = {
  meta: { title: "KHALIX Solutions: ERP, ilovalar va AI tizimlar", description: "KHALIX biznes uchun ERP, mobil ilova va AI tizimlarini yaratadi: JoySpace, KoveX Go, Cora, Task Flow, MyEstro." },
  nav: { products: "Mahsulotlar", office: "3D ofis", process: "Ish tartibi", contact: "Bog‘lanish", menu: "Menyu", close: "Yopish", skip: "Asosiy qismga o‘tish", lang: "Til" },
  hero: { title: "Biznesingiz o‘zi ishlasin.", lead: "KHALIX siz uchun ERP, ilova va AI tizimlarini yaratadi.", talk: "Loyihani muhokama qilish", enter: "3D ofisga kirish" },
  office: {
    beats: [
      { title: "Bu bizning ofis.", text: "Unda sakkiz AI direktor ishlaydi. Har birining o‘z bo‘limi va vazifasi bor." },
      { title: "Bitta topshiriq yetadi.", text: "Direktorlar ishni bo‘lib oladi, bajaradi va natijani hisobot bilan qaytaradi." },
      { title: "Oxirgi so‘z odamda.", text: "To‘lov, shartnoma va e’lon rahbar tasdig‘isiz chiqmaydi." },
    ],
    say: ["Yangi versiya sinovdan o‘tdi", "Hisobot tayyor", "Shartnomani yuborishga ruxsat berasizmi?"],
    loading: "3D ofis yuklanmoqda", unavailable: "3D ofis bu qurilmada ochilmaydi. Kompyuterda oching.",
    touch: "Yurish uchun polga bosing. Atrofga qarash uchun barmoqni suring.",
    exit: "Ofisdan chiqish", room: "Xona tanlash", help: "W A S D yoki strelkalar bilan yuring. Atrofga qarash uchun sichqonchani bosib torting.",
    rooms: { ops: "Operatsiyalar", fin: "Moliya", ceo: "Bosh kabinet", sales: "Sotuv", hr: "HR bo‘limi", mkt: "Marketing", tech: "Texnologiya", board: "Majlislar zali", pm: "Loyihalar", bi: "Tahlil markazi", cafe: "Kofe-breyk", food: "Oshxona", lounge: "Dam olish zonasi", game: "O‘yin xonasi" } as Record<string, string>,
  },
  joyspace: { title: "Ish joyi uchun bitta ilova.", lead: "Kovorking, ofis, kutubxona, choyxona va sport zallari.", beats: [
    { title: "Obuna bitta. Joylar ko‘p.", text: "1, 3, 6 yoki 12 oylik obuna hamkor joylarda 50% gacha chegirma beradi." },
    { title: "Bo‘sh joy xaritada.", text: "Bandlik real vaqtda ko‘rinadi. Yaqinini tanlaysiz va band qilasiz." },
    { title: "Chegirma o‘zi hisoblanadi.", text: "To‘laysiz va joyga QR kod bilan kirasiz." }],
    end: { title: "Uch tomon uchun uch ilova.", text: "Mijoz joy topadi, hamkor bandlikni yuritadi, admin hammasini kuzatadi." }, alt: "JoySpace ilovasi telefonda" },
  kovex: { title: "Yuk ham, yo‘l ham bitta ilovada.", lead: "Xalqaro yuk tashish uchun.", beats: [
    { title: "To‘rt tomon bir joyda.", text: "Yuk egasi, haydovchi, tashuvchi kompaniya va ekspeditor. Ilova besh tilda." },
    { title: "Yo‘lda yordam bor.", text: "Haydovchi SOS tugmasini bosadi va turgan joyini yuboradi." },
    { title: "Yukni toping. Bron so‘rang.", text: "Yo‘nalish, vazn va narx bitta ro‘yxatda." }], alt: "KoveX Go yuk mashinasi kechki yo‘lda" },
  cora: { title: "Butun biznes bitta ekranda.", lead: "ERP, kassa va CRM bitta tizimda.", end: { title: "Qaysi bo‘limdan boshlaysiz?", text: "Keraklisini yoqasiz. Qolganini keyin qo‘shasiz." }, modules: ["ERP", "Kassa", "CRM", "Ombor", "Ishlab chiqarish", "Distribyutsiya", "Logistika", "HR"], note: "Cora BITO’ning Tojikistondagi hamkori. Ekranda namuna ma’lumotlar.", alt: "Cora tizimi noutbuk ekranida" },
  pair: {
    taskflow: { name: "Task Flow", title: "Kim, nima, qachon.", text: "Har vazifaning mas’uli va muddati bor. CRM, moliya va kassa ham shu yerda." },
    myestro: { name: "MyEstro", title: "Ingliz tili. AI ustoz bilan.", text: "Telegram-bot, testlar va imtihon. CEFR darajasiga tayyorlovchi Multilevel ham endi shu yerda." } },
  process: { alt: "Tarqoq bo‘laklar bitta tayyor tizimga yig‘iladi", title: "G‘oyadan ishlaydigan tizimgacha.", steps: [
    { title: "Suhbat", text: "Biznesingiz qanday ishlashini va nima to‘sqinlik qilayotganini gaplashamiz." },
    { title: "Reja", text: "Ekranlar, muddat va narx yozma kelishiladi." },
    { title: "Qurish", text: "Tayyor qismlarni ish davomida ko‘rib, sinab borasiz." },
    { title: "Topshirish", text: "Jamoangizni o‘rgatamiz va tizim yonida qolamiz." }] },
  founder: { name: "Abduraxmon Khalilov", role: "KHALIX asoschisi", text: "Asoschining o‘ziga yozing.", alt: "Abduraxmon Khalilov noutbuk oldida" },
  contact: {
    title: "Bizga bitta jumla yozing.", lead: "Bo‘sh joylarni to‘ldiring. Jumla Telegramda tayyor xabar bo‘lib ochiladi, yuborish sizda.",
    a: "Mening ismim", b: "Biznesim", c: "Menga", d: "kerak.", name: "ism", business: "masalan, do‘kon", pick: "Nima kerak", options: ["ERP", "mobil ilova", "AI tizim", "sayt"], more: "Qo‘shimcha", moreHint: "Qo‘shimcha (ixtiyoriy)",
    send: "Telegramda ochish", errName: "Ismingizni yozing.", errNeed: "Kamida bittasini tanlang yoki qo‘shimcha yozing.", hello: "Assalomu alaykum.", call: "Telefon",
  },
  footer: { rights: "Barcha huquqlar himoyalangan." },
  notFound: { title: "Bu sahifa yo‘q.", back: "Bosh sahifaga qaytish" },
};
export default uz;
export type Content = typeof uz;
