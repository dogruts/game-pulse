"use strict";

// Dil, tema ve yorumlar aynı tarayıcıda saklanır.
function read(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

let language = read("gamepulse-language", "en");
if (language !== "tr") language = "en";
const languageButton = document.getElementById("language");
const themeButton = document.getElementById("theme");

function say(english, turkish) {
  if (language === "tr") return turkish;
  return english;
}

function applyLanguage() {
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll("[data-en]")) {
    element.textContent = element.dataset[language];
  }
  languageButton.textContent = say("TR", "EN");
  updateList();
  renderComments();
}

function changeLanguage() {
  language = say("tr", "en");
  save("gamepulse-language", language);
  applyLanguage();
}

function changeTheme() {
  const page = document.documentElement;
  if (page.dataset.theme === "light") {
    page.dataset.theme = "dark";
  } else {
    page.dataset.theme = "light";
  }
  save("gamepulse-vice-theme", page.dataset.theme);
}

const savedTheme = read("gamepulse-vice-theme", "dark");
if (savedTheme === "light") document.documentElement.dataset.theme = "light";
languageButton.addEventListener("click", changeLanguage);
themeButton.addEventListener("click", changeTheme);

// İnternet görseli açılmazsa yerel kopyaya, ardından genel yedeğe geç.
function showImageFallback(image) {
  const source = image.getAttribute("src");
  const local = image.dataset.local;
  if (source === "assets/fallback.svg") return;
  if (local && source !== local) {
    image.src = local;
  } else {
    image.src = "assets/fallback.svg";
  }
}

function imageError(event) {
  showImageFallback(event.currentTarget);
}

for (const image of document.querySelectorAll("img")) {
  image.addEventListener("error", imageError);
  if (image.complete && image.naturalWidth === 0) {
    showImageFallback(image);
  }
}

// Arama ve tür filtresi mevcut kartları/satırları gösterir veya gizler.
const filters = document.getElementById("filters");
const ranking = document.getElementById("ranking-list");

function updateList() {
  if (!filters) return;
  const query = document.getElementById("search").value.trim().toLowerCase();
  const genre = document.getElementById("genre").value;
  let count = 0;

  for (const item of document.querySelectorAll("#game-list > article, #ranking-list > tr")) {
    const matchesText = item.dataset.name.includes(query);
    const matchesGenre = genre === "" || item.dataset.genre === genre;
    item.hidden = !matchesText || !matchesGenre;
    if (item.hidden) continue;

    count++;
    const rank = item.querySelector(".rank");
    if (rank) rank.textContent = count;
  }
  let suffix = say(" games", " oyun");
  if (count === 1) suffix = say(" game", " oyun");
  document.getElementById("result-count").textContent = count + suffix;
  const empty = document.getElementById("empty");
  if (empty) empty.hidden = count > 0;
}

function preventSubmit(event) {
  event.preventDefault();
}

if (filters) {
  filters.addEventListener("input", updateList);
  filters.addEventListener("change", updateList);
  filters.addEventListener("submit", preventSubmit);
}

// sort() sayı farkına bakar. append() mevcut satırları yeni sıraya taşır.
let scoreDirection = -1;

function compareScores(first, second) {
  return scoreDirection * (Number(first.dataset.score) - Number(second.dataset.score));
}

function sortScores(event) {
  scoreDirection = -scoreDirection;
  const rows = Array.from(ranking.rows);
  rows.sort(compareScores);
  for (const row of rows) ranking.append(row);

  let direction = "ascending";
  if (scoreDirection === -1) direction = "descending";
  event.currentTarget.parentElement.setAttribute("aria-sort", direction);
  updateList();
}

const scoreButton = document.querySelector('[data-sort="score"]');
if (scoreButton) scoreButton.addEventListener("click", sortScores);

// Yorumları bir dizi olarak oku. Bozuk kayıtlar sayfayı durdurmaz.
function getComments() {
  try {
    const values = JSON.parse(read("gamepulse-comments-v1", "[]"));
    if (!Array.isArray(values)) return [];

    const comments = [];
    for (const item of values) {
      if (!item || typeof item.gameId !== "string") continue;
      if (typeof item.name !== "string" || typeof item.title !== "string") continue;
      if (typeof item.text !== "string" || !Number.isFinite(item.rating)) continue;
      if (item.rating >= 1 && item.rating <= 10) comments.push(item);
    }
    return comments;
  } catch {
    return [];
  }
}

function renderComments() {
  const area = document.getElementById("comments");
  if (!area) return;
  area.textContent = "";
  for (const item of getComments()) {
    if (item.gameId !== area.dataset.game) continue;
    const article = document.createElement("article");
    article.className = "comment";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const author = document.createElement("p");
    author.textContent = item.name + " · " + item.rating + " / 10";
    const body = document.createElement("p");
    body.textContent = item.text;
    article.append(title, author, body);
    area.append(article);
  }
  if (!area.firstElementChild) area.textContent = say("No reviews yet.", "Henüz yorum yok.");
}

const form = document.getElementById("review-form");

function gameExists(select, gameId) {
  for (const option of select.options) {
    if (option.value === gameId) return true;
  }
  return false;
}

function submitReview(event) {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const review = {
    gameId: String(data.get("game")),
    name: String(data.get("name")).trim(),
    title: String(data.get("title")).trim(),
    text: String(data.get("comment")).trim(),
    rating: Number(data.get("rating")),
  };
  const message = document.getElementById("form-message");
  const games = document.getElementById("game");
  if (!gameExists(games, review.gameId)) {
    message.textContent = say("Choose a game.", "Bir oyun seçin.");
    return;
  }
  if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 10) {
    message.textContent = say("Choose a score from 1 to 10.", "1 ile 10 arasında puan seçin.");
    return;
  }
  if (review.name.length < 2 || review.title.length < 3 || review.text.length < 20) {
    message.textContent = say("Please complete all fields.", "Lütfen tüm alanları doldurun.");
    return;
  }

  const comments = getComments();
  comments.unshift(review);
  if (save("gamepulse-comments-v1", JSON.stringify(comments))) {
    message.textContent = say("Review saved in this browser.", "Yorum bu tarayıcıya kaydedildi.");
    form.reset();
  } else {
    message.textContent = say("Could not save your review.", "Yorum kaydedilemedi.");
  }
}

if (form) {
  const requested = new URLSearchParams(location.search).get("game");
  const select = document.getElementById("game");
  if (gameExists(select, requested)) select.value = requested;
  form.addEventListener("submit", submitReview);
}

// Oyuncu puanı: ilgili yorumların toplamını yorum sayısına böl.
if (ranking) {
  const comments = getComments();
  for (const row of ranking.rows) {
    let total = 0;
    let count = 0;
    for (const comment of comments) {
      if (comment.gameId === row.dataset.game) {
        total += comment.rating;
        count++;
      }
    }
    if (count > 0) row.querySelector(".user-score").textContent = (total / count).toFixed(1);
  }
}

// Galeride tıklanan görseli büyüt. Kapat düğmesi ve Esc kullanılabilir.
const dialog = document.getElementById("lightbox");

function openGalleryImage(event) {
  event.preventDefault();
  const link = event.currentTarget;
  const image = document.getElementById("large-image");
  image.dataset.local = link.dataset.local;
  image.alt = link.querySelector("img").alt;
  image.src = link.href;
  dialog.showModal();
}

function closeGalleryImage() {
  dialog.close();
}

if (dialog) {
  for (const link of document.querySelectorAll(".gallery-item")) {
    link.addEventListener("click", openGalleryImage);
  }
  document.getElementById("close-gallery").addEventListener("click", closeGalleryImage);
}

applyLanguage();
