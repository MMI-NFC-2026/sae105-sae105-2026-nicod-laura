// Carrousel photo des fiches de sortie
const photos = document.querySelectorAll("[data-lightbox]");
const fenetre = document.querySelector(".photo-lightbox");
const grandePhoto = document.querySelector(".photo-lightbox__image");
const legende = document.querySelector(".photo-lightbox__caption");
const precedent = document.querySelector(".photo-lightbox__previous");
const suivant = document.querySelector(".photo-lightbox__next");
const fermer = document.querySelector(".photo-lightbox__close");

let photoActuelle = 0;

function afficherPhoto(index) {
  photoActuelle = (index + photos.length) % photos.length;
  const photo = photos[photoActuelle];

  grandePhoto.src = photo.src;
  grandePhoto.alt = photo.alt;
  legende.textContent = photo.dataset.lightboxCaption || "";
  legende.hidden = legende.textContent === "";
}

photos.forEach((photo, index) => {
  photo.addEventListener("click", () => {
    afficherPhoto(index);
    fenetre.showModal();
  });
});

precedent.addEventListener("click", () => afficherPhoto(photoActuelle - 1));
suivant.addEventListener("click", () => afficherPhoto(photoActuelle + 1));
fermer.addEventListener("click", () => fenetre.close());
