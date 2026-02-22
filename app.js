// FAQ accordion
document.querySelectorAll(".accBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));

    const panel = btn.nextElementSibling;
    if (!panel) return;
    panel.style.display = expanded ? "none" : "block";
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();