import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Stamp } from "@/types";

interface StampState {
  stamps: Stamp[];
  addStamp: (stamp: Omit<Stamp, "id" | "createdAt">) => void;
  deleteStamp: (id: string) => void;
  updateStamp: (id: string, data: Partial<Stamp>) => void;
  clearAll: () => void;
}

const MOCK_STAMPS: Stamp[] = [
  {
    id: "mock1",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20chinese%20stamp%20with%20panda%20bamboo%20design%20warm%20sepia%20tone&image_size=square",
    country: "中国",
    year: 1985,
    denomination: "8 分",
    themes: ["野生动物", "特种邮票"],
    purchasePrice: 120,
    series: "T106 熊猫",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "mock2",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20french%20stamp%20eiffel%20tower%20paris%20retro%20postal&image_size=square",
    country: "法国",
    year: 1939,
    denomination: "1.50 F",
    themes: ["建筑古迹", "纪念邮票"],
    purchasePrice: 380,
    series: "巴黎风光",
    createdAt: "2024-02-10T14:30:00Z",
  },
  {
    id: "mock3",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20usa%20stamp%20statue%20of%20liberty%20classic%20postage&image_size=square",
    country: "美国",
    year: 1954,
    denomination: "3¢",
    themes: ["建筑古迹", "人物肖像"],
    purchasePrice: 95,
    createdAt: "2024-03-05T09:15:00Z",
  },
  {
    id: "mock4",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20japanese%20stamp%20cherry%20blossom%20sakura%20traditional&image_size=square",
    country: "日本",
    year: 1972,
    denomination: "20 円",
    themes: ["自然风光", "花鸟鱼虫", "纪念邮票"],
    purchasePrice: 68,
    series: "樱花系列",
    createdAt: "2024-03-20T16:45:00Z",
  },
  {
    id: "mock5",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20british%20stamp%20queen%20elizabeth%20royal%20portrait&image_size=square",
    country: "英国",
    year: 1953,
    denomination: "2½d",
    themes: ["人物肖像", "纪念邮票"],
    purchasePrice: 210,
    series: "伊丽莎白二世加冕",
    createdAt: "2024-04-02T11:20:00Z",
  },
  {
    id: "mock6",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20german%20stamp%20castle%20neuschwanstein%20historic&image_size=square",
    country: "德国",
    year: 1990,
    denomination: "100 Pf",
    themes: ["建筑古迹", "自然风光"],
    purchasePrice: 45,
    createdAt: "2024-04-18T08:30:00Z",
  },
  {
    id: "mock7",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20chinese%20stamp%20peking%20opera%20mask%20cultural%20art&image_size=square",
    country: "中国",
    year: 1964,
    denomination: "8 分",
    themes: ["文化艺术", "民俗节日", "特种邮票"],
    purchasePrice: 1580,
    series: "京剧脸谱",
    createdAt: "2024-05-01T13:00:00Z",
  },
  {
    id: "mock8",
    imageData:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20swiss%20stamp%20alps%20mountain%20landscape%20nature&image_size=square",
    country: "瑞士",
    year: 1948,
    denomination: "20 Rp",
    themes: ["自然风光", "体育运动"],
    purchasePrice: 320,
    createdAt: "2024-05-22T17:10:00Z",
  },
];

export const useStampStore = create<StampState>()(
  persist(
    (set) => ({
      stamps: MOCK_STAMPS,
      addStamp: (stampData) =>
        set((state) => ({
          stamps: [
            {
              ...stampData,
              id:
                Date.now().toString(36) +
                Math.random().toString(36).slice(2, 9),
              createdAt: new Date().toISOString(),
            },
            ...state.stamps,
          ],
        })),
      deleteStamp: (id) =>
        set((state) => ({
          stamps: state.stamps.filter((s) => s.id !== id),
        })),
      updateStamp: (id, data) =>
        set((state) => ({
          stamps: state.stamps.map((s) =>
            s.id === id ? { ...s, ...data } : s,
          ),
        })),
      clearAll: () => set({ stamps: [] }),
    }),
    {
      name: "stamp-album-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
