// src/math.ts
function add(a, b) {
  return a + b;
}

// src/banner.ts
function formatBanner(a, b) {
  return `${a} + ${b} = ${add(a, b)}`;
}
function copyResult(text, clipboard) {
  return clipboard.writeText(text);
}
export {
  copyResult,
  formatBanner
};
