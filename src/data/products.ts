import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";
import perfume1 from "@/assets/perfume-1.jpg";
import perfume2 from "@/assets/perfume-2.jpg";
import perfume3 from "@/assets/perfume-3.jpg";
import perfume4 from "@/assets/perfume-4.jpg";

export interface Watch {
  id: string;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  image: string;
  category: string;
  strapMaterial: string;
  caseColor: string;
  movement: string;
  waterResistance: string;
  caseSize: string;
  dialColor: string;
  glassType: string;
  warranty: string;
  description: string;
  shortDescription: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
}

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  image: string;
  category: string;
  scentFamily: string;
  size: string;
  concentration: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  longevity: string;
  projection: string;
  occasion: string;
  season: string;
  description: string;
  shortDescription: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
}

export const watches: Watch[] = [
  {
    id: "w1",
    name: "Executive Chronograph",
    brand: "Meridian",
    price: 485,
    salePrice: 425,
    image: watch1,
    category: "Luxury Watches",
    strapMaterial: "Stainless Steel",
    caseColor: "Silver",
    movement: "Automatic",
    waterResistance: "100m",
    caseSize: "42mm",
    dialColor: "White",
    glassType: "Sapphire Crystal",
    warranty: "2 Years",
    description: "A bold stainless steel timepiece designed for men who appreciate precision, durability, and understated luxury. Ideal for business, evening wear, and everyday statement styling.",
    shortDescription: "Premium automatic chronograph with sapphire crystal.",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "w2",
    name: "Heritage Gold",
    brand: "Aurelian",
    price: 650,
    image: watch2,
    category: "Formal Watches",
    strapMaterial: "Leather",
    caseColor: "Gold",
    movement: "Automatic",
    waterResistance: "50m",
    caseSize: "40mm",
    dialColor: "Champagne",
    glassType: "Sapphire Crystal",
    warranty: "3 Years",
    description: "Classic gold-tone dress watch with genuine leather strap. Roman numeral indices add an air of timeless sophistication perfect for formal occasions.",
    shortDescription: "Classic gold dress watch with leather strap.",
    isNew: true,
    inStock: true,
  },
  {
    id: "w3",
    name: "Noir Minimalist",
    brand: "Vantage",
    price: 320,
    image: watch3,
    category: "Minimalist Watches",
    strapMaterial: "Stainless Steel",
    caseColor: "Black",
    movement: "Quartz",
    waterResistance: "30m",
    caseSize: "38mm",
    dialColor: "Black",
    glassType: "Mineral Glass",
    warranty: "2 Years",
    description: "Sleek all-black minimalist design. The matte finish and clean dial make this the perfect everyday watch for the modern man who values understated style.",
    shortDescription: "Sleek all-black minimalist timepiece.",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "w4",
    name: "Aqua Diver Pro",
    brand: "Steert",
    price: 560,
    salePrice: 499,
    image: watch4,
    category: "Sports Watches",
    strapMaterial: "Stainless Steel",
    caseColor: "Silver",
    movement: "Automatic",
    waterResistance: "200m",
    caseSize: "44mm",
    dialColor: "Blue",
    glassType: "Sapphire Crystal",
    warranty: "5 Years",
    description: "Professional dive watch built for adventure. The striking blue dial paired with a unidirectional rotating bezel offers both style and function for the bold man.",
    shortDescription: "Professional dive watch with blue dial.",
    isNew: true,
    inStock: true,
  },
];

export const perfumes: Perfume[] = [
  {
    id: "p1",
    name: "Oud Absolute",
    brand: "Noir Essence",
    price: 195,
    salePrice: 165,
    image: perfume1,
    category: "Luxury Fragrances",
    scentFamily: "Woody",
    size: "100ml",
    concentration: "Eau de Parfum",
    topNotes: ["Bergamot", "Saffron"],
    middleNotes: ["Oud", "Rose"],
    baseNotes: ["Sandalwood", "Musk", "Amber"],
    longevity: "10+ hours",
    projection: "Strong",
    occasion: "Evening",
    season: "Fall/Winter",
    description: "A masculine fragrance with rich oud at the heart, warmed by saffron and deepened by sandalwood. Perfect for confident men seeking a scent that leaves a lasting impression.",
    shortDescription: "Rich oud fragrance with warm amber base.",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "p2",
    name: "Sovereign",
    brand: "Maison Noir",
    price: 220,
    image: perfume2,
    category: "Bold Evening Fragrances",
    scentFamily: "Spicy",
    size: "100ml",
    concentration: "Eau de Parfum",
    topNotes: ["Black Pepper", "Cardamom"],
    middleNotes: ["Leather", "Iris"],
    baseNotes: ["Vetiver", "Tonka Bean", "Amber"],
    longevity: "8-10 hours",
    projection: "Moderate",
    occasion: "Date Night",
    season: "All Season",
    description: "Bold spicy opening transitions to sophisticated leather and iris. A commanding fragrance for the man who leads with presence and finishes with impact.",
    shortDescription: "Bold spicy leather fragrance for evening.",
    isNew: true,
    inStock: true,
  },
  {
    id: "p3",
    name: "Aqua Vitae",
    brand: "Azure",
    price: 145,
    image: perfume3,
    category: "Daily Fresh Scents",
    scentFamily: "Fresh",
    size: "75ml",
    concentration: "Eau de Toilette",
    topNotes: ["Sea Salt", "Citrus", "Mint"],
    middleNotes: ["Lavender", "Geranium"],
    baseNotes: ["Cedar", "White Musk"],
    longevity: "6-8 hours",
    projection: "Moderate",
    occasion: "Daily Wear",
    season: "Spring/Summer",
    description: "Invigorating aquatic scent with fresh citrus and sea salt notes. A clean and confident everyday fragrance that keeps you feeling sharp from morning to night.",
    shortDescription: "Fresh aquatic scent for everyday confidence.",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "p4",
    name: "Velvet Noir",
    brand: "Obsidian",
    price: 185,
    salePrice: 159,
    image: perfume4,
    category: "Signature Scents",
    scentFamily: "Oriental",
    size: "100ml",
    concentration: "Eau de Parfum",
    topNotes: ["Cinnamon", "Ginger"],
    middleNotes: ["Tobacco", "Dark Chocolate"],
    baseNotes: ["Vanilla", "Benzoin", "Patchouli"],
    longevity: "12+ hours",
    projection: "Strong",
    occasion: "Special Occasion",
    season: "Fall/Winter",
    description: "Dark, mysterious and unforgettable. Warm spices meet rich tobacco and dark chocolate for a scent that defines masculine elegance and sophistication.",
    shortDescription: "Dark oriental scent with tobacco and vanilla.",
    isNew: true,
    inStock: true,
  },
];

export const allProducts = [...watches.map(w => ({ ...w, type: 'watch' as const })), ...perfumes.map(p => ({ ...p, type: 'perfume' as const }))];
