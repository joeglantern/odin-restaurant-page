import { make } from "./make.js";
import lunchTin from "./lunch-tin.svg";

const HOURS = [
  ["Monday to Friday", "11:30 to 15:00"],
  ["Saturday", "12:00 to 16:00"],
  ["Sunday", "Closed"],
];

export function showContact(content) {
  const rows = HOURS.map(([days, times]) =>
    make("tr", {}, make("th", { scope: "row" }, days), make("td", {}, times)),
  );

  content.append(
    make(
      "div",
      {},
      make("h1", {}, "Contact"),
      make(
        "div",
        { className: "visit" },
        make("section", {}, make("h2", {}, "Open for lunch"), make("table", {}, make("tbody", {}, ...rows))),
        make(
          "section",
          {},
          make("h2", {}, "Find us"),
          make(
            "p",
            {},
            "Three Tins is a made-up restaurant for practice. It has no address or phone number, so nobody gets a wrong call.",
          ),
          make("p", {}, "Bringing a tin back? Leave it on the shelf by the door."),
        ),
      ),
      make("div", { className: "shelf" }, ...[1, 2, 3].map(() => make("img", { src: lunchTin, alt: "" }))),
    ),
  );
}
