
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// WhatsApp booking
const whatsappBtn = document.getElementById("whatsappBtn");

// Apna WhatsApp number yahan daalna.
// India number: 91 ke saath, bina + ya spaces.
const phoneNumber = "8707468884";

whatsappBtn.href = "https://wa.me/" + phoneNumber +
  "?text=" + encodeURIComponent(
    "Hello Your Trust Our Work! Mujhe 360 degree complete wedding setup ke baare mein enquiry karni hai."
  );

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".service-card, .price-card, .gallery-grid img")
  .forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";
    observer.observe(element);
  });

const style = document.createElement("style");
style.textContent = `
.visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
}`;
document.head.appendChild(style);
