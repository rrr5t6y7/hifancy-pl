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
  tagline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedList;
  flavors: string[];
  flavorImages?: Record<string, string>;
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
      "Black Dragon Ice",
      "Valencia Orange",
      "Grape Mint",
      "Lime Apple Mint",
      "Blueberry Mint",
      "Sangria",
      "Aloe Blackcurrant",
      "Aperol",
      "Breezy Lemon Berry",
      "Cherry Pomegranate Cranberry",
      "Crazy Blueberry",
      "Desert Candy",
      "Dragon Fruit Ice",
      "Fanta",
      "Fizzy Cherry",
      "Forest Berries",
      "Frozen Grape",
      "Grape Berry",
      "Grapefruit Refresher",
      "Grape Raspberry",
      "Grape Slush",
      "Green Apple",
      "Honey Peach",
      "Iced Peach Melon",
      "Jager Red Energy",
      "Kiwi Passion Fruit Guava",
      "Lemon Mojito",
      "Love 66",
      "Lush Ice",
      "Mixed Berries",
      "Mr. Blue",
      "Orange Dragon",
      "Peach Guava",
      "Peach Lemonade",
      "Prime Strawberry",
      "Red Energy Ice",
      "Red Raspberry Strawberry",
      "Sour Cherry Candy",
      "Strawberry Raspberry Cherry Ice",
      "Strawmelon Ice",
      "Summer Blaze",
      "Sunset Lime",
      "Tropical Citrus Fizz",
      "Vimto",
      "Wicks",
      "Wilderness Forest",
    ],
    flavorImages: {
      "Black Dragon Ice": "/images/flavors/merry-mi-black-dragon-ice.webp",
      "Valencia Orange": "/images/flavors/merry-mi-valencia-orange.webp",
      "Grape Mint": "/images/flavors/merry-mi-grape-mint.webp",
      "Lime Apple Mint": "/images/flavors/merry-mi-lime-apple-mint.webp",
      "Blueberry Mint": "/images/flavors/merry-mi-blueberry-mint.webp",
      "Sangria": "/images/flavors/merry-mi-sangria.webp",
      "Aloe Blackcurrant": "/images/flavors/merry-mi-aloe-blackcurrant.webp",
      "Aperol": "/images/flavors/merry-mi-aperol.webp",
      "Breezy Lemon Berry": "/images/flavors/merry-mi-breezy-lemon-berry.webp",
      "Cherry Pomegranate Cranberry": "/images/flavors/merry-mi-cherry-pomegranate-cranberry.webp",
      "Crazy Blueberry": "/images/flavors/merry-mi-crazy-blueberry.webp",
      "Desert Candy": "/images/flavors/merry-mi-desert-candy.webp",
      "Dragon Fruit Ice": "/images/flavors/merry-mi-dragon-fruit-ice.webp",
      "Fanta": "/images/flavors/merry-mi-fanta.webp",
      "Fizzy Cherry": "/images/flavors/merry-mi-fizzy-cherry.webp",
      "Forest Berries": "/images/flavors/merry-mi-forest-berries.webp",
      "Frozen Grape": "/images/flavors/merry-mi-frozen-grape.webp",
      "Grape Berry": "/images/flavors/merry-mi-grape-berry.webp",
      "Grapefruit Refresher": "/images/flavors/merry-mi-grapefruit-refresher.webp",
      "Grape Raspberry": "/images/flavors/merry-mi-grape-raspberry.webp",
      "Grape Slush": "/images/flavors/merry-mi-grape-slush.webp",
      "Green Apple": "/images/flavors/merry-mi-green-apple.webp",
      "Honey Peach": "/images/flavors/merry-mi-honey-peach.webp",
      "Iced Peach Melon": "/images/flavors/merry-mi-iced-peach-melon.webp",
      "Jager Red Energy": "/images/flavors/merry-mi-jager-red-energy.webp",
      "Kiwi Passion Fruit Guava": "/images/flavors/merry-mi-kiwi-passion-fruit-guava.webp",
      "Lemon Mojito": "/images/flavors/merry-mi-lemon-mojito.webp",
      "Love 66": "/images/flavors/merry-mi-love-66.webp",
      "Lush Ice": "/images/flavors/merry-mi-lush-ice.webp",
      "Mixed Berries": "/images/flavors/merry-mi-mixed-berries.webp",
      "Mr. Blue": "/images/flavors/merry-mi-mr-blue.webp",
      "Orange Dragon": "/images/flavors/merry-mi-orange-dragon.webp",
      "Peach Guava": "/images/flavors/merry-mi-peach-guava.webp",
      "Peach Lemonade": "/images/flavors/merry-mi-peach-lemonade.webp",
      "Prime Strawberry": "/images/flavors/merry-mi-prime-strawberry.webp",
      "Red Energy Ice": "/images/flavors/merry-mi-red-energy-ice.webp",
      "Red Raspberry Strawberry": "/images/flavors/merry-mi-red-raspberry-strawberry.webp",
      "Sour Cherry Candy": "/images/flavors/merry-mi-sour-cherry-candy.webp",
      "Strawberry Raspberry Cherry Ice": "/images/flavors/merry-mi-strawberry-raspberry-cherry-ice.webp",
      "Strawmelon Ice": "/images/flavors/merry-mi-strawmelon-ice.webp",
      "Summer Blaze": "/images/flavors/merry-mi-summer-blaze.webp",
      "Sunset Lime": "/images/flavors/merry-mi-sunset-lime.webp",
      "Tropical Citrus Fizz": "/images/flavors/merry-mi-tropical-citrus-fizz.webp",
      "Vimto": "/images/flavors/merry-mi-vimto.webp",
      "Wicks": "/images/flavors/merry-mi-wicks.webp",
      "Wilderness Forest": "/images/flavors/merry-mi-wilderness-forest.webp",
    },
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
      "Black Dragon Ice",
      "Blue Ranch Burst",
      "Cherry Pomegranate Cranberry",
      "Jager Red Energy",
      "Sangria",
      "Miami Mint",
    ],
    flavorImages: {
      "Watermelon Ice": "/images/flavors/hifancy-dream-45000-watermelon-ice.webp",
      "Lemon Lime": "/images/flavors/hifancy-dream-45000-lemon-lime.webp",
      "Cola Ice": "/images/flavors/hifancy-dream-45000-cola-ice.webp",
      "Peach Mango Watermelon": "/images/flavors/hifancy-dream-45000-peach-mango-watermelon.webp",
      "Strawberry Banana": "/images/flavors/hifancy-dream-45000-strawberry-banana.webp",
      "Juicy Peach Ice": "/images/flavors/hifancy-dream-45000-juicy-peach-ice.webp",
      "Summer Dream": "/images/flavors/hifancy-dream-45000-summer-dream.webp",
      "Love 66": "/images/flavors/hifancy-dream-45000-love-66.webp",
      "Blue Razz Ice": "/images/flavors/hifancy-dream-45000-blue-razz-ice.webp",
      "Strawberry Ice": "/images/flavors/hifancy-dream-45000-strawberry-ice.webp",
      "Black Dragon Ice": "/images/flavors/hifancy-dream-45000-black-dragon-ice.webp",
      "Blue Ranch Burst": "/images/flavors/hifancy-dream-45000-blue-ranch-burst.webp",
      "Cherry Pomegranate Cranberry": "/images/flavors/hifancy-dream-45000-cherry-pomegranate-cranberry.webp",
      "Jager Red Energy": "/images/flavors/hifancy-dream-45000-jager-red-energy.webp",
      "Sangria": "/images/flavors/hifancy-dream-45000-sangria.webp",
      "Miami Mint": "/images/flavors/hifancy-dream-45000-miami-mint.webp",
    },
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
    flavorImages: {
      "Mixed Berry": "/images/flavors/hifancy-space-50000-mixed-berry.webp",
      "Grape Burst": "/images/flavors/hifancy-space-50000-grape-burst.webp",
      "Love 66": "/images/flavors/hifancy-space-50000-love-66.webp",
      "Strawberry Kiwi": "/images/flavors/hifancy-space-50000-strawberry-kiwi.webp",
      "Blueberry Ice": "/images/flavors/hifancy-space-50000-blueberry-ice.webp",
      "Peach Mango Pineapple": "/images/flavors/hifancy-space-50000-peach-mango-pineapple.webp",
      "Raspberry Watermelon": "/images/flavors/hifancy-space-50000-raspberry-watermelon.webp",
      "Kiwi Passion Fruit Guava": "/images/flavors/hifancy-space-50000-kiwi-passion-fruit-guava.webp",
      "Lady Killa": "/images/flavors/hifancy-space-50000-lady-killa.webp",
      "Sex On The Beach": "/images/flavors/hifancy-space-50000-sex-on-the-beach.webp",
    },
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
      "Tropical Fruit",
      "Blueberry Candy Jam",
      "Blue Razz Lemon",
      "Peach Berry",
      "Summer Dream",
      "Black Dragon Ice",
      "Watermelon Ice",
      "Kumquat Lemon",
      "Grape Burst",
      "Blueberry Cherry Cola",
    ],
    flavorImages: {
      "Tropical Fruit": "/images/flavors/hifancy-super-70000-tropical-fruit.webp",
      "Blueberry Candy Jam": "/images/flavors/hifancy-super-70000-blueberry-candy-jam.webp",
      "Blue Razz Lemon": "/images/flavors/hifancy-super-70000-blue-razz-lemon.webp",
      "Peach Berry": "/images/flavors/hifancy-super-70000-peach-berry.webp",
      "Summer Dream": "/images/flavors/hifancy-super-70000-summer-dream.webp",
      "Black Dragon Ice": "/images/flavors/hifancy-super-70000-black-dragon-ice.webp",
      "Watermelon Ice": "/images/flavors/hifancy-super-70000-watermelon-ice.webp",
      "Kumquat Lemon": "/images/flavors/hifancy-super-70000-kumquat-lemon.webp",
      "Grape Burst": "/images/flavors/hifancy-super-70000-grape-burst.webp",
      "Blueberry Cherry Cola": "/images/flavors/hifancy-super-70000-blueberry-cherry-cola.webp",
    },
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
