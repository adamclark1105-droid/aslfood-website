export type BranchId = "chorsu" | "yakkasaroy" | "andijon";

export type Branch = {
  id: BranchId;
  name: string;
  address: string;
  workingHours: string;
  phone: string;
  mapUrl?: string;
  isConnectedToOneC: boolean;
};

export const BRANCHES: readonly Branch[] = [
  {
    id: "chorsu",
    name: "Asl Food (Chorsu)",
    address: "Chaqichmon 2, Olmazor district, Tashkent",
    workingHours: "24/7",
    phone: "+998 (90) 000-22-54",
    // TODO: Replace with the real Yandex Maps link.
    mapUrl: "https://yandex.uz/maps/",
    isConnectedToOneC: true,
  },
  {
    id: "yakkasaroy",
    name: "Asl Food (Yakkasaroy)",
    address: "Cho'pon Ota 43, Chilonzor district, Tashkent",
    workingHours: "08:00 – 22:00",
    phone: "+998 (90) 000-22-85",
    // TODO: Replace with the real Yandex Maps link.
    mapUrl: "https://yandex.uz/maps/",
    isConnectedToOneC: true,
  },
  {
    id: "andijon",
    name: "Asl Food (Andijon)",
    address: "Yangi bozor, Andijan",
    workingHours: "07:00 – 20:00",
    phone: "+998 (90) 543-66-99",
    mapUrl: undefined,
    isConnectedToOneC: false,
  },
] as const;

export const DEFAULT_BRANCH_ID: BranchId = "chorsu";

export function isBranchId(value: string | undefined | null): value is BranchId {
  return value === "chorsu" || value === "yakkasaroy" || value === "andijon";
}

