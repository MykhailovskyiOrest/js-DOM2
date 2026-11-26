const gallery = document.getElementById("gallery");
const loadMoreButton = document.getElementById("loadMore");
const clearButton = document.getElementById("clearGallery");
const removeLastButton = document.getElementById("removeLast");
const reverseButton = document.getElementById("reverseGallery");
const shuffleButton = document.getElementById("shuffleGallery");

const status = document.createElement("p");
status.className = "status";
gallery.after(status);

let page = 1;

function createCard(photo) {
  const card = document.createElement("figure");
  card.className = "card";

  const img = document.createElement("img");
  img.src = "https://picsum.photos/id/" + photo.id + "/400/300";
  img.alt = "Фото від " + photo.author;

  card.appendChild(img);

  return card;
}

function updateStatus() {
  if (gallery.children.length === 0) {
    status.textContent = "Галерея порожня. Натисніть «Завантажити ще 4 картинки».";
  } else {
    status.textContent = "";
  }
}

async function loadPhotos() {
  status.textContent = "Завантаження...";
  loadMoreButton.disabled = true;

  try {
    const response = await fetch("https://picsum.photos/v2/list?page=" + page + "&limit=4");

    if (!response.ok) {
      throw new Error("Помилка сервера: " + response.status);
    }

    const photos = await response.json();

    for (let i = 0; i < photos.length; i++) {
      gallery.appendChild(createCard(photos[i]));
    }

    page++;
    updateStatus();
  } catch (error) {
    status.textContent = "Не вдалося завантажити картинки. Спробуйте ще раз.";
  } finally {
    loadMoreButton.disabled = false;
  }
}

function clearGallery() {
  gallery.innerHTML = "";
  updateStatus();
}

function removeLast() {
  const last = gallery.lastElementChild;

  if (last !== null) {
    gallery.removeChild(last);
  }

  updateStatus();
}

function reverseGallery() {
  const cards = [];

  for (let i = 0; i < gallery.children.length; i++) {
    cards.push(gallery.children[i]);
  }

  cards.reverse();

  for (let i = 0; i < cards.length; i++) {
    gallery.appendChild(cards[i]);
  }
}

function shuffleGallery() {
  const cards = [];

  for (let i = 0; i < gallery.children.length; i++) {
    cards.push(gallery.children[i]);
  }

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }

  for (let i = 0; i < cards.length; i++) {
    gallery.appendChild(cards[i]);
  }
}

loadMoreButton.addEventListener("click", loadPhotos);
clearButton.addEventListener("click", clearGallery);
removeLastButton.addEventListener("click", removeLast);
reverseButton.addEventListener("click", reverseGallery);
shuffleButton.addEventListener("click", shuffleGallery);

loadPhotos();
