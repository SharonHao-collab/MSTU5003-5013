"use strict";
(() => {
  // Each source photograph is an independent alpha cutout; the room never moves.
  // contact is the original support's bottom, measured within the cutout image.
  const works = [
    {title: "Blush peonies", src: "home-assets/floral-01.png", alt: "Blush peonies in ivory wrapping with a silk bow and white vase", contact: .958, center: .50, scale: 1},
    {title: "White botanical study", src: "home-assets/floral-02.png", alt: "White flowers and fine branches in sculptural charcoal wrapping", contact: .95, center: .50, scale: 1.03},
    {title: "Coral and blush", src: "home-assets/floral-03.png", alt: "Coral anthuriums, blush orchids and pink flowers in ivory wrapping", contact: .993, center: .50, scale: 1},
    {title: "Peonies and burgundy foliage", src: "home-assets/floral-04.png", alt: "Pale peonies and burgundy foliage in brown and ivory wrapping", contact: .85, center: .50, scale: 1},
    {title: "Peony cloud", src: "home-assets/floral-05.png", alt: "Round blush and ivory peonies in pale wrapping", contact: .97, center: .50, scale: .86},
    {title: "Ivory silk", src: "home-assets/floral-06.png", alt: "Cream peonies in ivory paper with a long silk bow", contact: .88, center: .50, scale: .94},
    {title: "Pink floral composition", src: "home-assets/floral-07.png", alt: "Blush peonies, roses and white orchids in a white cylindrical flower box", contact: .935, center: .58, scale: .94},
    {title: "Pink lotus study", src: "home-assets/floral-08.png", alt: "Four pink lotus blooms in a rustic wide footed ceramic bowl", contact: .987, center: .50, scale: 1},
    {title: "Peonies in porcelain", src: "home-assets/floral-09.png", alt: "Blush peonies in an ornate white fluted pedestal vase", contact: .986, center: .52, scale: 1},
    {title: "A single orchid branch", src: "home-assets/floral-10.png", alt: "A pale pink orchid branch with buds in a slender white ceramic vase", contact: .986, center: .36, scale: 1},
    {title: "Pink evening arrangement", src: "home-assets/floral-11.png", alt: "Pink and ivory peonies, hydrangeas and orchids in a white ribbed ceramic vase", contact: .988, center: .41, scale: 1},
  ];
  const home = document.getElementById("home");
  const viewport = document.getElementById("heroGallerySlides");
  const pagination = document.getElementById("galleryPagination");
  const pause = document.getElementById("galleryPause");
  const announcement = document.getElementById("galleryAnnouncement");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0, timer = null, paused = reducedMotion.matches, hovering = false, focused = false;
  viewport.innerHTML = works.map((work, i) => {
    const artwork = `<div class="floral-contact-shadow" aria-hidden="true"></div><img class="gallery-photo" src="${work.src}" alt="" draggable="false" decoding="async" ${i === 0 ? 'fetchpriority="high"' : ''}>`;
    return `<div class="gallery-slide${i === 0 ? " is-active" : ""}" role="img" aria-label="${work.alt}" aria-hidden="${i !== 0}">${artwork}</div>`;
  }).join("");
  const slides = [...viewport.children];
  pagination.innerHTML = works.map((work,i) => `<button type="button" class="gallery-dot" aria-label="Show floral work ${i + 1}: ${work.title}" aria-current="${i === 0 ? "true" : "false"}"><span aria-hidden="true"></span></button>`).join("");
  const dots = [...pagination.children];
  dots.forEach((dot,i) => dot.addEventListener("click", () => show(i, true)));
  const background = {width: 1944, height: 809};
  function registerArtworks() {
    const {width, height} = home.getBoundingClientRect();
    if (!width || !height) return;
    const compact = width <= 760;
    // Use the same crop calculation as the CSS background so the support stays
    // on the photographed tabletop at every viewport size, including resize.
    const drawnHeight = compact ? height * .64 : Math.max(height, width * background.height / background.width);
    const drawnWidth = drawnHeight * background.width / background.height;
    const offsetX = (width - drawnWidth) * (compact ? .60 : width / height <= 1.5 ? .42 : .50);
    const offsetY = compact ? height - drawnHeight : (height - drawnHeight) / 2;
    const maxWidth = Math.min(drawnWidth * (compact ? .19 : .23), width * (compact ? .61 : .37));
    const anchorX = Math.min(offsetX + drawnWidth * (compact ? .58 : .70), width - maxWidth * .53 - 28);
    const anchorY = offsetY + drawnHeight * .755;
    slides.forEach((slide, i) => {
      const img = slide.querySelector("img");
      if (!img.naturalWidth) return;
      const work = works[i];
      const maxHeight = drawnHeight * (compact ? .51 : .57) * work.scale;
      const ratio = Math.min(maxWidth / img.naturalWidth, maxHeight / img.naturalHeight);
      const w = img.naturalWidth * ratio, h = img.naturalHeight * ratio;
      Object.assign(img.style, {width: `${w}px`, height: `${h}px`, left: `${anchorX - w * work.center}px`, top: `${anchorY - h * work.contact}px`});
      const shadow = slide.querySelector(".floral-contact-shadow");
      Object.assign(shadow.style, {left: `${anchorX}px`, top: `${anchorY}px`, width: `${w * .29}px`, height: `${Math.max(7, drawnHeight * .018)}px`});
    });
  }
  slides.forEach(slide => slide.querySelector("img").addEventListener("load", registerArtworks));
  new ResizeObserver(registerArtworks).observe(home);
  registerArtworks();
  function schedule() {
    clearInterval(timer); timer = null;
    if (!paused && !hovering && !focused && !document.hidden && !home.hidden && works.length > 1)
      timer = setInterval(() => show(current + 1), 6000);
  }
  function show(index, manual = false) {
    current = (index + works.length) % works.length;
    slides.forEach((slide,i) => {
      slide.classList.toggle("is-active", i === current);
      slide.setAttribute("aria-hidden", String(i !== current));
    });
    dots.forEach((dot,i) => dot.setAttribute("aria-current", String(i === current)));
    if (manual) {
      announcement.textContent = `${current + 1} of ${works.length}. ${works[current].title}`;
      schedule();
    }
  }
  function reflectPause() {
    pause.setAttribute("aria-pressed", String(paused));
    pause.setAttribute("aria-label", paused ? "Play automatic gallery" : "Pause automatic gallery");
    pause.firstElementChild.textContent = paused ? "▷" : "Ⅱ";
  }
  pause.addEventListener("click", () => { paused = !paused; reflectPause(); schedule(); });
  const gallery = viewport.closest(".hero-art");
  slides.forEach(slide => {
    slide.addEventListener("mouseenter", () => { hovering = true; schedule(); });
    slide.addEventListener("mouseleave", () => { hovering = false; schedule(); });
  });
  gallery.addEventListener("focusin", () => { focused = true; schedule(); });
  gallery.addEventListener("focusout", e => { focused = gallery.contains(e.relatedTarget); schedule(); });
  document.addEventListener("visibilitychange", schedule);
  new MutationObserver(schedule).observe(home, {attributes:true,attributeFilter:["hidden"]});
  reducedMotion.addEventListener("change", e => { paused = e.matches; reflectPause(); schedule(); });
  reflectPause(); schedule();
})();
