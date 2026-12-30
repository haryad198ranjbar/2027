/* GALLERY — creates alternating scrapbook layouts and a native fullscreen photo viewer. */
window.Gallery = {
  init(memories) {
    const gallery = document.querySelector("#memory-gallery");
    const dialog = document.querySelector("#lightbox");
    const fullImage = document.querySelector("#lightbox-image");
    const fullCaption = document.querySelector("#lightbox-caption");
    const previous = document.querySelector("#lightbox-prev");
    const next = document.querySelector("#lightbox-next");
    let currentIndex = 0;
    let trigger = null;
    let touchStartX = null;

    // Use DOM methods and textContent rather than HTML strings for editable content.
    memories.forEach((memory, index) => {
      const figure = document.createElement("figure");
      figure.className = `memory-item layout-${index % 3 + 1} reveal`;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "photo-button";
      button.setAttribute("aria-label", memory.alt || `Open photo ${index + 1}`);

      const image = document.createElement("img");
      image.src = memory.image;
      image.alt = memory.alt || "";
      image.loading = "lazy";
      image.decoding = "async";
      button.append(image);
      figure.append(button);

      if (memory.caption) {
        const caption = document.createElement("figcaption");
        caption.dir = "auto";
        caption.textContent = memory.caption;
        figure.append(caption);
      }

      button.addEventListener("click", () => {
        trigger = button;
        show(index);
        dialog.showModal();
        document.body.classList.add("lightbox-open");
      });
      gallery.append(figure);
    });

    if (memories.length === 0) document.querySelector("#memories").hidden = true;
    previous.hidden = next.hidden = memories.length < 2;

    function show(index) {
      if (!memories.length) return;
      currentIndex = (index + memories.length) % memories.length;
      const memory = memories[currentIndex];
      fullImage.src = memory.image;
      fullImage.alt = memory.alt || "";
      fullCaption.textContent = memory.caption || "";
      fullCaption.hidden = !memory.caption;
    }

    previous.addEventListener("click", () => show(currentIndex - 1));
    next.addEventListener("click", () => show(currentIndex + 1));
    document.querySelector("#lightbox-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") show(currentIndex - 1);
      if (event.key === "ArrowRight") show(currentIndex + 1);
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog || event.target.classList.contains("lightbox-inner")) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");
      trigger?.focus({ preventScroll: true });
    });
    fullImage.addEventListener("touchstart", event => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    fullImage.addEventListener("touchend", event => {
      if (touchStartX === null) return;
      const movement = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(movement) > 45) show(currentIndex + (movement < 0 ? 1 : -1));
      touchStartX = null;
    }, { passive: true });
  }
};
