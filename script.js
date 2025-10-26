const activities = [
  "Go for a walk",
  "Visit a café",
  "Try photography",
  "Read a new book",
  "Do yoga at home",
  "Cook something new",
  "Watch a sunset",
  "Try journaling",
];

function displayWeather(cityName = "Butuan City") {
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("cityName").textContent = cityName;
  document.getElementById("temperature").textContent = "30°C";
  document.getElementById("description").textContent = "Clear Sky";
  document.getElementById("feelsLike").textContent = "32°C";
  document.getElementById("humidity").textContent = "60%";
  document.getElementById("windSpeed").textContent = "5 m/s";
  document.getElementById("conditions").textContent = "Great";

  const activitiesGrid = document.getElementById("activitiesGrid");
  activitiesGrid.innerHTML = "";
  activities.forEach((a) => {
    const card = document.createElement("div");
    card.classList.add("activity-card");
    card.textContent = a;
    activitiesGrid.appendChild(card);
  });
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const cityInput = document.getElementById("cityInput").value.trim();
  const cityName = cityInput || "Butuan City";
  displayWeather(cityName);
});

// Display default city on load
window.addEventListener("load", () => {
  displayWeather("Butuan City");
});

// Dark/Light mode toggle
const toggleBtn = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
