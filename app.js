/* =========================
   Portfolio JavaScript
   Multi-Page Version (Permanent Fix)
========================= */

/* -------------------------
   ACTIVE NAV LINK (Multi-Page)
------------------------- */

const navLinks = document.querySelectorAll("nav a");

// Highlight active link based on current URL
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage || (linkPage === "index.html" && currentPage === "")) {
    link.classList.add("active");
  }
});

/* -------------------------
   RESUME DOWNLOAD BUTTON
------------------------- */

const resumeBtn = document.createElement("button");
resumeBtn.textContent = "Download Resume";
resumeBtn.id = "resumeBtn";

const resumeURL = "resume.pdf";

resumeBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = resumeURL;
  link.download = "resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Insert resume button into navbar
const navList = document.querySelector("nav ul");
if (navList) {
  const resumeItem = document.createElement("li");
  resumeItem.appendChild(resumeBtn);
  navList.appendChild(resumeItem);
}

/* -------------------------
   SHARE BUTTON (OPTIONAL)
------------------------- */

const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {
  shareBtn.addEventListener("click", () => {
    const shareData = {
      title: document.title,
      text: "Check out my portfolio website",
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard");
    }
  });
}

/* -------------------------
   HERO NAME SCROLL EFFECT
------------------------- */

const heroName = document.getElementById("heroName");

window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    heroName.classList.add("shrink");
  } else {
    heroName.classList.remove("shrink");
  }
});
