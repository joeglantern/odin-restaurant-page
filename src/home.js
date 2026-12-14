import { make } from "./make.js";
import lunchTin from "./lunch-tin.svg";

export function showHome(content, openMenu) {
  const menuButton = make("button", { type: "button", className: "go" }, "See the menu");
  menuButton.addEventListener("click", openMenu);

  content.append(
    make(
      "div",
      { className: "home" },
      make(
        "div",
        {},
        make("h1", {}, "Lunch in three tins"),
        make("p", {}, "Pick a bread, a curry and a rice. We pack one in each tier, and you bring the tin back tomorrow."),
        menuButton,
        make("p", { className: "made-up" }, "Three Tins is a made-up restaurant for practice."),
      ),
      make("img", { src: lunchTin, alt: "A steel lunch tin with three tiers, a lid and a carrying handle" }),
    ),
  );
}
