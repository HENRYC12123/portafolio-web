// ===== Año actual =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Si no existe la foto, mostrar las iniciales =====
document.querySelectorAll(".card__photo img").forEach((img) => {
  const showPlaceholder = () => {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder";
    placeholder.textContent = img.dataset.initials || "?";
    img.replaceWith(placeholder);
  };

  img.addEventListener("error", showPlaceholder);
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
});

// ===== Las tarjetas aparecen una tras otra al cargar =====
document.querySelectorAll(".card").forEach((card, i) => {
  setTimeout(() => card.classList.add("visible"), 200 + i * 150);
});