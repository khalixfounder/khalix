import type { Content } from "./uz";
const en: Content = {
  meta: { title: "KHALIX Solutions: ERP, apps and AI systems", description: "KHALIX builds ERP, mobile apps and AI systems for business: JoySpace, KoveX Go, Cora, Task Flow, MyEstro." },
  nav: { products: "Products", office: "3D office", process: "How we work", contact: "Contact", menu: "Menu", close: "Close", skip: "Skip to main content", lang: "Language" },
  hero: { title: "Let your business run itself.", lead: "KHALIX builds your ERP, apps and AI systems.", talk: "Discuss a project", enter: "Enter the 3D office" },
  office: {
    beats: [
      { title: "This is our office.", text: "Eight AI directors work here. Each has a department and a job to do." },
      { title: "One request is enough.", text: "The directors split the work, do it and come back with a report." },
      { title: "A person has the last word.", text: "No payment, contract or post goes out without the owner’s approval." },
    ],
    say: ["The new version passed testing", "The report is ready", "May I send the contract?"],
    loading: "Loading the 3D office", unavailable: "The 3D office can’t open on this device. Try it on a computer.",
    touch: "Tap the floor to walk. Swipe to look around.",
    exit: "Leave the office", room: "Choose a room", help: "Walk with W A S D or the arrow keys. Click and drag to look around.",
    rooms: { ops: "Operations", fin: "Finance", ceo: "Head office", sales: "Sales", hr: "HR", mkt: "Marketing", tech: "Technology", board: "Boardroom", pm: "Projects", bi: "Analytics", cafe: "Coffee bar", food: "Kitchen", lounge: "Lounge", game: "Game room" },
  },
  joyspace: { title: "One app for places to work.", lead: "Coworking spaces, offices, libraries, teahouses and gyms.", beats: [
    { title: "One plan. Many places.", text: "A 1, 3, 6 or 12-month plan takes up to 50% off at partner locations." },
    { title: "See what’s free on the map.", text: "Availability updates in real time. Pick the nearest spot and book it." },
    { title: "The discount applies itself.", text: "Pay, then walk in with a QR code." }],
    end: { title: "Three apps, one for each side.", text: "Customers find a place, partners manage bookings, admins see everything." }, alt: "The JoySpace app on a phone" },
  kovex: { title: "The load and the road in one app.", lead: "For international freight.", beats: [
    { title: "All four sides in one place.", text: "Cargo owners, drivers, carriers and forwarders. In five languages." },
    { title: "Help on the road.", text: "The driver presses SOS and shares their location." },
    { title: "Find a load. Request it.", text: "Route, weight and price in a single list." }], alt: "A KoveX Go truck on an evening highway" },
  cora: { title: "Your whole business on one screen.", lead: "ERP, point of sale and CRM in one system.", end: { title: "Where would you start?", text: "Turn on what you need now. Add the rest later." }, modules: ["ERP", "Point of sale", "CRM", "Warehouse", "Manufacturing", "Distribution", "Logistics", "HR"], note: "Cora is a BITO partner in Tajikistan. The screen shows sample data.", alt: "The Cora system on a laptop screen" },
  pair: {
    taskflow: { name: "Task Flow", title: "Who, what, by when.", text: "Every task has an owner and a deadline. CRM, finance and point of sale are here too." },
    myestro: { name: "MyEstro", title: "English, with an AI teacher.", text: "A Telegram bot, tests and exams. Multilevel, our CEFR prep, is now part of it." } },
  process: { alt: "Scattered pieces come together into one finished system", title: "From an idea to a working system.", steps: [
    { title: "Talk", text: "We discuss how your business runs and what gets in the way." },
    { title: "Plan", text: "Screens, schedule and price are agreed in writing." },
    { title: "Build", text: "You see and test finished parts as we go." },
    { title: "Hand over", text: "We train your team and stay close to the system." }] },
  founder: { name: "Abduraxmon Khalilov", role: "Founder of KHALIX", text: "Talk to the founder directly.", alt: "Abduraxmon Khalilov at a laptop" },
  contact: {
    title: "Send us one sentence.", lead: "Fill in the blanks. It opens in Telegram as a finished message, and you press send.",
    a: "My name is", b: "My business is", c: "I need", d: "", name: "name", business: "a shop, for example", pick: "What you need", options: ["an ERP", "a mobile app", "an AI system", "a website"], more: "More details", moreHint: "More details (optional)",
    send: "Open in Telegram", errName: "Enter your name.", errNeed: "Choose at least one, or add details.", hello: "Hello.", call: "Phone",
  },
  footer: { rights: "All rights reserved." },
  notFound: { title: "This page doesn’t exist.", back: "Back to the home page" },
};
export default en;
