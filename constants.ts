import { Product, Booking, BookingStatus, Customer } from './types';

// TODO: Replace this URL with the direct link to your specific logo image
export const LOGO_URL = "https://placehold.co/600x200/1e3a8a/ffffff?text=INVICTUS+FOOD+CORP";

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Juan Dela Cruz',
    email: 'juan@example.com',
    contactNumber: '09171234567',
    address: '123 Rizal Ave, Manila',
    location: {
      lat: 14.6096,
      lng: 120.9897
    }
  },
  {
    id: 'cust-2',
    name: 'Maria Clara',
    email: 'maria@example.com',
    contactNumber: '09181234567',
    address: '456 Edsa, Quezon City',
    location: {
      lat: 14.6534,
      lng: 121.0345
    }
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Jasmine Rice (25kg)',
    price: 1250,
    category: 'Grains',
    description: 'High-quality aromatic Jasmine rice, perfect for commercial use.',
    imageUrl: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 'p2',
    name: 'Refined Sugar (50kg)',
    price: 3400,
    category: 'Baking',
    description: 'Fine white sugar suitable for baking and beverages.',
    imageUrl: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 'p3',
    name: 'Vegetable Oil (17L)',
    price: 1800,
    category: 'Cooking Oil',
    description: 'Cholesterol-free vegetable oil in a commercial tin.',
    imageUrl: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: 'p4',
    name: 'All-Purpose Flour (25kg)',
    price: 950,
    category: 'Baking',
    description: 'Versatile flour for breads, cakes, and pastries.',
    imageUrl: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: 'p5',
    name: 'Soy Sauce (1 Gallon)',
    price: 180,
    category: 'Condiments',
    description: 'Traditional fermented soy sauce.',
    imageUrl: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: 'p6',
    name: 'Canned Corned Beef (100 tins)',
    price: 4500,
    category: 'Canned Goods',
    description: 'Bulk pack of premium corned beef.',
    imageUrl: 'https://picsum.photos/400/300?random=6'
  },
  // New Products - Noodles
  {
    id: 'p7',
    name: 'Vermicelli Sotanghon 800g',
    price: 119.08,
    category: 'Noodles',
    description: 'Premium Vermicelli Sotanghon (800g). Case pack: 25 units.',
    imageUrl: 'https://picsum.photos/400/300?random=7'
  },
  {
    id: 'p8',
    name: 'Vermicelli Sotanghon 400g',
    price: 61.52,
    category: 'Noodles',
    description: 'Premium Vermicelli Sotanghon (400g). Case pack: 50 units.',
    imageUrl: 'https://picsum.photos/400/300?random=8'
  },
  {
    id: 'p9',
    name: 'Vermicelli Sotanghon 200g',
    price: 30.23,
    category: 'Noodles',
    description: 'Premium Vermicelli Sotanghon (200g). Case pack: 100 units.',
    imageUrl: 'https://picsum.photos/400/300?random=9'
  },
  {
    id: 'p10',
    name: 'Vermicelli Sotanghon 80g',
    price: 15.26,
    category: 'Noodles',
    description: 'Premium Vermicelli Sotanghon (80g). Case pack: 250 units.',
    imageUrl: 'https://picsum.photos/400/300?random=10'
  },
  {
    id: 'p11',
    name: 'Vermicelli Sotanghon 40g',
    price: 8.87,
    category: 'Noodles',
    description: 'Premium Vermicelli Sotanghon (40g). Case pack: 500 units.',
    imageUrl: 'https://picsum.photos/400/300?random=11'
  },
  // Condiments - Fish Sauce
  {
    id: 'p12',
    name: 'Lorins Patis 150ml Pouch',
    price: 12.40,
    category: 'Condiments',
    description: 'Lorins Fish Sauce Pouch (150ml). Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=12'
  },
  {
    id: 'p13',
    name: 'Lorins Patis 350ml Bottle',
    price: 24.94,
    category: 'Condiments',
    description: 'Lorins Fish Sauce Bottle (350ml). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=13'
  },
  {
    id: 'p14',
    name: 'Lorins Patis 350ml Pouch',
    price: 22.73,
    category: 'Condiments',
    description: 'Lorins Fish Sauce Pouch (350ml). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=14'
  },
  {
    id: 'p15',
    name: 'Lorins Patis Liter',
    price: 75.80,
    category: 'Condiments',
    description: 'Lorins Fish Sauce 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=15'
  },
  {
    id: 'p16',
    name: 'Lorins Patis Flavor Gallon',
    price: 243.76,
    category: 'Condiments',
    description: 'Lorins Fish Sauce Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=16'
  },
  // Dessert Ingredients (Nata)
  {
    id: 'p17',
    name: 'Nata de Coco White 12oz',
    price: 64.09,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel White (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=17'
  },
  {
    id: 'p18',
    name: 'Nata de Coco Red 12oz',
    price: 64.09,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel Red (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=18'
  },
  {
    id: 'p19',
    name: 'Nata de Coco Green 12oz',
    price: 64.09,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel Green (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=19'
  },
  {
    id: 'p20',
    name: 'Nata de Coco White 32oz',
    price: 132.99,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel White (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=20'
  },
  {
    id: 'p21',
    name: 'Nata de Coco Red 32oz',
    price: 132.99,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel Red (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=21'
  },
  {
    id: 'p22',
    name: 'Nata de Coco Green 32oz',
    price: 132.99,
    category: 'Dessert Ingredients',
    description: 'Sweetened Coconut Gel Green (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=22'
  },
  // Dessert Ingredients (Kaong)
  {
    id: 'p23',
    name: 'Kaong White 12oz',
    price: 89.05,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit White (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=23'
  },
  {
    id: 'p24',
    name: 'Kaong Red 12oz',
    price: 89.05,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit Red (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=24'
  },
  {
    id: 'p25',
    name: 'Kaong Green 12oz',
    price: 89.05,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit Green (12oz). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=25'
  },
  {
    id: 'p26',
    name: 'Kaong White 32oz',
    price: 180.15,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit White (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=26'
  },
  {
    id: 'p27',
    name: 'Kaong Red 32oz',
    price: 180.15,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit Red (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=27'
  },
  {
    id: 'p28',
    name: 'Kaong Green 32oz',
    price: 180.15,
    category: 'Dessert Ingredients',
    description: 'Sugar Palm Fruit Green (32oz). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=28'
  },
  // Flour
  {
    id: 'p29',
    name: 'Arawan Glutinous Rice Flour 500g',
    price: 43.60,
    category: 'Baking',
    description: 'Premium Glutinous Rice Flour (500g). Case pack: 20 units.',
    imageUrl: 'https://picsum.photos/400/300?random=29'
  },
  {
    id: 'p30',
    name: 'Arawan Rice Flour 500g',
    price: 39.92,
    category: 'Baking',
    description: 'Finest Rice Flour (500g). Case pack: 20 units.',
    imageUrl: 'https://picsum.photos/400/300?random=30'
  },
  // Canned Goods (Mushrooms)
  {
    id: 'p31',
    name: 'TH Mushroom Pieces & Stems 198g',
    price: 34.32,
    category: 'Canned Goods',
    description: 'Canned Mushroom Pieces & Stems (198g). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=31'
  },
  {
    id: 'p32',
    name: 'TH Mushroom Pieces & Stems 425g',
    price: 51.81,
    category: 'Canned Goods',
    description: 'Canned Mushroom Pieces & Stems (425g). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=32'
  },
  {
    id: 'p33',
    name: 'TH Mushroom Whole 198g',
    price: 36.96,
    category: 'Canned Goods',
    description: 'Canned Whole Mushrooms (198g). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=33'
  },
  {
    id: 'p34',
    name: 'TH Mushroom Whole 425g',
    price: 54.46,
    category: 'Canned Goods',
    description: 'Canned Whole Mushrooms (425g). Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=34'
  },
  // Specialty Sauces (Mexican/Chili)
  {
    id: 'p35',
    name: 'Mexican Hot Sauce Liter',
    price: 38.50,
    category: 'Sauces',
    description: 'Spicy Mexican Hot Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=35'
  },
  {
    id: 'p36',
    name: 'Mexican Hot Sauce 100g',
    price: 16.00,
    category: 'Sauces',
    description: 'Spicy Mexican Hot Sauce (100g). Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=36'
  },
  {
    id: 'p37',
    name: 'Mexican Sweet Chili Gallon',
    price: 161.70,
    category: 'Sauces',
    description: 'Sweet Chili Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=37'
  },
  {
    id: 'p38',
    name: 'Mexican Sweet Chili Liter',
    price: 40.70,
    category: 'Sauces',
    description: 'Sweet Chili Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=38'
  },
  {
    id: 'p39',
    name: 'RL Sweet Chili Sauce Gallon',
    price: 330.00,
    category: 'Sauces',
    description: 'Rich Sweet Chili Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=39'
  },
  {
    id: 'p40',
    name: 'RL Sweet Chili Sauce Liter',
    price: 91.58,
    category: 'Sauces',
    description: 'Rich Sweet Chili Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=40'
  },
  {
    id: 'p41',
    name: 'RL Sweet Chili Sauce Pouch',
    price: 21.66,
    category: 'Sauces',
    description: 'Rich Sweet Chili Sauce Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=41'
  },
  // Tomato Sauces
  {
    id: 'p42',
    name: 'Pam Tomato Sauce Gallon',
    price: 230.41,
    category: 'Sauces',
    description: 'Pam Tomato Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=42'
  },
  {
    id: 'p43',
    name: 'Pam Tomato Sauce 1kg SUP',
    price: 72.60,
    category: 'Sauces',
    description: 'Pam Tomato Sauce 1kg Stand-Up Pouch. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=43'
  },
  {
    id: 'p44',
    name: 'Pam Tomato Sauce 500g',
    price: 40.70,
    category: 'Sauces',
    description: 'Pam Tomato Sauce 500g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=44'
  },
  {
    id: 'p45',
    name: 'Pam Tomato Sauce Liter',
    price: 73.70,
    category: 'Sauces',
    description: 'Pam Tomato Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=45'
  },
  {
    id: 'p46',
    name: 'Pam Tomato Sauce 250g',
    price: 22.00,
    category: 'Sauces',
    description: 'Pam Tomato Sauce 250g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=46'
  },
  {
    id: 'p47',
    name: 'Menudo+ Tomato Sauce Gallon',
    price: 227.21,
    category: 'Sauces',
    description: 'Special Menudo+ Tomato Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=47'
  },
  {
    id: 'p48',
    name: 'Menudo+ Tomato Sauce 1kg SUP',
    price: 71.50,
    category: 'Sauces',
    description: 'Special Menudo+ Tomato Sauce 1kg Pouch. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=48'
  },
  {
    id: 'p49',
    name: 'Menudo+ Tomato Sauce 500g SUP',
    price: 39.60,
    category: 'Sauces',
    description: 'Special Menudo+ Tomato Sauce 500g Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=49'
  },
  {
    id: 'p50',
    name: 'Menudo+ Tomato Sauce Liter',
    price: 70.73,
    category: 'Sauces',
    description: 'Special Menudo+ Tomato Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=50'
  },
  {
    id: 'p51',
    name: 'Menudo+ Tomato Sauce 250g',
    price: 21.84,
    category: 'Sauces',
    description: 'Special Menudo+ Tomato Sauce 250g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=51'
  },
  {
    id: 'p52',
    name: 'RL Tomato Sauce Gallon',
    price: 177.65,
    category: 'Sauces',
    description: 'RL Tomato Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=52'
  },
  {
    id: 'p53',
    name: 'Bonanza Sauce Gallon',
    price: 146.30,
    category: 'Sauces',
    description: 'Bonanza All-around Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=53'
  },
  // Pasta Sauces
  {
    id: 'p54',
    name: 'Pasta Blend Sauce Gallon',
    price: 245.30,
    category: 'Sauces',
    description: 'Special Pasta Blend Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=54'
  },
  {
    id: 'p55',
    name: 'Pasta Blend Sauce Liter',
    price: 78.65,
    category: 'Sauces',
    description: 'Special Pasta Blend Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=55'
  },
  {
    id: 'p56',
    name: 'Pasta Blend Sauce 1kg Pouch',
    price: 79.00,
    category: 'Sauces',
    description: 'Special Pasta Blend Sauce 1kg Pouch. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=56'
  },
  {
    id: 'p57',
    name: 'Pasta Blend Sauce 500g Pouch',
    price: 45.70,
    category: 'Sauces',
    description: 'Special Pasta Blend Sauce 500g Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=57'
  },
  {
    id: 'p58',
    name: 'Pasta Blend Sauce 250g Pouch',
    price: 25.30,
    category: 'Sauces',
    description: 'Special Pasta Blend Sauce 250g Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=58'
  },
  // Soy Sauces
  {
    id: 'p59',
    name: 'Don Pepe Soy Sauce Gallon',
    price: 208.00,
    category: 'Condiments',
    description: 'Don Pepe Premium Soy Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=59'
  },
  {
    id: 'p60',
    name: 'Don Pepe Soy Sauce Liter',
    price: 52.53,
    category: 'Condiments',
    description: 'Don Pepe Premium Soy Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=60'
  },
  {
    id: 'p61',
    name: 'Majestic Soy Sauce Gallon',
    price: 104.50,
    category: 'Condiments',
    description: 'Majestic Soy Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=61'
  },
  {
    id: 'p62',
    name: 'Mr. Goody Soy Sauce Gallon',
    price: 93.50,
    category: 'Condiments',
    description: 'Mr. Goody Soy Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=62'
  },
  {
    id: 'p63',
    name: 'Mr. Goody Soy Sauce Liter',
    price: 26.57,
    category: 'Condiments',
    description: 'Mr. Goody Soy Sauce (Liter PET Bottle). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=63'
  },
  {
    id: 'p64',
    name: 'Mr. Goody Soy Sauce 250ml',
    price: 9.35,
    category: 'Condiments',
    description: 'Mr. Goody Soy Sauce 250ml Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=64'
  },
  {
    id: 'p65',
    name: 'Fuji Soy Sauce Gallon',
    price: 82.00,
    category: 'Condiments',
    description: 'Fuji Soy Sauce (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=65'
  },
  {
    id: 'p66',
    name: 'Fuji Soy Sauce Liter',
    price: 27.83,
    category: 'Condiments',
    description: 'Fuji Soy Sauce (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=66'
  },
  {
    id: 'p67',
    name: 'Fuji Soy Sauce 250ml',
    price: 9.35,
    category: 'Condiments',
    description: 'Fuji Soy Sauce 250ml SUP. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=67'
  },
  // Vinegars
  {
    id: 'p68',
    name: 'Don Pepe Vinegar Liter',
    price: 35.20,
    category: 'Condiments',
    description: 'Don Pepe Vinegar (Liter). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=68'
  },
  {
    id: 'p69',
    name: 'Mr. Goody Vinegar Gallon',
    price: 83.00,
    category: 'Condiments',
    description: 'Mr. Goody Vinegar (Gallon). Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=69'
  },
  {
    id: 'p70',
    name: 'Mr. Goody Vinegar Liter',
    price: 25.41,
    category: 'Condiments',
    description: 'Mr. Goody Vinegar (Liter PET Bottle). Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=70'
  },
  {
    id: 'p71',
    name: 'Mr. Goody Vinegar 250ml',
    price: 8.25,
    category: 'Condiments',
    description: 'Mr. Goody Vinegar 250ml Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=71'
  },
  // Mixes
  {
    id: 'p72',
    name: 'TIM Menudo/Afritada Mix 30g',
    price: 26.10,
    category: 'Mixes',
    description: 'TIM Menudo/Afritada Mix 30g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=72'
  },
  {
    id: 'p73',
    name: 'TIM Kare-Kare Mix 60g',
    price: 29.80,
    category: 'Mixes',
    description: 'TIM Kare-Kare Mix 60g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=73'
  },
  // New Additions: Pasta
  {
    id: 'p74',
    name: 'Italian Pasta 1kg Bundle Pack',
    price: 170.50,
    category: 'Pasta',
    description: 'Italian Pasta 1kg Bundle. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=74'
  },
  // New Additions: Oils and Condiments (Uncle John)
  {
    id: 'p75',
    name: 'Uncle John 3.5L',
    price: 273.42,
    category: 'Condiments',
    description: 'Uncle John Condiment 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=75'
  },
  {
    id: 'p76',
    name: 'Uncle John 1.75L',
    price: 155.40,
    category: 'Condiments',
    description: 'Uncle John Condiment 1.75L. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=76'
  },
  {
    id: 'p77',
    name: 'Uncle John 1 Liter',
    price: 86.70,
    category: 'Condiments',
    description: 'Uncle John Condiment 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=77'
  },
  // Cooking Oil (Golden Egg)
  {
    id: 'p78',
    name: 'Golden Egg 3.5L',
    price: 451.50,
    category: 'Cooking Oil',
    description: 'Golden Egg Cooking Oil 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=78'
  },
  {
    id: 'p79',
    name: 'Golden Egg 1.75L',
    price: 266.55,
    category: 'Cooking Oil',
    description: 'Golden Egg Cooking Oil 1.75L. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=79'
  },
  {
    id: 'p80',
    name: 'Golden Egg Liter',
    price: 171.78,
    category: 'Cooking Oil',
    description: 'Golden Egg Cooking Oil 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=80'
  },
  {
    id: 'p81',
    name: 'Golden Egg 220ml Pouch',
    price: 50.72,
    category: 'Cooking Oil',
    description: 'Golden Egg Cooking Oil 220ml Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=81'
  },
  {
    id: 'p82',
    name: 'Golden Egg 80ml',
    price: 18.22,
    category: 'Cooking Oil',
    description: 'Golden Egg Cooking Oil 80ml. Case pack: 72 units.',
    imageUrl: 'https://picsum.photos/400/300?random=82'
  },
  // Mayonnaise & Dressings
  {
    id: 'p83',
    name: 'Monaco Mayo 3.5L',
    price: 892.50,
    category: 'Dressings & Spreads',
    description: 'Monaco Mayonnaise 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=83'
  },
  {
    id: 'p84',
    name: 'Monaco Mayo Liter',
    price: 299.62,
    category: 'Dressings & Spreads',
    description: 'Monaco Mayonnaise 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=84'
  },
  {
    id: 'p85',
    name: 'Monaco Mayo 220ml Pouch',
    price: 78.00,
    category: 'Dressings & Spreads',
    description: 'Monaco Mayonnaise 220ml Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=85'
  },
  {
    id: 'p86',
    name: 'Budget Mayo 3.5L',
    price: 175.00,
    category: 'Dressings & Spreads',
    description: 'Budget Mayonnaise 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=86'
  },
  {
    id: 'p87',
    name: 'Budget Mayo 1.75L',
    price: 115.00,
    category: 'Dressings & Spreads',
    description: 'Budget Mayonnaise 1.75L. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=87'
  },
  {
    id: 'p88',
    name: 'Budget Mayo Liter',
    price: 70.00,
    category: 'Dressings & Spreads',
    description: 'Budget Mayonnaise 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=88'
  },
  {
    id: 'p89',
    name: 'Burger Dressing 3.5L',
    price: 185.00,
    category: 'Dressings & Spreads',
    description: 'Burger Dressing 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=89'
  },
  {
    id: 'p90',
    name: 'Burger Dressing Liter',
    price: 75.00,
    category: 'Dressings & Spreads',
    description: 'Burger Dressing 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=90'
  },
  {
    id: 'p91',
    name: 'Burger Dressing Pouch',
    price: 15.00,
    category: 'Dressings & Spreads',
    description: 'Burger Dressing Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=91'
  },
  {
    id: 'p92',
    name: 'Snow White Dressing 3.5L',
    price: 242.00,
    category: 'Dressings & Spreads',
    description: 'Snow White Dressing 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=92'
  },
  {
    id: 'p93',
    name: 'Snow White Dressing Pouch',
    price: 16.50,
    category: 'Dressings & Spreads',
    description: 'Snow White Dressing Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=93'
  },
  {
    id: 'p94',
    name: 'Snow White Mayo 3.5L',
    price: 180.00,
    category: 'Dressings & Spreads',
    description: 'Snow White Mayonnaise 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=94'
  },
  {
    id: 'p95',
    name: 'Snow White Mayo 1.75L',
    price: 125.00,
    category: 'Dressings & Spreads',
    description: 'Snow White Mayonnaise 1.75L. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=95'
  },
  {
    id: 'p96',
    name: 'Snow White Mayo Liter',
    price: 75.00,
    category: 'Dressings & Spreads',
    description: 'Snow White Mayonnaise 1 Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=96'
  },
  {
    id: 'p97',
    name: 'Snow White Mayo Pouch',
    price: 15.00,
    category: 'Dressings & Spreads',
    description: 'Snow White Mayonnaise Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=97'
  },
  // Natural Vinegar/Condiment
  {
    id: 'p98',
    name: 'Natural 5 Gallon',
    price: 77.00,
    category: 'Condiments',
    description: 'Natural 5 Vinegar/Condiment Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=98'
  },
  {
    id: 'p99',
    name: 'Natural 5 Liter',
    price: 31.00,
    category: 'Condiments',
    description: 'Natural 5 Vinegar/Condiment Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=99'
  },
  // Catsups
  {
    id: 'p100',
    name: 'BBQ Catsup Gallon',
    price: 84.33,
    category: 'Sauces',
    description: 'BBQ Catsup Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=100'
  },
  {
    id: 'p101',
    name: 'BBQ Catsup Half',
    price: 51.16,
    category: 'Sauces',
    description: 'BBQ Catsup Half Gallon. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=101'
  },
  {
    id: 'p102',
    name: 'BBQ Catsup Liter',
    price: 32.60,
    category: 'Sauces',
    description: 'BBQ Catsup Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=102'
  },
  {
    id: 'p103',
    name: 'BBQ Catsup Pouch',
    price: 12.00,
    category: 'Sauces',
    description: 'BBQ Catsup Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=103'
  },
  {
    id: 'p104',
    name: 'R & B Catsup Gallon',
    price: 97.65,
    category: 'Sauces',
    description: 'R & B Catsup Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=104'
  },
  {
    id: 'p105',
    name: 'R & B Catsup Liter',
    price: 33.16,
    category: 'Sauces',
    description: 'R & B Catsup Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=105'
  },
  {
    id: 'p106',
    name: 'R & B Catsup Pouch',
    price: 13.00,
    category: 'Sauces',
    description: 'R & B Catsup Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=106'
  },
  // Hot Sauces (Additional)
  {
    id: 'p107',
    name: 'RL Hot Sauce Gallon',
    price: 160.65,
    category: 'Sauces',
    description: 'RL Hot Sauce Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=107'
  },
  {
    id: 'p108',
    name: 'RL Hot Sauce Liter',
    price: 57.90,
    category: 'Sauces',
    description: 'RL Hot Sauce Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=108'
  },
  {
    id: 'p109',
    name: 'RL Hot Sauce 100g',
    price: 20.10,
    category: 'Sauces',
    description: 'RL Hot Sauce 100g. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=109'
  },
  {
    id: 'p110',
    name: 'Mexican Hot Sauce Gallon',
    price: 120.00,
    category: 'Sauces',
    description: 'Mexican Hot Sauce Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=110'
  },
  // New Additions: Mixes
  {
    id: 'p111',
    name: 'TIM Caldereta Mix 50g',
    price: 29.60,
    category: 'Mixes',
    description: 'TIM Caldereta Mix 50g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=111'
  },
  {
    id: 'p112',
    name: 'TIM Palabok Mix 60g',
    price: 28.60,
    category: 'Mixes',
    description: 'TIM Palabok Mix 60g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=112'
  },
  {
    id: 'p113',
    name: 'TIM Sinigang Mix 250g',
    price: 77.00,
    category: 'Mixes',
    description: 'TIM Sinigang Mix 250g. Case pack: 18 units.',
    imageUrl: 'https://picsum.photos/400/300?random=113'
  },
  {
    id: 'p114',
    name: 'TIM Sinigang Mix 44g',
    price: 19.91,
    category: 'Mixes',
    description: 'TIM Sinigang Mix 44g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=114'
  },
  {
    id: 'p115',
    name: 'TIM Sinigang Mix 22g',
    price: 10.08,
    category: 'Mixes',
    description: 'TIM Sinigang Mix 22g Foil. Case pack: 144 units.',
    imageUrl: 'https://picsum.photos/400/300?random=115'
  },
  {
    id: 'p116',
    name: 'TIM Stir Fry Mix 40g',
    price: 22.97,
    category: 'Mixes',
    description: 'TIM Stir Fry Mix 40g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=116'
  },
  {
    id: 'p117',
    name: 'TIM Curry Mix 40g',
    price: 26.40,
    category: 'Mixes',
    description: 'TIM Curry Mix 40g Foil. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=117'
  },
  // Marinades (Sauces)
  {
    id: 'p118',
    name: 'TIM BBQ Marinade 3.5L',
    price: 555.00,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 3.5L. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=118'
  },
  {
    id: 'p119',
    name: 'TIM BBQ Marinade 680ml',
    price: 135.50,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 680ml Bottle. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=119'
  },
  {
    id: 'p120',
    name: 'TIM BBQ Marinade 350ml',
    price: 82.30,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 350ml Bottle. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=120'
  },
  {
    id: 'p121',
    name: 'TIM BBQ Marinade 150ml Bottle',
    price: 45.90,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 150ml Bottle. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=121'
  },
  {
    id: 'p122',
    name: 'TIM BBQ Marinade 150ml SUP',
    price: 27.20,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 150ml Stand Up Pouch. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=122'
  },
  {
    id: 'p123',
    name: 'TIM BBQ Marinade 80ml',
    price: 14.30,
    category: 'Sauces',
    description: 'TIM BBQ Marinade 80ml Foil. Case pack: 36 units.',
    imageUrl: 'https://picsum.photos/400/300?random=123'
  },
  // Oyster Sauces
  {
    id: 'p124',
    name: 'TIM Oyster Sauce 4.4kg',
    price: 630.00,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 4.4kg Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=124'
  },
  {
    id: 'p125',
    name: 'TIM Oyster Sauce 830g',
    price: 164.00,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 830g Bottle. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=125'
  },
  {
    id: 'p126',
    name: 'TIM Oyster Sauce 430g',
    price: 89.80,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 430g Bottle. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=126'
  },
  {
    id: 'p127',
    name: 'TIM Oyster Sauce 156g',
    price: 48.25,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 156g Bottle. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=127'
  },
  {
    id: 'p128',
    name: 'TIM Oyster Sauce 150g',
    price: 30.70,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 150g SUP. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=128'
  },
  {
    id: 'p129',
    name: 'TIM Oyster Sauce 90g',
    price: 18.30,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 90g Sachet. Case pack: 36 units.',
    imageUrl: 'https://picsum.photos/400/300?random=129'
  },
  {
    id: 'p130',
    name: 'TIM Oyster Sauce 60g',
    price: 11.50,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 60g Sachet. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=130'
  },
  {
    id: 'p131',
    name: 'TIM Oyster Sauce 30g',
    price: 5.26,
    category: 'Sauces',
    description: 'TIM Oyster Sauce 30g Sachet. Case pack: 60 units.',
    imageUrl: 'https://picsum.photos/400/300?random=131'
  },
  {
    id: 'p132',
    name: 'Fuji Oyster Sauce Gallon',
    price: 209.00,
    category: 'Sauces',
    description: 'Fuji Oyster Sauce Gallon. Case pack: 4 units.',
    imageUrl: 'https://picsum.photos/400/300?random=132'
  },
  {
    id: 'p133',
    name: 'Fuji Oyster Sauce Half Gallon',
    price: 129.80,
    category: 'Sauces',
    description: 'Fuji Oyster Sauce Half Gallon. Case pack: 6 units.',
    imageUrl: 'https://picsum.photos/400/300?random=133'
  },
  {
    id: 'p134',
    name: 'Fuji Oyster Sauce Liter',
    price: 68.20,
    category: 'Sauces',
    description: 'Fuji Oyster Sauce Liter. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=134'
  },
  // Condiments (Salt)
  {
    id: 'p135',
    name: 'Iodized Salt Kilo',
    price: 36.60,
    category: 'Condiments',
    description: 'Iodized Salt 1kg. Case pack: 12 units.',
    imageUrl: 'https://picsum.photos/400/300?random=135'
  },
  {
    id: 'p136',
    name: 'Iodized Salt 500g',
    price: 20.05,
    category: 'Condiments',
    description: 'Iodized Salt 500g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=136'
  },
  {
    id: 'p137',
    name: 'Iodized Salt 250g',
    price: 9.70,
    category: 'Condiments',
    description: 'Iodized Salt 250g. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=137'
  },
  // Spreads
  {
    id: 'p138',
    name: 'Rowena Peanut Butter 500g',
    price: 101.50,
    category: 'Dressings & Spreads',
    description: 'Rowena Peanut Butter 500g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=138'
  },
  {
    id: 'p139',
    name: 'Rowena Peanut Butter 250g',
    price: 54.57,
    category: 'Dressings & Spreads',
    description: 'Rowena Peanut Butter 250g. Case pack: 24 units.',
    imageUrl: 'https://picsum.photos/400/300?random=139'
  },
  // Cooking Essentials
  {
    id: 'p140',
    name: 'Fiesta Gata 40g',
    price: 28.18,
    category: 'Cooking Essentials',
    description: 'Fiesta Gata (Coconut Milk Powder) 40g. Case pack: 100 units.',
    imageUrl: 'https://picsum.photos/400/300?random=140'
  },
  // Kitchen Supplies
  {
    id: 'p141',
    name: 'Skippers Foil 5m',
    price: 18.80,
    category: 'Kitchen Supplies',
    description: 'Skippers Aluminum Foil 5m. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=141'
  },
  {
    id: 'p142',
    name: 'Skippers Foil 8m',
    price: 32.45,
    category: 'Kitchen Supplies',
    description: 'Skippers Aluminum Foil 8m. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=142'
  },
  {
    id: 'p143',
    name: 'Cling Wrap 30cm',
    price: 33.95,
    category: 'Kitchen Supplies',
    description: 'Cling Wrap 30cm. Case pack: 48 units.',
    imageUrl: 'https://picsum.photos/400/300?random=143'
  },
  // Breading
  {
    id: 'p144',
    name: 'HF Bread Crumbs 1kg',
    price: 126.90,
    category: 'Breading',
    description: 'HF Bread Crumbs 1000g. Case pack: 10 units.',
    imageUrl: 'https://picsum.photos/400/300?random=144'
  },
  {
    id: 'p145',
    name: 'HF Bread Crumbs 230g',
    price: 45.14,
    category: 'Breading',
    description: 'HF Bread Crumbs 230g. Case pack: 30 units.',
    imageUrl: 'https://picsum.photos/400/300?random=145'
  },
  {
    id: 'p146',
    name: 'HF Bread Crumbs 150g',
    price: 26.75,
    category: 'Breading',
    description: 'HF Bread Crumbs 150g. Case pack: 50 units.',
    imageUrl: 'https://picsum.photos/400/300?random=146'
  },
  {
    id: 'p147',
    name: 'HF Bread Crumbs 80g',
    price: 17.24,
    category: 'Breading',
    description: 'HF Bread Crumbs 80g. Case pack: 80 units.',
    imageUrl: 'https://picsum.photos/400/300?random=147'
  },
  {
    id: 'p148',
    name: 'Nan Yuan Bread Crumbs 230g',
    price: 33.73,
    category: 'Breading',
    description: 'Nan Yuan Bread Crumbs 230g. Case pack: 30 units.',
    imageUrl: 'https://picsum.photos/400/300?random=148'
  },
  {
    id: 'p149',
    name: 'Nan Yuan Bread Crumbs 80g',
    price: 13.72,
    category: 'Breading',
    description: 'Nan Yuan Bread Crumbs 80g. Case pack: 80 units.',
    imageUrl: 'https://picsum.photos/400/300?random=149'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b-1001',
    customerId: 'cust-1',
    customerName: 'Juan Dela Cruz',
    items: [
      { productId: 'p1', quantity: 2 },
      { productId: 'p3', quantity: 1 }
    ],
    totalPrice: 4300,
    status: BookingStatus.CONFIRMED,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    receiptId: 'r-1001'
  },
  {
    id: 'b-1002',
    customerId: 'cust-2',
    customerName: 'Maria Clara',
    items: [
      { productId: 'p4', quantity: 5 }
    ],
    totalPrice: 4750,
    status: BookingStatus.PENDING,
    createdAt: new Date().toISOString()
  }
];