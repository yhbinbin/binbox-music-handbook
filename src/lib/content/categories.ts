export const categories = [
  { id: "theory", title: "Music Theory", zh: "音乐理论" },
  { id: "synthesis", title: "Synthesis", zh: "合成原理" },
  { id: "instruments", title: "Instruments", zh: "经典电子乐器" },
  { id: "sound-design", title: "Sound Design", zh: "声音设计" },
  { id: "rhythm", title: "Rhythm & Sampling", zh: "节奏与采样" },
  { id: "arrangement", title: "Arrangement", zh: "编曲" },
  { id: "mixing", title: "Mixing & Effects", zh: "混音与效果" },
  { id: "genres", title: "Genres", zh: "音乐流派研究" },
  { id: "production-studies", title: "Production Studies", zh: "经典制作考证" },
  { id: "workflow", title: "Workflow", zh: "音乐制作工作流" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
