export interface Product {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
  backendId: bigint;
}

export const products: Product[] = [
  {
    id: 'strawberry',
    name: 'Strawberry Powder',
    description:
      'Sweet and tangy strawberry powder bursting with vitamin C and antioxidants. Perfect for smoothies, yogurt, and baking.',
    highlights: [
      'Rich in vitamin C and antioxidants',
      'Natural sweetness, no added sugar',
      'Supports immune health',
      'Freeze-dried to preserve nutrients'
    ],
    image: '/assets/generated/strawberry-half-on-table.dim_1200x800.png',
    badge: 'Popular',
    backendId: BigInt(1)
  },
  {
    id: 'blueberry',
    name: 'Blueberry Powder',
    description:
      'Packed with powerful antioxidants and a delicious berry flavor. A superfood in every scoop.',
    highlights: [
      'High in anthocyanins',
      'Supports brain health',
      'Anti-inflammatory properties',
      'Versatile for recipes'
    ],
    image: '/assets/generated/blueberry-bowl-on-table.dim_1200x800.png',
    backendId: BigInt(2)
  },
  {
    id: 'spinach',
    name: 'Spinach Powder',
    description:
      'Nutrient-dense green powder loaded with iron, vitamins, and minerals. An easy way to boost your greens intake.',
    highlights: [
      'Excellent source of iron',
      'Rich in vitamins A, C, and K',
      'Supports bone health',
      'Mild taste, easy to blend'
    ],
    image: '/assets/generated/spinach-leaves-on-table.dim_1200x800.png',
    backendId: BigInt(3)
  },
  {
    id: 'beetroot',
    name: 'Beetroot Powder',
    description:
      'Vibrant beetroot powder that supports cardiovascular health and boosts energy naturally.',
    highlights: [
      'Supports healthy blood pressure',
      'Natural energy booster',
      'Rich in dietary nitrates',
      'Earthy, slightly sweet flavor'
    ],
    image: '/assets/generated/beetroot-slices-on-table.dim_1200x800.png',
    badge: 'New',
    backendId: BigInt(4)
  },
  {
    id: 'carrot',
    name: 'Carrot Powder',
    description:
      'Golden carrot powder rich in beta-carotene for healthy vision and glowing skin.',
    highlights: [
      'High in beta-carotene',
      'Supports eye health',
      'Promotes healthy skin',
      'Naturally sweet flavor'
    ],
    image: '/assets/generated/carrot-on-table.dim_1200x800.png',
    backendId: BigInt(5)
  },
  {
    id: 'mango',
    name: 'Mango Powder',
    description:
      'Tropical mango powder with a sweet, exotic flavor and a boost of vitamins A and C.',
    highlights: [
      'Tropical flavor profile',
      'Rich in vitamins A and C',
      'Supports digestive health',
      'Great for smoothie bowls'
    ],
    image: '/assets/generated/mango-slices-on-table.dim_1200x800.png',
    backendId: BigInt(6)
  }
];
