// --- Typed Effect ---
const typedText = document.getElementById("typed-text");
const words = ["Data Scientist", "AI Developer", "Machine Learning Enthusiast"];
let index = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const currentWord = words[index];

  if (!isDeleting) {
    typedText.textContent = currentWord.substring(0, charIndex++);
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000); // jeda sebelum hapus
      return;
    }
  } else {
    typedText.textContent = currentWord.substring(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % words.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 80 : 120);
}

document.addEventListener("DOMContentLoaded", typeEffect);


// --- Popup for Skill Clicks ---
const popup = document.getElementById("popup");
const popupContent = document.getElementById("popupContent");
const closePopup = document.getElementById("closePopup");

// Kumpulan gambar untuk tiap skill
const galleries = {
  python: ["PYTHON 1.png", "PYTHON 2.png", "PYTHON 3.png"],
  ml: ["ML 1.png", "ML 2.png", "ML 3.png"],
  sql: ["SQL 1.png", "SQL 2.png"]
};

// Event click untuk tiap skill card
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const skill = card.dataset.skill;
    const imgs = galleries[skill] || [];
    popupContent.innerHTML = imgs
      .map(src => `<img src="${src}" alt="${skill} project">`)
      .join("");

    popup.style.display = "flex";
    popup.classList.remove("hide");
    popup.classList.add("show");
  });
});

// Tutup popup
closePopup.addEventListener("click", () => {
  popup.classList.remove("show");
  popup.classList.add("hide");
  setTimeout(() => {
    popup.style.display = "none";
  }, 300);
});
