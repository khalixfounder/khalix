// Har bir sahna alohida yuklanadi
export const SCENES = {
  joyspace: () => import("./joyspace").then(m => m.default),
  kovex: () => import("./kovex").then(m => m.default),
  cora: () => import("./cora").then(m => m.default),
  process: () => import("./process").then(m => m.default),
  taskflow: () => import("./emblem").then(m => m.taskflow),
  myestro: () => import("./emblem").then(m => m.myestro),
};
