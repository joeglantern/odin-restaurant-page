import "./styles.css";
import { showHome } from "./home.js";
import { showMenu } from "./menu.js";
import { showContact } from "./contact.js";

const tabs = {
  home: { title: "Three Tins", show: (content) => showHome(content, openMenu) },
  menu: { title: "Menu, Three Tins", show: showMenu },
  contact: { title: "Contact, Three Tins", show: showContact },
};
const content = document.getElementById("content");
const buttons = document.querySelectorAll("nav button");

function open(name) {
  content.replaceChildren();
  tabs[name].show(content);
  document.title = tabs[name].title;
  for (const button of buttons) {
    if (button.dataset.tab === name) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
}

// The button on the home page disappears when used, so the keyboard moves to the new heading.
function openMenu() {
  open("menu");
  const heading = content.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus();
}

for (const button of buttons) button.addEventListener("click", () => open(button.dataset.tab));
open("home");
