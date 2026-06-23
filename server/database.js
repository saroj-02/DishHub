import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error('❌ MONGODB_URI is not defined in .env file!');
  process.exit(1);
}

// Connect to MongoDB Atlas
mongoose.connect(mongoUri)
  .then(() => {
    console.log('🍃 Connected to MongoDB Atlas successfully.');
    initializeDatabase();
  })
  .catch((err) => {
    console.error('❌ Error connecting to MongoDB Atlas:', err.message);
  });

// Schema definition
const dishSchema = new mongoose.Schema({
  dishId: { type: String, required: true, unique: true, index: true },
  dishName: { type: String, required: true },
  imageUrl: { type: String, required: true },
  isPublished: { type: Boolean, default: true },
  ingredients: { type: [String], default: [] },
  recipe: { type: [String], default: [] }
});

const Dish = mongoose.model('Dish', dishSchema);

// 30 unique dishes seed data
const initialDishes = [
  {
    dishId: "1",
    dishName: "Lashkari Tomato Bhajiya",
    imageUrl: "https://images.unsplash.com/photo-1666190091191-0cd0c5c8c5b5?w=500",
    isPublished: true,
    ingredients: [
      "Ripe Tomatoes",
      "Gram Flour (Besan)",
      "Rice Flour",
      "Green Chillies",
      "Ginger Paste",
      "Ajwain",
      "Turmeric Powder",
      "Red Chilli Powder",
      "Fresh Coriander",
      "Oil for frying",
      "Salt"
    ],
    recipe: [
      "Slice the tomatoes into round thick discs.",
      "In a bowl, mix gram flour, rice flour, spices, and chopped coriander to make a thick batter with water.",
      "Heat oil in a pan on medium-high heat.",
      "Dip tomato slices in the batter, coating them evenly.",
      "Deep fry until golden brown and crispy. Serve hot with chutney."
    ]
  },
  {
    dishId: "2",
    dishName: "Paneer Butter Masala",
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500",
    isPublished: true,
    ingredients: [
      "Paneer (Cottage Cheese)",
      "Butter",
      "Onions",
      "Tomatoes",
      "Cashews",
      "Ginger-Garlic Paste",
      "Heavy Cream",
      "Kasuri Methi",
      "Garam Masala",
      "Red Chilli Powder",
      "Salt"
    ],
    recipe: [
      "Saute onions, tomatoes, and cashews, then blend into a smooth paste.",
      "Heat butter, add ginger-garlic paste and the blended gravy.",
      "Add spices and cook until oil separates.",
      "Add paneer cubes and simmer for 5 minutes.",
      "Stir in heavy cream and crushed kasuri methi before serving."
    ]
  },
  {
    dishId: "3",
    dishName: "Margherita Pizza",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    isPublished: true,
    ingredients: [
      "Pizza Dough",
      "San Marzano Tomato Sauce",
      "Fresh Mozzarella Cheese",
      "Fresh Basil Leaves",
      "Extra Virgin Olive Oil",
      "Sea Salt"
    ],
    recipe: [
      "Preheat oven to 450°F (230°C) with a pizza stone inside.",
      "Stretch dough into a round shape on parchment paper.",
      "Spread a thin layer of tomato sauce over the dough.",
      "Distribute fresh mozzarella slices and half of the basil leaves.",
      "Bake for 10-12 minutes until crust is golden. Top with remaining basil and drizzle olive oil."
    ]
  },
  {
    dishId: "4",
    dishName: "Spaghetti Carbonara",
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500",
    isPublished: false,
    ingredients: [
      "Spaghetti",
      "Pancetta or Guanciale",
      "Egg Yolks",
      "Pecorino Romano Cheese",
      "Black Pepper",
      "Salt"
    ],
    recipe: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Cook chopped pancetta in a pan until crispy, then remove from heat.",
      "Whisk egg yolks, grated Pecorino Romano, and lots of black pepper in a bowl.",
      "Toss pasta in the pan with pancetta, adding pasta water to create a creamy sauce with the egg mixture.",
      "Serve immediately topped with extra cheese and pepper."
    ]
  },
  {
    dishId: "5",
    dishName: "Jeera Rice",
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500",
    isPublished: true,
    ingredients: [
      "Basmati Rice",
      "Cumin Seeds (Jeera)",
      "Ghee or Oil",
      "Bay Leaf",
      "Cloves",
      "Cinnamon Stick",
      "Fresh Coriander",
      "Water",
      "Salt"
    ],
    recipe: [
      "Wash and soak basmati rice for 20 minutes.",
      "Heat ghee in a pot, add cumin seeds and whole spices until fragrant.",
      "Add drained rice and sauté gently for 1-2 minutes.",
      "Add water and salt, bring to a boil, then cover and simmer on low for 15 minutes.",
      "Fluff with a fork and garnish with fresh coriander."
    ]
  },
  {
    dishId: "6",
    dishName: "Crispy Chicken Tacos",
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
    isPublished: false,
    ingredients: [
      "Chicken Breast",
      "Taco Shells",
      "Cabbage Slaw",
      "Cheddar Cheese",
      "Salsa",
      "Sour Cream",
      "Taco Seasoning",
      "Lime Juice",
      "Olive Oil"
    ],
    recipe: [
      "Slice chicken breast, coat with taco seasoning, and sauté in olive oil until fully cooked.",
      "Warm taco shells in the oven.",
      "Assemble by placing chicken in shells.",
      "Top with cabbage slaw, shredded cheddar cheese, fresh salsa, and sour cream.",
      "Garnish with a squeeze of lime juice."
    ]
  },
  {
    dishId: "7",
    dishName: "Chocolate Lava Cake",
    imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500",
    isPublished: true,
    ingredients: [
      "Dark Chocolate",
      "Butter",
      "Eggs",
      "Sugar",
      "All-Purpose Flour",
      "Vanilla Extract",
      "Salt"
    ],
    recipe: [
      "Preheat oven to 400°F (200°C) and grease ramekins.",
      "Melt chocolate and butter together in a heatproof bowl.",
      "Whisk eggs, sugar, and vanilla until pale and thick.",
      "Fold in chocolate mixture and flour gently.",
      "Bake for 10-12 minutes so the edges are firm but center is soft. Serve warm."
    ]
  },
  {
    dishId: "8",
    dishName: "Shahi Paneer",
    imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500",
    isPublished: true,
    ingredients: [
      "Paneer (Cottage Cheese)",
      "Onions",
      "Cashews",
      "Yogurt",
      "Ginger-Garlic Paste",
      "Cardamom",
      "Saffron Threads",
      "Butter",
      "Kasuri Methi",
      "Spices",
      "Cream"
    ],
    recipe: [
      "Boil onions and cashews, then puree them into a fine paste.",
      "Heat butter, sauté ginger-garlic paste and whole spices, then add onion-cashew paste.",
      "Add yogurt, spices, and saffron, and cook on medium heat.",
      "Add paneer cubes and cream, simmer for 5 minutes.",
      "Top with crushed kasuri methi and serve warm."
    ]
  },
  {
    dishId: "9",
    dishName: "Classic Beef Burger",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    isPublished: false,
    ingredients: [
      "Ground Beef Patty",
      "Burger Buns",
      "Lettuce Leaves",
      "Tomato Slices",
      "Cheese Slices",
      "Pickles",
      "Burger Sauce",
      "Salt",
      "Black Pepper"
    ],
    recipe: [
      "Preheat grill or skillet over medium-high heat.",
      "Season beef patties generously with salt and pepper.",
      "Grill patties for 3-4 minutes per side for medium doneness, adding cheese in the last minute.",
      "Toast burger buns lightly.",
      "Assemble burger with sauce, lettuce, patty with cheese, tomato, and pickles."
    ]
  },
  {
    dishId: "10",
    dishName: "Vegetable Biryani",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500",
    isPublished: true,
    ingredients: [
      "Basmati Rice",
      "Mixed Vegetables",
      "Onions",
      "Yogurt",
      "Biryani Masala",
      "Mint Leaves",
      "Coriander Leaves",
      "Saffron Milk",
      "Ghee",
      "Whole Spices"
    ],
    recipe: [
      "Cook basmati rice with whole spices until 70% done.",
      "Sauté sliced onions till golden brown (birista) and cook veggies with yogurt and biryani masala.",
      "Layer the cooked veggies and partially cooked rice in a heavy-bottomed pot.",
      "Drizzle ghee, saffron milk, mint, and coriander on top.",
      "Cover tightly and cook on low heat (dum) for 20 minutes."
    ]
  },
  {
    dishId: "11",
    dishName: "Butter Chicken",
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
    isPublished: true,
    ingredients: [
      "Boneless Chicken",
      "Yogurt",
      "Tandoori Masala",
      "Butter",
      "Tomato Puree",
      "Cashew Paste",
      "Heavy Cream",
      "Kasuri Methi",
      "Garam Masala",
      "Ginger Paste"
    ],
    recipe: [
      "Marinate chicken in yogurt and spices, then grill until cooked.",
      "In a pan, cook tomato puree, cashew paste, and butter.",
      "Add spices and simmer the gravy.",
      "Toss in the grilled chicken pieces and cook for 10 minutes.",
      "Finish with heavy cream and kasuri methi."
    ]
  },
  {
    dishId: "12",
    dishName: "Masala Dosa",
    imageUrl: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500",
    isPublished: true,
    ingredients: [
      "Dosa Batter",
      "Potatoes",
      "Onions",
      "Mustard Seeds",
      "Curry Leaves",
      "Turmeric Powder",
      "Green Chillies",
      "Ghee or Oil",
      "Salt"
    ],
    recipe: [
      "Boil and mash potatoes. Sauté mustard seeds, onions, green chillies, curry leaves, and turmeric; add potatoes to make the filling.",
      "Heat a non-stick tawa, pour a ladle of dosa batter, and spread thinly in a circle.",
      "Drizzle ghee around the edges and cook until golden brown.",
      "Place a portion of potato filling in the center.",
      "Fold the dosa and serve hot with coconut chutney and sambar."
    ]
  },
  {
    dishId: "13",
    dishName: "Chole Bhature",
    imageUrl: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500",
    isPublished: true,
    ingredients: [
      "Chickpeas (Kabuli Chana)",
      "Onions",
      "Tomatoes",
      "Ginger-Garlic Paste",
      "Chole Masala",
      "Tea Bags",
      "Maida (Flour)",
      "Yogurt",
      "Baking Powder",
      "Oil"
    ],
    recipe: [
      "Soak chickpeas overnight, boil with tea bags for dark color.",
      "Sauté onions, ginger-garlic paste, tomatoes, and spices to make chole gravy.",
      "Combine chickpeas with gravy and simmer until thick.",
      "Knead maida with yogurt, baking powder, and water, let rest, then roll and deep-fry to make puffy bhatures.",
      "Serve hot with onions and pickles."
    ]
  },
  {
    dishId: "14",
    dishName: "Garlic Naan",
    imageUrl: "https://images.unsplash.com/photo-1697155406014-04dc649b0953?w=500",
    isPublished: true,
    ingredients: [
      "All-Purpose Flour (Maida)",
      "Yogurt",
      "Yeast or Baking Powder",
      "Minced Garlic",
      "Butter",
      "Fresh Coriander",
      "Milk",
      "Salt"
    ],
    recipe: [
      "Knead flour with yogurt, milk, yeast, and salt into a soft dough and let rise.",
      "Divide dough into balls and roll into tear-drop shapes.",
      "Sprinkle minced garlic and coriander on top, pressing gently.",
      "Cook on a hot tawa, flipping to cook directly over the flame to char.",
      "Brush generously with melted butter and serve."
    ]
  },
  {
    dishId: "15",
    dishName: "Samosa Platter",
    imageUrl: "https://images.unsplash.com/photo-1772457677598-2dc68bb6f4c8?w=500",
    isPublished: true,
    ingredients: [
      "Pastry Dough",
      "Potatoes",
      "Green Peas",
      "Ginger Paste",
      "Garam Masala",
      "Coriander Seeds",
      "Chutney (Mint & Tamarind)",
      "Oil for frying"
    ],
    recipe: [
      "Make a potato stuffing with boiled potatoes, green peas, and toasted spices.",
      "Roll out pastry dough, cut into semi-circles, and fold into cones.",
      "Fill the cones with potato stuffing and seal the edges with water.",
      "Deep fry on low-medium heat until golden and crispy.",
      "Serve hot on a platter with sweet tamarind and spicy mint chutneys."
    ]
  },
  {
    dishId: "16",
    dishName: "Dal Makhani",
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500",
    isPublished: true,
    ingredients: [
      "Black Lentils (Urad Dal)",
      "Kidney Beans (Rajma)",
      "Butter",
      "Heavy Cream",
      "Tomato Puree",
      "Ginger-Garlic Paste",
      "Kasuri Methi",
      "Red Chilli Powder",
      "Salt"
    ],
    recipe: [
      "Soak dal and rajma overnight, then pressure cook until very soft.",
      "Sauté ginger-garlic paste and tomato puree in butter.",
      "Add spices and cooked lentils, simmering on low heat for at least 1 hour.",
      "Mash lentils slightly against the side of the pot to make it creamy.",
      "Stir in butter and heavy cream before serving."
    ]
  },
  {
    dishId: "17",
    dishName: "Tandoori Chicken",
    imageUrl: "https://images.unsplash.com/photo-1727280376746-b89107a5b0df?w=500",
    isPublished: true,
    ingredients: [
      "Chicken Drumsticks",
      "Yogurt",
      "Lemon Juice",
      "Kashmiri Chilli Powder",
      "Ginger-Garlic Paste",
      "Garam Masala",
      "Mustard Oil",
      "Kasuri Methi"
    ],
    recipe: [
      "Make incisions on chicken and marinate with lemon juice and salt for 15 minutes.",
      "Prepare second marination with yogurt, mustard oil, ginger-garlic paste, and spices.",
      "Apply second marination and refrigerate for 4 hours.",
      "Grill in a hot oven or tandoor at 450°F (230°C) for 20-25 minutes.",
      "Baste with butter and serve with onion rings."
    ]
  },
  {
    dishId: "18",
    dishName: "Hakka Noodles",
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500",
    isPublished: true,
    ingredients: [
      "Egg or Wheat Noodles",
      "Soy Sauce",
      "Vinegar",
      "Green Onion",
      "Bell Peppers",
      "Carrots",
      "Cabbage",
      "Garlic",
      "Sesame Oil",
      "Pepper"
    ],
    recipe: [
      "Boil noodles until al dente, drain, and toss with a drop of oil.",
      "Heat sesame oil in a wok on high heat, stir-fry garlic and sliced veggies for 2 minutes.",
      "Add noodles, soy sauce, vinegar, salt, and pepper.",
      "Toss vigorously on high heat for 1-2 minutes until combined.",
      "Garnish with chopped green onions and serve hot."
    ]
  },
  {
    dishId: "19",
    dishName: "Chilli Paneer",
    imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500",
    isPublished: true,
    ingredients: [
      "Paneer (Cottage Cheese)",
      "Bell Peppers",
      "Onions",
      "Soy Sauce",
      "Chilli Sauce",
      "Cornflour",
      "Garlic",
      "Ginger",
      "Green Chillies",
      "Oil"
    ],
    recipe: [
      "Coat paneer cubes in cornflour batter and shallow fry until crispy.",
      "Sauté ginger, garlic, green chillies, onions, and bell peppers in a wok.",
      "Add soy sauce, chilli sauce, vinegar, and a small cornflour slurry to thicken.",
      "Toss in the crispy paneer cubes.",
      "Mix well and garnish with spring onions."
    ]
  },
  {
    dishId: "20",
    dishName: "Mango Lassi",
    imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500",
    isPublished: true,
    ingredients: [
      "Ripe Mango Pulp",
      "Yogurt",
      "Milk or Water",
      "Sugar or Honey",
      "Cardamom Powder",
      "Pistachios"
    ],
    recipe: [
      "Peel and chop ripe mangoes (or use canned mango pulp).",
      "Add mango, yogurt, milk, sugar, and cardamom powder to a blender.",
      "Blend until completely smooth and frothy.",
      "Adjust consistency with milk if too thick.",
      "Pour into glasses, garnish with chopped pistachios, and serve chilled."
    ]
  },
  {
    dishId: "21",
    dishName: "Gulab Jamun",
    imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=500",
    isPublished: true,
    ingredients: [
      "Milk Powder (Khoya)",
      "All-Purpose Flour",
      "Ghee",
      "Milk",
      "Sugar",
      "Water",
      "Cardamom Pods",
      "Rose Water",
      "Pistachios"
    ],
    recipe: [
      "Make a sugar syrup with water, sugar, cardamom, and rose water; simmer for 10 minutes.",
      "Mix milk powder, flour, ghee, and milk to form a soft dough without kneading.",
      "Roll into small smooth balls (no cracks).",
      "Deep fry on very low heat until golden brown.",
      "Soak in warm sugar syrup for 2 hours before serving."
    ]
  },
  {
    dishId: "22",
    dishName: "Chicken Tikka Pizza",
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
    isPublished: true,
    ingredients: [
      "Pizza Crust",
      "Tikka Masala Sauce",
      "Grilled Chicken Tikka",
      "Mozzarella Cheese",
      "Red Onion Slices",
      "Fresh Cilantro"
    ],
    recipe: [
      "Preheat oven to 450°F (230°C).",
      "Spread tikka masala sauce over the pizza crust.",
      "Top with mozzarella cheese, red onions, and grilled chicken tikka pieces.",
      "Bake for 12-15 minutes until cheese is bubbly and crust is browned.",
      "Garnish with fresh cilantro and slice."
    ]
  },
  {
    dishId: "23",
    dishName: "Caesar Salad",
    imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500",
    isPublished: true,
    ingredients: [
      "Romaine Lettuce",
      "Parmesan Cheese",
      "Croutons",
      "Caesar Dressing",
      "Black Pepper",
      "Lemon Juice"
    ],
    recipe: [
      "Wash and dry romaine lettuce, then tear into bite-sized pieces.",
      "Prepare or pour Caesar dressing in a large bowl.",
      "Add lettuce, croutons, and grated parmesan cheese.",
      "Toss gently until all leaves are evenly coated.",
      "Top with extra parmesan and freshly cracked pepper."
    ]
  },
  {
    dishId: "24",
    dishName: "Club Sandwich",
    imageUrl: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=500",
    isPublished: true,
    ingredients: [
      "Bread Slices",
      "Turkey or Chicken Breast",
      "Bacon Strips",
      "Lettuce",
      "Tomato Slices",
      "Mayonnaise"
    ],
    recipe: [
      "Toast three slices of bread.",
      "Spread mayonnaise on one side of each slice.",
      "Layer lettuce, tomato, and turkey on the bottom slice.",
      "Place the middle slice on top, then layer bacon and more lettuce.",
      "Cover with the third slice, secure with toothpicks, cut diagonally into quarters, and serve."
    ]
  },
  {
    dishId: "25",
    dishName: "Garlic Butter Shrimp",
    imageUrl: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500",
    isPublished: true,
    ingredients: [
      "Shrimp (Peeled & Deveined)",
      "Butter",
      "Garlic (Minced)",
      "Lemon Juice",
      "Fresh Parsley",
      "Red Pepper Flakes",
      "Salt",
      "Black Pepper"
    ],
    recipe: [
      "Melt butter in a large skillet over medium-high heat.",
      "Add minced garlic and red pepper flakes, cooking for 1 minute until fragrant.",
      "Add shrimp in a single layer and cook for 2 minutes per side until pink.",
      "Stir in lemon juice, salt, and pepper.",
      "Garnish with fresh chopped parsley and serve hot."
    ]
  },
  {
    dishId: "26",
    dishName: "California Sushi Roll",
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500",
    isPublished: true,
    ingredients: [
      "Sushi Rice",
      "Nori Sheets",
      "Crab Sticks or Avocado",
      "Cucumber",
      "Sesame Seeds",
      "Soy Sauce",
      "Wasabi",
      "Pickled Ginger"
    ],
    recipe: [
      "Place a nori sheet on a bamboo mat, spread seasoned sushi rice evenly.",
      "Sprinkle sesame seeds over rice and flip the nori sheet over.",
      "Align crab sticks, cucumber, and avocado slices along the center.",
      "Roll tightly using the mat.",
      "Slice into 8 pieces and serve with soy sauce, wasabi, and ginger."
    ]
  },
  {
    dishId: "27",
    dishName: "Pad Thai",
    imageUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500",
    isPublished: true,
    ingredients: [
      "Rice Noodles",
      "Shrimp or Tofu",
      "Tamarind Paste",
      "Fish Sauce",
      "Palm Sugar",
      "Bean Sprouts",
      "Eggs",
      "Garlic",
      "Peanuts",
      "Chives"
    ],
    recipe: [
      "Soak rice noodles in warm water for 30 minutes.",
      "Mix tamarind paste, fish sauce, and palm sugar in a pot to make the sauce.",
      "Stir-fry garlic and shrimp/tofu in a wok; push to the side and scramble eggs.",
      "Add noodles, sauce, bean sprouts, and chives, tossing on high heat.",
      "Serve hot topped with crushed peanuts and a wedge of lime."
    ]
  },
  {
    dishId: "28",
    dishName: "Chicken Quesadilla",
    imageUrl: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500",
    isPublished: true,
    ingredients: [
      "Flour Tortillas",
      "Shredded Chicken Breast",
      "Monterey Jack Cheese",
      "Bell Peppers",
      "Onions",
      "Fajita Seasoning",
      "Guacamole",
      "Sour Cream"
    ],
    recipe: [
      "Sauté sliced peppers and onions with fajita seasoning; mix with shredded chicken.",
      "Place a tortilla on a hot greased griddle.",
      "Sprinkle cheese, chicken mixture, and more cheese on one half.",
      "Fold the tortilla over and grill until golden brown and cheese is melted.",
      "Cut into wedges and serve with guacamole and sour cream."
    ]
  },
  {
    dishId: "29",
    dishName: "Chocolate Cupcake",
    imageUrl: "https://images.unsplash.com/photo-1640806353257-6c408529d822?w=500",
    isPublished: true,
    ingredients: [
      "All-Purpose Flour",
      "Cocoa Powder",
      "Sugar",
      "Baking Powder",
      "Eggs",
      "Milk",
      "Butter",
      "Chocolate Frosting",
      "Sprinkles"
    ],
    recipe: [
      "Preheat oven to 350°F (175°C) and line a muffin tin with paper liners.",
      "Whisk flour, cocoa powder, sugar, baking powder, and salt.",
      "Mix in eggs, milk, melted butter, and vanilla extract until smooth.",
      "Fill liners 2/3 full and bake for 18-20 minutes.",
      "Cool completely, then frost with chocolate frosting and add sprinkles."
    ]
  },
  {
    dishId: "30",
    dishName: "Iced Coffee",
    imageUrl: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500",
    isPublished: true,
    ingredients: [
      "Strong Brewed Coffee",
      "Ice Cubes",
      "Milk or Creamer",
      "Sugar Syrup or Caramel",
      "Whipped Cream"
    ],
    recipe: [
      "Brew a strong cup of coffee and let it cool to room temperature.",
      "Fill a tall glass to the top with ice cubes.",
      "Pour the cooled coffee over the ice.",
      "Stir in milk or cream and sweetener to taste.",
      "Top with whipped cream if desired and serve with a straw."
    ]
  }
];

async function initializeDatabase() {
  try {
    // Check if sample dish contains updated image URL (to trigger a re-seed with corrected images)
    const sample = await Dish.findOne({ dishId: "1", imageUrl: "https://images.unsplash.com/photo-1666190091191-0cd0c5c8c5b5?w=500" });
    if (!sample) {
      console.log('🧹 Clearing old database structure to apply image URL corrections...');
      await Dish.deleteMany({});
    }

    const count = await Dish.countDocuments();
    if (count === 0) {
      console.log('📦 Seeding MongoDB database with 30 unique dishes including ingredients and recipes...');
      await Dish.insertMany(initialDishes);
      console.log('✅ Seeding completed successfully!');
    } else {
      console.log(`📦 Database already initialized with ${count} records. Skipping seed.`);
    }

    // Always ensure the three broken image URLs are updated in the database
    console.log('🔧 Verifying and updating image URLs for Samosa Platter, Garlic Butter Shrimp, and Chocolate Cupcake...');
    await Dish.updateOne({ dishId: "15" }, { $set: { imageUrl: "https://images.unsplash.com/photo-1772457677598-2dc68bb6f4c8?w=500" } });
    await Dish.updateOne({ dishId: "25" }, { $set: { imageUrl: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500" } });
    await Dish.updateOne({ dishId: "29" }, { $set: { imageUrl: "https://images.unsplash.com/photo-1640806353257-6c408529d822?w=500" } });
    console.log('✅ Image URLs update check completed.');
  } catch (err) {
    console.error('❌ Error checking or seeding database:', err.message);
  }
}

// Mongoose query wrappers for MongoDB operations
export const getDishes = async () => {
  try {
    const rows = await Dish.find({}).sort({ dishId: 1 }).lean();
    return rows;
  } catch (err) {
    throw err;
  }
};

export const getDishById = async (dishId) => {
  try {
    const row = await Dish.findOne({ dishId }).lean();
    return row;
  } catch (err) {
    throw err;
  }
};

export const updateDishStatus = async (dishId, isPublished) => {
  try {
    const res = await Dish.updateOne({ dishId }, { $set: { isPublished } });
    return res.modifiedCount > 0;
  } catch (err) {
    throw err;
  }
};
