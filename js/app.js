const data = window.SITE_DATA;
const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const groupNames = { azubi: "Auszubildende", ausbilder: "Ausbilder", vorstand: "Vorstand" };
let selectedGroup = "azubi";
let currentFeature = 0;
const dialog = document.querySelector("#person-dialog");

function makeImage(src, alt, className = "") {
  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = "lazy";
  if (className) image.className = className;
  image.addEventListener("error", () => {
    image.hidden = true;
    image.parentElement?.classList.add("image-missing");
    if (alt) {
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = "Image not available";
      image.parentElement?.append(fallback);
    }
  }, { once: true });
  return image;
}

function makeTags(tags = []) {
  const list = document.createElement("div");
  list.className = "tags";
  for (const tag of tags) {
    const item = document.createElement("span");
    item.className = "tag";
    item.textContent = tag;
    list.append(item);
  }
  return list;
}

function priceText(price) {
  return price === null ? "Kostenlos" : currency.format(price);
}

function renderRecommended() {
  const list = document.querySelector("#recommended-list");
  const indicators = document.querySelector("#featured-indicators");
  for (const [index, game] of data.recommended.entries()) {
    const card = document.createElement("article");
    card.className = "recommended-card";
    card.dataset.searchHidden = "false";
    card.hidden = true;
    const frame = document.createElement("div");
    frame.className = "image-frame";
    const heroImage = makeImage(game.image, `Screenshot from ${game.title}`);
    heroImage.className = "featured-image";
    frame.append(heroImage);
    const info = document.createElement("div");
    info.className = "recommended-info";
    const title = document.createElement("h3");
    title.textContent = game.title;
    const description = document.createElement("p");
    description.textContent = game.description;
    const pricing = document.createElement("p");
    const previousPrice = document.createElement("span");
    previousPrice.className = "old-price";
    previousPrice.textContent = currency.format(game.oldPrice);
    const currentPrice = document.createElement("span");
    currentPrice.className = "price";
    currentPrice.textContent = currency.format(game.price);
    pricing.append(previousPrice, currentPrice);
    const gallery = document.createElement("div");
    gallery.className = "screenshots";
    gallery.setAttribute("role", "group");
    gallery.setAttribute("aria-label", `${game.title} screenshots`);
    for (const [shotIndex, screenshot] of game.screenshots.entries()) {
      const thumbnail = document.createElement("button");
      thumbnail.type = "button";
      thumbnail.className = "screenshot-button";
      thumbnail.setAttribute("aria-label", `Show screenshot ${shotIndex + 1} of ${game.title}`);
      thumbnail.setAttribute("aria-pressed", "false");
      thumbnail.append(makeImage(screenshot, ""));
      thumbnail.addEventListener("click", () => {
        heroImage.src = screenshot;
        heroImage.alt = `Screenshot ${shotIndex + 1} from ${game.title}`;
        gallery.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button === thumbnail)));
      });
      gallery.append(thumbnail);
    }
    info.append(title, description, makeTags(game.tags), pricing, gallery);
    card.append(frame, info);
    list.append(card);
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.className = "featured-indicator";
    indicator.setAttribute("aria-label", `Show featured game ${index + 1}: ${game.title}`);
    indicator.setAttribute("aria-pressed", "false");
    indicator.addEventListener("click", () => {
      const visibleCards = [...list.querySelectorAll(".recommended-card")]
        .filter((card) => card.dataset.searchHidden !== "true");
      currentFeature = visibleCards.indexOf(card);
      updateFeatured();
    });
    indicators.append(indicator);
  }
  updateFeatured();
}

function renderGameCards(selector, games, showTags = false) {
  const container = document.querySelector(selector);
  for (const game of games) {
    const card = document.createElement("article");
    card.className = "game-card";
    card.dataset.searchHidden = "false";
    const image = document.createElement("div");
    image.className = "game-image";
    image.append(makeImage(game.image, `Titelbild: ${game.title}`));
    const info = document.createElement("div");
    info.className = "game-info";
    const title = document.createElement("h3");
    title.textContent = game.title;
    const pricing = document.createElement("p");
    if (game.oldPrice !== undefined) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "old-price";
      oldPrice.textContent = currency.format(game.oldPrice);
      const price = document.createElement("span");
      price.className = "price";
      price.textContent = currency.format(game.price);
      pricing.append(oldPrice, price);
    } else {
      pricing.textContent = priceText(game.price);
    }
    info.append(title, pricing);
    if (showTags) info.append(makeTags(game.tags));
    card.append(image, info);
    container.append(card);
  }
}

function renderPeople(group) {
  selectedGroup = group;
  document.querySelector("#group-title").textContent = groupNames[group];
  document.querySelectorAll("[data-group]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.group === group));
  });
  const container = document.querySelector("#people-list");
  container.replaceChildren();
  for (const person of data.people[group]) {
    const card = document.createElement("article");
    card.className = "person-card";
    const imageFrame = document.createElement("div");
    imageFrame.className = "person-image";
    imageFrame.append(makeImage(person.image, `Porträt von ${person.name}`));
    const info = document.createElement("div");
    info.className = "person-info";
    const name = document.createElement("h3");
    name.textContent = person.name;
    info.append(name);
    if (person.nickname) {
      const nickname = document.createElement("p");
      nickname.textContent = `Spitzname: ${person.nickname}`;
      const favorite = document.createElement("p");
      favorite.textContent = `Lieblingsspiel: ${person.favorite}`;
      info.append(nickname, favorite);
    } else {
      const boardMember = document.createElement("p");
      boardMember.textContent = "Mitglied des Vorstands";
      info.append(boardMember);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    button.textContent = "Profil ansehen";
    button.addEventListener("click", () => openPersonDialog(person));
    info.append(button);
    card.append(imageFrame, info);
    container.append(card);
  }
}

function openPersonDialog(person) {
  const content = document.querySelector("#dialog-content");
  content.replaceChildren();
  const image = makeImage(person.image, `Porträt von ${person.name}`, "dialog-profile-image");
  const heading = document.createElement("h2");
  heading.id = "dialog-title";
  heading.textContent = person.name;
  content.append(image, heading);
  const details = [
    person.nickname && `Spitzname: ${person.nickname}`,
    person.age && `Alter: ${person.age}`,
    person.hobbies && `Hobbys: ${person.hobbies}`,
    person.favorite && `Lieblingsspiel: ${person.favorite}`,
    person.games && `Angegebene Steam-Spiele: ${person.games}`,
    person.quote && `Zitat: „${person.quote}“`
  ].filter(Boolean);
  for (const text of details) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    content.append(paragraph);
  }
  dialog.showModal();
}

function switchPage(page) {
  document.querySelectorAll(".page").forEach((section) => {
    section.hidden = section.id !== `page-${page}`;
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    if (button.dataset.page) {
      if (button.dataset.page === page) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  });
  document.querySelector(`#page-${page} h1`).focus({ preventScroll: true });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.scrollTo(0, 0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateFeatured() {
  const cards = [...document.querySelectorAll(".recommended-card")];
  const matches = cards.filter((card) => card.dataset.searchHidden !== "true");
  const shell = document.querySelector(".featured-shell");
  const indicators = [...document.querySelectorAll(".featured-indicator")];
  shell.hidden = matches.length === 0;
  document.querySelector("#featured-indicators").hidden = matches.length < 2;
  const selected = matches.length ? matches[((currentFeature % matches.length) + matches.length) % matches.length] : null;
  if (selected) currentFeature = matches.indexOf(selected);
  cards.forEach((card) => { card.hidden = card !== selected; });
  indicators.forEach((button, index) => {
    const card = cards[index];
    button.hidden = card.dataset.searchHidden === "true";
    button.setAttribute("aria-pressed", String(card === selected));
  });
  document.querySelectorAll(".carousel-control").forEach((button) => { button.disabled = matches.length < 2; });
}

function moveFeatured(step) {
  const matches = [...document.querySelectorAll(".recommended-card")]
    .filter((card) => card.dataset.searchHidden !== "true");
  if (matches.length < 2) return;
  currentFeature = (currentFeature + step + matches.length) % matches.length;
  updateFeatured();
}

function searchGames(query) {
  const term = query.trim().toLocaleLowerCase("de");
  let visibleCount = 0;
  document.querySelectorAll(".recommended-card, .game-card").forEach((card) => {
    const matches = card.textContent.toLocaleLowerCase("de").includes(term);
    card.dataset.searchHidden = String(!matches);
    if (matches) visibleCount++;
  });
  currentFeature = 0;
  updateFeatured();
  document.querySelector("#search-status").textContent = term
    ? `${visibleCount} ${visibleCount === 1 ? "game" : "games"} found.`
    : "";
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => switchPage(button.dataset.page));
});
document.querySelectorAll("[data-group]").forEach((button) => {
  button.addEventListener("click", () => renderPeople(button.dataset.group));
});
document.querySelector("#store-search").addEventListener("input", (event) => {
  searchGames(event.currentTarget.value);
});
document.querySelector(".carousel-control.previous").addEventListener("click", () => moveFeatured(-1));
document.querySelector(".carousel-control.next").addEventListener("click", () => moveFeatured(1));

renderRecommended();
renderGameCards("#offers-list", data.offers);
renderGameCards("#trending-list", data.trending, true);
renderPeople(selectedGroup);
