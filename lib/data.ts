export const restaurant = {
  name: "Global Village BBQ",
  tagline: "Global Fire · Desi Desire",
  address: "Global Village BBQ, Bata Chowk, C Block Gulgasht Colony, Multan",
  phone: "0312 8983333",
  phone2: "0308 8983333",
  email: "globalvillagemux@gmail.com",
  hours: "12:00 PM – 2:00 AM",
  instagram: "https://instagram.com/globalvillagemux",
  facebook: "https://facebook.com/globalvillagerest",
  tiktok: "https://tiktok.com/@globalvillagebbq",
}

export type CartItem = { id: number; name: string; price: number; quantity: number }

export const featured = [
  { id: 1, name: "Chicken Tikka", tag: "Bestseller", price: "Rs 399", priceNum: 399, description: "Succulent chicken marinated in spices, grilled over live flame", imgQuery: "chicken tikka grilled spices" },
  { id: 2, name: "Mutton Karahi", tag: "Must Try", price: "Rs 1,800", priceNum: 1800, description: "Tender mutton slow-cooked in a rich spiced karahi gravy", imgQuery: "mutton karahi Pakistani" },
  { id: 3, name: "Seekh Kabab", tag: "Fan Favourite", price: "Rs 700", priceNum: 700, description: "4pcs spiced minced meat skewers grilled to smoky perfection", imgQuery: "seekh kebab grill" },
  { id: 4, name: "Matka Biryani", tag: "Signature", price: "Rs 1,800", priceNum: 1800, description: "Aromatic basmati rice with tender mutton cooked in a clay pot", imgQuery: "matka biryani clay pot" },
]

export const menuCategories = [
  {
    category: "Appetizers", emoji: "🍗",
    items: [
      { id: 101, name: "Chicken Cheese Balls", price: "Rs 400", priceNum: 400, description: "Cheese-filled chicken balls deep-fried to perfection", imgQuery: "chicken cheese balls fried" },
      { id: 102, name: "Chicken Chilli Dry", price: "Rs 500", priceNum: 500, description: "Spicy chicken stir-fried with bell peppers and tangy sauce", imgQuery: "chicken chilli dry" },
      { id: 103, name: "Chicken Drumstick & Pati", price: "Rs 600", priceNum: 600, description: "Juicy drumsticks served with flavorful pati chicken", imgQuery: "chicken drumstick fried" },
      { id: 104, name: "Chicken Pakora", price: "Rs 300", priceNum: 300, description: "Crispy spiced chicken fritters with chutney", imgQuery: "chicken pakora crispy" },
      { id: 105, name: "French Fries", price: "Rs 250", priceNum: 250, description: "Golden crispy fries perfect as a snack or side", imgQuery: "golden french fries" },
    ]
  },
  {
    category: "BBQ & Grill", emoji: "🔥",
    items: [
      { id: 201, name: "Chicken Tikka", price: "Rs 399", priceNum: 399, description: "Succulent chicken marinated in spices and grilled", imgQuery: "chicken tikka grilled" },
      { id: 202, name: "Malai Boti", price: "Rs 450", priceNum: 450, description: "Creamy tender chicken in a rich marinade, grilled", imgQuery: "malai boti kebab" },
      { id: 203, name: "Seekh Kabab (4pcs)", price: "Rs 700", priceNum: 700, description: "Spiced minced meat skewers grilled over live flame", imgQuery: "seekh kebab skewer" },
      { id: 204, name: "BBQ Platter", price: "Rs 1,200", priceNum: 1200, description: "Mixed BBQ platter with tikka, boti, and kebabs", imgQuery: "BBQ platter mixed grill" },
      { id: 205, name: "Malai Chicken Boti", price: "Rs 950", priceNum: 950, description: "Juicy chicken boti with creamy malai sauce", imgQuery: "malai chicken boti" },
    ]
  },
  {
    category: "Karahi & Handi", emoji: "🫕",
    items: [
      { id: 301, name: "Mutton Karahi", price: "Rs 1,800", priceNum: 1800, description: "Tender mutton in a spicy karahi gravy with naan", imgQuery: "mutton karahi Pakistani" },
      { id: 302, name: "Mutton Achari Karahi", price: "Rs 1,800", priceNum: 1800, description: "Mutton with pickling spices for a tangy kick", imgQuery: "achari karahi spices" },
      { id: 303, name: "Mutton Handi", price: "Rs 1,800", priceNum: 1800, description: "Slow-cooked mutton in rich flavourful handi gravy", imgQuery: "mutton handi Pakistani" },
      { id: 304, name: "Mutton White Handi", price: "Rs 2,400", priceNum: 2400, description: "Delicate mutton in a creamy white gravy", imgQuery: "white karahi creamy" },
      { id: 305, name: "Mutton Rasala Handi", price: "Rs 1,800", priceNum: 1800, description: "Mutton in a rich spicy rasala gravy", imgQuery: "mutton handi gravy" },
      { id: 306, name: "Afghani Karahi", price: "Rs 1,800", priceNum: 1800, description: "Signature Afghani-style karahi with smoky notes", imgQuery: "afghani karahi chicken" },
    ]
  },
  {
    category: "Chinese", emoji: "🥢",
    items: [
      { id: 401, name: "Chicken Manchurian", price: "Rs 950", priceNum: 950, description: "Chicken in a spicy tangy Manchurian sauce with rice", imgQuery: "chicken manchurian sauce" },
      { id: 402, name: "Global Village Special Chicken", price: "Rs 1,600", priceNum: 1600, description: "Signature dish — chicken in a special spice blend", imgQuery: "special Chinese chicken" },
      { id: 403, name: "Chicken Chowmein", price: "Rs 550", priceNum: 550, description: "Stir-fried noodles with chicken and vegetables", imgQuery: "chicken chow mein noodles" },
      { id: 404, name: "Vegetable Chowmein", price: "Rs 500", priceNum: 500, description: "Tossed noodles with fresh garden vegetables", imgQuery: "vegetable chow mein" },
      { id: 405, name: "Thai Chowmein", price: "Rs 600", priceNum: 600, description: "Noodles with Thai spices and vegetables", imgQuery: "thai noodles stir fry" },
    ]
  },
  {
    category: "Rice & Biryani", emoji: "🍚",
    items: [
      { id: 501, name: "Mutton Biryani", price: "Rs 1,800", priceNum: 1800, description: "Fragrant basmati rice layered with tender mutton", imgQuery: "mutton biryani basmati" },
      { id: 502, name: "Matka Biryani", price: "Rs 1,800", priceNum: 1800, description: "Slow-cooked biryani in a sealed clay pot", imgQuery: "matka biryani clay pot" },
      { id: 503, name: "Chicken Biryani", price: "Rs 950", priceNum: 950, description: "Aromatic rice with spiced chicken pieces", imgQuery: "chicken biryani" },
      { id: 504, name: "Chicken Fried Rice", price: "Rs 650", priceNum: 650, description: "Wok-tossed rice with chicken and vegetables", imgQuery: "chicken fried rice" },
      { id: 505, name: "Steam Raan", price: "Rs 2,800", priceNum: 2800, description: "Whole slow-steamed mutton leg — a showstopper", imgQuery: "steam raan mutton leg" },
    ]
  },
  {
    category: "Soups", emoji: "🍲",
    items: [
      { id: 601, name: "Chicken Corn Soup", price: "Rs 500", priceNum: 500, description: "Creamy chicken soup with sweet corn and spring onions", imgQuery: "chicken corn soup bowl" },
      { id: 602, name: "Hot & Sour Soup", price: "Rs 500", priceNum: 500, description: "Spicy tangy soup with vegetables and chicken", imgQuery: "hot sour soup" },
      { id: 603, name: "Chicken Thai Soup", price: "Rs 600", priceNum: 600, description: "Fragrant soup with coconut milk and Thai spices", imgQuery: "thai coconut chicken soup" },
      { id: 604, name: "Global Village Special Soup", price: "Rs 950", priceNum: 950, description: "Rich house-special soup with fresh vegetables", imgQuery: "special soup bowl restaurant" },
    ]
  },
  {
    category: "Salads", emoji: "🥗",
    items: [
      { id: 701, name: "Fruit Salad", price: "Rs 450", priceNum: 450, description: "Colourful fresh fruits drizzled with honey", imgQuery: "fresh fruit salad bowl" },
      { id: 702, name: "Mix Salad Platter", price: "Rs 400", priceNum: 400, description: "Seasonal vegetables, a light refreshing start", imgQuery: "mixed salad platter" },
      { id: 703, name: "Pineapple Salad", price: "Rs 300", priceNum: 300, description: "Sweet pineapple chunks in a tangy dressing", imgQuery: "pineapple salad fresh" },
      { id: 704, name: "Raita", price: "Rs 200", priceNum: 200, description: "Cool yogurt with cucumber and spices", imgQuery: "raita yogurt cucumber" },
    ]
  },
  {
    category: "Desserts", emoji: "🍮",
    items: [
      { id: 801, name: "Gulab Jamun", price: "Rs 250", priceNum: 250, description: "Soft milk dumplings in sweet rose syrup", imgQuery: "gulab jamun syrup" },
      { id: 802, name: "Kheer", price: "Rs 300", priceNum: 300, description: "Creamy rice pudding with cardamom and nuts", imgQuery: "kheer rice pudding" },
      { id: 803, name: "Ice Cream", price: "Rs 350", priceNum: 350, description: "Two scoops of your favourite flavour", imgQuery: "ice cream two scoops" },
      { id: 804, name: "Fruit Trifle", price: "Rs 400", priceNum: 400, description: "Layered dessert with cream, fruit, and sponge", imgQuery: "fruit trifle dessert" },
    ]
  },
  {
    category: "Beverages", emoji: "🥤",
    items: [
      { id: 901, name: "Fresh Lemonade", price: "Rs 200", priceNum: 200, description: "Ice cold freshly squeezed lemonade", imgQuery: "fresh lemonade glass" },
      { id: 902, name: "Mango Shake", price: "Rs 280", priceNum: 280, description: "Thick creamy mango milkshake", imgQuery: "mango milkshake" },
      { id: 903, name: "Cold Drink 500ml", price: "Rs 100", priceNum: 100, description: "Your choice of cold beverage", imgQuery: "cold drink can" },
      { id: 904, name: "Water", price: "Rs 50", priceNum: 50, description: "Chilled mineral water", imgQuery: "water bottle glass" },
    ]
  },
]
