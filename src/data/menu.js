const menuData = [
  {
    category: "Most ordered",
    items: [
      {
        id: 1,
        title: "Chicken Doner",
        description: "Juicy chicken doner with fresh veggies",
        price: 1200,
        image: new URL("../assets/item2.jfif", import.meta.url).href,
      },
      {
        id: 2,
        title: "Lamb Kebab",
        description: "Tender lamb kebab with herbs",
        price: 1500,
        image: new URL("../assets/item6.jfif", import.meta.url).href,
      },
    ],
  },
  {
    category: "PROMOTIONS 🎁",
    items: [
      {
        id: 3,
        title: "Combo Meal",
        description: "Doner + fries + drink",
        price: 1800,
        image: new URL("../assets/item7.jfif", import.meta.url).href,
      },
    ],
  },
  {
    category: "DONERS 🌯",
    items: [
      {
        id: 4,
        title: "Beef Doner",
        description: "Classic beef doner",
        price: 1300,
        image: new URL("../assets/item8.jfif", import.meta.url).href,
      },
    ],
  },
  {
    category: "SNACKS 🍟",
    items: [
      {
        id: 5,
        title: "French Fries",
        description: "Crispy golden fries",
        price: 600,
        image: new URL("../assets/item5.jfif", import.meta.url).href,
      },
    ],
  },
  {
    category: "DRINKS 🥤",
    items: [
      {
        id: 6,
        title: "Coca Cola",
        description: "Cold soda",
        price: 400,
        image: new URL("../assets/item6.jfif", import.meta.url).href,
      },
    ],
  },
];

export default menuData;
