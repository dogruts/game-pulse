"use strict";

// 1. TERCİHLER: depolama kapalıysa sayfa çalışmaya devam eder.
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
let language = read("gamepulse-language", "en") === "tr" ? "tr" : "en";
const say = (en, tr) => (language === "tr" ? tr : en);
function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.getElementById("language").textContent = language === "en" ? "TR" : "EN";
  updateList();
}
document.getElementById("language").addEventListener("click", () => {
  language = language === "en" ? "tr" : "en";
  save("gamepulse-language", language);
  applyLanguage();
  renderComments();
});
document.documentElement.dataset.theme =
  read("gamepulse-vice-theme", "dark") === "light" ? "light" : "dark";
document.getElementById("theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  save("gamepulse-vice-theme", theme);
});

// 2. GÖRSELLER: önce internet adresi, hata olursa yerel kopya.
function imageFallback(image) {
  if (image.getAttribute("src") === "assets/fallback.svg") return;
  const local = image.dataset.local;
  if (local && image.getAttribute("src") !== local) image.src = local;
  else if (image.getAttribute("src") !== "assets/fallback.svg") image.src = "assets/fallback.svg";
}
document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => imageFallback(image));
  if (image.complete && image.naturalWidth === 0) imageFallback(image);
});

// 3. FİLTRELER: HTML öğeleri üretilmez; uygun olmayanlar gizlenir.
const filters = document.getElementById("filters");
function updateList() {
  if (!filters) return;
  const query = document.getElementById("search").value.trim().toLowerCase();
  const genre = document.getElementById("genre").value;
  const era = document.getElementById("era")?.value || "";
  let count = 0;
  document.querySelectorAll("#game-list > article, #ranking-list > tr").forEach((item) => {
    const year = Number(item.dataset.year);
    const upcoming = item.dataset.upcoming === "true";
    const decade = year < 2000 ? "90" : year < 2010 ? "00" : year < 2020 ? "10" : "20";
    const eraMatch = !era || (era === "upcoming" ? upcoming : !upcoming && decade === era);
    const visible =
      item.dataset.name.includes(query) && (!genre || item.dataset.genre === genre) && eraMatch;
    item.hidden = !visible;
    if (visible) {
      count++;
      const rank = item.querySelector(".rank");
      if (rank) rank.textContent = count;
    }
  });
  document.getElementById("result-count").textContent = count + say(" games", " oyun");
  const empty = document.getElementById("empty");
  if (empty) empty.hidden = count > 0;
}
if (filters) {
  filters.addEventListener("submit", (event) => event.preventDefault());
  filters.addEventListener("input", updateList);
  filters.addEventListener("change", updateList);
}

// 4. TABLO: var olan satırların sırasını değiştir.
let sortKey = "score";
let direction = -1;
document.querySelectorAll("[data-sort]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    direction = key === sortKey ? -direction : key === "name" ? 1 : -1;
    sortKey = key;
    const body = document.getElementById("ranking-list");
    const rows = Array.from(body.rows);
    rows.sort((a, b) =>
      key === "name"
        ? direction * a.dataset.name.localeCompare(b.dataset.name, language)
        : direction * (Number(a.dataset[key]) - Number(b.dataset[key])),
    );
    rows.forEach((row) => body.append(row));
    document.querySelectorAll("[data-sort]").forEach((item) => {
      item.parentElement.setAttribute(
        "aria-sort",
        item === button ? (direction === 1 ? "ascending" : "descending") : "none",
      );
    });
    updateList();
  });
});

// 5. YORUMLAR: yalnızca bu tarayıcıda saklanır.
function getComments() {
  try {
    const list = JSON.parse(read("gamepulse-comments-v1", "[]"));
    return Array.isArray(list)
      ? list.filter(
          (item) =>
            item &&
            typeof item.gameId === "string" &&
            typeof item.name === "string" &&
            typeof item.title === "string" &&
            typeof item.text === "string" &&
            Number.isFinite(item.rating) &&
            item.rating >= 1 &&
            item.rating <= 10,
        )
      : [];
  } catch {
    return [];
  }
}
function renderComments() {
  const area = document.getElementById("comments");
  if (!area) return;
  area.replaceChildren();
  const list = getComments().filter((item) => item.gameId === area.dataset.game);
  if (!list.length) area.textContent = say("No reviews yet.", "Henüz yorum yok.");
  list.forEach((item) => {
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
  });
}
const form = document.getElementById("review-form");
if (form) {
  const requested = new URLSearchParams(location.search).get("game");
  const select = document.getElementById("game");
  if (Array.from(select.options).some((option) => option.value === requested))
    select.value = requested;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const review = {
      gameId: String(data.get("game")),
      name: String(data.get("name")).trim(),
      title: String(data.get("title")).trim(),
      text: String(data.get("comment")).trim(),
      rating: Number(data.get("rating")),
      createdAt: new Date().toISOString(),
    };
    const message = document.getElementById("form-message");
    if (
      !Array.from(select.options).some((option) => option.value === review.gameId) ||
      !Number.isInteger(review.rating) ||
      review.rating < 1 ||
      review.rating > 10
    ) {
      message.textContent = say(
        "Choose a valid game and a score from 1 to 10.",
        "Geçerli bir oyun ve 1-10 arası puan seç.",
      );
      return;
    }
    if (review.name.length < 2 || review.title.length < 3 || review.text.length < 20) {
      message.textContent = say("Please complete all fields.", "Lütfen tüm alanları doldur.");
      return;
    }
    const success = save("gamepulse-comments-v1", JSON.stringify([review, ...getComments()]));
    message.textContent = success
      ? say("Review saved in this browser.", "Yorum bu tarayıcıya kaydedildi.")
      : say(
          "Storage is unavailable. Review was not saved.",
          "Depolama kapalı. Yorum kaydedilmedi.",
        );
    if (success) form.reset();
  });
}
document.querySelectorAll("#ranking-list > tr").forEach((row) => {
  const reviews = getComments().filter((item) => item.gameId === row.dataset.game);
  if (reviews.length) {
    const average = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
    row.dataset.user = average;
    row.querySelector(".user-score").textContent = average.toFixed(1);
  }
});

// 6. GALERİ: yerleşik dialog ile büyütme ve ok tuşları.
const dialog = document.getElementById("lightbox");
if (dialog) {
  const links = Array.from(document.querySelectorAll(".gallery-item"));
  const image = document.getElementById("large-image");
  let current = 0;
  let trigger;
  function show(index) {
    current = (index + links.length) % links.length;
    image.dataset.local = links[current].dataset.local;
    image.alt = links[current].querySelector("img").alt;
    image.src = links[current].href;
    document.getElementById("gallery-count").textContent = current + 1 + " / " + links.length;
  }
  links.forEach((link, index) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      trigger = link;
      show(index);
      dialog.showModal();
      document.body.classList.add("modal-open");
    }),
  );
  document.getElementById("close-gallery").addEventListener("click", () => dialog.close());
  document.getElementById("previous").addEventListener("click", () => show(current - 1));
  document.getElementById("next").addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(current - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(current + 1);
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    trigger?.focus();
  });
}
applyLanguage();
renderComments();
