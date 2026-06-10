export interface Villager {
  id: string;
  name: string;
  personality: string;
  description: string;
  schedule: {
    Spring?: string;
    Summer?: string;
    Fall?: string;
    Winter?: string;
    general?: string;
  };
  likes: string[];
  dislikes: string[];
  emoji: string;
  color: string;
  giftReactions?: {
    loved: string;
    liked: string;
    hated: string;
  };
}

export interface Quest {
  title: string;
  requester: string;
  description: string;
  reward: string;
  objectives: string[];
}

export interface PygameScript {
  filename: string;
  description: string;
  code: string;
}

export interface Crop {
  name: string;
  seedCost: number;
  sellValue: number;
  growthDays: number;
  stages: number; // number of visual stages
  season: "Spring" | "Summer" | "Fall" | "All";
  color: string;
  icon: string;
}
