"use strict";

// 1. Listeden gelen kimliği oku: detail.html?game=elden-ring
const requestedGame = new URLSearchParams(location.search).get("game");
const selectedGame = GAMES.find((game) => game.id === requestedGame) || GAMES[0];
const upcomingGame = selectedGame.status === "upcoming";

// 2. Aynı HTML iskeletini seçilen oyunun bilgileriyle doldur.
function fillText(id, value) {
  const element = document.getElementById(id);
  if (typeof value === "object") {
    element.dataset.en = value.en;
    element.dataset.tr = value.tr;
    element.textContent = value.en;
  } else {
    element.textContent = value;
  }
}
fillText("game-name", selectedGame.name);
fillText("game-genre", selectedGame.genre);
fillText("game-year", selectedGame.year);
fillText("game-fact-year", selectedGame.year);
fillText("game-studio", selectedGame.studio);
fillText("game-platform", selectedGame.platform);
fillText("game-tagline", selectedGame.tagline);
fillText("game-summary", selectedGame.summary);
fillText("game-pro", { en: "+ " + selectedGame.pro.en, tr: "+ " + selectedGame.pro.tr });
fillText("game-con", { en: "- " + selectedGame.con.en, tr: "- " + selectedGame.con.tr });
fillText("game-score", upcomingGame ? "—" : selectedGame.score.toFixed(1));
if (selectedGame.reviewNote) {
  document.getElementById("review-note").hidden = false;
  fillText("review-note", selectedGame.reviewNote);
}
document.title = selectedGame.name + " | GAMEPULSE";

const heroImage = document.getElementById("game-image");
heroImage.dataset.local = selectedGame.localWide;
heroImage.alt = selectedGame.name;
heroImage.src = selectedGame.wide;

// 3. Detaydan forma aynı kimliği aktar; yorumları da bu kimlikle eşleştir.
document.getElementById("review-link").href = "review.html?game=" + selectedGame.id;
document.getElementById("comments").dataset.game = selectedGame.id;
document.getElementById("verdict").hidden = upcomingGame;
document.getElementById("preview").hidden = !upcomingGame;
document.getElementById("player-reviews").hidden = upcomingGame;
if (upcomingGame) {
  document.getElementById("official-link").href = selectedGame.officialUrl;
  fillText("review-heading", { en: "Preview", tr: "Ön bakış" });
}
if (requestedGame && !GAMES.some((game) => game.id === requestedGame)) {
  const notice = document.getElementById("game-notice");
  notice.hidden = false;
  fillText("game-notice", {
    en: "Game not found. Showing the first game instead.",
    tr: "Oyun bulunamadı. Bunun yerine ilk oyun gösteriliyor.",
  });
}

// 4. Galeri: HTML'deki template öğesini her fotoğraf için kopyala.
const gallery = document.getElementById("game-gallery");
const template = document.getElementById("gallery-template");
selectedGame.gallery.forEach((photo, index) => {
  const item = template.content.firstElementChild.cloneNode(true);
  item.href = photo.src;
  item.dataset.local = photo.local;
  const image = item.querySelector("img");
  image.src = photo.thumb;
  image.dataset.local = photo.localThumb;
  image.alt = selectedGame.name + " " + (index + 1);
  const caption = item.querySelector("span");
  caption.dataset.en = photo.kind === "screenshot" ? "Screenshot" : "Promotional artwork";
  caption.dataset.tr = photo.kind === "screenshot" ? "Ekran görüntüsü" : "Tanıtım görseli";
  caption.textContent = caption.dataset.en;
  gallery.append(item);
});
