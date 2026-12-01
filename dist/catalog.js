const categories = ["All", "Coffee", "Tea & Matcha", "Breakfast", "Lunch", "Smoothies & Juice", "Ice Cream"];
const catalog = [
  {
    "id": "1",
    "title": "Latte",
    "category": "Coffee",
    "source": "Coffee",
    "image": "https://static.wixstatic.com/media/03ec9b_d689bfbce9844cb28523d25ec100a881~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "2",
    "title": "Cappuccino",
    "category": "Coffee",
    "source": "Coffee",
    "image": "https://static.wixstatic.com/media/03ec9b_d689bfbce9844cb28523d25ec100a881~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "3",
    "title": "Nitro Cold Brew",
    "category": "Coffee",
    "source": "Coffee",
    "image": "https://static.wixstatic.com/media/03ec9b_d689bfbce9844cb28523d25ec100a881~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "4",
    "title": "Matcha",
    "category": "Tea & Matcha",
    "source": "Tea & Matcha",
    "image": "https://static.wixstatic.com/media/03ec9b_fcea0429990d4bacb148e80d20dec58a~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "5",
    "title": "Chai",
    "category": "Tea & Matcha",
    "source": "Tea & Matcha",
    "image": "https://static.wixstatic.com/media/03ec9b_fcea0429990d4bacb148e80d20dec58a~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "6",
    "title": "Breakfast Sandwiches",
    "category": "Breakfast",
    "source": "Breakfast",
    "image": "https://static.wixstatic.com/media/03ec9b_463817ad2c424bfa96a1c08db92beb64~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "7",
    "title": "Bagels",
    "category": "Breakfast",
    "source": "Breakfast",
    "image": "https://static.wixstatic.com/media/03ec9b_463817ad2c424bfa96a1c08db92beb64~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "8",
    "title": "Pastries",
    "category": "Breakfast",
    "source": "Breakfast",
    "image": "https://static.wixstatic.com/media/03ec9b_463817ad2c424bfa96a1c08db92beb64~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "9",
    "title": "BLT",
    "category": "Lunch",
    "source": "Lunch",
    "image": "https://static.wixstatic.com/media/03ec9b_9eea3a734f564e29b3c1a2e63c7c4b14~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "10",
    "title": "Pizza",
    "category": "Lunch",
    "source": "Lunch",
    "image": "https://static.wixstatic.com/media/03ec9b_9eea3a734f564e29b3c1a2e63c7c4b14~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "11",
    "title": "Strawberry Banana Smoothie",
    "category": "Smoothies & Juice",
    "source": "Smoothies & Juice",
    "image": "https://static.wixstatic.com/media/03ec9b_2726ae142b3f421b9081355aebae64cd~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "12",
    "title": "Fresh Orange Juice",
    "category": "Smoothies & Juice",
    "source": "Smoothies & Juice",
    "image": "https://static.wixstatic.com/media/03ec9b_2726ae142b3f421b9081355aebae64cd~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "13",
    "title": "Ice Cream",
    "category": "Ice Cream",
    "source": "Ice Cream",
    "image": "https://static.wixstatic.com/media/03ec9b_98c9aa9daa2c4e8eb4833c411cfe54be~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  },
  {
    "id": "14",
    "title": "Milkshakes",
    "category": "Ice Cream",
    "source": "Ice Cream",
    "image": "https://static.wixstatic.com/media/03ec9b_98c9aa9daa2c4e8eb4833c411cfe54be~mv2.png/v1/fill/w_640,h_560,al_c,q_80/menu.webp",
    "url": "https://www.candlewoodmarket.com/menus",
    "store": "Candlewood Market"
  }
];
