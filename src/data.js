// Demo data only. Prices and aisles are made up for the class demo.

export const stores = [
  { id: 'aldi', name: 'Aldi', town: 'Willimantic', miles: 1.2, aisles: 6 },
  { id: 'pricechopper', name: 'Price Chopper', town: 'Willimantic', miles: 1.6, aisles: 10 },
  { id: 'stopshop', name: 'Stop & Shop', town: 'Mansfield', miles: 4.8, aisles: 12 },
  { id: 'walmart', name: 'Walmart', town: 'North Windham', miles: 3.9, aisles: 14 },
];

// price per store (null = not carried), aisle per store
export const items = [
  { id: 'eggs', name: 'Large eggs', size: '12 ct', cat: 'Dairy & eggs',
    price: { aldi: 2.89, pricechopper: 3.49, stopshop: 3.99, walmart: 3.12 },
    aisle: { aldi: 6, pricechopper: 9, stopshop: 11, walmart: 13 } },
  { id: 'milk', name: 'Whole milk', size: '1 gal', cat: 'Dairy & eggs',
    price: { aldi: 3.29, pricechopper: 3.79, stopshop: 4.29, walmart: 3.48 },
    aisle: { aldi: 6, pricechopper: 9, stopshop: 11, walmart: 13 } },
  { id: 'chicken', name: 'Boneless chicken breast', size: 'per lb', cat: 'Meat',
    price: { aldi: 2.99, pricechopper: 3.49, stopshop: 4.49, walmart: 3.27 },
    aisle: { aldi: 5, pricechopper: 10, stopshop: 12, walmart: 14 } },
  { id: 'beef', name: 'Ground beef 80/20', size: 'per lb', cat: 'Meat',
    price: { aldi: 4.79, pricechopper: 5.29, stopshop: 5.99, walmart: 4.97 },
    aisle: { aldi: 5, pricechopper: 10, stopshop: 12, walmart: 14 } },
  { id: 'rice', name: 'Long grain white rice', size: '2 lb', cat: 'Pantry',
    price: { aldi: 1.79, pricechopper: 2.49, stopshop: 2.79, walmart: 1.98 },
    aisle: { aldi: 3, pricechopper: 4, stopshop: 5, walmart: 6 } },
  { id: 'pasta', name: 'Spaghetti', size: '1 lb', cat: 'Pantry',
    price: { aldi: 0.95, pricechopper: 1.29, stopshop: 1.49, walmart: 1.12 },
    aisle: { aldi: 3, pricechopper: 4, stopshop: 5, walmart: 6 } },
  { id: 'sauce', name: 'Marinara sauce', size: '24 oz', cat: 'Pantry',
    price: { aldi: 1.89, pricechopper: 2.99, stopshop: 3.49, walmart: 2.24 },
    aisle: { aldi: 3, pricechopper: 4, stopshop: 5, walmart: 6 } },
  { id: 'bread', name: 'Whole wheat bread', size: '20 oz', cat: 'Bakery',
    price: { aldi: 1.85, pricechopper: 2.99, stopshop: 3.29, walmart: 2.18 },
    aisle: { aldi: 2, pricechopper: 2, stopshop: 2, walmart: 3 } },
  { id: 'onions', name: 'Yellow onions', size: '3 lb bag', cat: 'Produce',
    price: { aldi: 2.49, pricechopper: 2.99, stopshop: 3.49, walmart: 2.77 },
    aisle: { aldi: 1, pricechopper: 1, stopshop: 1, walmart: 1 } },
  { id: 'bananas', name: 'Bananas', size: 'per lb', cat: 'Produce',
    price: { aldi: 0.44, pricechopper: 0.59, stopshop: 0.69, walmart: 0.52 },
    aisle: { aldi: 1, pricechopper: 1, stopshop: 1, walmart: 1 } },
  { id: 'cheese', name: 'Shredded mozzarella', size: '8 oz', cat: 'Dairy & eggs',
    price: { aldi: 2.15, pricechopper: 2.79, stopshop: 3.19, walmart: 2.42 },
    aisle: { aldi: 6, pricechopper: 9, stopshop: 11, walmart: 13 } },
  { id: 'tortillas', name: 'Flour tortillas', size: '10 ct', cat: 'Bakery',
    price: { aldi: null, pricechopper: 2.69, stopshop: 2.99, walmart: 2.28 },
    aisle: { aldi: null, pricechopper: 3, stopshop: 4, walmart: 5 } },
  { id: 'salsa', name: 'Medium salsa', size: '16 oz', cat: 'Pantry',
    price: { aldi: 1.99, pricechopper: 3.29, stopshop: 3.49, walmart: 2.48 },
    aisle: { aldi: 3, pricechopper: 3, stopshop: 4, walmart: 5 } },
  { id: 'cilantro', name: 'Cilantro', size: 'bunch', cat: 'Produce',
    price: { aldi: null, pricechopper: 0.99, stopshop: 1.29, walmart: 0.88 },
    aisle: { aldi: null, pricechopper: 1, stopshop: 1, walmart: 1 } },
  { id: 'coffee', name: 'Ground coffee', size: '12 oz', cat: 'Pantry',
    price: { aldi: 4.99, pricechopper: 7.49, stopshop: 7.99, walmart: 5.97 },
    aisle: { aldi: 4, pricechopper: 6, stopshop: 7, walmart: 8 } },
  { id: 'oats', name: 'Old fashioned oats', size: '42 oz', cat: 'Pantry',
    price: { aldi: 3.49, pricechopper: 4.99, stopshop: 5.49, walmart: 3.88 },
    aisle: { aldi: 4, pricechopper: 6, stopshop: 7, walmart: 8 } },
];

export const aisleNames = {
  1: 'Produce', 2: 'Bakery', 3: 'Pantry', 4: 'Pantry', 5: 'Pantry', 6: 'Pantry',
};

export const deals = [
  { id: 'd1', store: 'pricechopper', title: '$1 off any 2 lb bag of rice', sponsored: true, premium: false },
  { id: 'd2', store: 'walmart', title: 'Buy one, get one 50% off pasta sauce', sponsored: true, premium: false },
  { id: 'd3', store: 'stopshop', title: '20% off chicken breast this weekend', sponsored: false, premium: true },
  { id: 'd4', store: 'aldi', title: 'Produce bundle: onions, bananas and cilantro for $3.49', sponsored: false, premium: true },
  { id: 'd5', store: 'pricechopper', title: 'Price drop: Ground coffee now $6.49', sponsored: false, premium: true },
];

export const storeById = Object.fromEntries(stores.map((s) => [s.id, s]));

export function cheapestFor(item) {
  let best = null;
  for (const s of stores) {
    const p = item.price[s.id];
    if (p == null) continue;
    if (!best || p < best.price) best = { store: s, price: p };
  }
  return best;
}

export function money(n) {
  return '$' + n.toFixed(2);
}
