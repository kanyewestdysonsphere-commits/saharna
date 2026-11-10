/** Facts about the monastery. Each one lives here and nowhere else. */
export const site = {
  url: "https://manastirea-saharna.md",
  phones: {
    secretariat: "+373 254 78737",
    monastery: "+373 254 78600",
    guesthouse: "+373 69 929 280",
  },
  emails: {
    info: "info@manastirea-saharna.md",
    secretariat: "secretariat@manastirea-saharna.md",
  },
  address: {
    ro: "s. Saharna, MD-5431, r-nul Rezina, Republica Moldova",
    en: "Saharna village, MD-5431, Rezina district, Republic of Moldova",
    ru: "с. Сахарна, MD-5431, Резинский район, Республика Молдова",
  },
  /** Latitude, longitude of the monastery. */
  coordinates: "47.694979,28.965466",
  bank: {
    beneficiary: "Mănăstirea „Sfânta Treime” Saharna",
    name: "BC Moldindconbank S.A.",
    fiscalCode: "193641",
    swift: "MOLDMD2X335",
    iban: "MD53ML000000002251835265",
    address: {
      ro: "or. Rezina, str. 27 august 48A, MD 5400",
      en: "Rezina, 27 August Street 48A, MD 5400",
      ru: "г. Резина, ул. 27 августа 48A, MD 5400",
    },
    paypal: "paypal.me/iuvenalie",
  },
} as const;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.coordinates)}`;

/** `+373 254 78737` → `tel:+37325478737` */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
