// Function to initialize Magnific Popup
function initPopup() {
  $('.photo-gallery').magnificPopup({
    delegate: 'a',
    type: 'image',
    gallery: { enabled: false } // disable swipe between images
  });
}

// Select filter buttons and gallery items
const buttons = document.querySelectorAll(".filter-button");
const items = document.querySelectorAll(".gallery-item");

// Filter button click event
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");

    // Active button style
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // Show/Hide items
    items.forEach(item => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });

    // Re-initialize Magnific Popup
    initPopup();

    // ✅ Re-initialize WOW.js if used
    if (typeof WOW !== 'undefined') {
      new WOW().init();
    }
  });
});

// Initialize popup on page load
initPopup();
