console.log("art gallery script works");
const getEuropean = document.getElementById("getEuropeanPt");
const getGR = document.getElementById("getGR");
const getFish = document.getElementById("getFish");
const display = document.getElementById("display");
const saveFavoriteBtn = document.getElementById("saveFavorite");
const favoriteList = document.getElementById("favorite-list");

let currentImageSrc = "";   
let favorites = [];

getEuropean.addEventListener("click", getEuropeanPaintings);
getGR.addEventListener("click", getGRArt);
getFish.addEventListener("click", getFishPic);
saveFavoriteBtn.addEventListener("click", saveFavorite);

async function getEuropeanPaintings() {
  try {
    const response = await fetch(
      "https://collectionapi.metmuseum.org/public/collection/v1/search?departmentId=11&hasImages=true&q=*"
    );
    const data = await response.json();

    if (!data.objectIDs || data.objectIDs.length === 0) return;

    const ids = data.objectIDs;
    const randomID = ids[Math.floor(Math.random() * ids.length)];
    await getRandomId(randomID);

  } catch (err) {
    console.log("API Request Failed", err);
  }
}

async function getGRArt() {
  try {
    const response = await fetch(
      "https://collectionapi.metmuseum.org/public/collection/v1/search?departmentId=13&hasImages=true&q=sculpture");
    const data = await response.json();

    if (!data.objectIDs || data.objectIDs.length === 0) return;

    const ids = data.objectIDs;
    const randomID = ids[Math.floor(Math.random() * ids.length)];
    await getRandomId(randomID);

  } catch (err) {
    console.log("API Request Failed", err);
  }
}

function getFishPic(){
    display.src = "fish.png";
    currentImageSrc = "fish.png";
}

async function getRandomId(id) {
  try {
    const objRes = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
    );
    const painting = await objRes.json();

    const imgSrc = painting.primaryImageSmall || painting.primaryImage;
    if (!imgSrc) return getArt(); // try again

    currentImageSrc = imgSrc;
    display.src = imgSrc;

  } catch (err) {
    console.log("Object fetch failed", err);
  }
}

function saveFavorite() {
  if (!currentImageSrc) return;
  favorites.push(currentImageSrc);
  saveFavorites();
  renderFavorites();
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function loadFavorites() {
  const stored = localStorage.getItem("favorites");
  if (stored) {
    favorites = JSON.parse(stored);
  }
}

function renderFavorites() {
  favoriteList.innerHTML = "";

  favorites.forEach((src, i) => {
    favoriteList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <img src="${src}" style="height: 60px;" class="rounded me-3">
        <button class="btn btn-sm btn-danger" onClick="deleteFavorite(${i})">Delete</button>
        <button class="btn btn-success" onClick="displayFavorite(${i})">Display</button>
      </li>
    `;
  });
}

function deleteFavorite(i) {
  favorites.splice(i, 1);
  saveFavorites();
  renderFavorites();
}

function displayFavorite(i) {
  display.src = favorites[i];
  saveFavorites();
  renderFavorites();
}

loadFavorites();
renderFavorites();