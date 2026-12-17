const foods = [
  // ================= BURGERS =================

  {
    id: 1,
    name: "Classic Beef Burger",
    category: "Burgers",
    price: 850,
    restaurant: "Burger House",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    description: "Juicy beef burger with fresh lettuce and cheese."
  },
  {
    id: 2,
    name: "Double Cheese Burger",
    category: "Burgers",
    price: 1100,
    restaurant: "Burger House",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500",
    description: "Double beef patties with melted cheese and special sauce."
  },
  {
    id: 3,
    name: "Crispy Chicken Burger",
    category: "Burgers",
    price: 750,
    restaurant: "Chicken Burger Hub",
    rating: 4.7,
    image: "https://fantabulosity.com/wp-content/uploads/2021/10/Crispy-Chicken-Burger.jpg",
    description: "Crispy chicken fillet with fresh vegetables and creamy mayo."
  },
  {
    id: 4,
    name: "Spicy Zinger Burger",
    category: "Burgers",
    price: 650,
    restaurant: "Spicy Bites",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500",
    description: "Spicy crispy chicken burger with lettuce and zinger sauce."
  },
  {
    id: 5,
    name: "BBQ Beef Burger",
    category: "Burgers",
    price: 950,
    restaurant: "BBQ Burger House",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500",
    description: "Beef burger with smoky BBQ sauce and caramelized onions."
  },
  {
    id: 6,
    name: "Mushroom Swiss Burger",
    category: "Burgers",
    price: 1200,
    restaurant: "Gourmet Burgers",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500",
    description: "Gourmet beef burger with mushrooms and Swiss cheese."
  },

  // ================= PIZZA =================

  {
    id: 7,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 1500,
    restaurant: "Pizza Point",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500",
    description: "Delicious pizza topped with pepperoni and mozzarella cheese."
  },
  {
    id: 8,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 1200,
    restaurant: "Pizza Point",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
    description: "Classic pizza with tomato sauce, mozzarella, and basil."
  },
  {
    id: 9,
    name: "Chicken Tikka Pizza",
    category: "Pizza",
    price: 1600,
    restaurant: "Italian Kitchen",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
    description: "Pizza topped with spicy chicken tikka and melted cheese."
  },
  {
    id: 10,
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: 1700,
    restaurant: "Pizza World",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    description: "Smoky BBQ chicken pizza with onions and mozzarella."
  },

  // ================= RICE =================

  {
    id: 11,
    name: "Chicken Biryani",
    category: "Rice",
    price: 450,
    restaurant: "Biryani Corner",
    rating: 4.6,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM9PShK8tInUgO91TbaY2LU55tuzuzugkGgwl4eJFaRw&s=10",
    description: "Traditional Pakistani chicken biryani with aromatic spices."
  },
  {
    id: 12,
    name: "Beef Biryani",
    category: "Rice",
    price: 550,
    restaurant: "Biryani Corner",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500",
    description: "Flavorful beef biryani prepared with traditional spices."
  },
  {
    id: 13,
    name: "Chicken Fried Rice",
    category: "Rice",
    price: 650,
    restaurant: "Chinese Wok",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500",
    description: "Fried rice with chicken, vegetables, and soy sauce."
  },
  {
    id: 14,
    name: "Vegetable Fried Rice",
    category: "Rice",
    price: 500,
    restaurant: "Chinese Wok",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
    description: "Fresh vegetables tossed with flavorful fried rice."
  },

  // ================= WRAPS =================

  {
    id: 15,
    name: "Chicken Shawarma",
    category: "Wraps",
    price: 350,
    restaurant: "Shawarma Express",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500",
    description: "Chicken shawarma with vegetables and creamy sauce."
  },
  {
    id: 16,
    name: "Beef Shawarma",
    category: "Wraps",
    price: 450,
    restaurant: "Shawarma Express",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=500",
    description: "Tender beef shawarma with fresh vegetables and garlic sauce."
  },
  {
    id: 17,
    name: "Chicken Paratha Roll",
    category: "Wraps",
    price: 400,
    restaurant: "Roll House",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500",
    description: "Spicy chicken wrapped in a delicious paratha."
  },
  {
    id: 18,
    name: "Seekh Kebab Roll",
    category: "Wraps",
    price: 450,
    restaurant: "Roll House",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=500",
    description: "Juicy seekh kebab wrapped with onions and chutney."
  },

  // ================= SIDES =================

  {
    id: 19,
    name: "French Fries",
    category: "Sides",
    price: 250,
    restaurant: "Burger House",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
    description: "Crispy golden french fries."
  },
  {
    id: 20,
    name: "Cheese Fries",
    category: "Sides",
    price: 450,
    restaurant: "Burger House",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500",
    description: "Crispy fries topped with melted cheese."
  },
  {
    id: 21,
    name: "Chicken Nuggets",
    category: "Sides",
    price: 500,
    restaurant: "Chicken Burger Hub",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=500",
    description: "Golden crispy chicken nuggets served with sauce."
  },
  {
    id: 22,
    name: "Onion Rings",
    category: "Sides",
    price: 350,
    restaurant: "Fast Food Corner",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500",
    description: "Crispy and delicious golden onion rings."
  },

  // ================= DESSERTS =================

  {
    id: 23,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 550,
    restaurant: "Sweet Bakery",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
    description: "Soft and delicious chocolate cake."
  },
  {
    id: 24,
    name: "Strawberry Cheesecake",
    category: "Desserts",
    price: 750,
    restaurant: "Sweet Bakery",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
    description: "Creamy cheesecake topped with fresh strawberries."
  },
  {
    id: 25,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 400,
    restaurant: "Sweet Bakery",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500",
    description: "Rich and fudgy chocolate brownie."
  },
  {
    id: 26,
    name: "Vanilla Ice Cream",
    category: "Desserts",
    price: 300,
    restaurant: "Ice Cream World",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500",
    description: "Smooth and creamy vanilla ice cream."
  },

  // ================= DRINKS =================

  {
    id: 27,
    name: "Fresh Lemonade",
    category: "Drinks",
    price: 250,
    restaurant: "Fresh Drinks",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500",
    description: "Refreshing homemade lemonade."
  },
  {
    id: 28,
    name: "Mango Shake",
    category: "Drinks",
    price: 400,
    restaurant: "Fresh Drinks",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500",
    description: "Creamy mango shake made with fresh mangoes."
  },
  {
    id: 29,
    name: "Chocolate Shake",
    category: "Drinks",
    price: 450,
    restaurant: "Shake Station",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500",
    description: "Rich chocolate milkshake topped with whipped cream."
  },
  {
    id: 30,
    name: "Cold Coffee",
    category: "Drinks",
    price: 350,
    restaurant: "Coffee House",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
    description: "Chilled coffee with milk and ice."
  }
];

export default foods;