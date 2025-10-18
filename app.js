const hueInput = document.getElementById("hue");
const satInput = document.getElementById("sat");
const contrastInput = document.getElementById("contrast");
const swatches = document.getElementById("swatches");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");

function hsl(h, s, l) {
  return `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}%)`;
}

function makePalette(hue, sat, contrast) {
  return [
    { name: "bg", value: hsl(hue, sat * 0.24, 96) },
    { name: "surface", value: hsl(hue + 6, sat * 0.28, 91 - contrast * 0.12) },
    { name: "primary", value: hsl(hue, sat, 52) },
    { name: "accent", value: hsl((hue + 42) % 360, Math.min(95, sat + 8), 55) },
    { name: "ink", value: hsl(hue + 2, sat * 0.3, Math.max(12, 22 - contrast * 0.1)) }
  ];
}

function toVars(palette) {
  const lines = [":root {"];
  for (const item of palette) lines.push(`  --${item.name}: ${item.value};`);
  lines.push("}");
  return lines.join("\n");
}

function render() {
  const hue = Number(hueInput.value);
  const sat = Number(satInput.value);
  const contrast = Number(contrastInput.value);
  const palette = makePalette(hue, sat, contrast);

  swatches.innerHTML = "";
  for (const item of palette) {
    const block = document.createElement("article");
    block.className = "swatch";
    block.style.background = item.value;
    block.style.color = item.name === "ink" ? "#fff" : "#111";
    block.textContent = `${item.name}: ${item.value}`;
    swatches.appendChild(block);
  }

  output.value = toVars(palette);
}

[hueInput, satInput, contrastInput].forEach((el) => el.addEventListener("input", render));
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy Variables"; }, 1200);
  } catch {
    copyBtn.textContent = "Clipboard blocked";
    setTimeout(() => { copyBtn.textContent = "Copy Variables"; }, 1200);
  }
});

render();
