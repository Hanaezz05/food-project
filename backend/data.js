const foodItems = [
  {
    name: "Classic Cheeseburger",
    category: "Burgers",
    price: 235,
    rating: 4.8,
    shortDesc: "Beef, cheddar and fresh vegetables.",
    longDesc: "A grilled beef patty with melted cheddar, lettuce, tomato and our house sauce, served with fries.",
    image: "classic-cheeseburger.jpg",
    isAvailable: true
  },
  {
    name: "Double Beef Burger",
    category: "Burgers",
    price: 280,
    rating: 4.9,
    shortDesc: "Double beef and melted cheese.",
    longDesc: "Two grilled beef patties layered with cheese, pickles and house sauce in a toasted bun.",
    image: "double-beef-burger.jpg",
    isAvailable: true
  },
  {
    name: "Spicy Beef Burger",
    category: "Burgers",
    price: 245,
    rating: 4.5,
    shortDesc: "Juicy beef with a spicy kick.",
    longDesc: "Grilled beef with spicy sauce, cheddar, lettuce and tomato, served with crispy fries.",
    image: "spicy-beef-burger.jpg",
    isAvailable: true
  },
  {
    name: "Margherita Pizza",
    category: "Pizza",
    price: 195,
    rating: 4.6,
    shortDesc: "Tomato sauce and mozzarella.",
    longDesc: "A classic oven-baked pizza topped with tomato sauce, mozzarella and fresh basil.",
    image: "margherita-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 280,
    rating: 4.9,
    shortDesc: "Pepperoni and melted mozzarella.",
    longDesc: "A golden pizza crust topped with tomato sauce, mozzarella and sliced beef pepperoni.",
    image: "pepperoni-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Vegetable Pizza",
    category: "Pizza",
    price: 250,
    rating: 4.4,
    shortDesc: "Colorful vegetables and cheese.",
    longDesc: "Oven-baked pizza with peppers, olives, mushrooms, onions and mozzarella.",
    image: "vegetable-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 105,
    rating: 4.8,
    shortDesc: "Rich chocolate with ice cream.",
    longDesc: "A warm chocolate brownie served with a scoop of vanilla ice cream and chocolate drizzle.",
    image: "chocolate-brownie.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 135,
    rating: 4.9,
    shortDesc: "Warm cake with a molten center.",
    longDesc: "A soft chocolate cake with a warm molten chocolate center and vanilla ice cream.",
    image: "chocolate-lava-cake.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Sundae",
    category: "Desserts",
    price: 85,
    rating: 4.5,
    shortDesc: "Ice cream and chocolate sauce.",
    longDesc: "Creamy chocolate ice cream topped with chocolate sauce and whipped cream.",
    image: "chocolate-sundae.jpg",
    isAvailable: true
  },
  {
    name: "Fresh Lemon Mint",
    category: "Drinks",
    price: 85,
    rating: 4.7,
    shortDesc: "Refreshing lemon and mint.",
    longDesc: "Fresh lemon juice blended with mint leaves, ice and a little sugar.",
    image: "fresh-lemon-mint.jpg",
    isAvailable: true
  },
  {
    name: "Orange Juice",
    category: "Drinks",
    price: 90,
    rating: 4.4,
    shortDesc: "Freshly squeezed orange juice.",
    longDesc: "Chilled orange juice made from freshly squeezed oranges.",
    image: "orange-juice.jpg",
    isAvailable: true
  },
  {
    name: "Berry Cooler",
    category: "Drinks",
    price: 95,
    rating: 4.6,
    shortDesc: "A chilled fruity berry drink.",
    longDesc: "A refreshing mix of berries, lemon and sparkling water served over ice.",
    image: "berry-cooler.jpg",
    isAvailable: true
  },
  {
    name: "Crispy Chicken Burger",
    category: "Burgers",
    price: 225,
    rating: 4.7,
    shortDesc: "Crispy chicken, lettuce and mayo.",
    longDesc: "Crispy chicken, lettuce and mayo. Prepared to order and served fresh.",
    image: "crispy-chicken-burger.jpg",
    isAvailable: true
  },
  {
    name: "Mushroom Swiss Burger",
    category: "Burgers",
    price: 255,
    rating: 4.8,
    shortDesc: "Grilled beef, mushrooms and Swiss cheese.",
    longDesc: "Grilled beef, mushrooms and Swiss cheese. Prepared to order and served fresh.",
    image: "mushroom-swiss-burger.jpg",
    isAvailable: true
  },
  {
    name: "BBQ Beef Burger",
    category: "Burgers",
    price: 260,
    rating: 4.7,
    shortDesc: "Beef, crispy onions and smoky BBQ sauce.",
    longDesc: "Beef, crispy onions and smoky BBQ sauce. Prepared to order and served fresh.",
    image: "bbq-beef-burger.jpg",
    isAvailable: true
  },
  {
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: 280,
    rating: 4.8,
    shortDesc: "Chicken, mozzarella and smoky BBQ sauce.",
    longDesc: "Chicken, mozzarella and smoky BBQ sauce. Prepared to order and served fresh.",
    image: "bbq-chicken-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Four Cheese Pizza",
    category: "Pizza",
    price: 275,
    rating: 4.7,
    shortDesc: "A blend of four melted cheeses.",
    longDesc: "A blend of four melted cheeses. Prepared to order and served fresh.",
    image: "four-cheese-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Mushroom Pizza",
    category: "Pizza",
    price: 265,
    rating: 4.6,
    shortDesc: "Fresh mushrooms and mozzarella.",
    longDesc: "Fresh mushrooms and mozzarella. Prepared to order and served fresh.",
    image: "mushroom-pizza.jpg",
    isAvailable: true
  },
  {
    name: "Strawberry Cheesecake",
    category: "Desserts",
    price: 145,
    rating: 4.9,
    shortDesc: "Creamy cheesecake with strawberry sauce.",
    longDesc: "Creamy cheesecake with strawberry sauce. Prepared to order and served fresh.",
    image: "strawberry-cheesecake.jpg",
    isAvailable: true
  },
  {
    name: "Tiramisu",
    category: "Desserts",
    price: 140,
    rating: 4.8,
    shortDesc: "Coffee-soaked layers with mascarpone and cocoa.",
    longDesc: "Coffee-soaked layers with mascarpone and cocoa. Prepared to order and served fresh.",
    image: "tiramisu.jpg",
    isAvailable: true
  },
  {
    name: "Berry Pancakes",
    category: "Desserts",
    price: 125,
    rating: 4.6,
    shortDesc: "Fluffy pancakes with berries and syrup.",
    longDesc: "Fluffy pancakes with berries and syrup. Prepared to order and served fresh.",
    image: "berry-pancakes.jpg",
    isAvailable: true
  },
  {
    name: "Iced Latte",
    category: "Drinks",
    price: 85,
    rating: 4.7,
    shortDesc: "Espresso and chilled milk over ice.",
    longDesc: "Espresso and chilled milk over ice. Prepared to order and served fresh.",
    image: "iced-latte.jpg",
    isAvailable: true
  },
  {
    name: "Mango Smoothie",
    category: "Drinks",
    price: 95,
    rating: 4.8,
    shortDesc: "Blended mango served chilled.",
    longDesc: "Blended mango served chilled. Prepared to order and served fresh.",
    image: "mango-smoothie.jpg",
    isAvailable: true
  },
  {
    name: "Strawberry Milkshake",
    category: "Drinks",
    price: 110,
    rating: 4.8,
    shortDesc: "Creamy strawberry milkshake with whipped cream.",
    longDesc: "Creamy strawberry milkshake with whipped cream. Prepared to order and served fresh.",
    image: "strawberry-milkshake.jpg",
    isAvailable: true
  },
  {
    name: "Lotus Cheesecake",
    category: "Desserts",
    price: 155,
    rating: 4.9,
    shortDesc: "Creamy cheesecake with caramel biscuit crumbs.",
    longDesc: "A chilled cheesecake on a crunchy biscuit base, finished with caramel biscuit spread.",
    image: "lotus-cheesecake.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Waffle",
    category: "Desserts",
    price: 145,
    rating: 4.8,
    shortDesc: "Chocolate waffles with vanilla ice cream.",
    longDesc: "Warm chocolate waffles topped with vanilla ice cream and rich chocolate drizzle.",
    image: "chocolate-waffle.jpg",
    isAvailable: true
  },
  {
    name: "Cinnamon Roll",
    category: "Desserts",
    price: 90,
    rating: 4.7,
    shortDesc: "Soft cinnamon pastry with vanilla glaze.",
    longDesc: "A freshly baked cinnamon swirl topped with a smooth vanilla glaze.",
    image: "cinnamon-roll.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Chip Cookies",
    category: "Desserts",
    price: 75,
    rating: 4.6,
    shortDesc: "Golden cookies with chocolate chunks.",
    longDesc: "A serving of soft-centered cookies baked with generous chocolate chunks.",
    image: "chocolate-chip-cookies.jpg",
    isAvailable: true
  },
  {
    name: "Pistachio Kunafa",
    category: "Desserts",
    price: 165,
    rating: 4.9,
    shortDesc: "Crispy kunafa with cheese and pistachios.",
    longDesc: "Golden shredded pastry filled with melted cheese, sweet syrup and crushed pistachios.",
    image: "pistachio-kunafa.jpg",
    isAvailable: true
  },
  {
    name: "Strawberry Crepe",
    category: "Desserts",
    price: 135,
    rating: 4.8,
    shortDesc: "Fresh strawberries and chocolate sauce.",
    longDesc: "A folded crepe filled with strawberries and finished with chocolate sauce and whipped cream.",
    image: "strawberry-crepe.jpg",
    isAvailable: true
  },
  {
    name: "Iced Caramel Latte",
    category: "Drinks",
    price: 105,
    rating: 4.8,
    shortDesc: "Espresso, milk and caramel over ice.",
    longDesc: "Chilled espresso and milk with caramel drizzle and whipped cream.",
    image: "iced-caramel-latte.jpg",
    isAvailable: true
  },
  {
    name: "Iced Matcha Latte",
    category: "Drinks",
    price: 130,
    rating: 4.7,
    shortDesc: "Green tea matcha with chilled milk.",
    longDesc: "Whisked matcha layered over cold milk and ice.",
    image: "iced-matcha-latte.jpg",
    isAvailable: true
  },
  {
    name: "Mixed Berry Smoothie",
    category: "Drinks",
    price: 115,
    rating: 4.8,
    shortDesc: "A creamy blend of mixed berries.",
    longDesc: "Strawberries, blueberries and raspberries blended into a chilled smoothie.",
    image: "mixed-berry-smoothie.jpg",
    isAvailable: true
  },
  {
    name: "Watermelon Juice",
    category: "Drinks",
    price: 85,
    rating: 4.6,
    shortDesc: "Fresh watermelon served over ice.",
    longDesc: "Freshly blended watermelon with ice and a mint garnish.",
    image: "watermelon-juice.jpg",
    isAvailable: true
  },
  {
    name: "Chocolate Milkshake",
    category: "Drinks",
    price: 120,
    rating: 4.9,
    shortDesc: "Chocolate shake with cookie topping.",
    longDesc: "Chocolate ice cream blended with milk and topped with whipped cream and a chocolate cookie.",
    image: "chocolate-milkshake.jpg",
    isAvailable: true
  },
  {
    name: "Peach Iced Tea",
    category: "Drinks",
    price: 75,
    rating: 4.7,
    shortDesc: "Chilled tea with peach and mint.",
    longDesc: "Black tea served cold with peach slices, ice and fresh mint.",
    image: "peach-iced-tea.jpg",
    isAvailable: true
  }
];

// Landing testimonials and dish reviews

const reviews = [
  // Landing testimonials

  {
    customerName: "Stephen",
    email: "stephen@example.com",
    rating: 5,
    comment: "The order arrived hot, the packaging was neat, and the driver was polite and quick.",
    avatar: "avatar-stephen.jpg",
    createdAt: "2026-06-16T12:00:00.000Z"
  },
  {
    customerName: "Robert",
    email: "robert@example.com",
    rating: 5,
    comment: "Great choice of restaurants and the tracking page is accurate. My dinner came on time.",
    avatar: "avatar-robert.jpg",
    createdAt: "2026-10-16T12:00:00.000Z"
  },
  {
    customerName: "Mona",
    email: "mona@example.com",
    rating: 5,
    comment: "Lunch for the whole office in one order. Splitting the bill was easy and the food was fresh.",
    avatar: "",
    createdAt: "2026-09-16T12:00:00.000Z"
  },
  {
    customerName: "Karim",
    email: "karim@example.com",
    rating: 5,
    comment: "The burger was still hot after thirty minutes on the road. I will order again.",
    avatar: "",
    createdAt: "2026-08-16T12:00:00.000Z"
  },
  {
    customerName: "Laila",
    email: "laila@example.com",
    rating: 5,
    comment: "Dessert arrived cold and beautifully packed. Support answered me in minutes.",
    avatar: "",
    createdAt: "2026-07-16T12:00:00.000Z"
  },
  {
    customerName: "Youssef",
    email: "youssef@example.com",
    rating: 5,
    comment: "Fair prices and no hidden fees. The total at checkout was exactly what I paid.",
    avatar: "",
    createdAt: "2026-06-16T12:00:00.000Z"
  },
  {
    customerName: "Hana",
    email: "hana@example.com",
    rating: 5,
    comment: "Found my favorite pizza place in two taps. Delivery was faster than promised.",
    avatar: "",
    createdAt: "2026-05-16T12:00:00.000Z"
  },
  {
    customerName: "Omar",
    email: "omar@example.com",
    rating: 5,
    comment: "Clean packaging, a correct order and a friendly driver. The best delivery app I use.",
    avatar: "",
    createdAt: "2026-04-16T12:00:00.000Z"
  },

  // Dish reviews

  {
    customerName: "Sara M.",
    email: "saram@example.com",
    rating: 5,
    comment: "Tasted amazing and arrived hot. Will order again!",
    avatar: "",
    dishName: "Classic Cheeseburger",
    createdAt: "2026-04-15T12:00:00.000Z"
  },
  {
    customerName: "Omar K.",
    email: "omark@example.com",
    rating: 4,
    comment: "Great portion for the price.",
    avatar: "",
    dishName: "Pepperoni Pizza",
    createdAt: "2026-04-15T12:00:00.000Z"
  },
  {
    customerName: "Nour A.",
    email: "noura@example.com",
    rating: 5,
    comment: "Fresh ingredients and fast delivery.",
    avatar: "",
    dishName: "Fresh Lemon Mint",
    createdAt: "2026-04-15T12:00:00.000Z"
  }
];

module.exports = { foodItems, reviews };