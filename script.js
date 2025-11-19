// ---------- DOM Manipulation (Read More Button) ----------
const introText = document.getElementById("intro-text");
const readMoreBtn = document.getElementById("readMoreBtn");

readMoreBtn.addEventListener("click", () => {
  introText.textContent =
    "At WeTradeShoes, we believe sneakers are a lifestyle. We connect collectors, resellers, and newcomers in a safe trading community built on authenticity.";
  readMoreBtn.textContent = "Updated!";
});


// ---------- Image Zoom (Lightbox Simulation) ----------
const galleryImages = document.querySelectorAll(".gallery-item");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.id = "lightbox";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.8)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.cursor = "pointer";

    const enlargedImg = document.createElement("img");
    enlargedImg.src = img.src;
    enlargedImg.style.width = "60%";
    enlargedImg.style.border = "3px solid white";

    overlay.appendChild(enlargedImg);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", () => {
      overlay.remove();
    });
  });
});


// ---------- Dynamic Content Loading (AJAX Simulation) ----------
const loadProductsBtn = document.getElementById("loadProductsBtn");
const productsDiv = document.getElementById("products");

loadProductsBtn.addEventListener("click", () => {
  // Simulated product data
  const products = [
    { name: "Air Jordan 1 Retro High", price: "R3500" },
    { name: "Yeezy Boost 350 V2", price: "R4200" },
    { name: "Nike Dunk Low Panda", price: "R2000" }
  ];

  productsDiv.innerHTML = ""; // clear before loading

  products.forEach(product => {
    const item = document.createElement("p");
    item.textContent = ${product.name} – ${product.price};
    item.style.padding = "5px";
    item.style.borderBottom = "1px solid #ccc";

    productsDiv.appendChild(item);
  });
});


// ---------- Simple Animation on Title ----------
const mainTitle = document.getElementById("main-title");

mainTitle.addEventListener("mouseover", () => {
  mainTitle.style.transition = "0.3s";
  mainTitle.style.color = "darkred";
});

mainTitle.addEventListener("mouseout", () => {
  mainTitle.style.color = "black";
});