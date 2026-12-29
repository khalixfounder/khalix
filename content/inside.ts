import type { Lang } from "./langs";

// Dasturlar ichidagi bo'limlar. Matn: [uz, ru, en]. Imkoniyatlar har dasturning o'z kodidan olingan, grafikdagi sonlar namuna.
export type T = readonly [string, string, string];
export type Chart = { title: T } & (
  | { kind: "area"; x: readonly string[]; unit?: T; series: readonly { name: T; data: readonly number[] }[] }
  | { kind: "cols"; x: readonly string[]; unit?: T; data: readonly number[] }
  | { kind: "rows" | "funnel"; unit?: T; max?: number; rows: readonly (readonly [T, number])[] }
  | { kind: "parts"; unit?: T; rows: readonly (readonly [T, number])[] }
  | { kind: "heat"; x: readonly string[]; y: T; data: readonly (readonly number[])[] }
  | { kind: "slots"; from: number; busy: readonly number[]; free: T; taken: T }
  | { kind: "chat"; lines: readonly (readonly ["me" | "bot", T])[] }
  | { kind: "receipt"; rows: readonly (readonly [T, number])[]; total: T; unit: T });
export type Tab = { name: T; items: readonly T[]; charts?: readonly Chart[]; shot?: string; phones?: readonly string[] };
export type Inside = { title: T; tabs: readonly Tab[] };
export type ProductId = "joyspace" | "kovex" | "cora" | "taskflow" | "myestro";
export type InsideId = Exclude<ProductId, "myestro">;

const same = (s: string): T => [s, s, s];
const PCT = same("%"), USD = same("$");
const D14 = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"];

export const INSIDE: Record<InsideId, Inside> = {
  joyspace: {
    title: ["JoySpace ichida nima bor", "Что внутри JoySpace", "What’s inside JoySpace"],
    tabs: [
      { phones: ["joy-home", "joy-map", "joy-qr"], name: ["Mijoz ilovasi", "Приложение клиента", "Customer app"],
        items: [["Filiallar xaritada", "Филиалы на карте", "Branches on a map"], ["Kun, soat va davomiylik filtri", "Фильтр по дню, часу и длительности", "Filter by day, hour and duration"], ["Onlayn bron, darhol tasdiq", "Онлайн-бронь с мгновенным подтверждением", "Instant online booking"], ["1, 3, 6 va 12 oylik obuna", "Подписка на 1, 3, 6 и 12 месяцев", "1, 3, 6 and 12 month plans"]] },
      { name: ["Hamkor ilovasi", "Приложение партнёра", "Partner app"],
        items: [["Bugungi bronlar jadvali", "Расписание броней на сегодня", "Today’s booking schedule"], ["Kirishda QR skaner", "QR-сканер на входе", "QR scanner at the door"], ["Filial va xona qo‘shish", "Добавление филиалов и комнат", "Add branches and rooms"], ["Ish vaqti va dam olish kunlari", "Часы работы и выходные", "Opening hours and days off"]],
        charts: [
          { kind: "cols", title: ["Soatlar bo‘yicha bandlik", "Загрузка по часам", "Occupancy by hour"], unit: PCT, x: ["9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"], data: [28, 46, 68, 74, 52, 63, 81, 88, 79, 60, 41, 25] },
          { kind: "parts", title: ["Bron holatlari", "Статусы броней", "Booking statuses"], rows: [[["Keldi", "Пришли", "Arrived"], 34], [["Kelmadi", "Не пришли", "No-show"], 4], [["Kutilmoqda", "Ожидаются", "Expected"], 11]] }] },
      { shot: "joy-dash", name: ["Admin panel", "Админ-панель", "Admin panel"],
        items: [["Joylar, rasmlar va narxlar", "Места, фото и цены", "Venues, photos and prices"], ["Bronlar va mijozlar", "Брони и клиенты", "Bookings and customers"], ["Obuna tariflari", "Тарифы подписки", "Subscription plans"], ["To‘lovlar va qaytarish", "Платежи и возвраты", "Payments and refunds"]] },
      { shot: "joy-an", name: ["Analitika", "Аналитика", "Analytics"],
        items: [["Mijozlar voronkasi", "Воронка клиентов", "Customer funnel"], ["Bandlik xaritasi", "Карта загрузки", "Occupancy heatmap"], ["Obunachilar ulushi", "Доля подписчиков", "Subscriber share"], ["Qayta bron ko‘rsatkichi", "Повторные брони", "Repeat bookings"]] },
    ] },
  kovex: {
    title: ["KoveX Go ichida nima bor", "Что внутри KoveX Go", "What’s inside KoveX Go"],
    tabs: [
      { phones: ["kovex-list"], name: ["Haydovchi", "Водитель", "Driver"],
        items: [["Yuklar ro‘yxatda va xaritada", "Грузы списком и на карте", "Loads as a list or on a map"], ["Ovozli navigator", "Голосовой навигатор", "Voice navigation"], ["SOS: joylashuv yaqinlarga yuboriladi", "SOS: отправка координат близким", "SOS: shares location with contacts"], ["Hamyon: daromad va sof foyda", "Кошелёк: доход и чистая прибыль", "Wallet: income and net profit"]] },
      { name: ["Yuk egasi", "Грузовладелец", "Shipper"],
        items: [["Manzil, vazn, kuzov turi va harorat", "Адрес, вес, тип кузова и температура", "Address, weight, body type, temperature"], ["Narx belgilash yoki taklif kutish", "Своя цена или сбор предложений", "Set a price or collect offers"], ["Yo‘l masofasi va vaqt hisobi", "Расчёт расстояния и времени", "Distance and time estimate"], ["Bitta yukka bir necha haydovchi", "Несколько водителей на один груз", "Several drivers per load"]],
        charts: [{ kind: "rows", title: ["Bitta yukka kelgan takliflar", "Предложения на один груз", "Offers for one load"], unit: USD, rows: [[["1-haydovchi", "Водитель 1", "Driver 1"], 1400], [["2-haydovchi", "Водитель 2", "Driver 2"], 1480], [["3-haydovchi", "Водитель 3", "Driver 3"], 1550], [["4-haydovchi", "Водитель 4", "Driver 4"], 1620]] }] },
      { name: ["AI yordamchi", "AI-помощник", "AI assistant"],
        items: [["Har rol uchun alohida yordamchi", "Отдельный помощник для каждой роли", "A separate assistant for each role"], ["Matn va rasm bilan savol", "Вопросы текстом и фото", "Ask with text or a photo"], ["CMR, TIR va bojxona hujjatlari", "CMR, TIR и таможенные документы", "CMR, TIR and customs papers"], ["Murakkab savolda operatorga ulaydi", "Сложный вопрос передаёт оператору", "Hands hard questions to an operator"]],
        charts: [{ kind: "chat", title: ["Suhbat namunasi", "Пример диалога", "Sample conversation"], lines: [["me", ["Xalqaro yukka qanday hujjat kerak?", "Какие документы нужны для международного груза?", "What papers does an international load need?"]], ["bot", ["Odatda CMR yuk xati, invoys, upakovka varaqasi va TIR karneti kerak.", "Обычно нужны CMR, инвойс, упаковочный лист и книжка TIR.", "Usually a CMR waybill, an invoice, a packing list and a TIR carnet."]], ["me", ["Refrijerator nima uchun kerak?", "Для чего нужен рефрижератор?", "When do I need a refrigerated truck?"]], ["bot", ["Harorat nazorati kerak bo‘lgan yuk uchun, masalan meva.", "Для грузов с контролем температуры, например фруктов.", "For goods that need temperature control, such as fruit."]]] }] },
    ] },
  cora: {
    title: ["Cora ichida nima bor", "Что внутри Cora", "What’s inside Cora"],
    tabs: [
      { shot: "cora-lead", name: ["Savdo va CRM", "Продажи и CRM", "Sales and CRM"],
        items: [["Sotuv real vaqtda ko‘rinadi", "Продажи в реальном времени", "Sales in real time"], ["Mijozlar bazasi va lidlar", "База клиентов и лиды", "Customer base and leads"], ["Sotuv voronkasi", "Воронка продаж", "Sales funnel"], ["Sotuvchilar ishini baholash", "Оценка работы продавцов", "Sales staff performance"]] },
      { name: ["Ombor va ta’minot", "Склад и снабжение", "Stock and supply"],
        items: [["Tovar soni va holati real vaqtda", "Остатки и состояние товара онлайн", "Live stock levels and status"], ["Tovar tugashidan oldin ogohlantirish", "Предупреждение до того, как товар закончится", "Warnings before stock runs out"], ["Ta’minot nazorati", "Контроль снабжения", "Supply control"], ["Har bir tovarga markirovka", "Маркировка каждого товара", "Labelling for every item"]],
        charts: [
          { kind: "rows", title: ["Ombordagi qoldiq", "Остаток на складе", "Stock on hand"], unit: PCT, max: 100, rows: [[["Mebel", "Мебель", "Furniture"], 82], [["Maishiy texnika", "Бытовая техника", "Appliances"], 64], [["Aksessuarlar", "Аксессуары", "Accessories"], 47], [["Qadoq", "Упаковка", "Packaging"], 18]] },
          { kind: "parts", title: ["Tovarlar holati", "Состояние товаров", "Stock status"], rows: [[["Yetarli", "Достаточно", "In stock"], 214], [["Kam qoldi", "Мало", "Low"], 23], [["Tugagan", "Закончились", "Out of stock"], 6]] }] },
      { name: ["Ishlab chiqarish va logistika", "Производство и логистика", "Production and logistics"],
        items: [["Xomashyodan tayyor mahsulotgacha", "От сырья до готового продукта", "From raw material to finished goods"], ["Har bir bosqich nazorati", "Контроль каждого этапа", "Every stage under control"], ["Yetkazib berishni real vaqtda kuzatish", "Доставка в реальном времени", "Live delivery tracking"], ["Buyurtmalar holati", "Статус заказов", "Order status"]],
        charts: [
          { kind: "funnel", title: ["Buyurtmalar bosqichlarda", "Заказы по этапам", "Orders by stage"], rows: [[["Xomashyo", "Сырьё", "Raw material"], 96], [["Ishlab chiqarish", "Производство", "Production"], 78], [["Tayyor", "Готово", "Finished"], 61], [["Yetkazildi", "Доставлено", "Delivered"], 54]] },
          { kind: "cols", title: ["Yetkazib berish, 14 kun", "Доставка, 14 дней", "Deliveries, 14 days"], x: D14, data: [18, 22, 19, 25, 27, 24, 16, 21, 26, 28, 31, 29, 33, 30] }] },
      { shot: "cora-stat", name: ["Moliya va hisobotlar", "Финансы и отчёты", "Finance and reports"],
        items: [["Kunlik, haftalik, oylik va yillik hisobot", "Отчёты за день, неделю, месяц и год", "Daily, weekly, monthly and yearly reports"], ["Tushum va xarajatlar", "Выручка и расходы", "Revenue and expenses"], ["Qarzlar nazorati", "Контроль долгов", "Debt control"], ["Ko‘rsatkichlar prognozi", "Прогноз показателей", "Forecasts"]] },
      { name: ["HR", "HR", "HR"],
        items: [["Xodimlar samaradorligi", "Эффективность сотрудников", "Staff performance"], ["Maosh va foyda ulushi", "Зарплата и доля от прибыли", "Salary and profit share"], ["Har xodimga alohida huquqlar", "Права для каждого сотрудника", "Access rights for each person"], ["Vazifalar va jamoa chati", "Задачи и чат команды", "Tasks and team chat"]],
        charts: [
          { kind: "rows", title: ["Reja bajarilishi", "Выполнение плана", "Plan completion"], unit: PCT, max: 100, rows: [[["Savdo", "Продажи", "Sales"], 92], [["Ombor", "Склад", "Stock"], 87], [["Sex", "Цех", "Workshop"], 81], [["Yetkazish", "Доставка", "Delivery"], 76]] },
          { kind: "parts", title: ["Vazifalar", "Задачи", "Tasks"], rows: [[["Bajarildi", "Готово", "Done"], 148], [["Jarayonda", "В работе", "In progress"], 37], [["Kechikdi", "Просрочено", "Overdue"], 9]] }] },
    ] },
  taskflow: {
    title: ["Task Flow ichida nima bor", "Что внутри Task Flow", "What’s inside Task Flow"],
    tabs: [
      { shot: "tf-analytics", name: ["Analitika", "Аналитика", "Analytics"],
        items: [["Foyda va zarar, 12 oy", "Прибыль и убытки, 12 месяцев", "Profit and loss, 12 months"], ["Savdo kanallari", "Каналы продаж", "Sales channels"], ["Top mijozlar va tovarlar", "Топ клиентов и товаров", "Top customers and products"], ["Qarz muddati", "Сроки долга", "Debt ageing"]] },
      { shot: "tf-crm", name: ["CRM va sotuv", "CRM и продажи", "CRM and sales"],
        items: [["Mijoz kartasi va xaridlar tarixi", "Карточка клиента и история покупок", "Customer card and purchase history"], ["Bitimlar voronkasi", "Воронка сделок", "Deal pipeline"], ["Qayta aloqa rejasi", "План повторных контактов", "Follow-up plan"], ["Mijoz qarzi", "Долг клиента", "Customer debt"]] },
      { shot: "tf-pos", name: ["Kassa", "Касса", "Till"],
        items: [["Shtrix-kod skaneri va kamera", "Сканер штрих-кодов и камера", "Barcode scanner and camera"], ["Smenani ochish va yopish", "Открытие и закрытие смены", "Open and close shifts"], ["Chegirma va qaytarish", "Скидки и возвраты", "Discounts and returns"], ["Kechiktirilgan cheklar", "Отложенные чеки", "Parked receipts"]] },
      { shot: "tf-inventory", name: ["Ombor va ta’minot", "Склад и закупки", "Stock and supply"],
        items: [["Bir necha ombor va ko‘chirish", "Несколько складов и перемещения", "Several warehouses and transfers"], ["Inventarizatsiya", "Инвентаризация", "Stocktaking"], ["Kam qolgan tovar ogohlantirishi", "Предупреждение о низком остатке", "Low-stock warnings"], ["Bir bosishda xarid buyurtmasi", "Заказ поставщику в один клик", "One-click purchase order"]] },
      { shot: "tf-production", name: ["Ishlab chiqarish", "Производство", "Production"],
        items: [["Buyurtma va muddatlar", "Заказы и сроки", "Orders and deadlines"], ["Retsept va material sarfi", "Рецептура и расход материалов", "Recipes and material use"], ["Sexlar yuklamasi", "Загрузка цехов", "Workshop load"], ["Brak darajasi", "Уровень брака", "Defect rate"]] },
      { name: ["HR va davomat", "HR и посещаемость", "HR and attendance"],
        items: [["Selfi va GPS bilan belgilash", "Отметка по селфи и GPS", "Check-in with selfie and GPS"], ["QR-kiosk", "QR-киоск", "QR kiosk"], ["Shubhali belgilashlar nazorati", "Контроль подозрительных отметок", "Suspicious check-in alerts"], ["Ta’tillar va tabel", "Отпуска и табель", "Leave and timesheets"]],
        charts: [
          { kind: "cols", title: ["Ishga kelganlar, 14 kun", "Пришли на работу, 14 дней", "Attendance, 14 days"], x: D14, data: [46, 47, 45, 48, 44, 47, 48, 46, 43, 47, 48, 47, 45, 48] },
          { kind: "parts", title: ["Bugungi holat", "Сегодня", "Today"], rows: [[["O‘z vaqtida", "Вовремя", "On time"], 41], [["Kechikdi", "Опоздали", "Late"], 4], [["Ta’tilda", "В отпуске", "On leave"], 3]] }] },
    ] },
};

export const PRODUCT: Record<ProductId, string> = { joyspace: "JoySpace", kovex: "KoveX Go", cora: "Cora", taskflow: "Task Flow", myestro: "MyEstro" };
export const pick = (l: Lang) => (t: T) => t[l === "uz" ? 0 : l === "ru" ? 1 : 2];
