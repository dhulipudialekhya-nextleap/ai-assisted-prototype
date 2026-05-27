/**
 * LeapFunds — light interactions for homepage prototype
 */

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    if (item.getAttribute("href") === "#") {
      e.preventDefault();
    }
    document.querySelectorAll(".nav-item").forEach((n) => {
      n.classList.remove("active");
      n.removeAttribute("aria-current");
    });
    item.classList.add("active");
    item.setAttribute("aria-current", "page");
  });
});

document.querySelectorAll(".category-card, .fund-cta, .action-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.97)";
    setTimeout(() => {
      btn.style.transform = "";
    }, 120);
  });
});
