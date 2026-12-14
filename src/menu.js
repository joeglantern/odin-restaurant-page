import { make } from "./make.js";
import bread from "./bread.svg";
import curry from "./curry.svg";
import rice from "./rice.svg";

const TINS = [
  {
    name: "Top tin",
    picture: bread,
    dishes: [
      { name: "Chapati", price: 60, about: "Two, rolled in layers" },
      { name: "Naan", price: 80, about: "Baked on the side of the oven" },
      { name: "Maize roti", price: 70, about: "No wheat" },
    ],
  },
  {
    name: "Middle tin",
    picture: curry,
    dishes: [
      { name: "Paneer in tomato", price: 320, about: "Mild, with fenugreek" },
      { name: "Chicken and coconut", price: 380, about: "Medium, on the bone" },
      { name: "Lentils and spinach", price: 260, about: "Mild, no dairy" },
    ],
  },
  {
    name: "Bottom tin",
    picture: rice,
    dishes: [
      { name: "Pea pilau", price: 150, about: "With cumin and clove" },
      { name: "Lemon rice", price: 140, about: "Contains peanuts" },
      { name: "Plain rice", price: 100, about: "Steamed" },
    ],
  },
];

const makeDish = ({ name, price, about }) =>
  make(
    "li",
    {},
    make("strong", {}, name),
    make("span", { className: "price" }, `KSh ${price}`),
    make("span", {}, about),
  );

const makeTin = ({ name, picture, dishes }) =>
  make(
    "section",
    { className: "tin" },
    make("img", { src: picture, alt: "" }),
    make("h2", {}, name),
    make("ul", { className: "dishes" }, ...dishes.map(makeDish)),
  );

export function showMenu(content) {
  content.append(
    make(
      "div",
      {},
      make("h1", {}, "Menu"),
      make("p", {}, "One dish from each tin makes a lunch."),
      make("div", { className: "tins" }, ...TINS.map(makeTin)),
    ),
  );
}
