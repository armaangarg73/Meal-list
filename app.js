const API_URL = "https://api.freeapi.app/api/v1/public/meals";

const container = document.getElementById("meals");
const loader = document.getElementById("loader");

let allMeals = [];

async function fetchMeals() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();
    allMeals = result?.data?.data || [];

    if (!allMeals.length) {
      loader.innerText = "No meals found";
      return;
    }

    renderMeals(allMeals);
  } catch (error) {
    loader.innerText = "Failed to load meals";
  }
}

function renderMeals(meals) {
  container.innerHTML = "";
  loader.style.display = "none";

  meals.forEach(m => {
    const name = m?.strMeal || "No name";
    const category = m?.strCategory || "No category";
    const image = m?.strMealThumb || "No image";
    const instructions = m?.strInstructions.slice(0, 80) + "..." || "No name";
    const video = m?.strYoutube || "#";
    const insta = m?.strSource || "No source";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
  <img src="${image}" class="meal-img"/>
  <p class="name">${name}</p>
  <p class="category">🍽 ${category}</p>
  <p class="instructions">${instructions}</p>
   <a href="${video}" target="_blank" class="video-btn">
    ▶ Watch Recipe
  </a>
  <a href = "${insta}" target="_blank" class="insta-btn">
    📸 View Source
  </a>
`;

    container.appendChild(card);
  });
}

fetchMeals();
