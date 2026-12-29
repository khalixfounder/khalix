const uz = {
  meta: { title: "KHALIX Solutions: ERP, CRM, mobil ilova va AI tizimlar", description: "KHALIX Solutions biznes uchun ERP, CRM, kassa, mobil ilova, Telegram-bot va AI tizimlar yaratadi: JoySpace, KoveX Go, Cora, Task Flow, MyEstro." },
  nav: { products: "Mahsulotlar", office: "3D ofis", process: "Ish tartibi", contact: "Bog‘lanish", menu: "Menyu", close: "Yopish", skip: "Asosiy qismga o‘tish", lang: "Til" },
  hero: { title: "Biznes uchun dasturlar yaratamiz.", lead: "KHALIX Solutions: ERP, CRM, kassa, mobil ilova, Telegram-bot, AI tizim va saytlar.", talk: "Loyihani muhokama qilish", enter: "3D ofisga kirish" },
  office: {
    loading: "3D ofis yuklanmoqda", unavailable: "3D ofis bu qurilmada ochilmaydi. Kompyuterda oching.",
    touch: "Yurish uchun polga bosing. Atrofga qarash uchun barmoqni suring.",
    exit: "Ofisdan chiqish", room: "Xona tanlash", help: "W A S D yoki strelkalar bilan yuring. Atrofga qarash uchun sichqonchani bosib torting.",
    rooms: { ops: "Operatsiyalar", fin: "Moliya", ceo: "Bosh kabinet", sales: "Sotuv", hr: "HR bo‘limi", mkt: "Marketing", tech: "Texnologiya", board: "Majlislar zali", pm: "Loyihalar", bi: "Tahlil markazi", cafe: "Kofe-breyk", food: "Oshxona", lounge: "Dam olish zonasi", game: "O‘yin xonasi" } as Record<string, string>,
  },
  guide: { play: "Avtomatik ko‘rish", stop: "To‘xtatish", next: "Pastda" },
  what: { note: "Ekran va grafiklardagi ma’lumotlar namuna." },
  joyspace: { title: "Kovorkinglar uchun bitta obuna.", lead: "Joy topish, band qilish va kirish bitta ilovada.", beats: [
    { title: "Obuna bitta. Joylar ko‘p.", text: "1, 3, 6 yoki 12 oyga olasiz va kerakli joyni tanlaysiz." },
    { title: "Bo‘sh joy xaritada.", text: "Bandlik real vaqtda ko‘rinadi. Yaqinini tanlaysiz va band qilasiz." },
    { title: "QR kod bilan kirasiz.", text: "Joyni band qilasiz, kelganda QR kodni ko‘rsatasiz." }],
    end: { title: "Uch tomon uchun uch ilova.", text: "Mijoz joy topadi, hamkor bandlikni yuritadi, admin hammasini kuzatadi." }, alt: "JoySpace ilovasi telefonda" },
  kovex: { title: "Xalqaro yuk tashish ilovasi.", lead: "Yuk egasi, haydovchi, tashuvchi kompaniya va ekspeditor uchun.", beats: [
    { title: "To‘rt tomon bir joyda.", text: "Yuk egasi, haydovchi, tashuvchi va ekspeditor." },
    { title: "Yo‘lda yordam bor.", text: "Haydovchi SOS tugmasini bosadi va turgan joyini yuboradi." },
    { title: "Yukni toping. Bron so‘rang.", text: "Yo‘nalish, vazn va narx bitta ro‘yxatda." }], alt: "KoveX Go yuk mashinasi kechki yo‘lda" },
  cora: { title: "Savdo va ishlab chiqarishni avtomatlashtirish tizimi.", lead: "Chakana, ulgurji, onlayn va nasiya savdo, distributsiya va ishlab chiqarish uchun.", end: { title: "Cora nimani boshqaradi?" }, modules: ["Savdo", "CRM", "Ombor", "Ta’minot", "Ishlab chiqarish", "Logistika", "Moliya", "HR", "Analitika", "Markirovka"], alt: "Cora tizimi noutbuk ekranida" },
  taskflow: { title: "Butun kompaniya bitta dasturda.", lead: "Savdo, kassa, ombor, ishlab chiqarish, logistika, moliya va HR.", beats: [
    { title: "Savdo va CRM", text: "Tushum, reja, mijoz va bitimlar." },
    { title: "Kassa", text: "Skanerlash, to‘lov, chek va smena." },
    { title: "Ombor", text: "Qoldiq, tannarx va kirim-chiqim." },
    { title: "Ishlab chiqarish", text: "Buyurtma, retsept, sex va muddat." }], alt: "Task Flow dasturi noutbuk ekranida" },
  myestro: { title: "Til o‘rganish markazi: onlayn va oflayn.", modes: [
    { title: "Onlayn", text: "AI ustoz, video dars va testlar." },
    { title: "Oflayn", text: "Markazda ustoz va guruh bilan." },
    { title: "Mock imtihonlar", text: "To‘rt ko‘nikma, A1 dan C2 gacha." }],
    mock: { title: "Mini mock: o‘zingizni sinang", listen: "Tinglash", pick: "Javobni tanlang", right: "To‘g‘ri.", wrong: "Noto‘g‘ri.", next: "Keyingi savol", see: "Natijani ko‘rish", again: "Qayta boshlash", done: "Natija", result: ["Asosiy grammatikadan boshlash kerak.", "Asos bor. Endi murakkab gaplar ustida ishlash kerak.", "Hammasi to‘g‘ri. To‘liq mock topshirishga tayyorsiz."], note: "Aniq darajani to‘liq mock ko‘rsatadi." } },
  process: { alt: "Tarqoq bo‘laklar bitta tayyor tizimga yig‘iladi", title: "Loyiha qanday boradi.", steps: [
    { title: "Suhbat", text: "Biznesingiz qanday ishlashini va nima to‘sqinlik qilayotganini gaplashamiz." },
    { title: "Reja", text: "Ekranlar, muddat va narx yozma kelishiladi." },
    { title: "Qurish", text: "Tayyor qismlarni ish davomida ko‘rib, sinab borasiz." },
    { title: "Topshirish", text: "Jamoangizni o‘rgatamiz va tizim yonida qolamiz." }] },
  founder: { name: "Abduraxmon Khalilov", role: "KHALIX Solutions asoschisi", alt: "Abduraxmon Khalilov noutbuk oldida" },
  contact: { title: "Sizga qanday dastur kerak?", lead: "O‘zingiz yoki kompaniyangiz uchun istalgan dasturiy yechimni noldan yaratamiz va ishga tushiramiz.", who: [["O‘zim uchun", "O‘zim uchun kerak:"], ["Kompaniyam uchun", "Kompaniyam uchun kerak:"]], whom: "Kim uchun", any: "dasturiy yechim", c: "Menga kerak:", options: ["ERP", "CRM", "Kassa", "Mobil ilova", "Telegram-bot", "AI tizim", "Sayt", "Boshqa yechim"], send: "Telegramda yuborish", hello: "Assalomu alaykum.", call: "Telefon" },
  notFound: { title: "Bu sahifa yo‘q.", back: "Bosh sahifaga qaytish" },
};
export default uz;
export type Content = typeof uz;
