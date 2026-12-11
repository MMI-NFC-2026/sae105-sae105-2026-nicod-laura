document.querySelectorAll(".page--sortie-detail").forEach((page) => {
  const photos = Array.from(page.querySelectorAll("[data-lightbox]"));
  const dialog = page.querySelector(".photo-lightbox");

  if (!photos.length || !dialog) return;

  const enlargedImage = dialog.querySelector(".photo-lightbox__image");
  const caption = dialog.querySelector(".photo-lightbox__caption");
  const previousButton = dialog.querySelector(".photo-lightbox__previous");
  const nextButton = dialog.querySelector(".photo-lightbox__next");
  const closeButton = dialog.querySelector(".photo-lightbox__close");
  let currentIndex = 0;
  let activePhoto = null;

  const showPhoto = (index) => {
    currentIndex = (index + photos.length) % photos.length;
    const photo = photos[currentIndex];
    enlargedImage.src = photo.currentSrc || photo.src;
    enlargedImage.alt = photo.alt;
    caption.textContent = photo.dataset.lightboxCaption || "";
    caption.hidden = !caption.textContent;
  };

  const openPhoto = (photo, index) => {
    activePhoto = photo;
    showPhoto(index);
    if (!dialog.open) dialog.showModal();
  };

  photos.forEach((photo, index) => {
    photo.addEventListener("click", () => openPhoto(photo, index));
    photo.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPhoto(photo, index);
      }
    });
  });

  previousButton.addEventListener("click", () => showPhoto(currentIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(currentIndex + 1));
  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    if (activePhoto) activePhoto.focus({ preventScroll: true });
  });
});
