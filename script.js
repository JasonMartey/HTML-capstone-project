
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("jasonsDataHubTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "Light Mode";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("jasonsDataHubTheme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}

const packages = [
  { id: 1, category: "MTN", name: "MTN 1GB Non-Expiry", price: "GHS 6", desc: "Great for browsing, WhatsApp, and quick downloads.", likes: 4 },
  { id: 2, category: "MTN", name: "MTN 3GB Non-Expiry", price: "GHS 15", desc: "Ideal for lectures, YouTube tutorials, and assignments.", likes: 9 },
  { id: 3, category: "MTN", name: "MTN 5GB Non-Expiry", price: "GHS 24", desc: "Heavy-use bundle for streaming and project research.", likes: 12 },
  { id: 4, category: "Telecel", name: "Telecel 2GB Bundle", price: "GHS 11", desc: "Fast speeds with zero expiry.", likes: 5 },
  { id: 5, category: "Telecel", name: "Telecel 5GB Bundle", price: "GHS 23", desc: "Affordable value pack for everyday use.", likes: 7 },
  { id: 6, category: "Accessories", name: "USB-C Fast Charging Cable", price: "GHS 35", desc: "Durable braided 1m cable for phones and power banks.", likes: 6 }
];

const packageGrid = document.getElementById("packageGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderPackages(filterCategory) {
  if (!packageGrid) return;
  packageGrid.innerHTML = "";

  const filtered =
    filterCategory === "all"
      ? packages
      : packages.filter((item) => item.category === filterCategory);

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="tagline">${item.category}</span>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p class="price">${item.price}</p>
      <div class="card-actions">
        <button class="like-btn" type="button" data-id="${item.id}">
          &#128077; <span id="like-count-${item.id}">${item.likes}</span>
        </button>
        <a href="contact.html" class="btn btn-primary">Order</a>
      </div>
    `;
    packageGrid.appendChild(card);
  });

  // Attach click events for like counters
  document.querySelectorAll(".like-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const found = packages.find((p) => p.id === id);
      if (found) {
        found.likes += 1;
        document.getElementById(`like-count-${id}`).textContent = found.likes;
      }
    });
  });
}

if (packageGrid) {
  renderPackages("all");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPackages(btn.dataset.category);
    });
  });
}

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  const fullName = document.getElementById("fullName");
  const contactInfo = document.getElementById("contactInfo");
  const packageSelect = document.getElementById("packageSelect");
  const message = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const contactError = document.getElementById("contactError");
  const packageError = document.getElementById("packageError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  function validateForm() {
    let isValid = true;

    if (fullName.value.trim().length < 2) {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    } else {
      nameError.textContent = "";
    }

    const contactVal = contactInfo.value.trim();
    const phoneRegex = /^0\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!phoneRegex.test(contactVal) && !emailRegex.test(contactVal)) {
      contactError.textContent = "Enter a valid 10-digit phone number or email.";
      isValid = false;
    } else {
      contactError.textContent = "";
    }

    if (packageSelect.value === "") {
      packageError.textContent = "Please choose a package or topic.";
      isValid = false;
    } else {
      packageError.textContent = "";
    }

    if (message.value.trim().length > 0 && message.value.trim().length < 5) {
      messageError.textContent = "If adding a note, write at least 5 characters.";
      isValid = false;
    } else {
      messageError.textContent = "";
    }

    return isValid;
  }

  fullName.addEventListener("input", validateForm);
  contactInfo.addEventListener("input", validateForm);
  packageSelect.addEventListener("change", validateForm);
  message.addEventListener("input", validateForm);

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formSuccess.textContent = "";

    if (validateForm()) {
      formSuccess.textContent =
        "Thank you, " + fullName.value.trim() + "! Your request has been recorded.";
      orderForm.reset();
    }
  });
}