// Mock menu data for the Tonton Shawarma demo.
// Prices are in MAD (Moroccan Dirham). All copy is illustrative.

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'shawarma', label: 'Shawarma' },
  { id: 'small-plates', label: 'Small Plates' },
  { id: 'quick-bites', label: 'Quick Bites' },
  { id: 'late-night', label: 'Late-Night Specials' },
  { id: 'kids', label: "Kids' Menu" },
  { id: 'drinks', label: 'Drinks' },
];

export const menu = [
  {
    id: 'tonton-classic',
    name: 'Tonton Classic Shawarma',
    description:
      'Slow-marinated chicken, garlic toum, pickles, fries inside, wrapped in our soft house bread.',
    price: 35,
    category: 'shawarma',
    badge: 'Bestseller',
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'tonton-fire',
    name: 'Fire Tonton Shawarma',
    description:
      'Double chicken, harissa-yogurt, jalapeños, smoked paprika, melted cheese. Hot and loud.',
    price: 45,
    category: 'shawarma',
    badge: 'Spicy',
    spice: 3,
    image:
      'https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'beef-shawarma',
    name: 'Beef Shawarma Special',
    description:
      'Tender beef shaved off the spit, tahini, sumac onions, parsley, warm pita.',
    price: 42,
    category: 'shawarma',
    badge: null,
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'mix-shawarma',
    name: 'Mix Shawarma Plate',
    description:
      'Chicken & beef over fries, garlic sauce, pickled turnips, fresh salad.',
    price: 48,
    category: 'shawarma',
    badge: null,
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1530469912745-a215c6b256ea?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'hummus-bowl',
    name: 'Smoky Hummus Bowl',
    description:
      'Stone-ground hummus, charred chickpeas, olive oil, cumin, warm bread.',
    price: 25,
    category: 'small-plates',
    badge: 'Veggie',
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1593001872095-7d5b3868fb1d?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'falafel-trio',
    name: 'Falafel Trio',
    description:
      'Three crispy falafel, tahini, pickles. Light, hot, and crunchy.',
    price: 22,
    category: 'small-plates',
    badge: 'Veggie',
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'fries-tonton',
    name: 'Tonton Fries',
    description:
      'Hand-cut fries, garlic toum drizzle, sumac, fried garlic chips.',
    price: 18,
    category: 'quick-bites',
    badge: null,
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'chicken-wings',
    name: 'Harissa Wings',
    description:
      'Six wings glazed in harissa-honey, fresh lime, herbs.',
    price: 32,
    category: 'quick-bites',
    badge: 'Spicy',
    spice: 2,
    image:
      'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'late-combo',
    name: 'After-Midnight Combo',
    description:
      'Tonton Classic + Tonton fries + cold soda. Built for 2 AM.',
    price: 50,
    category: 'late-night',
    badge: 'After 10 PM',
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'cheesy-night',
    name: 'Cheesy Night Wrap',
    description:
      'Molten cheese, chicken, caramelized onions, crispy potato. Late-night only.',
    price: 40,
    category: 'late-night',
    badge: 'Late-Night',
    spice: 1,
    image:
      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'kids-mini-shawarma',
    name: 'Mini Tonton (Kids)',
    description:
      'Smaller chicken shawarma, no spice, served with a juice box.',
    price: 28,
    category: 'kids',
    badge: 'Kids',
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1542528180-a1208c5169a5?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'kids-nuggets',
    name: 'Chicken Nuggets & Fries',
    description:
      'Six house-breaded nuggets with hand-cut fries and ketchup.',
    price: 25,
    category: 'kids',
    badge: 'Kids',
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'mint-lemonade',
    name: 'Atlas Mint Lemonade',
    description:
      'Fresh lemons, Ifrane mint, a touch of orange-blossom water.',
    price: 14,
    category: 'drinks',
    badge: null,
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'cola',
    name: 'Cold Soda',
    description: 'Ice-cold can, your favorite brand.',
    price: 10,
    category: 'drinks',
    badge: null,
    spice: 0,
    image:
      'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=70',
  },
];
