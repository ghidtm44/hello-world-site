// A pleasant rotating palette — each click advances to the next color.
const palette = [
  "#0f172a", // slate (default)
  "#1e3a8a", // indigo
  "#065f46", // emerald
  "#7c2d12", // burnt orange
  "#4c1d95", // violet
  "#831843", // rose
  "#134e4a", // teal
  "#374151", // graphite
];

let index = 0;

function changeBackground() {
  index = (index + 1) % palette.length;
  document.body.style.background = palette[index];
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".color-btn");
  if (btn) btn.addEventListener("click", changeBackground);
});
