//coffee items
import cappuccino from "./images/cappuccino.png";

import Americano from "./images/Americano.png";
import Dark_Chocolate_Mocha from "./images/Dark Chocolate Mocha.png";
import Hazelnut_Latte from "./images/Hazelnut Latte.png";
import Kids_Hot_Chocolate from "./images/Kids Hot Chocolate.png";
import Latte from "./images/Latte.png";
import Macchiato from "./images/Macchiato.png";
import Salted_Caramel_Latte from "./images/Salted Caramel Latte.png";
import White_Chocolate_Mocha from "./images/White Chocolate Mocha.png";

//cold drings items
import Brownie_Mocha_Frappe from "./images/Brownie_Mocha_Frappe.png";
import Brownie_Mocha_Frappe2 from "./images/Brownie Mocha Frappe.png";
import Matcha_Frappe from "./images/Matcha Frappe.png";
import Cafe_Frappe from "./images/Cafe Frappe.png";
import Caramel_Frappe from "./images/Caramel-Frappe.jpg";
import Salted_Caramel_Frappe from "./images/Salted Caramel Frappe.jpg";
import Orange_Juice from "./images/Orange Juice.png";
import Peach_Passion_Mojito from "./images/Peach Passion Mojito.png";
import Passion_Escobar from "./images/Passion Escobar.png";
import Berry_Coffee_Tonic from "./images/Berry Coffee Tonic.png";
import Strawberry_Latte from "./images/strawberry-latte.jpg";

//Pastri items

import Brownie_Special from "./images/Brownie Special.png";
import Saltrd_Caramel_Brownie from "./images/Salted Caramel Brownie.png";
import Nutella_Cheesecake from "./images/Nutella Cheesecake.png";
import Burnt_Basque_Cheese_Cake from "./images/Burnt Basque Cheese Cake.png";
import Triple_Chocolate_Cookie from "./images/Triple Chocolate Cookie.png";
import Banana_Bread from "./images/Banana Bread.png";
import Chocolate_Mousse_Cake from "./images/Chocolate Mousse Cake.png";

//Breakfast items
// import threeD from "./BreakfastItems/threeD.glb";
import Bagel from "./BreakfastItems/Bagel.png";
import BasilChicken from "./BreakfastItems/BasilChicken.png";
import ButtermilkChickenBurger from "./BreakfastItems/ButtermilkChickenBurger.png";
import CajunPasta from "./BreakfastItems/CajunPasta.png";
import ChickenClub from "./BreakfastItems/ChickenClub.png";
import ChickenTikka from "./BreakfastItems/ChickenTikka.png";
import ChickenTikkaPlatter from "./BreakfastItems/ChickenTikkaPlatter.png";
import Croissant from "./BreakfastItems/Croissant.png";
import CrunchyGranola from "./BreakfastItems/CrunchyGranola.png";
import EnglishBreakefast from "./BreakfastItems/EnglishBreakfast.png";
import GunPowder from "./BreakfastItems/GunPowder.png";
import HoneySriracha from "./BreakfastItems/HoneySriracha.png";
import JalapenoCheese from "./BreakfastItems/JalapenoCheese.png";
import kangkongBeef from "./BreakfastItems/KangkongBeef.png";
import MasalaFries from "./BreakfastItems/MasalaFries.png";
import MonaLisa from "./BreakfastItems/MonaLisa.png";
import SeafoodChowder from "./BreakfastItems/SeafoodChowder.png";
import SpanishOmelette from "./BreakfastItems/SpanishOmelette.png";
import StuffedMeatball from "./BreakfastItems/StuffedMeatball.png";
import TeriyakiChicken from "./BreakfastItems/TeriyakiChicken.png";
import TunaMelt from "./BreakfastItems/TunaMelt.png";

export const menuCategories = [
  "Coffee",
  // "Tea",
  "Cold Drinks",
  "Pastries",
  "Breakfast",
];

const HOST = "https://media.base44.com/images/public/6a834e79dd0cafd3167f7778";

export const menuItems = [
  // Coffee
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    price: 247,
    popular: true,
    description: "Rich and intense classic espresso pulled to perfection.",
    // image: `${HOST}/b199daf9b_generated_e456f9bc.png`,
    image: cappuccino,
    model: `${import.meta.env.BASE_URL}models/object_0.glb`,
    // https://images.deliveryhero.io/image/fd-bd/Products/7696601.jpg?width=330&height=330
  },
  {
    id: 2,
    name: "Macchiato",
    category: "Coffee",
    price: 221,
    popular: true,
    description: "Slow-steeped 18 hours for a smooth, low-acidity finish.",
    image: Macchiato,
    model: `${import.meta.env.BASE_URL}models/mocca.glb`,
  },
  {
    id: 3,
    name: "Salted Caramel Latte",
    category: "Coffee",
    price: 357,
    description: "Chilled espresso over ice with fresh cold milk.",
    image: Salted_Caramel_Latte,
    model: `${import.meta.env.BASE_URL}models/latte.glb`,
  },

  {
    id: 4,
    name: "Americano",
    category: "Coffee",
    price: 196,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Americano,
    model: `${import.meta.env.BASE_URL}models/americano.glb`,
  },

  {
    id: 5,
    name: "Dark Chocolate Mocha",
    category: "Coffee",
    price: 357,
    description: "Espresso, chocolate, and steamed milk.",
    image: Dark_Chocolate_Mocha,
  },

  // Tea
  {
    id: 6,
    name: "Hazelnut Latte",
    category: "Coffee",
    price: 323,
    description: "Classic black tea with fragrant bergamot.",
    image: Hazelnut_Latte,
    model: `${import.meta.env.BASE_URL}models/latte choco.glb`,
  },

  {
    id: 7,
    name: "Latte",
    category: "Coffee",
    price: 247,
    popular: true,
    description: "Stone-ground matcha whisked with steamed milk.",
    image: Latte,
  },
  {
    id: 8,
    name: "Kids Hot Chocolate",
    category: "Coffee",
    price: 170,
    description: "Soothing herbal infusion of chamomile and honey.",
    image: Kids_Hot_Chocolate,
  },
  {
    id: 9,
    name: "White Chocolate Mocha",
    category: "Coffee",
    price: 357,
    description: "Espresso and cold filtered water over ice.",
    image: White_Chocolate_Mocha,
  },

  // Cold Drinks
  {
    id: 10,
    name: "Dark Mocha Frappe",
    category: "Cold Drinks",
    price: 383,
    popular: true,
    description: "Velvety espresso with steamed milk and creamy foam.",
    image: Brownie_Mocha_Frappe,
    model: `${import.meta.env.BASE_URL}models/cold drinks 1.glb`,
    // image: `${HOST}/f1e9cf30a_generated_ccba78f1.png`,
  },
  // {
  //   id: 11,
  //   name: "Brownie Mocha Frappe",
  //   category: "Cold Drinks",

  //   price: 5.0,
  //   popular: true,
  //   description: "Smooth espresso blended with silky steamed milk.",
  //   image: Brownie_Mocha_Frappe2,
  // },
  {
    id: 12,
    name: "Brownie Mocha Frappe",
    category: "Cold Drinks",

    price: 451,
    popular: true,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Brownie_Mocha_Frappe2,
    model: `${import.meta.env.BASE_URL}models/cold drink 2.glb`,
  },
  {
    id: 13,
    name: "Matcha Frappe",
    category: "Cold Drinks",

    price: 357,
    popular: true,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Matcha_Frappe,
  },
  {
    id: 14,
    name: "Cafe Frappe",
    category: "Cold Drinks",
    price: 272,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Cafe_Frappe,
    model: `${import.meta.env.BASE_URL}models/cold drink 3.glb`,
  },
  {
    id: 44,
    name: "Strawberry latte",
    category: "Cold Drinks",
    price: 282,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Strawberry_Latte,
    model: `${import.meta.env.BASE_URL}models/stobery cold drink.glb`,
  },

  {
    id: 15,
    name: "Caramel Frappe",
    category: "Cold Drinks",

    price: 323,

    description: "Smooth espresso blended with silky steamed milk.",
    image: Caramel_Frappe,
    model: `${import.meta.env.BASE_URL}models/cold drink 4.glb`,
  },
  {
    id: 16,
    name: "Salted Caramel Frappe",
    category: "Cold Drinks",

    price: 383,

    description: "Smooth espresso blended with silky steamed milk.",
    image: Salted_Caramel_Frappe,
    model: `${import.meta.env.BASE_URL}models/cold drink 6.glb`,
  },
  {
    id: 17,
    name: "Orange Juice",
    category: "Cold Drinks",

    price: 213,
    // popular: true,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Orange_Juice,
  },
  {
    id: 18,
    name: "Peach Passion Mojito",
    category: "Cold Drinks",

    price: 289,
    // popular: true,
    description: "Smooth espresso blended with silky steamed milk.",
    image: Peach_Passion_Mojito,
  },

  {
    id: 19,
    name: "Passion Escobar",
    category: "Cold Drinks",

    price: 298,

    description: "Smooth espresso blended with silky steamed milk.",
    image: Passion_Escobar,
    model: `${import.meta.env.BASE_URL}models/cold drink 5.glb`,
  },

  {
    id: 20,
    name: "Berry Coffee Tonic",
    category: "Cold Drinks",

    price: 298,

    description: "Smooth espresso blended with silky steamed milk.",
    image: Berry_Coffee_Tonic,
  },

  //Pastries
  {
    id: 21,
    name: "Brownie Special",
    category: "Pastries",
    price: 119,
    description: "Delicious rich and fudgy brownie.",
    image: Brownie_Special,
  },
  {
    id: 22,
    name: "Salted Caramel Brownie",
    category: "Pastries",
    price: 132,
    description: "Rich brownie topped with smooth salted caramel.",
    image: Saltrd_Caramel_Brownie,
  },
  {
    id: 23,
    name: "Nutella Cheesecake",
    category: "Pastries",
    price: 332,
    description: "Creamy cheesecake with delicious Nutella flavor.",
    image: Nutella_Cheesecake,
  },
  {
    id: 24,
    name: "Burnt Basque Cheese Cake",
    category: "Pastries",
    price: 383,
    description: "Creamy and rich Basque-style burnt cheesecake.",
    image: Burnt_Basque_Cheese_Cake,
  },
  {
    id: 25,
    name: "Triple Chocolate Cookie",
    category: "Pastries",
    price: 123,
    description: "Soft cookie loaded with rich triple chocolate.",
    image: Triple_Chocolate_Cookie,
  },
  {
    id: 26,
    name: "Banana Bread",
    category: "Pastries",
    price: 153,
    description: "Soft and moist homemade banana bread.",
    image: Banana_Bread,
  },
  {
    id: 27,
    name: "Chocolate Mousse Cake",
    category: "Pastries",
    price: 238,
    description: "Light and creamy chocolate mousse cake.",
    image: Chocolate_Mousse_Cake,
  },
  // {
  //   id: 11,
  //   name: "White Chocolate Mocha",
  //   category: "Cold Drinks",
  //   price: 4.0,
  //   description: "Espresso and cold filtered water over ice.",
  //   image:White_Chocolate_Mocha ,
  // },

  // Pastries
  {
    id: 28,
    name: "Butter Croissant",
    category: "Pastries",
    price: 320,
    popular: true,
    description: "Flaky, buttery, and freshly baked each morning.",
    image: Croissant,
  },
  {
    id: 29,
    name: "Chocolate Muffin",
    category: "Pastries",
    price: 195,
    description: "Soft chocolate muffin with rich chocolate flavor.",
    image: `${HOST}/479dcf12b_generated_211f00e6.png`,
  },
  {
    id: 30,
    name: "Cinnamon Roll",
    category: "Pastries",
    price: 263,
    description: "Warm cinnamon pastry topped with sweet glaze.",
    image: `${HOST}/b93501ebb_generated_009353b8.png`,
  },

  // Breakfast data

  // {
  //   id: 50,
  //   name: "Chicken Tikka Platter",
  //   category: "Breakfast",
  //   price: 463,
  //   popular: true,
  //   description:
  //     "1:1 - Flavorful chicken tikka sandwich served with potato wedges and dipping sauces.",
  //   image: threeD,
  // },
  {
    id: 50,
    name: "Chicken Tikka Platter",
    category: "Breakfast",
    price: 463,
    popular: true,
    description:
      "1:1 - Flavorful chicken tikka sandwich served with potato wedges and dipping sauces.",
    image: ChickenTikkaPlatter,
    model: `${import.meta.env.BASE_URL}models/tikka.glb`,
  },
  {
    id: 51,
    name: "The Mona Lisa",
    category: "Breakfast",
    price: 378,
    popular: true,
    description:
      "1:1 - Chef's signature sandwich made with fermented honey garlic butter, deli meat, and three kinds of cheese.",
    image: MonaLisa,
  },

  {
    id: 31,
    name: "Bagel",
    category: "Breakfast",
    price: 84,

    description: "1:1 - flour, yeast, salt & sweetening",
    image: Bagel,
    model: `${import.meta.env.BASE_URL}models/bagal.glb`,
  },
  {
    id: 32,
    name: "Basil Chicken Rice Bowl",
    category: "Breakfast",
    price: 387,
    popular: true,
    description: "Three eggs with seasonal greens and aged cheese.",
    image: BasilChicken,
  },
  {
    id: 33,
    name: "Buttermilk Chicken Burger and Truffle Wedges",
    category: "Breakfast",
    price: 497,
    description:
      "1:1 - A hefty crispy buttermilk chicken burger with Truffle Wedges & tzaziki dipping.",
    image: ButtermilkChickenBurger,
    model: `${import.meta.env.BASE_URL}models/barger.glb`,
  },
  {
    id: 34,
    name: "Cajun Pasta",
    category: "Breakfast",
    price: 625,
    description:
      "1:1 - Cajun-seasoned chicken, creamy parmesan sauce, served with garlic bread.",
    image: CajunPasta,
  },
  {
    id: 35,
    name: "Chicken Club Sandwich ",
    category: "Breakfast",
    price: 324,
    description:
      "1 pc - Sliced chicken with healthy green veggies stuffed inside bread",
    image: ChickenClub,
  },
  {
    id: 36,
    name: "Chicken Tikka Sandwich",
    category: "Breakfast",
    price: 383,
    description:
      "1 pc - Brown bread filled with flavorful slow tikka flavored chicken.",
    image: ChickenTikka,
    model: `${import.meta.env.BASE_URL}models/tikka.glb`,
  },
  {
    id: 37,
    name: "Granola Bowl",
    category: "Breakfast",
    price: 153,
    description:
      "1 pc - Prepared with yeast, all purpose flour, warm milk, vegetable oil, unsalted butter & egg.",
    image: Croissant,
  },
  {
    id: 38,
    name: "Crunchy Granola",
    category: "Breakfast",
    price: 463,
    description:
      "1:1 - Yogurt topped with granola, fruits, nuts, milk, and jam.",
    image: CrunchyGranola,
  },
  {
    id: 39,
    name: "English Breakfast Platter",
    category: "Breakfast",
    price: 493,
    description:
      "1:1 - Hearty platter with scrambled eggs, toast, sausage, beans, corn & jam.",
    image: EnglishBreakefast,
  },
  {
    id: 40,
    name: "Gun Powder Cauliflower",
    category: "Breakfast",
    price: 302,
    description:
      "Crisp cauliflower tossed in bold gunpowder spice – smoky, spicy, and full of flavour..",
    image: GunPowder,
  },
  {
    id: 41,
    name: "Honey Sriracha Chicken Tenders Intero (Large)",
    category: "Breakfast",
    price: 625,
    description:
      "1:1 - Crispy chicken tenders glazed in a sweet and spicy sriracha sauce.",
    image: HoneySriracha,
  },
  {
    id: 42,
    name: "Jalapeno Cheese Poppers",
    category: "Breakfast",
    price: 293,
    description:
      "Golden poppers packed with gooey cheese and a jalapeño kick – bold and addictive.",
    image: JalapenoCheese,
  },
  {
    id: 43,
    name: "Kangkong Beef Rice Bowl",
    category: "Breakfast",
    price: 387,
    description:
      "1:1 - Tender beef stir-fried with fresh kangkong, served over steamed rice with Thai vegetables and a sunny-side egg – a wholesome, flavourful meal.",
    image: kangkongBeef,
  },
  {
    id: 44,
    name: "Masala Fries",
    category: "Breakfast",
    price: 217,
    description:
      "Hot, crispy fries coated in spiced masala - a punch of flavour in every bite.",
    image: MasalaFries,
  },
  {
    id: 45,
    name: "Seafood Chowder Soup",
    category: "Breakfast",
    price: 370,
    description: "1:1 - Rich and creamy chowder brimming with fresh seafood.",
    image: SeafoodChowder,
  },
  {
    id: 46,
    name: "Spanish Omelette Breakfast",
    category: "Breakfast",
    price: 463,
    description:
      "1:1 -Hearty Spanish omelette served with a buttery croissant, baked beans, and classic sides of butter and jam.",
    image: SpanishOmelette,
  },
  {
    id: 47,
    name: "Stuffed Meatball Spaghetti",
    category: "Breakfast",
    price: 744,
    description:
      "1:1 -  House special stuffed meatball and herbed butter garlic toast.",
    image: StuffedMeatball,
  },
  {
    id: 48,
    name: "Teriyaki Chicken Salad Bowl",
    category: "Breakfast",
    price: 387,
    description:
      "A healthy salad with teriyaki chicken and sesame dressing combined with pasta, fruit salad, mushroom, beans, corn, and more.",

    image: TeriyakiChicken,
  },
  {
    id: 49,
    name: "Tuna Melt Panini Sandwich",
    category: "Breakfast",
    price: 383,
    description:
      "1 pc - Mayonnaise, balsamic vinegar, pickle & onion in these tasty, crispy tuna melt sandwiches made in a panini press.",
    image: TunaMelt,
  },
];
//review images
import Nehrir from "./review images/Nehrir.png";
import Alfi from "./review images/Alfi.png";
import Sazia from "./review images/Sazia.png";
import Teresa from "./review images/Teresa.png";
import Humaira from "./review images/Humaira.png";
import Tahmeed from "./review images/Tahmeed.png";
import Tasnimul from "./review images/Tasnimul.png";
import Rijvee from "./review images/Rijvee.png";
import Tausif from "./review images/Tausif.png";
import Mahaty from "./review images/Mahaty.png";
import sanim from "./review images/sanim.png";
import Sharar from "./review images/Sharar.png";
import Asif from "./review images/Asif.png";

export const reviews = [
  {
    id: 1,
    name: "Nehrir Haider",
    date: "2 weeks ago",
    rating: 5,
    image: Nehrir,
    text: `I really enjoyed my barista training at Awake Coffee Roasters. The trainers were very friendly and helpful, and I especially liked how personalized the training was. They shared a lot of in-depth knowledge about coffee, which I really enjoyed as someone who likes learning the details. I also enjoyed the sensory and cupping sessions.
`,
  },
  {
    id: 2,
    name: "Alfi Ridita",
    date: "a month ago",
    rating: 5,
    image: Alfi,
    text: `I had a great experience at Awake Coffee Roasters. If you want to build real barista skills, whether you plan to work in Bangladesh or abroad, this is a great place to start. The training is held inside a café, so you get to experience a real café environment.`,
  },
  {
    id: 3,
    name: "Sazia Hossian",
    date: "4 weeks ago",
    rating: 5,
    image: Sazia,
    text: `I honestly joined this course because I enjoy trying and learning new things, and it ended up being one of the most enjoyable experiences I’ve had. I learned so many things I had never known before from how to make a proper espresso to creating latte art and preparing different coffee and non coffee drinks.`,
  },
  {
    id: 4,
    name: "Teresa Kanchan",
    date: "4 weeks ago",
    rating: 5,
    image: Teresa,
    text: `My experience at Awake Coffee Roasters Academy was amazing. It provided a great learning environment with excellent facilities and proper practical training.`,
  },
  {
    id: 5,
    name: "Tasnimul Hoque Itmam",
    date: "4 weeks ago",
    rating: 5,
    image: Tasnimul,
    text: `Awake academy is great. I got to learn alot of different types of coffee and many other drinks. I loved every part of the training starting from latte art to drink makings and even the alternating brewing  methods. I am looking forward to take my this experience and use in my future career. The trainers were also great and very friendly.`,
  },
  {
    id: 6,
    name: "Humaira Hossain",
    date: "6 months ago",
    rating: 5,
    image: Humaira,
    text: `My overall experience at Awake Coffee Roasters was really good. It’s a great place to learn coffee in a comfortable and friendly environment. The academy feels professional but not intimidating, which made learning fun and easy.`,
  },
  {
    id: 7,
    name: "Tahmeed Ornod",
    date: "2 months ago",
    rating: 5,
    image: Tahmeed,
    text: `💛 My Go To Place for Coffee 💛
Awake is such a vibe. Their staffs are well behaved too. The interior is cozy and comfy. I would recommend to visit this place in quieter times (after Jummah prayer). In terms of recommendations, I would say try out their Spanish Latte, Espresso and Mocha.`,
  },
  {
    id: 8,
    name: "Rijvee Ahmed Supto",
    date: "1 month ago",
    rating: 5,
    image: Rijvee,
    text: `My experience with Awake Coffee Roaster has been amazing. The Coffee Academy and their Barista Course are perfect for beginners. The course covers most of the popular coffee drink recipes and the entire process. The instructors of the course were excellent; they explained all the recipes and provided clear instructions for practice.`,
  },
  {
    id: 9,
    name: " Tausif hossain mahi",
    date: "2 month ago",
    rating: 5,
    image: Tausif,
    text: `The activities I enjoyed the most were the hands-on practical sessions, especially espresso making, milk steaming, coffee tasting, and basic latte art practice. These activities made the classes more interesting and helped me understand the techniques better. `,
  },
  {
    id: 10,
    name: "Mahaty Islam",
    date: "8 month ago",
    rating: 5,
    image: Mahaty,
    text: `Awake Coffee Roasters as a Coffee Academy and Barista course training venue is a great decision as we got to experience the “cafe vibe”. I enjoyed Cupping and making different drinks in the classroom most. I think that Awake Coffee Roasters provided me with adequate facilities for learning specialty coffee in Bangladesh. `,
  },
  {
    id: 11,
    name: "Sanim khondoker",
    date: "4 month ago",
    rating: 5,
    image: sanim,
    text: `My overall experience at Awake Coffee Roasters was excellent. It’s a welcoming place where learning about coffee feels both professional and relaxed, making it easy to stay engaged without feeling overwhelmed.`,
  },
  {
    id: 12,
    name: "Sharar Mashrafee",
    date: "4 months ago",
    rating: 5,
    image: Sharar,
    text: `Talking about awake, I know this place from 2022. They had a franchise in Dhanmondi. Overall, the ambiance is good. It gives a Italic vibe. In our professional barista course, we were a group of 9. Fun fact is that out bonding doesn’t feel like a 6 days old friendship. `,
  },
  {
    id: 13,
    name: "Asif Ali",
    date: "3 months ago",
    rating: 5,
    image: Asif,
    text: `I really enjoyed this barista course at Awake Coffee Roasters. The training was very interesting and engaging. My favorite part was the latte art sessions specifically the designs were amazing, especially the tulip shape.`,
  },
];
