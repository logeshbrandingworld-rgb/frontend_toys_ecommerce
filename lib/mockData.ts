import type { Age, Banner, Category, Faq, Product, Review, Series } from "@/types";
// ALL DEMO DATA. Replace with real catalogue / API responses. Nothing here is verified product information.
export const PAL = { sage: "#A9C5A0", peach: "#F2B8A2", sun: "#F6DC8B", sky: "#B7D3E6", rose: "#E8B4C0", wood: "#D9B88F" };

export const AGES: Age[] = [
  { slug: "0-6-months", label: "0–6 Months", image: "/3I Toys (Baby images)/0-6 months.avif", art: { shape: "rattle", color: PAL.sun } },
  { slug: "6-months", label: "6 Months+", image: "/3I Toys (Baby images)/(2) 6%2B Months Age.avif", art: { shape: "beads", color: PAL.peach } },
  { slug: "12-months", label: "12 Months+", image: "/3I Toys (Baby images)/(03) 12%2B Months Age.avif", art: { shape: "stacker", color: PAL.sage } },
  { slug: "18-months", label: "18 Months+", image: "/3I Toys (Baby images)/(04) 18%2B Months Age.avif", art: { shape: "car", color: PAL.sky } },
  { slug: "2-years", label: "2 Years+", image: "/3I Toys (Baby images)/(05) 2%2B Years Age.avif", art: { shape: "puzzle", color: PAL.rose } },
  { slug: "3-years", label: "3 Years+", image: "/3I Toys (Baby images)/(06) 3%2B Years Age.avif", art: { shape: "blocks", color: PAL.wood } },
];
export const SERIES: Series[] = [
  { slug: "montessori", name: "Montessori Series", blurb: "Hands-on learning for curious little minds.", src: "/3ITOYS-exact-six-series-avif/montessori-series.avif", art: { shape: "stacker", color: PAL.sage } },
  { slug: "baby-essentials", name: "Baby Essentials", blurb: "Gentle essentials for early everyday play.", src: "/3ITOYS-exact-six-series-avif/baby-essentials-series.avif", art: { shape: "rattle", color: PAL.peach } },
  { slug: "rainbow", name: "Rainbow Series", blurb: "Bright colours for imaginative play.", src: "/3ITOYS-exact-six-series-avif/rainbow-series.avif", art: { shape: "stacker", color: PAL.sun } },
  { slug: "animal", name: "Animal Series", blurb: "Friendly animal toys for creative adventures.", src: "/3ITOYS-exact-six-series-avif/animal-series.avif", art: { shape: "animal", color: PAL.rose } },
  { slug: "vehicle", name: "Vehicle Series", blurb: "Cars and moving toys for playful journeys.", src: "/3ITOYS-exact-six-series-avif/vehicle-series.avif", art: { shape: "car", color: PAL.sky } },
  { slug: "musical", name: "Musical Series", blurb: "Sounds and rhythms for little musicians.", src: "/3ITOYS-exact-six-series-avif/musical-series.avif", art: { shape: "pot", color: PAL.wood } },
];
export const CATEGORIES: Category[] = [
  { slug: "montessori-toys", name: "Educational Toys", desc: "Learning toys for curious growing minds.", src: "/3ITOYS-six-HD-categories/educational-toys.avif", art: { shape: "beads", color: PAL.sun } },
  { slug: "wooden-puzzles", name: "Puzzles", desc: "Chunky puzzles for growing problem solvers.", src: "/3ITOYS-six-HD-categories/puzzles.avif", art: { shape: "puzzle", color: PAL.rose } },
  { slug: "building-blocks", name: "Building Blocks", desc: "Blocks for building, balancing and creating.", src: "/3ITOYS-six-HD-categories/building-blocks.avif", art: { shape: "blocks", color: PAL.sky } },
  { slug: "sensory-toys", name: "Rattles and Teethers", desc: "Rattles and textures for sensory exploration.", src: "/3ITOYS-six-HD-categories/rattles-and-teethers.avif", art: { shape: "rattle", color: PAL.sun } },
  { slug: "pull-push", name: "Vehicles and Transport", desc: "Cars and moving toys for playful journeys.", src: "/3ITOYS-six-HD-categories/vehicles-and-transport.avif", art: { shape: "animal", color: PAL.sage } },
  { slug: "musical-toys", name: "Musical Toys", desc: "Sounds, rhythm and musical discovery.", src: "/3ITOYS-six-HD-categories/musical-toys.avif", art: { shape: "pot", color: PAL.wood } },
];
export const BANNERS: Banner[] = [
  { id: 1, title: "Play that grows with them", sub: "Natural-look wooden toys for curious little hands. (Demo banner)", cta: "Shop Now", href: "/catalog", src: "/Banner_1.avif", art: { shape: "stacker", color: PAL.sage }, bg: "#EAF1E4" },
  { id: 2, title: "Meet the Montessori Collection", sub: "Simple toys inspired by hands-on learning. (Demo banner)", cta: "Explore Collection", href: "/series/montessori", src: "/banner_2.avif", art: { shape: "blocks", color: PAL.sun }, bg: "#FBF1D4" },
  { id: 3, title: "Bulk orders for schools & retailers", sub: "Ask about wholesale pricing. (Demo banner)", cta: "Wholesale Enquiry", href: "/wholesale", src: "/banner_3.avif", art: { shape: "puzzle", color: PAL.peach }, bg: "#FBE5DC" },
];
export const FAQS: Faq[] = [
  { q: "How long does delivery take? [demo]", a: "Delivery times are placeholders until the client confirms shipping partners and zones." },
  { q: "Can I return a toy? [demo]", a: "Return rules are placeholders. See the Return Policy page; final terms need client approval." },
  { q: "Where can I find age guidance? [demo]", a: "Each product shows a recommended age. Always supervise play and follow the product packaging guidance." },
];
const REVIEWS: Review[] = [
  { name: "Demo Parent A", rating: 5, date: "2026-01-12", text: "Demo review: Sturdy feel and a lovely natural finish." },
  { name: "Demo Parent B", rating: 4, date: "2026-02-03", text: "Demo review: My toddler keeps coming back to this one." },
  { name: "Demo Parent C", rating: 5, date: "2026-02-20", text: "Demo review: Great colours, easy to wipe clean." },
];
const COL = (a: any[]) => a.map(([label, color, extra = {}], i) => ({ id: `v${i + 1}`, type: "Colour", label, color, ...extra }));
const DEF: Record<string, string[]> = {
  "wooden-toys": ["Encourages open-ended play", "Supports hand movement practice", "Invites storytelling"],
  "stacking-sorting": ["Practises sorting by size and colour", "Builds hand–eye coordination", "Encourages patience"],
  "montessori-toys": ["Supports independent play", "Practises grasping and fine motor skills", "Encourages focus"],
  "wooden-puzzles": ["Practises shape recognition", "Encourages problem solving", "Builds early vocabulary"],
  "building-blocks": ["Encourages creativity", "Introduces balance and gravity", "Supports sharing in group play"],
  "pretend-play": ["Encourages role play", "Builds language through conversation", "Inspires imagination"],
  "sensory-toys": ["Explores sound and texture", "Practises grasping", "Encourages curiosity"],
  "pull-push": ["Encourages movement", "Supports walking confidence with adult supervision", "Builds coordination"],
};
const DEFAULT_GALLERY_YOUTUBE_URL = "https://www.youtube.com/embed/pfG8DHzR5UI?si=f8GN-KGYqiuJcDPn";
let N = 0;
const mk = (slug: string, name: string, category: string, series: string, age: string, price: number, mrp: number, art: any, o: any = {}): Product => ({
  id: ++N, slug, name, sku: `DEMO-${String(N).padStart(3, "0")}`, category, series, ageGroup: age,
  src: o.src || null,
  ageLabel: AGES.find((a) => a.slug === age)!.label, price, mrp, art,
  rating: o.rating ?? 4.5, reviewCount: o.rc ?? 3, stock: o.stock ?? 25, material: o.material || "Wood",
  bestseller: !!o.best, isNew: !!o.isNew, featured: !!o.feat, createdAt: 20260100 + N,
  short: o.short || `A demo ${name.toLowerCase()} for little hands.`,
  description: `${name} is a placeholder product used to demonstrate the store. Replace this text with approved client copy.`,
  benefits: DEF[category], variants: o.variants || [],
  howToPlay: ["Sit with your child and let them explore freely.", "Show one simple action, then let them lead.", "Always supervise play."],
  specs: { "Recommended age": AGES.find((a) => a.slug === age)!.label, Material: o.material || "Wood [to be confirmed]", Dimensions: "[to be provided]", Weight: "[to be provided]", "Number of pieces": o.pieces || "[to be provided]", Colour: "As shown", "Country of origin": "[to be provided]" },
  safety: ["Adult supervision is recommended during play.", "Check the toy regularly and stop use if damaged.", "[Safety certifications and age grading – pending approved client information]"],
  care: ["Wipe with a slightly damp cloth.", "Do not soak or put in a dishwasher.", "Keep away from direct heat. [placeholder]"],
  returnInfo: "Return and exchange terms are placeholders pending client approval. See the Return Policy page.",
  reviews: REVIEWS, video: null, youtubeUrl: o.youtubeUrl || null, galleryYoutubeUrl: o.galleryYoutubeUrl ?? DEFAULT_GALLERY_YOUTUBE_URL,
});
const PRODUCT_DATA = [
  mk("rainbow-ring-stacker", "Rainbow Ring Stacker", "stacking-sorting", "montessori", "12-months", 899, 1199, { shape: "stacker", color: PAL.sage }, { best: true, feat: true, pieces: "7", src: "/20_toy_product_images_avif/rainbow-stacker-arches.avif", youtubeUrl: "https://www.youtube.com/embed/pfG8DHzR5UI?si=f8GN-KGYqiuJcDPn", variants: COL([["Natural Pastel", PAL.sage], ["Warm Sunset", PAL.peach, { price: 949, sku: "DEMO-001-W" }], ["Ocean Blue", PAL.sky, { stock: 0 }]]) }),
  mk("sorting-shapes-box", "Shape Sorting Box", "stacking-sorting", "early-learning", "12-months", 749, 899, { shape: "blocks", color: PAL.sun }, { best: true, pieces: "12", src: "/20_toy_product_images_avif/shape-sorting-cube.avif" }),
  mk("pastel-building-blocks", "Pastel Building Blocks Set", "building-blocks", "creative-play", "18-months", 1299, 1599, { shape: "blocks", color: PAL.sky }, { best: true, feat: true, pieces: "30", src: "/20_toy_product_images_avif/building-blocks-set.avif", variants: [{ id: "v1", type: "Size", label: "30 pieces", sku: "DEMO-003-30" }, { id: "v2", type: "Size", label: "60 pieces", price: 2199, mrp: 2599, sku: "DEMO-003-60", stock: 8 }] }),
  mk("chunky-animal-puzzle", "Chunky Animal Puzzle", "wooden-puzzles", "early-learning", "2-years", 599, 699, { shape: "puzzle", color: PAL.rose }, { best: true, isNew: true, pieces: "6", src: "/20_toy_product_images_avif/animal-peg-puzzle.avif" }),
  mk("pull-along-duck", "Pull-Along Duck", "pull-push", "wooden", "18-months", 849, null, { shape: "animal", color: PAL.sun }, { isNew: true, feat: true, src: "/20_toy_product_images_avif/wooden-pull-along-duck.avif" }),
  mk("wooden-toy-car", "Little Wooden Car", "wooden-toys", "wooden", "2-years", 499, 599, { shape: "car", color: PAL.wood }, { best: true, src: "/20_toy_product_images_avif/push-along-car.avif", variants: COL([["Natural", PAL.wood], ["Sky", PAL.sky], ["Sage", PAL.sage]]) }),
  mk("bead-maze", "Bead Maze", "montessori-toys", "montessori", "2-years", 1499, 1899, { shape: "beads", color: PAL.peach }, { feat: true, src: "/20_toy_product_images_avif/bead-maze.avif" }),
  mk("soft-wood-rattle", "Wooden Ring Rattle", "sensory-toys", "montessori", "0-6-months", 399, 449, { shape: "rattle", color: PAL.sun }, { isNew: true, rating: 4.6, src: "/20_toy_product_images_avif/wooden-rattle-set.avif" }),
  mk("wooden-stacking-rings", "Wooden Stacking Rings", "stacking-sorting", "baby-essentials", "6-months", 549, null, { shape: "stacker", color: PAL.rose }, { stock: 3, src: "/20_toy_product_images_avif/wooden-stacking-rings.avif" }),
  mk("play-kitchen-pot-set", "Play Pot & Pan Set", "pretend-play", "creative-play", "3-years", 1199, 1499, { shape: "pot", color: PAL.peach }, { best: true, pieces: "8", src: "/20_toy_product_images_avif/wooden-kitchen-set.avif", material: "Wood & fabric [to be confirmed]" }),
  mk("baby-gym-play-mat", "Baby Gym Play Mat", "sensory-toys", "baby-essentials", "0-6-months", 1399, 1699, { shape: "beads", color: PAL.sky }, { isNew: true, pieces: "10", src: "/20_toy_product_images_avif/baby-gym-play-mat.avif" }),
  mk("peg-stacking-tower", "Peg Stacking Tower", "stacking-sorting", "montessori", "6-months", 499, 599, { shape: "stacker", color: PAL.sky }, { pieces: "6", src: "/20_toy_product_images_avif/peg-stacking-tower.avif", material: "Natural rubberwood [to be confirmed]" }),
  mk("number-puzzle-1-10", "Number Puzzle 1–10", "wooden-puzzles", "early-learning", "18-months", 649, 799, { shape: "puzzle", color: PAL.sage }, { src: "/20_toy_product_images_avif/number-puzzle-1-10.avif" }),
  mk("balance-board", "Balance Board", "pull-push", "montessori", "12-months", 2499, 2999, { shape: "blocks", color: PAL.rose }, { feat: true, stock: 0, src: "/20_toy_product_images_avif/balance-board.avif" }),
  mk("color-and-shape-blocks", "Color and Shape Blocks", "building-blocks", "early-learning", "3-years", 999, null, { shape: "blocks", color: PAL.peach }, { pieces: "20", src: "/20_toy_product_images_avif/color-and-shape-blocks.avif" }),
  mk("montessori-ball-drop", "Montessori Ball Drop", "montessori-toys", "montessori", "18-months", 799, 999, { shape: "beads", color: PAL.sun }, { isNew: true, src: "/20_toy_product_images_avif/montessori-ball-drop.avif" }),
  mk("rocking-horse", "Rocking Horse", "pretend-play", "animal", "18-months", 2499, 2999, { shape: "animal", color: PAL.rose }, { feat: true, src: "/20_toy_product_images_avif/rocking-horse.avif" }),
  mk("wooden-tool-set", "Wooden Tool Set", "pretend-play", "creative-play", "3-years", 1299, 1599, { shape: "blocks", color: PAL.wood }, { pieces: "8", src: "/20_toy_product_images_avif/wooden-tool-set.avif" }),
  mk("wooden-train-set", "Wooden Train Set", "pull-push", "vehicle", "3-years", 1499, 1799, { shape: "car", color: PAL.sky }, { best: true, pieces: "12", src: "/20_toy_product_images_avif/wooden-train-set.avif" }),
  mk("wooden-xylophone", "Wooden Xylophone", "musical-toys", "musical", "18-months", 899, 1099, { shape: "pot", color: PAL.sun }, { isNew: true, src: "/20_toy_product_images_avif/wooden-xylophone.avif" }),
];
export const PRODUCTS: Product[] = PRODUCT_DATA.map((product, index) => ({
  ...product,
  hoverSrc: PRODUCT_DATA[(index + 1) % PRODUCT_DATA.length].src,
}));
