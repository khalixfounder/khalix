import type { Content } from "./uz";
const en: Content = {
  meta: { title: "KHALIX Solutions: ERP, CRM, mobile apps and AI systems", description: "KHALIX Solutions builds ERP, CRM, point of sale, mobile apps, Telegram bots and AI systems for business: JoySpace, KoveX Go, Cora, Task Flow, MyEstro." },
  nav: { products: "Products", office: "3D office", process: "How we work", contact: "Contact", menu: "Menu", close: "Close", skip: "Skip to main content", lang: "Language" },
  hero: { title: "We build software for business.", lead: "KHALIX Solutions: ERP, CRM, point of sale, mobile apps, Telegram bots, AI systems and websites.", talk: "Discuss a project", enter: "Enter the 3D office" },
  office: {
    loading: "Loading the 3D office", unavailable: "The 3D office can’t open on this device. Try it on a computer.",
    touch: "Tap the floor to walk. Swipe to look around.",
    exit: "Leave the office", room: "Choose a room", help: "Walk with W A S D or the arrow keys. Click and drag to look around.",
    rooms: { ops: "Operations", fin: "Finance", ceo: "Head office", sales: "Sales", hr: "HR", mkt: "Marketing", tech: "Technology", board: "Boardroom", pm: "Projects", bi: "Analytics", cafe: "Coffee bar", food: "Kitchen", lounge: "Lounge", game: "Game room" },
  },
  guide: { play: "Auto-scroll", stop: "Stop", next: "Next" },
  what: { note: "Screens and charts show sample data." },
  joyspace: { title: "One subscription for coworking spaces.", lead: "Find, book and enter with one app.", beats: [
    { title: "One plan. Many places.", text: "Subscribe for 1, 3, 6 or 12 months and pick the place you need." },
    { title: "See what’s free on the map.", text: "Availability updates in real time. Pick the nearest spot and book it." },
    { title: "Walk in with a QR code.", text: "Book your spot and show the code when you arrive." }],
    end: { title: "Three apps, one for each side.", text: "Customers find a place, partners manage bookings, admins see everything." }, alt: "The JoySpace app on a phone" },
  kovex: { title: "An app for international freight.", lead: "For shippers, drivers, carriers and forwarders.", beats: [
    { title: "All four sides in one place.", text: "Cargo owners, drivers, carriers and forwarders." },
    { title: "Help on the road.", text: "The driver presses SOS and shares their location." },
    { title: "Find a load. Request it.", text: "Route, weight and price in a single list." }], alt: "A KoveX Go truck on an evening highway" },
  cora: { title: "A system that automates trade and production.", lead: "For retail, wholesale, online and instalment sales, distribution and manufacturing.", end: { title: "What does Cora manage?" }, modules: ["Sales", "CRM", "Stock", "Supply", "Production", "Logistics", "Finance", "HR", "Analytics", "Labelling"], alt: "The Cora system on a laptop screen" },
  taskflow: { title: "The whole company in one program.", lead: "Sales, tills, stock, production, logistics, finance and HR.", beats: [
    { title: "Sales and CRM", text: "Revenue, targets, customers and deals." },
    { title: "Till", text: "Scanning, payment, receipts and shifts." },
    { title: "Stock", text: "Quantities, cost and movements." },
    { title: "Production", text: "Orders, recipes, workshops and deadlines." }], alt: "Task Flow on a laptop screen" },
  myestro: { title: "A language centre, online and offline.", modes: [
    { title: "Online", text: "An AI teacher, video lessons and tests." },
    { title: "Offline", text: "At the centre, with a teacher and a group." },
    { title: "Mock exams", text: "Four skills, levels A1 to C2." }],
    mock: { title: "Mini mock: test yourself", listen: "Listen", pick: "Choose an answer", right: "Correct.", wrong: "Not quite.", next: "Next question", see: "See the result", again: "Start again", done: "Result", result: ["Start with basic grammar.", "You have the basics. Work on complex sentences next.", "All correct. You’re ready for a full mock exam."], note: "A full mock shows your exact level." } },
  process: { alt: "Scattered pieces come together into one finished system", title: "How a project runs.", steps: [
    { title: "Talk", text: "We discuss how your business runs and what gets in the way." },
    { title: "Plan", text: "Screens, schedule and price are agreed in writing." },
    { title: "Build", text: "You see and test finished parts as we go." },
    { title: "Hand over", text: "We train your team and stay close to the system." }] },
  founder: { name: "Abduraxmon Khalilov", role: "Founder of KHALIX Solutions", alt: "Abduraxmon Khalilov at a laptop" },
  contact: { title: "What software do you need?", lead: "For yourself or your company, we build any software solution from scratch and launch it.", who: [["For myself", "For myself I need:"], ["For my company", "For my company I need:"]], whom: "Who it’s for", any: "a software solution", c: "I need:", options: ["ERP", "CRM", "Point of sale", "Mobile app", "Telegram bot", "AI system", "Website", "Something else"], send: "Send in Telegram", hello: "Hello.", call: "Phone" },
  notFound: { title: "This page doesn’t exist.", back: "Back to the home page" },
};
export default en;
