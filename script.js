function scrollToSection() {
  const letterElement = document.querySelector(".letter");
  if (letterElement) {
    letterElement.scrollIntoView({
      behavior: "smooth"
    });
  }
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

const fadeSections = document.querySelectorAll(".fade");
if (fadeSections.length > 0) {
  fadeSections.forEach(section => {
    observer.observe(section);
  });
}
