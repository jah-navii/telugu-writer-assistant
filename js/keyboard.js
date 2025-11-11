// Telugu Keyboard Logic
const keys = [
  "అ", "ఆ", "ఇ", "ఈ", "ఉ", "ఊ", "ఎ", "ఏ", "ఐ", "ఒ", "ఓ", "ఔ",
  "క", "ఖ", "గ", "ఘ", "చ", "ఛ", "జ", "ఝ", "ట", "ఠ", "డ", "ఢ", "ణ",
  "త", "థ", "ద", "ధ", "న", "ప", "ఫ", "బ", "భ", "మ",
  "య", "ర", "ల", "వ", "శ", "ష", "స", "హ", "ళ", "క్ష", "ఱ",
  "ం", "ః", "ా", "ి", "ీ", "ు", "ూ", "ె", "ే", "ై", "ొ", "ో", "ౌ", "్", " "
];

const keysContainer = document.getElementById("keys");
const textarea = document.getElementById("editor-box");

keys.forEach(char => {
  const btn = document.createElement("button");
  btn.textContent = char;
  btn.addEventListener("click", () => {
    textarea.value += char;
  });
  keysContainer.appendChild(btn);
});
