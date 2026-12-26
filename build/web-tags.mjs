// Shared uni → browser tag mapping. Keep pack.mjs and example.mjs on one source.
export const webTags = { view: "div", text: "span", image: "img", "scroll-view": "div" };
export const webTagPattern = () =>
  new RegExp("(<\\/?)(" + Object.keys(webTags).join("|") + ")\\b", "g");
