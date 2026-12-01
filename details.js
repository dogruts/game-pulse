"use strict";

// URL'deki oyun kimliğini dizide ara. Bulunmazsa ilk oyunu göster.
const requestedGame = new URLSearchParams(location.search).get("game");
let selectedGame = GAMES[0];
let found = false;

for (const game of GAMES) {
  if (game.id === requestedGame) {
    selectedGame = game;
    found = true;
    break;
  }
}

function fillText(id, value) {
  document.getElementById(id).textContent = value;
}

// Dil düğmesi bu verileri daha sonra data-en ve data-tr üzerinden okur.
function fillTranslation(id, english, turkish) {
  const element = document.getElementById(id);
  element.dataset.en = english;
  element.dataset.tr = turkish;
  element.textContent = english;
}

fillText("game-name", selectedGame.name);
fillText("game-year", selectedGame.year);
fillText("game-fact-year", selectedGame.year);
fillText("game-studio", selectedGame.studio);
fillText("game-platform", selectedGame.platform);
fillTranslation("game-genre", selectedGame.genre.en, selectedGame.genre.tr);
fillTranslation("game-tagline", selectedGame.tagline.en, selectedGame.tagline.tr);
fillTranslation("game-summary", selectedGame.summary.en, selectedGame.summary.tr);
fillTranslation("game-pro", "+ " + selectedGame.pro.en, "+ " + selectedGame.pro.tr);
fillTranslation("game-con", "- " + selectedGame.con.en, "- " + selectedGame.con.tr);
document.title = selectedGame.name + " | GAMEPULSE";

const upcomingGame = selectedGame.status === "upcoming";
document.getElementById("verdict").hidden = upcomingGame;
document.getElementById("preview").hidden = !upcomingGame;
document.getElementById("player-reviews").hidden = upcomingGame;
if (upcomingGame) {
  document.getElementById("official-link").href = selectedGame.officialUrl;
  fillTranslation("review-heading", "Preview", "Ön bakış");
} else {
  fillText("game-score", selectedGame.score.toFixed(1));
}
if (selectedGame.reviewNote) {
  document.getElementById("review-note").hidden = false;
  fillTranslation("review-note", selectedGame.reviewNote.en, selectedGame.reviewNote.tr);
}
if (requestedGame && !found) {
  document.getElementById("game-notice").hidden = false;
  fillTranslation(
    "game-notice",
    "Game not found. Showing the first game instead.",
    "Oyun bulunamadı. Bunun yerine ilk oyun gösteriliyor.",
  );
}

const heroImage = document.getElementById("game-image");
heroImage.dataset.local = selectedGame.localWide;
heroImage.alt = selectedGame.name;
heroImage.src = selectedGame.wide;
document.getElementById("review-link").href = "review.html?game=" + selectedGame.id;
document.getElementById("comments").dataset.game = selectedGame.id;

// Bir döngüyle her fotoğraf için bağlantı, resim ve açıklama oluştur.
const gallery = document.getElementById("game-gallery");
for (const photo of selectedGame.gallery) {
  const link = document.createElement("a");
  link.className = "gallery-item";
  link.href = photo.src;
  link.dataset.local = photo.local;

  const image = document.createElement("img");
  image.src = photo.thumb;
  image.dataset.local = photo.localThumb;
  image.alt = selectedGame.name;
  image.loading = "lazy";

  const caption = document.createElement("span");
  caption.dataset.en = "Promotional artwork";
  caption.dataset.tr = "Tanıtım görseli";
  if (photo.kind === "screenshot") {
    caption.dataset.en = "Screenshot";
    caption.dataset.tr = "Ekran görüntüsü";
  }
  caption.textContent = caption.dataset.en;
  link.append(image, caption);
  gallery.append(link);
}
