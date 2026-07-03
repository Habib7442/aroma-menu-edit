const fs = require('fs');

const supabaseUrl = 'https://jcezndxjajictaaaaqfx.supabase.co';
const supabaseAnonKey = 'sb_publishable_xf5o5qvPfnPamhY0tn22qA_0oG_H6iw';

const menuData = [
  {
    category: "Breakfast",
    dishes: [
      { name: "Chole Bhature", price: 129 },
      { name: "Aloo Paratha with Sabji", price: 119, is_veg: true },
      { name: "Roti Sabji", price: 89, is_veg: true },
      { name: "Puri Sabji", price: 89, is_veg: true }
    ]
  },
  {
    category: "Sandwich",
    dishes: [
      { name: "Chicken Cheese Grilled Sandwich", price: 159, is_veg: false },
      { name: "Paneer Cheese Grilled Sandwich", price: 139, is_veg: true },
      { name: "Corn Cheese Grilled Sandwich", price: 129, is_veg: true }
    ]
  },
  {
    category: "Beverages",
    dishes: [
      { name: "Cold Coffee", price: 129 },
      { name: "Mango Lassi", price: 119 },
      { name: "Lassi", price: 99 },
      { name: "Butter Milk", price: 89 },
      { name: "Coffee", price: 49 },
      { name: "Masala Tea", price: 39 }
    ]
  },
  {
    category: "Fresh Juice - Seasonal",
    dishes: [
      { name: "Pomegranate Juice", price: 159 },
      { name: "Apple Juice", price: 129 },
      { name: "Mango Juice", price: 129 },
      { name: "Watermelon Juice", price: 119 },
      { name: "Mosambi Juice", price: 119 },
      { name: "Fresh Lime Juice / Soda", variants: [{ name: "Juice", price: 49 }, { name: "Soda", price: 69 }] }
    ]
  },
  {
    category: "Mojito",
    dishes: [
      { name: "Lovers Choice", price: 159 },
      { name: "Blackcurrant Mojito", price: 139 },
      { name: "Blueberry Mojito", price: 129 },
      { name: "Green Apple Mojito", price: 119 },
      { name: "Lemon Mint Mojito", price: 119 },
      { name: "Blue Lagoon Mojito", price: 119 },
      { name: "Virgin Mojito", price: 109 }
    ]
  },
  {
    category: "Milk Shake",
    dishes: [
      { name: "Kitkat Milk Shake", price: 139 },
      { name: "Choclat Milk Shake", price: 139 },
      { name: "Butter Scotch Milk Shake", price: 139 },
      { name: "Mango Milk Shake", price: 139 },
      { name: "Oreo Milk Shake", price: 119 },
      { name: "Strawberry Milk Shake", price: 119 },
      { name: "Vanilla Milk Shake", price: 119 }
    ]
  },
  {
    category: "Falooda",
    dishes: [
      { name: "Butterscotch Falooda", price: 189 },
      { name: "Sahhi Falooda", price: 179 }
    ]
  },
  {
    category: "Ice-cream",
    dishes: [
      { name: "Choclate Ice Cream", price: 129 },
      { name: "Butterscotch Ice Cream", price: 119 },
      { name: "Strawberry Ice Cream", price: 99 },
      { name: "Vanilla Ice Cream", price: 99 }
    ]
  },
  {
    category: "Starter (Non-Veg)",
    dishes: [
      { name: "Andhra Mutton Fry", price: 369, is_veg: false },
      { name: "Hot & Crispy Chicken (4Pcs)", price: 359, is_veg: false },
      { name: "Alfreda Chicken", price: 299, is_veg: false },
      { name: "Chicken 65", price: 299, is_veg: false },
      { name: "Chicken Pan Fried Tikka", price: 289, is_veg: false },
      { name: "Chicken Cheese Balls", price: 279, is_veg: false },
      { name: "Crispy Honey Chilly Chicken", price: 279, is_veg: false },
      { name: "Chicken Popcorn", price: 269, is_veg: false },
      { name: "Dragon Chicken", price: 269, is_veg: false },
      { name: "Chicken Chilly Boneless", price: 259, is_veg: false },
      { name: "Chicken Kofta", price: 259, is_veg: false },
      { name: "Chicken Dry Fry Boneless", price: 259, is_veg: false },
      { name: "Chicken Boneless Strips", price: 259, is_veg: false },
      { name: "Chicken Pakoda", price: 249, is_veg: false },
      { name: "Chicken Hot Wings", price: 239, is_veg: false },
      { name: "Drums of Heaven", price: 219, is_veg: false },
      { name: "Chicken Lollipop", price: 199, is_veg: false },
      { name: "Egg Pakoda", price: 149, is_veg: false }
    ]
  },
  {
    category: "Fish & Prawn Starter",
    dishes: [
      { name: "Fish Finger", price: 359, is_veg: false },
      { name: "Schezwan Prawn Dry", price: 359, is_veg: false },
      { name: "Butter Girlic Prawn", price: 349, is_veg: false },
      { name: "Chilly Prawn Dry", price: 349, is_veg: false },
      { name: "Golden Prawn Dry", price: 349, is_veg: false },
      { name: "Fish Salt & Pepper", price: 319, is_veg: false },
      { name: "Chilly Fish Dry", price: 319, is_veg: false }
    ]
  },
  {
    category: "Starter (Veg)",
    dishes: [
      { name: "Paneer 65", price: 239, is_veg: true },
      { name: "Chilly Paneer Dry", price: 219, is_veg: true },
      { name: "Corn Cheese Ball", price: 209, is_veg: true },
      { name: "Chilly Mushroom Dry", price: 209, is_veg: true },
      { name: "Mushroom Salt & Pepper", price: 209, is_veg: true },
      { name: "Crispy Chilly Babycorn", price: 199, is_veg: true },
      { name: "Paneer Pakoda", price: 189, is_veg: true },
      { name: "Veg Pakoda", price: 159, is_veg: true },
      { name: "Crispy Chilly Potato", price: 149, is_veg: true },
      { name: "French Fry", price: 129, is_veg: true }
    ]
  },
  {
    category: "Workout Special",
    dishes: [
      { name: "Protein Smoothie", price: 219, description: "Whey Protein 50grm, Oats 50 grm, 2 Bananas, Skimmed Milk 150 ml, 2 Dates & Jaggery (Approx. 61% Protein, 20% Fat, 19% Carb = 144kcal)" },
      { name: "Dry fruit Smoothie", price: 199, description: "Dry Fruits 100grm, Oats 20 grm, 1 Banana, Skimmed Milk 150 ml & Jaggery (Approx. 41% Protein, 25% Fat, 34% Carb = 144kcal)" },
      { name: "Chicken Salad", price: 199, is_veg: false, description: "Approx. 11% Carb, 60% Fat, 29% Protein = 417 kcal" },
      { name: "Paneer Salad", price: 189, is_veg: true, description: "Approx. 7% Carb, 42% Fat, 51% Protein" },
      { name: "Banana Milkshake", price: 139, description: "Approx. 68% Protein, 2% Fat, 30% Carb = 145kcal" },
      { name: "Scrambled Eggs", price: 69, is_veg: false, description: "Approx. 4% Carb, 70% Fat, 26% Protein = 199 kcal" },
      { name: "Boiled Eggs", price: 49, is_veg: false, description: "Approx. 3% Carb, 63% Fat, 34% Protein = 77 kcal" }
    ]
  },
  {
    category: "Tandoor Tikka & Kabab",
    dishes: [
      { name: "Tandoori Platter", variants: [{ name: "Half", price: 699 }, { name: "Full", price: 1209 }] },
      { name: "Tandoori Chicken", variants: [{ name: "Half", price: 290 }, { name: "Full", price: 499 }] },
      { name: "Afgani Chicken", variants: [{ name: "Half", price: 250 }, { name: "Full", price: 489 }] },
      { name: "Smokey Chicken", variants: [{ name: "Half", price: 250 }, { name: "Full", price: 469 }] },
      { name: "Chicken BBQ", variants: [{ name: "Half", price: 250 }, { name: "Full", price: 489 }] },
      { name: "Reshmi Kabab", price: 289 },
      { name: "Malai Kabab", price: 279 },
      { name: "Harigali Kabab", price: 250 },
      { name: "Chicken Tikka", price: 249 },
      { name: "Paneer Tikka", price: 239, is_veg: true },
      { name: "Mushroom Tikka", price: 239, is_veg: true },
      { name: "Kathi Chicken Roll", price: 159 },
      { name: "Chicken Roll", price: 139 },
      { name: "Pancer Roll", price: 99, is_veg: true }
    ]
  },
  {
    category: "Salad & Raita",
    dishes: [
      { name: "Mix Raita", price: 79, is_veg: true },
      { name: "Green Salad", price: 60, is_veg: true },
      { name: "Onion Salad", price: 50, is_veg: true }
    ]
  },
  {
    category: "Assorted Bread",
    dishes: [
      { name: "Paneer Kulcha", price: 120, is_veg: true },
      { name: "Salad Masala Kulcha", price: 129, is_veg: true },
      { name: "Cheese Naan", price: 99, is_veg: true },
      { name: "Butter Garlic Naan", price: 89, is_veg: true },
      { name: "Butter Naan", price: 79, is_veg: true },
      { name: "Lachha Paratha", price: 59, is_veg: true },
      { name: "Tandoori Butter Roti", price: 30, is_veg: true }
    ]
  },
  {
    category: "Biryani Rice & Pulao",
    dishes: [
      { name: "Mutton Matka Biryani", price: 350, is_veg: false },
      { name: "Chicken Matka Biryani", price: 309, is_veg: false },
      { name: "Mutton Dum Birgani", variants: [{ name: "Half", price: 189 }, { name: "Full", price: 339 }], is_veg: false },
      { name: "Chicken Dum Biryani", variants: [{ name: "Half", price: 149 }, { name: "Full", price: 269 }], is_veg: false },
      { name: "Eqq Biryani", variants: [{ name: "Half", price: 119 }, { name: "Full", price: 200 }], is_veg: false },
      { name: "Pancer Biryani", variants: [{ name: "Half", price: 119 }, { name: "Full", price: 200 }], is_veg: true },
      { name: "Yakhni Mutton Pulao", price: 249, is_veg: false },
      { name: "Pancer Pulao", price: 159, is_veg: true },
      { name: "Veq Pulao", price: 149, is_veg: true },
      { name: "Peas Pulao", price: 139, is_veg: true },
      { name: "Jeera Rice", price: 129, is_veg: true },
      { name: "Steam Rice", price: 99, is_veg: true }
    ]
  },
  {
    category: "Main Course Chicken",
    dishes: [
      { name: "Chicken Champaran", price: 349, is_veg: false },
      { name: "Zatrani Chicken", price: 349, is_veg: false },
      { name: "Aaani Chicken Masala", price: 349, is_veg: false },
      { name: "Tandoori Chicken Masala", price: 330, is_veg: false },
      { name: "Chicken Butter Masala Boneless", price: 330, is_veg: false },
      { name: "Chicken Butter Masala", price: 320, is_veg: false },
      { name: "Puniabi Chicken", price: 320, is_veg: false },
      { name: "Chicken Sahi Korma", price: 300, is_veg: false },
      { name: "Chicken Tikka Masala", price: 299, is_veg: false },
      { name: "Patiyala Chicken", price: 289, is_veg: false },
      { name: "Chicken Masala", price: 289, is_veg: false },
      { name: "Chicken Bharta", price: 289, is_veg: false },
      { name: "Chicken Lababdar", price: 280, is_veg: false },
      { name: "Kadai Chicken", price: 279, is_veg: false },
      { name: "Chicken Kosha", price: 279, is_veg: false },
      { name: "Chicken Dopyaza", price: 279, is_veg: false },
      { name: "Chicken Curry", price: 249, is_veg: false }
    ]
  },
  {
    category: "Main Course Mutton",
    dishes: [
      { name: "Mutton Champaran", price: 550, is_veg: false },
      { name: "Mutton Rogan Josh", price: 510, is_veg: false },
      { name: "Mutton Korma", price: 390, is_veg: false },
      { name: "Mutton Masala", price: 380, is_veg: false },
      { name: "Mutton Bhuna", price: 370, is_veg: false },
      { name: "Mutton Curry", price: 350, is_veg: false }
    ]
  },
  {
    category: "Main Course Fish & Prawn",
    dishes: [
      { name: "Fish Tomato Gravy", price: 369, is_veg: false },
      { name: "Prawn Tomato Gravy", price: 359, is_veg: false },
      { name: "Fish Masala", price: 349, is_veg: false },
      { name: "Prawn Masala", price: 339, is_veg: false }
    ]
  },
  {
    category: "Main Course Veg",
    dishes: [
      { name: "Pancer Malai Kofta", price: 249, is_veg: true },
      { name: "Pancer Lababdar", price: 249, is_veg: true },
      { name: "Pancer Butter Masala", price: 239, is_veg: true },
      { name: "Pancer Sahi Korma", price: 239, is_veg: true },
      { name: "Pancer Dopyaza", price: 229, is_veg: true },
      { name: "Kadai Paneer", price: 229, is_veg: true },
      { name: "Matar Paneer", price: 229, is_veg: true },
      { name: "Mushroom Masala", price: 239, is_veg: true },
      { name: "Veg Jaipuri", price: 209, is_veg: true },
      { name: "Dal Makhani", price: 150, is_veg: true },
      { name: "Mix Veg", price: 199, is_veg: true },
      { name: "Dal Tadka", price: 139, is_veg: true },
      { name: "Veg Jhal Freezi", price: 199, is_veg: true },
      { name: "Dal fry", price: 120, is_veg: true },
      { name: "Rajma Masala", price: 189, is_veg: true }
    ]
  },
  {
    category: "Main Course Egg",
    dishes: [
      { name: "Egg Curry", price: 159, is_veg: false },
      { name: "Egg Bhurji", price: 89, is_veg: false },
      { name: "Cheese Omlotte", price: 99, is_veg: false },
      { name: "Veg Masala Omlotte", price: 79, is_veg: false },
      { name: "Plain Omlotte", price: 59, is_veg: false },
      { name: "Pl Egg Tadka", price: 160, is_veg: false }
    ]
  },
  {
    category: "Chinese (Fish & Prawn)",
    dishes: [
      { name: "Prawn Schezwan Gravy", price: 369, is_veg: false },
      { name: "Prawn Chilly Gravy", price: 359, is_veg: false },
      { name: "Garlic Fish Gravy", price: 349, is_veg: false },
      { name: "Soup Chilly Fish Gravy", price: 339, is_veg: false }
    ]
  },
  {
    category: "Soup",
    dishes: [
      { name: "Mutton Paya Soup", price: 189, is_veg: false },
      { name: "Cream of Mushroom", price: 129, is_veg: true },
      { name: "Noodles Soup", variants: [{ name: "Veg", price: 100 }, { name: "Chicken", price: 130 }] },
      { name: "Tomato Soup", variants: [{ name: "Veg", price: 100 }, { name: "Chicken", price: 130 }] },
      { name: "Manchow Soup", variants: [{ name: "Veg", price: 100 }, { name: "Chicken", price: 130 }] },
      { name: "Hot & Sour Soup", variants: [{ name: "Veg", price: 100 }, { name: "Chicken", price: 130 }] },
      { name: "Clear Soup", variants: [{ name: "Veg", price: 89 }, { name: "Chicken", price: 109 }] }
    ]
  },
  {
    category: "Chinese (Chicken)",
    dishes: [
      { name: "Schezwan Chicken Gravy", price: 279, is_veg: false },
      { name: "Garlic Chicken Gravy", price: 279, is_veg: false },
      { name: "Chilly Chicken Gravy", price: 269, is_veg: false },
      { name: "Chicken Manchurian Gravy", price: 269, is_veg: false }
    ]
  },
  {
    category: "Momos",
    dishes: [
      { name: "Friendship Combo Momo", price: 379 },
      { name: "Tandoori Momo", variants: [{ name: "Veg", price: 120 }, { name: "Chicken", price: 149 }] },
      { name: "Afgani Momo", variants: [{ name: "Veg", price: 120 }, { name: "Chicken", price: 149 }] },
      { name: "Butter Toasted Momo", variants: [{ name: "Veg", price: 120 }, { name: "Chicken", price: 149 }] },
      { name: "Chilly Garlic Momo", variants: [{ name: "Veg", price: 119 }, { name: "Chicken", price: 139 }] },
      { name: "Schezwan Momo", variants: [{ name: "Veg", price: 119 }, { name: "Chicken", price: 139 }] },
      { name: "Pan Fried Momo", variants: [{ name: "Veg", price: 119 }, { name: "Chicken", price: 139 }] },
      { name: "Deep Fried Momo", variants: [{ name: "Veg", price: 89 }, { name: "Chicken", price: 100 }] },
      { name: "Steam Momo", variants: [{ name: "Veg", price: 79 }, { name: "Chicken", price: 99 }] }
    ]
  },
  {
    category: "Chinese (Veg)",
    dishes: [
      { name: "Schezwan Paneer Gravy", price: 259, is_veg: true },
      { name: "Chilly Mushroom Gravy", price: 249, is_veg: true },
      { name: "Chilly Paneer Gravy", price: 249, is_veg: true },
      { name: "Veg Manchurian Gravy", price: 220, is_veg: true }
    ]
  },
  {
    category: "Pasta & Chopsuey",
    dishes: [
      { name: "White Sauce Pasta", variants: [{ name: "Veg", price: 249 }, { name: "Chicken", price: 299 }] },
      { name: "Red Sauce Pasta", variants: [{ name: "Veg", price: 249 }, { name: "Chicken", price: 299 }] },
      { name: "American Chopsuey", variants: [{ name: "Veg", price: 199 }, { name: "Chicken", price: 229 }] },
      { name: "Chinese Chopsuey", variants: [{ name: "Veg", price: 199 }, { name: "Chicken", price: 229 }] }
    ]
  },
  {
    category: "Noodles",
    dishes: [
      { name: "Hakka Noodles", variants: [{ name: "Veg", price: 120 }, { name: "Egg", price: 149 }, { name: "Chicken", price: 169 }, { name: "Mix", price: 199 }] },
      { name: "Chilly Garlic Noodles", variants: [{ name: "Veg", price: 149 }, { name: "Egg", price: 169 }, { name: "Chicken", price: 189 }, { name: "Mix", price: 209 }] },
      { name: "Schezwan Noodles", variants: [{ name: "Veg", price: 159 }, { name: "Egg", price: 179 }, { name: "Chicken", price: 199 }, { name: "Mix", price: 219 }] },
      { name: "Singapore Noodles", variants: [{ name: "Veg", price: 169 }, { name: "Egg", price: 189 }, { name: "Chicken", price: 209 }, { name: "Mix", price: 229 }] }
    ]
  },
  {
    category: "Fried Rice",
    dishes: [
      { name: "Schezwan Rice", variants: [{ name: "Veg", price: 159 }, { name: "Egg", price: 179 }, { name: "Chicken", price: 199 }, { name: "Mix", price: 219 }] },
      { name: "Singapore Rice", variants: [{ name: "Veg", price: 149 }, { name: "Egg", price: 169 }, { name: "Chicken", price: 189 }, { name: "Mix", price: 209 }] },
      { name: "Chilly Garlic Rice", variants: [{ name: "Veg", price: 149 }, { name: "Egg", price: 169 }, { name: "Chicken", price: 189 }, { name: "Mix", price: 209 }] },
      { name: "Plain Fried Rice", variants: [{ name: "Veg", price: 139 }, { name: "Egg", price: 150 }, { name: "Chicken", price: 179 }, { name: "Mix", price: 199 }] }
    ]
  },
  {
    category: "Drinks & Desserts",
    dishes: [
      { name: "Masala Coke", price: 79 },
      { name: "Coke / Sprite 300ml", price: 30 },
      { name: "Redbull", price: 160, description: "Redbull Energy Drink" },
      { name: "Coolberg", price: 99, description: "Non-alcoholic beer" },
      { name: "Ocean", price: 60, description: "Fruit water" },
      { name: "Mineral Water", price: 20 },
      { name: "Sahi Tukda", price: 199, is_veg: true },
      { name: "Puding", price: 189, is_veg: true },
      { name: "Fruit Salad With Ice cream", price: 189, is_veg: true },
      { name: "Mix Fruit Salad", price: 159, is_veg: true },
      { name: "Gulab Jamun With Ice cream", price: 139, is_veg: true },
      { name: "Gulab Jamun", price: 69, is_veg: true }
    ]
  },
  {
    category: "Chinese Combo",
    dishes: [
      { name: "Chicken Fried Rice + Chicken Lollipop Dry", price: 239, is_veg: false },
      { name: "Chicken Hakka Noodles + Chicken Lollipop Dry", price: 239, is_veg: false },
      { name: "Chicken Manchurian + Egg Hakka Noodles", price: 199, is_veg: false },
      { name: "Chilly Chicken Gravy + Egg Fried Rice", price: 199, is_veg: false },
      { name: "Veg Manchurian + Veg Hakka Noodles", price: 189, is_veg: true },
      { name: "Chilly Paneer + Veg Fried Rice", price: 189, is_veg: true }
    ]
  },
  {
    category: "Indian Combo",
    dishes: [
      { name: "Mutton Yakni Pulao + Mutton Bhuna", price: 388, is_veg: false },
      { name: "Chicken Biryani + Tandoori Chicken", price: 299, is_veg: false },
      { name: "Chicken Butter Masala + Butter Naan", price: 269, is_veg: false },
      { name: "Chicken Tikka Masala + Jeera Rice", price: 250, is_veg: false },
      { name: "Chicken Butter Masala + Tandoori Butter Roti", price: 250, is_veg: false },
      { name: "Chicken Khosha + Jeera Rice", price: 249, is_veg: false },
      { name: "Paneer Butter Masala + Butter Naan", price: 229, is_veg: true },
      { name: "Kadai Paneer + Jeera Rice", price: 219, is_veg: true },
      { name: "Paneer Butter Masala + Tandoori Butter Roti", price: 209, is_veg: true }
    ]
  }
];

async function seedData() {
  console.log("Seeding menu data to Supabase...");
  
  for (let i = 0; i < menuData.length; i++) {
    const item = menuData[i];
    console.log(`Inserting category: ${item.category}...`);
    
    // Insert category
    const catResponse = await fetch(`${supabaseUrl}/rest/v1/categories`, {
      method: 'POST',
      headers: {
        'apikey': supabaseAnonKey,
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        name: item.category,
        order_index: i
      })
    });
    
    if (!catResponse.ok) {
      const errorText = await catResponse.text();
      console.error(`Error inserting category ${item.category}:`, errorText);
      continue;
    }
    
    const catResult = await catResponse.json();
    const categoryId = catResult[0].id;
    console.log(`Category ${item.category} inserted with ID: ${categoryId}`);
    
    // Format dishes
    const dishesToInsert = item.dishes.map((dish, dishIdx) => {
      return {
        category_id: categoryId,
        name: dish.name,
        description: dish.description || null,
        price: dish.price !== undefined ? dish.price : null,
        variants: dish.variants ? JSON.stringify(dish.variants) : null,
        is_veg: dish.is_veg !== undefined ? dish.is_veg : null,
        order_index: dishIdx
      };
    });
    
    console.log(`Inserting ${dishesToInsert.length} dishes for ${item.category}...`);
    const dishResponse = await fetch(`${supabaseUrl}/rest/v1/dishes`, {
      method: 'POST',
      headers: {
        'apikey': supabaseAnonKey,
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dishesToInsert)
    });
    
    if (!dishResponse.ok) {
      const errorText = await dishResponse.text();
      console.error(`Error inserting dishes for category ${item.category}:`, errorText);
    } else {
      console.log(`Successfully inserted dishes for ${item.category}`);
    }
  }
  
  console.log("Seeding complete!");
}

seedData().catch(console.error);
