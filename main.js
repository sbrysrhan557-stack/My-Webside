  // Nav
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("header .container nav ul");
const navLinks = document.querySelectorAll("header .container nav ul a");

// فتح وقفل المينيو
menuBtn.onclick = function () {
    navMenu.classList.toggle("active");
};

// لما تضغط على لينك
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// لما تضغط برا المينيو
document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        navMenu.classList.remove("active");
    }
});

// لما تعمل scroll
window.addEventListener("scroll", () => {
    navMenu.classList.remove("active");
});



const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
const picker = document.getElementById("colorPicker");

picker.addEventListener("input", function(){
  document.documentElement.style.setProperty(
    "--primary-color",
    this.value
  );
});
