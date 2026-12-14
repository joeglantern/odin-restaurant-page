// make("p", { className: "price" }, "KSh 60") builds <p class="price">KSh 60</p>.
export function make(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}
