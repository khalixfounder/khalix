// Ofis geometriyasi: xonalar va o'rinlar. Ism, lavozim va holat bazadan keladi
// Metrda: markazi (x, z), eni va bo'yi
export const ZONES = [
  { id: "ops", name: "Operatsiyalar", x: -22.5, z: -14.25, w: 11, d: 9.5, floor: "#5a6a94" },
  { id: "fin", name: "Moliya", x: -11.5, z: -14.25, w: 10.4, d: 9.5, floor: "#3e5688" },
  { id: "ceo", name: "Bosh kabinet", x: 1, z: -14.25, w: 14.4, d: 9.5, floor: "#c8452f" },
  { id: "sales", name: "Tijorat va sotuv", x: 14, z: -14.25, w: 11.4, d: 9.5, floor: "#4a62a0" },
  { id: "hr", name: "HR bo'limi", x: 23.9, z: -14.25, w: 8.2, d: 9.5, floor: "#7d93bd" },
  { id: "mkt", name: "Marketing", x: -22.5, z: -2, w: 11, d: 10.4, floor: "#5671b0" },
  { id: "tech", name: "Texnologiya", x: -9.9, z: -2, w: 10.2, d: 10.4, floor: "#33467c" },
  { id: "board", name: "Majlislar zali", x: 1.9, z: -2, w: 13.2, d: 10.4, floor: "#7c93b5" },
  { id: "pm", name: "Loyihalar xonasi", x: 14.9, z: -2, w: 8.7, d: 10.4, floor: "#8a97b5" },
  { id: "bi", name: "Tahlil markazi", x: 23.65, z: -2, w: 8.7, d: 10.4, floor: "#3f4f85" },
  { id: "cafe", name: "Kofe-breyk", x: -21.4, z: 12.25, w: 13.2, d: 13.5, floor: "#d9b189" },
  { id: "food", name: "Oshxona va ovqatlanish", x: -6.6, z: 12.25, w: 16.2, d: 13.5, floor: "#ece6da" },
  { id: "lounge", name: "Dam olish zonasi", x: 7.1, z: 12.25, w: 11.2, d: 13.5, floor: "#cda27a" },
  { id: "game", name: "PlayStation xonasi", x: 20.4, z: 12.25, w: 15.2, d: 13.5, floor: "#343a52" },
];

export const AGENTS = [
  { id: "main", code: "Main", zone: "ceo", pos: [3.4, -14.1], stand: true },
  { id: "coo", code: "COO", zone: "ops", pos: [-22.5, -15.2] },
  { id: "cco", code: "CCO", zone: "sales", pos: [11.7, -15.2] },
  { id: "rop", code: "ROP", zone: "sales", pos: [16.5, -15.2] },
  { id: "cmo", code: "CMO", zone: "mkt", pos: [-22.5, -3.6] },
  { id: "cfo", code: "CFO", zone: "fin", pos: [-11.5, -15.2] },
  { id: "cto", code: "CTO", zone: "tech", pos: [-10, -3.6] },
  { id: "chro", code: "CHRO", zone: "hr", pos: [24.2, -15.2] },
];
export const HUMAN = { id: "svo", code: "CVO", zone: "ceo", pos: [1, -15.6] };
// Majlislar zali: CEO o'rinlari, direktorlar o'rinlari, stol boshlari
export const SEATS = [[-0.2, -3.1], [1, -3.1], [2.2, -3.1], [3.4, -3.1]];
export const HALL = [[-1, -0.7], [0.3, -0.7], [1.6, -0.7], [2.9, -0.7], [4.2, -0.7], [-1.4, -3.1], [4.6, -3.1]];

// Yangi xodimlar bo'limdagi bo'sh stollarga o'tiradi: [stol x, z] (plan.js dagi desks bilan bir xil)
const D = (x, z, n) => Array.from({ length: n }, (_, i) => [x + i * 1.75 + 0.05, z - 0.76]);
export const FREE = { ops: D(-26.2, -11.7, 2), sales: [...D(10.2, -11.9, 1), ...D(17.4, -11.9, 1)], mkt: D(-26.6, -0.1, 2), tech: D(-14.1, 0.2, 3), bi: D(21.6, -1.6, 3) };

export const nameZones = names => { for (const z of ZONES) z.name = names[z.id] || z.name; };
