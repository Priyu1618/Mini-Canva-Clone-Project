let index = 0;
const slides = document.getElementById("slides");
const fontSelect = document.getElementById("fontSelect");
const colorPicker = document.getElementById("colorPicker");
const fontSizeInput = document.getElementById("fontSize");
const addTextBtn = document.getElementById("addTextBtn");
const deleteTextBtn = document.getElementById("deleteTextBtn");
const boldBtn = document.getElementById("boldBtn");
const italicBtn = document.getElementById("italicBtn");
const underlineBtn = document.getElementById("underlineBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const imageUpload = document.getElementById("imageUpload");

let selectedTextBox = null;

function showSlide() {
  const slideWidth = slides.children[0].offsetWidth + 20; 
  slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  index = Math.min(index + 1, slides.children.length - 1);
  showSlide();
});

prevBtn.addEventListener("click", () => {
  index = Math.max(index - 1, 0);
  showSlide();
});

addTextBtn.addEventListener("click", () => {
  const slide = slides.children[index];
  const textBox = document.createElement("div");
  textBox.className = "text-box";
  textBox.contentEditable = true;
  textBox.innerText = "Edit me";
  textBox.style.left = "50px";
  textBox.style.top = "50px";
  textBox.style.fontFamily = fontSelect.value;
  textBox.style.color = colorPicker.value;
  textBox.style.fontSize = fontSizeInput.value + "px";
  makeDraggable(textBox, slide);
  textBox.addEventListener("click", (e) => {
    e.stopPropagation();
    selectedTextBox = textBox;
  });

  slide.appendChild(textBox);
});

deleteTextBtn.addEventListener("click", () => {
  if (selectedTextBox) {
    selectedTextBox.remove();
    selectedTextBox = null;
  }
});

fontSelect.addEventListener("change", () => {
  if (selectedTextBox) selectedTextBox.style.fontFamily = fontSelect.value;
});
colorPicker.addEventListener("input", () => {
  if (selectedTextBox) selectedTextBox.style.color = colorPicker.value;
});
fontSizeInput.addEventListener("input", () => {
  if (selectedTextBox) selectedTextBox.style.fontSize = fontSizeInput.value + "px";
});

boldBtn.addEventListener("click", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontWeight = selectedTextBox.style.fontWeight === "bold" ? "normal" : "bold";
});
italicBtn.addEventListener("click", () => {
  if (selectedTextBox)
    selectedTextBox.style.fontStyle = selectedTextBox.style.fontStyle === "italic" ? "normal" : "italic";
});
underlineBtn.addEventListener("click", () => {
  if (selectedTextBox)
    selectedTextBox.style.textDecoration = selectedTextBox.style.textDecoration === "underline" ? "none" : "underline";
});

function makeDraggable(el, container) {
  let isDragging = false, offsetX, offsetY;
  el.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const rect = container.getBoundingClientRect();
    let x = e.clientX - rect.left - offsetX;
    let y = e.clientY - rect.top - offsetY;
    x = Math.max(0, Math.min(x, rect.width - el.offsetWidth));
    y = Math.max(0, Math.min(y, rect.height - el.offsetHeight));
    el.style.left = x + "px";
    el.style.top = y + "px";
  });

  document.addEventListener("mouseup", () => isDragging = false);
}

slides.addEventListener("click", () => selectedTextBox = null);

imageUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const slide = slides.children[index];
    let img = slide.querySelector("img");

    if (!img) {
      img = document.createElement("img");
      img.className = "slide-img";
      slide.appendChild(img);
    }

    img.src = reader.result;
    img.style.objectFit = "contain";
    img.style.width = "100%";
    img.style.height = "100%";
  };
  reader.readAsDataURL(file);
});


