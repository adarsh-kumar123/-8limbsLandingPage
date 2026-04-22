// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });

  document.querySelectorAll("#navbar a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
    });
  });
}

const form = document.getElementById("enroll-form");
const loadingBox = document.querySelector(".waitings");
const popup = document.getElementById("successPopup");
const closePopup = document.getElementById("closePopup");
const okBtn = document.getElementById("okBtn");

// Popup Functions
function showPopup() {
  if (popup) popup.style.display = "flex";
}

function hidePopup() {
  if (popup) popup.style.display = "none";
}

if (closePopup) closePopup.addEventListener("click", hidePopup);
if (okBtn) okBtn.addEventListener("click", hidePopup);

window.addEventListener("click", (e) => {
  if (e.target === popup) hidePopup();
});

// Form Submit
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const params = new URLSearchParams();

    formData.forEach((value, key) => {
      params.append(key, value);
    });

    try {
      if (loadingBox) loadingBox.style.display = "flex";

      const response = await fetch("https://8limbsyogaschool.com/enrollMail", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      await response.text();

     if (typeof gtag === "function") {
       gtag("event", "sign_up");
    }

      form.reset();
      showPopup();

    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      if (loadingBox) loadingBox.style.display = "none";
    }
  });
}