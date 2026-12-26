export type LocalizedText = { pl: string; en: string };
export type LocalizedList = { pl: string[]; en: string[] };

export type ProductSpec = {
  label: LocalizedText;
  value: LocalizedText;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  puffs: number;
  /** Price in PLN grosze (1 PLN = 100). */
  priceMinor: number;
  images: string[];
  badge?: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedList;
  flavors: string[];
  specs: ProductSpec[];
  sort: number;
};

export const products: Product[] = [
  {
    slug: "merry-mi-blade-30000",
    name: "Merry Mi Blade 30000",
    brand: "Merry Mi",
    puffs: 30000,
    priceMinor: 8000,
    images: [
      "/images/products/merry-mi-blade-30000-1.webp",
      "/images/products/merry-mi-blade-30000-2.webp",
      "/images/products/merry-mi-blade-30000-3.webp",
      "/images/products/merry-mi-blade-30000-4.webp",
    ],
    badge: { pl: "Najlepsza cena", en: "Best value" },
    tagline: {
      pl: "30 000 zaciągnięć • regulacja mocy • Dual Mesh",
      en: "30,000 puffs • adjustable power • Dual Mesh",
    },
    summary: {
      pl: "Merry Mi Blade 30000 to wydajny jednorazowy e-papieros z 26 ml liquidu, baterią 920 mAh i regulacją mocy 10–26 W. Dostępny od razu, z płatnością przy odbiorze.",
      en: "Merry Mi Blade 30000 is a high-capacity disposable vape with 26 ml of e-liquid, a 920 mAh battery and 10–26 W adjustable power. In stock now with cash on delivery.",
    },
    description: {
      pl: [
        "Merry Mi Blade 30000 zapewnia do 30 000 zaciągnięć i jest wyposażony w podwójną siatkę grzewczą Dual Mesh oraz technologię V-Pro, które dbają o intensywny smak przez cały czas użytkowania.",
        "Steruj intensywnością za pomocą 9 poziomów mocy od 10 W do 26 W oraz regulowanego przepływu powietrza. Tryby MTL, RDL i DTL pozwalają dopasować urządzenie do własnych preferencji.",
        "Wbudowany wyświetlacz LED pokazuje poziom baterii, ilość liquidu i aktualną moc. Bateria 920 mAh ładowana jest przez port USB-C.",
      ],
      en: [
        "Merry Mi Blade 30000 delivers up to 30,000 puffs and is equipped with a dual mesh coil and V-Pro technology for rich, consistent flavour from start to finish.",
        "Choose between 9 power levels from 10 W to 26 W and adjust the airflow to your preference. MTL, RDL and DTL draw styles are all supported.",
        "The built-in LED display shows battery level, e-liquid level and current wattage. The 920 mAh battery recharges through a USB-C port.",
      ],
    },
    flavors: [
      "Prime Strawberry",
      "Crazy Blueberry",
      "Lush Ice",
      "Mixed Berries",
      "Red Energy Ice",
      "Dragon Fruit Ice",
      "Sunset Lime",
      "Desert Candy",
      "Honey Peach",
      "Green Apple",
      "Frozen Grape",
      "Summer Blaze",
      "Mr. Blue",
      "Strawmelon Ice",
    ],
    specs: [
      {
        label: { pl: "Liczba zaciągnięć", en: "Puff count" },
        value: { pl: "do 30 000", en: "up to 30,000" },
      },
      {
        label: { pl: "Pojemność liquidu", en: "E-liquid capacity" },
        value: { pl: "26 ml", en: "26 ml" },
      },
      {
        label: { pl: "Nikotyna", en: "Nicotine" },
        value: { pl: "5% (50 mg/ml)", en: "5% (50 mg/ml)" },
      },
      {
        label: { pl: "Bateria", en: "Battery" },
        value: { pl: "920 mAh, USB-C", en: "920 mAh, USB-C" },
      },
      {
        label: { pl: "Coil", en: "Coil" },
        value: { pl: "Dual Mesh (V-Pro)", en: "Dual Mesh (V-Pro)" },
      },
      {
        label: { pl: "Regulacja mocy", en: "Power levels" },
        value: { pl: "9 poziomów, 10–26 W", en: "9 levels, 10–26 W" },
      },
      {
        label: { pl: "Przepływ powietrza", en: "Airflow" },
        value: { pl: "MTL / RDL / DTL", en: "MTL / RDL / DTL" },
      },
      {
        label: { pl: "Wyświetlacz", en: "Display" },
        value: { pl: "LED", en: "LED" },
      },
    ],
    sort: 1,
  },
  {
    slug: "hifancy-dream-45000",
    name: "HIFANCY DREAM 45000",
    brand: "HIFANCY",
    puffs: 45000,
    priceMinor: 8500,
    images: [
      "/images/products/hifancy-dream-45000-1.webp",
      "/images/products/hifancy-dream-45000-2.webp",
      "/images/products/hifancy-dream-45000-3.webp",
      "/images/products/hifancy-dream-45000-4.webp",
    ],
    badge: { pl: "Bestseller", en: "Bestseller" },
    tagline: {
      pl: "45 000 zaciągnięć • Dual Mesh • regulowany airflow",
      en: "45,000 puffs • Dual Mesh • adjustable airflow",
    },
    summary: {
      pl: "HIFANCY DREAM 45000 z podwójną siatką grzewczą, regulacją przepływu powietrza i baterią 650 mAh. Smak i para na najwyższym poziomie — z dostawą pod drzwi.",
      en: "HIFANCY DREAM 45000 with a dual mesh coil, adjustable airflow and a 650 mAh battery. Rich flavour and dense vapour, delivered to your door.",
    },
    description: {
      pl: [
        "HIFANCY DREAM 45000 to jednorazowy e-papieros o imponującej wydajności do 45 000 zaciągnięć. Bateria 650 mAh z szybkim ładowaniem USB-C wystarcza na długie użytkowanie.",
        "Technologia Dual Mesh z dwiema strefami grzewczymi zapewnia bogatszy smak i gęstszą parę. Regulacja przepływu powietrza pozwala wybrać mocniejszy ciąg lub więcej pary.",
        "W ofercie znajdziesz starannie dobrane smaki — od orzeźwiającego arbuza i mięty po słodkie kompozycje owocowe.",
      ],
      en: [
        "HIFANCY DREAM 45000 is a disposable vape with an impressive capacity of up to 45,000 puffs. Its 650 mAh battery with fast USB-C charging is built for long sessions.",
        "Dual Mesh technology with two heating zones delivers richer flavour and denser clouds. Adjustable airflow lets you choose a tighter draw or bigger vapour.",
        "Choose from a curated range of flavours, from refreshing watermelon and mint to sweet fruit blends.",
      ],
    },
    flavors: [
      "Watermelon Ice",
      "Lemon Lime",
      "Cola Ice",
      "Peach Mango Watermelon",
      "Strawberry Banana",
      "Juicy Peach Ice",
      "Summer Dream",
      "Love 66",
      "Blue Razz Ice",
      "Strawberry Ice",
    ],
    specs: [
      {
        label: { pl: "Liczba zaciągnięć", en: "Puff count" },
        value: { pl: "do 45 000", en: "up to 45,000" },
      },
      {
        label: { pl: "Bateria", en: "Battery" },
        value: { pl: "650 mAh, USB-C", en: "650 mAh, USB-C" },
      },
      {
        label: { pl: "Coil", en: "Coil" },
        value: { pl: "Dual Mesh", en: "Dual Mesh" },
      },
      {
        label: { pl: "Przepływ powietrza", en: "Airflow" },
        value: { pl: "Regulowany", en: "Adjustable" },
      },
      {
        label: { pl: "Nikotyna", en: "Nicotine" },
        value: { pl: "Sole nikotynowe (2% / 3% / 5%)", en: "Nicotine salt (2% / 3% / 5%)" },
      },
    ],
    sort: 2,
  },
  {
    slug: "hifancy-space-50000",
    name: "HIFANCY SPACE 50000",
    brand: "HIFANCY",
    puffs: 50000,
    priceMinor: 9000,
    images: [
      "/images/products/hifancy-space-50000-1.webp",
      "/images/products/hifancy-space-50000-2.webp",
      "/images/products/hifancy-space-50000-3.webp",
      "/images/products/hifancy-space-50000-4.webp",
    ],
    badge: { pl: "Duża pojemność", en: "High capacity" },
    tagline: {
      pl: "50 000 zaciągnięć • Mesh Coil 1.0Ω • bateria 650 mAh",
      en: "50,000 puffs • 1.0Ω Mesh Coil • 650 mAh battery",
    },
    summary: {
      pl: "HIFANCY SPACE 50000 to kosmiczna wydajność 50 000 zaciągnięć, mesh coil 1.0 Ω i bateria 650 mAh z ładowaniem Type-C. Idealny wybór na długie tygodnie.",
      en: "HIFANCY SPACE 50000 brings 50,000 puffs, a 1.0 Ω mesh coil and a 650 mAh battery with Type-C charging. A great choice for weeks of use.",
    },
    description: {
      pl: [
        "HIFANCY SPACE 50000 zabiera Cię w kosmiczną podróż smaku i wydajności. Do 50 000 zaciągnięć, zaawansowany mesh coil i wydajna bateria 650 mAh z ładowaniem Type-C.",
        "Siatka grzewcza 1.0 Ω zapewnia gładką parę i bogaty smak przy każdym zaciągnięciu. Ergonomiczna, poręczna obudowa wygodnie leży w dłoni.",
        "Wybierz jeden z dziesięciu intensywnych smaków i ciesz się długotrwałym użytkowaniem bez konieczności częstej wymiany urządzenia.",
      ],
      en: [
        "HIFANCY SPACE 50000 takes you on a cosmic journey of flavour and performance. Up to 50,000 puffs, advanced mesh coil technology and a powerful 650 mAh battery with Type-C charging.",
        "The 1.0 Ω mesh coil delivers smooth vapour and rich flavour with every draw. The ergonomic, compact body sits comfortably in your hand.",
        "Pick one of ten bold flavours and enjoy long-lasting performance without constantly swapping devices.",
      ],
    },
    flavors: [
      "Mixed Berry",
      "Grape Burst",
      "Love 66",
      "Strawberry Kiwi",
      "Blueberry Ice",
      "Peach Mango Pineapple",
      "Raspberry Watermelon",
      "Kiwi Passion Fruit Guava",
      "Lady Killa",
      "Sex On The Beach",
    ],
    specs: [
      {
        label: { pl: "Liczba zaciągnięć", en: "Puff count" },
        value: { pl: "do 50 000", en: "up to 50,000" },
      },
      {
        label: { pl: "Bateria", en: "Battery" },
        value: { pl: "650 mAh, Type-C", en: "650 mAh, Type-C" },
      },
      {
        label: { pl: "Coil", en: "Coil" },
        value: { pl: "Mesh Coil 1.0Ω", en: "Mesh Coil 1.0Ω" },
      },
      {
        label: { pl: "Ładowanie", en: "Charging" },
        value: { pl: "USB Type-C", en: "USB Type-C" },
      },
      {
        label: { pl: "Design", en: "Design" },
        value: { pl: "Ergonomiczny, kompaktowy", en: "Ergonomic, compact" },
      },
    ],
    sort: 3,
  },
  {
    slug: "hifancy-super-70000",
    name: "HIFANCY SUPER 70000",
    brand: "HIFANCY",
    puffs: 70000,
    priceMinor: 10900,
    images: [
      "/images/products/hifancy-super-70000-1.webp",
      "/images/products/hifancy-super-70000-2.webp",
      "/images/products/hifancy-super-70000-3.webp",
      "/images/products/hifancy-super-70000-4.webp",
    ],
    badge: { pl: "Największa wydajność", en: "Maximum capacity" },
    tagline: {
      pl: "70 000 zaciągnięć • inteligentny wyświetlacz • regulowany airflow",
      en: "70,000 puffs • smart display • adjustable airflow",
    },
    summary: {
      pl: "HIFANCY SUPER 70000 to nasz najwydajniejszy model — do 70 000 zaciągnięć, bateria 650 mAh, mesh coil 1.0 Ω, regulacja airflow i inteligentny wyświetlacz.",
      en: "HIFANCY SUPER 70000 is our highest-capacity model — up to 70,000 puffs, a 650 mAh battery, 1.0 Ω mesh coil, adjustable airflow and a smart display.",
    },
    description: {
      pl: [
        "HIFANCY SUPER 70000 został zaprojektowany z myślą o długotrwałej wydajności i premium smaku. Do 70 000 zaciągnięć, bateria 650 mAh i mesh coil 1.0 Ω zapewniają stały poziom smaku od pierwszego do ostatniego zaciągnięcia.",
        "Inteligentny wyświetlacz cyfrowy pokazuje poziom baterii i liquidu, a regulacja przepływu powietrza pozwala dopasować charakter parzenia.",
        "Kompaktowa, stylowa obudowa o ergonomicznym kształcie mieści w sobie wszystko, co potrzebne do wygodnego użytkowania przez wiele tygodni.",
      ],
      en: [
        "HIFANCY SUPER 70000 is designed for long-lasting performance and a premium vaping experience. Up to 70,000 puffs, a 650 mAh rechargeable battery and 1.0 Ω mesh coil deliver consistent flavour from the first puff to the last.",
        "The smart digital display shows battery and e-liquid levels, while adjustable airflow lets you tailor the draw.",
        "A compact, stylish and ergonomic body packs everything you need for weeks of convenient use.",
      ],
    },
    flavors: [
      "Blueberry Candy Jam",
      "Blue Razz Lemon",
      "Peach Berry",
      "Summer Dream",
      "Black Dragon Ice",
      "Watermelon Ice",
      "Kumquat Lemon",
      "Grape Burst",
      "Tropical Fruit",
      "Blueberry Cherry Cola",
    ],
    specs: [
      {
        label: { pl: "Liczba zaciągnięć", en: "Puff count" },
        value: { pl: "do 70 000", en: "up to 70,000" },
      },
      {
        label: { pl: "Bateria", en: "Battery" },
        value: { pl: "650 mAh, Type-C", en: "650 mAh, Type-C" },
      },
      {
        label: { pl: "Coil", en: "Coil" },
        value: { pl: "Mesh Coil 1.0Ω", en: "Mesh Coil 1.0Ω" },
      },
      {
        label: { pl: "Przepływ powietrza", en: "Airflow" },
        value: { pl: "Regulowany", en: "Adjustable" },
      },
      {
        label: { pl: "Wyświetlacz", en: "Display" },
        value: { pl: "Inteligentny wyświetlacz cyfrowy", en: "Smart digital display" },
      },
    ],
    sort: 4,
  },
];

export const productsBySlug: Record<string, Product> = Object.fromEntries(
  products.map((product) => [product.slug, product]),
);

export function getProducts(): Product[] {
  return [...products].sort((a, b) => a.sort - b.sort);
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsBySlug[slug];
}
