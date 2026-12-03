"use strict";

const categories = [
  "Architecture",
  "Nature & Wildlife",
  "Portraits",
  "Travel & Destinations",
  "Urban Photography",
  "Fashion & Editorial",
  "Minimalism",
  "Abstract Art",
  "Lifestyle",
  "Street Photography",
  "Landscapes",
  "Interior Design",
  "Food & Culinary",
  "Automotive",
  "Fine Art Photography",
  "Black & White",
  "Technology & Innovation",
  "Ocean & Underwater",
  "Culture & Heritage",
  "Experimental Photography",
];

const collectionNames = [
  "The Art of Architecture",
  "Nature Without Limits",
  "Faces of Humanity",
  "Beyond the Horizon",
  "Urban Chronicles",
  "Minimalist Perspectives",
  "Golden Hour Stories",
  "The Monochrome Archive",
  "Fashion Through the Lens",
  "Abstract Dimensions",
  "Hidden Places",
  "Oceanic Wonders",
  "Wildlife Encounters",
  "Spaces & Interiors",
  "Street Life",
  "Culinary Aesthetics",
  "Automotive Dreams",
  "Cultural Heritage",
  "The Fine Art Collection",
  "Experimental Visions",
];

const collectionDescriptions = [
  "Geometry, scale and human imagination in measured light.",
  "Wild places and untamed moments beyond the edge of the map.",
  "Portraits that reveal character, memory and quiet individuality.",
  "A visual passage through distant landscapes and open skies.",
  "The texture, rhythm and intimate details of contemporary cities.",
  "Reduced forms where silence becomes the principal subject.",
  "Ephemeral light suspended between the end of day and night.",
  "An enduring study of tone, contrast and composition.",
  "Identity and movement translated through modern editorial form.",
  "Unexpected shapes and color in the space between art and reality.",
  "Secret locations encountered off the familiar path.",
  "Beneath the surface, a world shaped by blue and fluid light.",
  "Instinctive encounters with creatures across varied habitats.",
  "Interiors considered as atmosphere, ritual and personal expression.",
  "Everyday gestures framed in the pulse of public life.",
  "The visual poetry of ingredients, craft and shared tables.",
  "Form, speed and industrial beauty captured in motion.",
  "Tradition and living culture preserved through contemporary eyes.",
  "Material, gesture and the enduring language of fine art.",
  "Provocative experiments in perception, process and possibility.",
];

const photoIds = [
  "1500530855697-b586d89ba3ee",
  "1470252649378-9c29740c9fa8",
  "1500534314209-a25ddb2bd429",
  "1506744038136-46273834b3fb",
  "1518837695005-2083093ee35b",
  "1470770841072-f978cf4d019e",
  "1519608487953-e999c86e7455",
  "1469474968028-56623f02e42e",
  "1497250681960-ef046c08a56e",
  "1488426862026-3ee34a7d66df",
  "1524504388940-b1c1722653e1",
  "1534528741775-53994a69daeb",
  "1494790108377-be9c29b29330",
  "1500648767791-00dcc994a43e",
  "1517841905240-472988babdf9",
  "1506794778202-cad84cf45f1d",
  "1497366754035-f200968a6e72",
  "1497366811353-6870744d04b2",
  "1493663284031-b7e3aefcae8e",
  "1600566753086-00f18fb6b3ea",
  "1511818966892-d7d671e672a2",
  "1487958449943-2429e8be8625",
  "1494526585095-c41746248156",
  "1484154218962-a197022b5858",
  "1500534623283-312aade485b7",
  "1464822759023-fed622ff2c3b",
  "1514565131-fce0801e5785",
  "1464822759023-fed622ff2c3b",
  "1500534314209-a25ddb2bd429",
  "1500534623283-312aade485b7",
  "1472214103451-9374bd1c798e",
  "1500534314209-a25ddb2bd429",
  "1441986300917-64674bd600d8",
  "1445205170230-053b83016050",
  "1483985988355-763728e1935b",
  "1529139574466-a303027c1d8b",
  "1483985988355-763728e1935b",
  "1539109136881-3be0616acf4b",
  "1509631179647-0177331693ae",
  "1537832816519-689ad163238b",
  "1531058020387-3be344556be6",
  "1514565131-fce0801e5785",
  "1536323760109-ca8c07450053",
  "1504674900247-0877df9cc836",
  "1504674900247-0877df9cc836",
  "1547592180-85f173990554",
  "1547592166-23ac45744acd",
  "1565299624946-b28f40a0ae38",
  "1492144534655-ae79c964c9d7",
  "1503736334956-4c8f8e92946d",
  "1503376780353-7e6692767b70",
  "1553440569-bcc63803a83d",
  "1511919884226-fd3cad34687c",
  "1533473359331-0135ef1b58bf",
  "1493238792000-8113da705763",
  "1552519507-da3b142c6e3d",
  "1535223289827-42f1e9919769",
  "1523275335684-37898b6baf30",
  "1518770660439-4636190af475",
  "1517336714731-489689fd1ca8",
  "1516975080664-ed2fc6a32937",
  "1488590528505-98d2b5aba04b",
  "1550745165-9bc0b252726f",
  "1451187580459-43490279c0fa",
  "1559827260-dc66d52bef19",
  "1507525428034-b723cf961d3e",
  "1469474968028-56623f02e42e",
  "1501854140801-50d01698950b",
  "1493246507139-91e8fad9978e",
  "1518837695005-2083093ee35b",
  "1516026672322-bc52d61a55d5",
  "1501854140801-50d01698950b",
];

const titles = [
  "Quiet Elevation",
  "Last Light",
  "Aerial Silence",
  "River of Gold",
  "Deep Blue",
  "Highland Passage",
  "After the Storm",
  "Wild Horizon",
  "Botanical Study",
  "In Her Element",
  "Solitude",
  "Soft Gaze",
  "Golden Portrait",
  "The Long Look",
  "Sunday Light",
  "In Profile",
  "Concrete Poem",
  "Open Plan",
  "Domestic Geometry",
  "Interior Rhythm",
  "Horizontal City",
  "Modernist Lines",
  "Private Courtyard",
  "Morning Room",
  "Stone & Sky",
  "Alpine Distance",
  "North of Here",
  "Edge of the Valley",
  "The Far Road",
  "Blue Distance",
  "Measured Green",
  "Green Silence",
  "Desert Passage",
  "Window Study",
  "The Last Orchard",
  "Silent Plateau",
  "Editorial Motion",
  "Street Form",
  "Chroma Study",
  "Scarlet Line",
  "Runway No. 8",
  "A New Angle",
  "Tokyo Blue",
  "Night Geometry",
  "Table for One",
  "Shared Plate",
  "Garden Lunch",
  "Summer Table",
  "Red Accent",
  "Speed of Form",
  "Machine Memory",
  "Silver Motion",
  "Grand Touring",
  "Road Sculpture",
  "Carbon Line",
  "The Garage",
  "Human Interface",
  "Future Object",
  "Electric State",
  "Digital Horizon",
  "Signal",
  "Circuit Memory",
  "Neon Geometry",
  "Connected",
  "Open Water",
  "Pacific Morning",
  "The Blue Hour",
  "Salt & Wind",
  "Ancient Coast",
  "Northern Forest",
  "Timber & Mist",
  "After Rain",
  "Living Color",
];

const locations = [
  ["Dolomites", "Italy"],
  ["Sonoran Desert", "USA"],
  ["Atacama", "Chile"],
  ["Reykjavík", "Iceland"],
  ["Maui", "USA"],
  ["Patagonia", "Argentina"],
  ["Amalfi Coast", "Italy"],
  ["Scottish Highlands", "UK"],
  ["Kyoto", "Japan"],
  ["London", "UK"],
  ["Seoul", "South Korea"],
  ["Paris", "France"],
  ["New York", "USA"],
  ["Lisbon", "Portugal"],
  ["Oslo", "Norway"],
  ["Copenhagen", "Denmark"],
  ["Barcelona", "Spain"],
  ["Tokyo", "Japan"],
  ["Marrakesh", "Morocco"],
  ["New Delhi", "India"],
];

const orientations = [
  "tall",
  "wide",
  "square",
  "tall",
  "square",
  "wide",
  "tall",
  "wide",
  "square",
  "tall",
];
const photographers = [
  {
    name: "Neutral Stock Studio",
    location: "Global",
    bio: "Contemporary visual archive exploring people, place and the built world.",
    specialties: "Documentary · Travel · Architecture",
  },
  {
    name: "Alba Moreno",
    location: "Barcelona, Spain",
    bio: "Portrait and fashion photographer drawn to natural gestures and quiet editorial scenes.",
    specialties: "Portrait · Fashion · Lifestyle",
  },
  {
    name: "Theo Laurent",
    location: "Paris, France",
    bio: "Fine-art photographer examining geometry, memory and the urban landscape.",
    specialties: "Architecture · Minimalism · Fine Art",
  },
];

const images = photoIds.map((id, i) => {
  const category = categories[i % categories.length];
  const location = locations[i % locations.length];
  const collection = collectionNames[i % collectionNames.length];
  return {
    id: `AP-${String(i + 1).padStart(4, "0")}`,
    title: titles[i] || `Visual Study ${i + 1}`,
    subtitle:
      i % 3 === 0
        ? "An observation of form and atmosphere"
        : i % 3 === 1
          ? "Light, place and quiet detail"
          : "A moment held beyond expectation",
    description: `${titles[i] || "Visual Study"} is a carefully composed study of ${category.toLowerCase()}, shaped by the atmosphere of ${location[0]} and the subtle tension between presence and distance.`,
    category,
    subcategory: ["Archive", "Series", "Edition", "Journal"][i % 4],
    photographer: photographers[i % photographers.length].name,
    location: location[0],
    country: location[1],
    date: `202${4 - (i % 4)}-${String((i % 12) + 1).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`,
    publicationDate: `2026-${String((i % 11) + 1).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`,
    width: i % 2 ? 2400 : 3200,
    height:
      orientations[i % orientations.length] === "tall"
        ? 3600
        : orientations[i % orientations.length] === "square"
          ? 2800
          : 2000,
    orientation:
      orientations[i % orientations.length] === "tall"
        ? "portrait"
        : orientations[i % orientations.length] === "wide"
          ? "landscape"
          : "square",
    layout: orientations[i % orientations.length],
    collection,
    tags: [
      category,
      location[0],
      location[1],
      i % 2 ? "editorial" : "documentary",
    ].join(", "),
    featured: i % 9 === 0 || i < 5,
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${i % 3 === 0 ? 1000 : 900}&q=82`,
    thumb: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=420&q=72`,
  };
});

const collections = collectionNames.map((name, i) => ({
  id: `COL-${String(i + 1).padStart(2, "0")}`,
  title: name,
  description: collectionDescriptions[i],
  category: categories[i],
  imageCount: 3,
  photographer: photographers[i % photographers.length].name,
  date: `2026-${String((i % 11) + 1).padStart(2, "0")}-01`,
  tags: [categories[i], "curated", "editorial"],
  featured: i % 4 === 0,
  cover: images[(i * 3) % images.length].src,
}));

const state = {
  favorites: JSON.parse(localStorage.getItem("alphaFavorites") || "[]"),
  recent: JSON.parse(localStorage.getItem("alphaRecent") || "[]"),
  category: "",
  orientation: "",
  collection: "",
  featuredOnly: false,
  search: "",
  sort: "featured",
  view: "masonry",
  lightboxIndex: 0,
  lightboxItems: [],
  slideshow: null,
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function persist(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

function getImageFallback(image, thumbnail = false) {
  const size =
    image.orientation === "portrait"
      ? thumbnail
        ? "420/560"
        : "1400/1867"
      : image.orientation === "square"
        ? thumbnail
          ? "420/420"
          : "1400/1400"
        : thumbnail
          ? "560/420"
          : "1867/1400";
  return `https://picsum.photos/seed/alpha-${encodeURIComponent(image.id)}-${thumbnail ? "thumb" : "full"}/${size}`;
}

function setImageSource(element, image, thumbnail = false) {
  element.dataset.fallback = getImageFallback(image, thumbnail);
  element.src = thumbnail ? image.thumb : image.src;
}

function initFilters() {
  $("#categoryFilter").insertAdjacentHTML(
    "beforeend",
    categories
      .map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`)
      .join(""),
  );
  $("#collectionFilter").insertAdjacentHTML(
    "beforeend",
    collections
      .map(
        (c) =>
          `<option value="${escapeHTML(c.title)}">${escapeHTML(c.title)}</option>`,
      )
      .join(""),
  );

  $("#categoryRow").innerHTML = categories
    .slice(0, 12)
    .map(
      (c, i) =>
        `<button class="category-card" type="button" data-category="${escapeHTML(c)}" aria-label="Filter ${escapeHTML(c)}">
      <img src="${images[(i * 5) % images.length].thumb}" alt="" loading="lazy"><span>${escapeHTML(c)}</span>
    </button>`,
    )
    .join("");

  $("#collectionShelf").innerHTML = collections
    .slice(0, 6)
    .map(
      (c, i) =>
        `<article class="collection-card reveal">
      <img src="${c.cover}" alt="${escapeHTML(c.title)} collection" loading="lazy">
      <div class="collection-copy"><small>Collection / ${c.id}</small><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.description)}</p><button class="collection-open" type="button" data-collection="${i}">Explore collection ↗</button></div>
    </article>`,
    )
    .join("");

  $("#photographerGrid").innerHTML = photographers
    .map(
      (p, i) => `
    <article class="photographer-card reveal">
      <img src="${images[10 + i * 13].src}" alt="${escapeHTML(p.name)}" loading="lazy">
      <div class="photographer-copy"><small>${escapeHTML(p.location)}</small><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.bio)}</p></div>
    </article>`,
    )
    .join("");
}

function getFilteredImages() {
  let result = images.filter((image) => {
    const haystack =
      `${image.title} ${image.photographer} ${image.category} ${image.location} ${image.country} ${image.tags} ${image.collection}`.toLowerCase();
    return (
      (!state.search || haystack.includes(state.search.toLowerCase())) &&
      (!state.category || image.category === state.category) &&
      (!state.orientation || image.orientation === state.orientation) &&
      (!state.collection || image.collection === state.collection) &&
      (!state.featuredOnly || image.featured)
    );
  });
  if (state.sort === "newest")
    result.sort((a, b) => b.date.localeCompare(a.date));
  if (state.sort === "oldest")
    result.sort((a, b) => a.date.localeCompare(b.date));
  if (state.sort === "az")
    result.sort((a, b) => a.title.localeCompare(b.title));
  if (state.sort === "za")
    result.sort((a, b) => b.title.localeCompare(a.title));
  if (state.sort === "featured")
    result.sort((a, b) => Number(b.featured) - Number(a.featured));
  if (state.sort === "random")
    result = [...result].sort(() => Math.random() - 0.5);
  return result;
}

function renderGallery() {
  const filtered = getFilteredImages();
  const grid = $("#galleryGrid");
  grid.className = `gallery-grid ${state.view}`;
  grid.innerHTML = filtered
    .map(
      (image, i) => `
    <article class="gallery-card ${state.view === "masonry" ? image.layout : ""}" data-id="${image.id}" style="animation-delay:${Math.min(i * 35, 350)}ms">
      <img src="${image.thumb}" data-full="${image.src}" alt="${escapeHTML(image.title)}, ${escapeHTML(image.category)} photograph by ${escapeHTML(image.photographer)}" loading="lazy">
      <span class="card-index">${image.id}</span>
      ${image.featured ? '<span class="card-badge">Editor’s pick</span>' : ""}
      <div class="card-actions">
        <button type="button" class="card-favorite ${state.favorites.includes(image.id) ? "active" : ""}" data-action="favorite" data-id="${image.id}" aria-label="Favorite ${escapeHTML(image.title)}">${state.favorites.includes(image.id) ? "♥" : "♡"}</button>
        <button type="button" data-action="detail" data-id="${image.id}" aria-label="View details">↗</button>
        <button type="button" data-action="expand" data-id="${image.id}" aria-label="Expand image">⛶</button>
        <button type="button" data-action="share" data-id="${image.id}" aria-label="Share image">⌯</button>
      </div>
      <div class="card-info"><small>${escapeHTML(image.category)} · ${escapeHTML(image.location)}</small><h3>${escapeHTML(image.title)}</h3><p>${escapeHTML(image.photographer)}</p></div>
    </article>`,
    )
    .join("");
  $("#resultCount").textContent =
    `${filtered.length} photograph${filtered.length === 1 ? "" : "s"}`;
  $("#emptyState").classList.toggle("show", filtered.length === 0);
}

function clearFilters() {
  state.category = "";
  state.orientation = "";
  state.collection = "";
  state.featuredOnly = false;
  state.search = "";
  $("#categoryFilter").value = "";
  $("#orientationFilter").value = "";
  $("#collectionFilter").value = "";
  $("#featuredFilter").checked = false;
  $("#searchInput").value = "";
  $$(".category-card").forEach((card) => card.classList.remove("active"));
  renderGallery();
}

function findImage(id) {
  return images.find((image) => image.id === id);
}
function toggleFavorite(id) {
  const index = state.favorites.indexOf(id);
  if (index >= 0) {
    state.favorites.splice(index, 1);
    showToast("Removed from favorites");
  } else {
    state.favorites.push(id);
    showToast("Added to favorites");
  }
  persist("alphaFavorites", state.favorites);
  renderGallery();
  syncLightboxFavorite();
  syncDetailFavorite();
}
function syncLightboxFavorite() {
  if (!$("#lightbox").hidden) {
    const image = state.lightboxItems[state.lightboxIndex];
    $("#lightboxFavorite").textContent = state.favorites.includes(image.id)
      ? "♥"
      : "♡";
  }
}
function syncDetailFavorite() {
  if (!$("#detailModal").hidden) {
    const id = $("#detailModal").dataset.id;
    $("#detailFavorite").textContent = state.favorites.includes(id)
      ? "♥ Remove from favorites"
      : "♡ Add to favorites";
  }
}
function markRecent(id) {
  state.recent = [id, ...state.recent.filter((item) => item !== id)].slice(
    0,
    30,
  );
  persist("alphaRecent", state.recent);
}

function openDetail(id) {
  const image = findImage(id);
  if (!image) return;
  markRecent(id);
  $("#detailModal").dataset.id = id;
  $("#detailImage").src = image.src;
  $("#detailImage").alt = `${image.title} by ${image.photographer}`;
  $("#detailCategory").textContent = `${image.category} / ${image.id}`;
  $("#detailTitle").textContent = image.title;
  $("#detailDescription").textContent = image.description;
  $("#detailMeta").innerHTML = [
    ["Photographer", image.photographer],
    ["Location", `${image.location}, ${image.country}`],
    ["Captured", image.date],
    ["Published", image.publicationDate],
    ["Dimensions", `${image.width} × ${image.height}`],
    [
      "Resolution",
      `${image.orientation === "portrait" ? "6K" : "8K"} · ${image.orientation}`,
    ],
    ["Collection", image.collection],
    ["Keywords", image.tags],
  ]
    .map(
      ([k, v]) =>
        `<div><dt>${escapeHTML(k)}</dt><dd>${escapeHTML(v)}</dd></div>`,
    )
    .join("");
  $("#detailModal").hidden = false;
  document.body.classList.add("modal-open");
  syncDetailFavorite();
  $("#detailClose").focus();
}
function closeDetail() {
  $("#detailModal").hidden = true;
  document.body.classList.remove("modal-open");
}

function openLightbox(id, items = getFilteredImages()) {
  state.lightboxItems = items.length ? items : getFilteredImages();
  state.lightboxIndex = Math.max(
    0,
    state.lightboxItems.findIndex((image) => image.id === id),
  );
  if (state.lightboxIndex < 0) state.lightboxIndex = 0;
  renderLightbox();
  $("#lightbox").hidden = false;
  document.body.classList.add("modal-open");
  $("#lightboxClose").focus();
}
function renderLightbox() {
  const image = state.lightboxItems[state.lightboxIndex];
  if (!image) return;
  markRecent(image.id);
  const lightboxImage = $("#lightboxImage");
  lightboxImage.style.opacity = "0";
  lightboxImage.style.transform = "scale(.985)";
  setTimeout(() => {
    lightboxImage.src = image.src;
    lightboxImage.alt = `${image.title} by ${image.photographer}`;
    lightboxImage.style.opacity = "1";
    lightboxImage.style.transform = "scale(1)";
  }, 100);
  $("#lightboxIndex").textContent =
    `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(state.lightboxItems.length).padStart(2, "0")}`;
  $("#lightboxTitle").textContent = image.title;
  $("#lightboxMeta").textContent =
    `${image.photographer} · ${image.location}, ${image.country}`;
  syncLightboxFavorite();
}
function moveLightbox(direction) {
  state.lightboxIndex =
    (state.lightboxIndex + direction + state.lightboxItems.length) %
    state.lightboxItems.length;
  renderLightbox();
}
function closeLightbox() {
  stopSlideshow();
  $("#lightbox").hidden = true;
  document.body.classList.remove("modal-open");
}
function startSlideshow() {
  if (state.slideshow) return;
  state.slideshow = setInterval(
    () => moveLightbox(1),
    Number($("#slideshowSpeed").value),
  );
  $("#lightboxPlay").textContent = "Ⅱ";
  $("#lightboxPlay").setAttribute("aria-label", "Pause slideshow");
}
function stopSlideshow() {
  clearInterval(state.slideshow);
  state.slideshow = null;
  $("#lightboxPlay").textContent = "▶";
  $("#lightboxPlay").setAttribute("aria-label", "Start slideshow");
}

function openCollection(index) {
  const collection = collections[index];
  if (!collection) return;
  $("#collectionModalCategory").textContent =
    `${collection.category} / ${collection.id}`;
  $("#collectionModalTitle").textContent = collection.title;
  $("#collectionModalDescription").textContent = collection.description;
  const items = images.filter((image) => image.collection === collection.title);
  $("#collectionGallery").innerHTML = (
    items.length ? items : images.slice(index, index + 4)
  )
    .map(
      (image, i) =>
        `<article class="gallery-card ${image.layout}" data-id="${image.id}" style="animation-delay:${i * 40}ms">
      <img src="${image.thumb}" alt="${escapeHTML(image.title)}" loading="lazy">
      <span class="card-index">${image.id}</span>
      <div class="card-actions"><button type="button" data-action="favorite" data-id="${image.id}">♡</button><button type="button" data-action="detail" data-id="${image.id}">↗</button></div>
      <div class="card-info"><small>${escapeHTML(image.category)}</small><h3>${escapeHTML(image.title)}</h3></div>
    </article>`,
    )
    .join("");
  $("#collectionModal").hidden = false;
  document.body.classList.add("modal-open");
  $("#collectionClose").focus();
}
function closeCollection() {
  $("#collectionModal").hidden = true;
  document.body.classList.remove("modal-open");
}

async function shareImage(image) {
  const url = `${location.href.split("#")[0]}#${image.id}`;
  try {
    if (navigator.share)
      await navigator.share({
        title: `${image.title} — ALPHA PICTURES`,
        text: image.description,
        url,
      });
    else {
      await navigator.clipboard.writeText(url);
      showToast("Image link copied");
    }
  } catch (_) {
    showToast("Share cancelled");
  }
}

function initEvents() {
  $("#searchToggle").addEventListener("click", () => {
    $("#gallery").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#searchInput").focus(), 500);
  });
  $("#favoritesToggle").addEventListener("click", () => {
    state.category = "";
    state.orientation = "";
    state.collection = "";
    state.featuredOnly = false;
    const favoriteSet = new Set(state.favorites);
    const originalSearch = state.search;
    state.search = "";
    const grid = $("#galleryGrid");
    grid.className = `gallery-grid ${state.view}`;
    const favorites = images.filter((image) => favoriteSet.has(image.id));
    grid.innerHTML = favorites
      .map(
        (image, i) =>
          `<article class="gallery-card ${image.layout}" data-id="${image.id}" style="animation-delay:${i * 35}ms"><img src="${image.thumb}" alt="${escapeHTML(image.title)}" loading="lazy"><span class="card-index">${image.id}</span><div class="card-actions"><button type="button" data-action="favorite" data-id="${image.id}" class="active">♥</button><button type="button" data-action="detail" data-id="${image.id}">↗</button></div><div class="card-info"><h3>${escapeHTML(image.title)}</h3></div></article>`,
      )
      .join("");
    $("#resultCount").textContent =
      `${favorites.length} favorite${favorites.length === 1 ? "" : "s"}`;
    $("#emptyState").classList.toggle("show", favorites.length === 0);
    state.search = originalSearch;
    $("#gallery").scrollIntoView({ behavior: "smooth" });
  });
  $("#footerFavorites").addEventListener("click", () =>
    $("#favoritesToggle").click(),
  );
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
      "alphaTheme",
      document.body.classList.contains("light") ? "light" : "dark",
    );
  });
  $("#menuToggle").addEventListener("click", (event) => {
    const open = $("#navLinks").classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach((link) =>
    link.addEventListener("click", () => {
      $$("#navLinks a").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      $("#navLinks").classList.remove("open");
    }),
  );

  const navSections = [
    "discover",
    "gallery",
    "categories",
    "collections",
    "featured",
    "photographers",
  ]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * 0.28;
        let currentId = "discover";
        navSections.forEach((section) => {
          if (section.offsetTop <= marker) currentId = section.id;
        });
        $$("#navLinks a").forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`,
          );
        });
        scrollTicking = false;
      });
    },
    { passive: true },
  );

  $("#filterButton").addEventListener("click", () =>
    $("#filterPanel").classList.toggle("open"),
  );
  $("#searchInput").addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderGallery();
  });
  $("#sortSelect").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderGallery();
  });
  $("#categoryFilter").addEventListener("change", (event) => {
    state.category = event.target.value;
    renderGallery();
  });
  $("#orientationFilter").addEventListener("change", (event) => {
    state.orientation = event.target.value;
    renderGallery();
  });
  $("#collectionFilter").addEventListener("change", (event) => {
    state.collection = event.target.value;
    renderGallery();
  });
  $("#featuredFilter").addEventListener("change", (event) => {
    state.featuredOnly = event.target.checked;
    renderGallery();
  });
  $("#clearFilters").addEventListener("click", clearFilters);
  $("#emptyClear").addEventListener("click", clearFilters);

  $$(".view-button").forEach((button) =>
    button.addEventListener("click", () => {
      $$(".view-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.view = button.dataset.view;
      renderGallery();
    }),
  );
  $("#categoryNext").addEventListener("click", () =>
    $("#categoryRow").scrollBy({ left: 320, behavior: "smooth" }),
  );
  $("#categoryPrev").addEventListener("click", () =>
    $("#categoryRow").scrollBy({ left: -320, behavior: "smooth" }),
  );
  $("#categoryRow").addEventListener("click", (event) => {
    const card = event.target.closest(".category-card");
    if (!card) return;
    $$(".category-card").forEach((item) => item.classList.remove("active"));
    card.classList.toggle("active", state.category !== card.dataset.category);
    state.category =
      state.category === card.dataset.category ? "" : card.dataset.category;
    $("#categoryFilter").value = state.category;
    renderGallery();
  });

  $("#galleryGrid").addEventListener("click", (event) => {
    const card = event.target.closest(".gallery-card");
    if (!card) return;
    const action = event.target.closest("[data-action]");
    if (action) {
      const id = action.dataset.id;
      if (action.dataset.action === "favorite") toggleFavorite(id);
      if (action.dataset.action === "detail") openDetail(id);
      if (action.dataset.action === "expand") openLightbox(id);
      if (action.dataset.action === "share") shareImage(findImage(id));
    } else openDetail(card.dataset.id);
  });

  $("#collectionShelf").addEventListener("click", (event) => {
    const button = event.target.closest("[data-collection]");
    if (button) openCollection(Number(button.dataset.collection));
  });
  $("#viewAllCollections").addEventListener("click", () => {
    state.collection = "";
    $("#collections").scrollIntoView({ behavior: "smooth" });
    showToast("20 curated collections available");
  });
  $("#collectionClose").addEventListener("click", closeCollection);
  $("#collectionGallery").addEventListener("click", (event) => {
    const card = event.target.closest(".gallery-card");
    if (!card) return;
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "favorite")
      toggleFavorite(action.dataset.id);
    else openDetail(card.dataset.id);
  });

  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => moveLightbox(-1));
  $("#lightboxNext").addEventListener("click", () => moveLightbox(1));
  $("#lightboxFavorite").addEventListener("click", () => {
    const image = state.lightboxItems[state.lightboxIndex];
    if (image) toggleFavorite(image.id);
  });
  $("#lightboxShare").addEventListener("click", () =>
    shareImage(state.lightboxItems[state.lightboxIndex]),
  );
  $("#lightboxPlay").addEventListener("click", () =>
    state.slideshow ? stopSlideshow() : startSlideshow(),
  );
  $("#slideshowSpeed").addEventListener("change", () => {
    if (state.slideshow) {
      stopSlideshow();
      startSlideshow();
    }
  });

  $("#detailClose").addEventListener("click", closeDetail);
  $("#detailFavorite").addEventListener("click", () =>
    toggleFavorite($("#detailModal").dataset.id),
  );
  $("#detailShare").addEventListener("click", () =>
    shareImage(findImage($("#detailModal").dataset.id)),
  );
  $("#heroView").addEventListener("click", () => openLightbox(images[0].id));
  $("#featuredView").addEventListener("click", () => openDetail(images[1].id));
  $("#backToTop").addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  let touchStartX = 0;
  $("#lightbox").addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].screenX;
    },
    { passive: true },
  );
  $("#lightbox").addEventListener(
    "touchend",
    (event) => {
      const distance = event.changedTouches[0].screenX - touchStartX;
      if (Math.abs(distance) > 50) moveLightbox(distance < 0 ? 1 : -1);
    },
    { passive: true },
  );

  document.addEventListener("keydown", (event) => {
    if (!$("#lightbox").hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    } else if (!$("#detailModal").hidden && event.key === "Escape")
      closeDetail();
    else if (!$("#collectionModal").hidden && event.key === "Escape")
      closeCollection();
  });

  [$("#lightbox"), $("#detailModal"), $("#collectionModal")].forEach((modal) =>
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        if (modal.id === "lightbox") closeLightbox();
        if (modal.id === "detailModal") closeDetail();
        if (modal.id === "collectionModal") closeCollection();
      }
    }),
  );
}

function initRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((element) => observer.observe(element));
}

function init() {
  initFilters();
  renderGallery();
  initEvents();
  initRevealAnimations();
  $("#photoCount").textContent = images.length;
  if (localStorage.getItem("alphaTheme") === "light")
    document.body.classList.add("light");
  const hashId = location.hash.slice(1);
  if (images.some((image) => image.id === hashId)) openDetail(hashId);
}

init();
