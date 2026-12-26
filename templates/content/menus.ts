export interface MenuItem {
  name: string;
  priceNgn: number;
  description: string;
  tags?: string[];
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
}

export const foodMenu: MenuSection[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    note: "Served 7:00–10:30. Included with overnight stays.",
    items: [
      {
        name: "Lagoon breakfast",
        priceNgn: 12000,
        description:
          "Two eggs cooked to order, grilled plantain, avocado, sourdough and a small bowl of fruit.",
        tags: ["vegetarian option"],
      },
      {
        name: "Akara and pap",
        priceNgn: 8500,
        description:
          "Crisp bean cakes with steamed pap, a spoon of coconut sugar and hot pepper on the side.",
        tags: ["vegetarian"],
      },
      {
        name: "Yam and egg",
        priceNgn: 9500,
        description:
          "Boiled yam with a soft scramble of tomato, onion and pepper.",
      },
      {
        name: "Fruit and yoghurt bowl",
        priceNgn: 7000,
        description:
          "Seasonal fruit, thick yoghurt, toasted coconut and honey.",
        tags: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    id: "lunch-dinner",
    title: "Lunch and dinner",
    note: "Kitchen 12:00–22:00. Last orders 21:30.",
    items: [
      {
        name: "Grilled croaker",
        priceNgn: 26000,
        description:
          "Whole croaker grilled with lime and chilli, served with jollof rice and a sharp tomato salad.",
        tags: ["seafood"],
      },
      {
        name: "Coconut rice with prawns",
        priceNgn: 24000,
        description:
          "Coconut rice, pan-seared prawns, charred greens and a little scotch bonnet oil.",
        tags: ["seafood"],
      },
      {
        name: "Peppered goat",
        priceNgn: 22000,
        description:
          "Slow-cooked goat in a deep pepper sauce, with fried plantain and pickled onions.",
      },
      {
        name: "Jollof and chicken",
        priceNgn: 18000,
        description:
          "Smoky jollof rice with grilled chicken, coleslaw and a side of ata dindin.",
      },
      {
        name: "Garden plate",
        priceNgn: 16000,
        description:
          "Roast pumpkin, aubergine, okra, greens and a sesame dressing.",
        tags: ["vegan"],
      },
    ],
  },
  {
    id: "kids",
    title: "Kids' menu",
    note: "Smaller plates for guests under 12.",
    items: [
      {
        name: "Mini jollof",
        priceNgn: 8000,
        description: "A small bowl of jollof rice with grilled chicken or fish.",
      },
      {
        name: "Fish fingers and chips",
        priceNgn: 7500,
        description: "Breaded fish with hand-cut chips and tomato ketchup.",
      },
      {
        name: "Pancakes",
        priceNgn: 6000,
        description: "Three small pancakes with banana and honey.",
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    items: [
      {
        name: "Efo with tofu",
        priceNgn: 15000,
        description:
          "Spinach stew cooked with tofu in place of meat, served with semo or rice.",
        tags: ["vegan"],
      },
      {
        name: "Roast plantain bowl",
        priceNgn: 13000,
        description:
          "Roast plantain with black beans, avocado, lime and toasted seeds.",
        tags: ["vegan"],
      },
      {
        name: "Vegetable suya skewers",
        priceNgn: 12500,
        description:
          "Grilled mushrooms, peppers and courgette with a suya spice rub.",
        tags: ["vegan"],
      },
    ],
  },
  {
    id: "day-pass",
    title: "Day pass menus",
    note: "Prepaid with the Day Pass Plus ticket.",
    items: [
      {
        name: "Day Pass Plus — adult",
        priceNgn: 25000,
        description:
          "One main course, one soft drink or juice, and a slice of cake from the counter.",
      },
      {
        name: "Day Pass Plus — child",
        priceNgn: 14000,
        description: "One kids' main, one juice and ice cream.",
      },
    ],
  },
];

export const drinksMenu: MenuSection[] = [
  {
    id: "soft",
    title: "Soft drinks and water",
    items: [
      { name: "Still or sparkling water", priceNgn: 2000, description: "750 ml bottle." },
      { name: "Chapman", priceNgn: 4500, description: "House recipe with citrus and bitters." },
      { name: "Fresh lime soda", priceNgn: 3500, description: "Sweet or salted." },
      { name: "Zobo", priceNgn: 3000, description: "Hibiscus, ginger and cloves, served cold." },
    ],
  },
  {
    id: "juice",
    title: "Fresh juice",
    items: [
      { name: "Pineapple and ginger", priceNgn: 5000, description: "Pressed to order." },
      { name: "Watermelon and lime", priceNgn: 5000, description: "Light and cold." },
      { name: "Orange", priceNgn: 4500, description: "Two oranges, nothing added." },
    ],
  },
  {
    id: "coffee",
    title: "Coffee and tea",
    items: [
      { name: "Espresso", priceNgn: 3000, description: "Double shot." },
      { name: "Flat white", priceNgn: 4000, description: "Oat or dairy milk." },
      { name: "Ginger and lemongrass tea", priceNgn: 3500, description: "Pot for one." },
    ],
  },
  {
    id: "mocktails",
    title: "Mocktails and milkshakes",
    items: [
      { name: "Lagoon cooler", priceNgn: 6000, description: "Cucumber, lime, mint and soda." },
      { name: "Coconut colada", priceNgn: 6500, description: "Coconut, pineapple and cream, no alcohol." },
      { name: "Vanilla milkshake", priceNgn: 5500, description: "Thick, with a chocolate option." },
    ],
  },
  {
    id: "beer",
    title: "Beer and cider",
    items: [
      { name: "Local lager", priceNgn: 4000, description: "Bottle, served cold." },
      { name: "Craft pale ale", priceNgn: 6500, description: "Bottle." },
      { name: "Apple cider", priceNgn: 5500, description: "Bottle." },
    ],
  },
  {
    id: "cocktails",
    title: "Cocktails",
    note: "Bar 12:00–23:00. Happy hour 17:00–19:00.",
    items: [
      { name: "Palm sundown", priceNgn: 8500, description: "Rum, pineapple, lime and bitters." },
      { name: "Lagoon spritz", priceNgn: 8000, description: "Sparkling wine, elderflower and cucumber." },
      { name: "Pepper margarita", priceNgn: 9000, description: "Tequila, lime and a scotch bonnet rim." },
      { name: "Palm wine fizz", priceNgn: 7500, description: "Palm wine, soda and lime." },
    ],
  },
  {
    id: "spirits",
    title: "Spirits and wine",
    items: [
      { name: "House red or white", priceNgn: 7000, description: "By the glass." },
      { name: "Bottle of house wine", priceNgn: 32000, description: "Red, white or rosé." },
      { name: "Gin and tonic", priceNgn: 8000, description: "Local gin, tonic, lime." },
      { name: "Whisky", priceNgn: 9000, description: "House pour, with water or ice." },
    ],
  },
];
