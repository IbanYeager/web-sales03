/**
 * Tunas Toyota Kiara Condong - Interactive Vehicle Studio & Color Visualizer
 */

document.addEventListener("DOMContentLoaded", () => {
  const modelTabsContainer = document.getElementById("studioModelTabs");
  const studioCarImage = document.getElementById("studioCarImage");
  const studioCarName = document.getElementById("studioCarName");
  const studioCarTagline = document.getElementById("studioCarTagline");
  const studioCarPrice = document.getElementById("studioCarPrice");
  const studioColorName = document.getElementById("studioColorName");
  const studioColorPalette = document.getElementById("studioColorPalette");
  const studioEngine = document.getElementById("studioEngine");
  const studioTrans = document.getElementById("studioTrans");
  const studioSeating = document.getElementById("studioSeating");
  const studioPower = document.getElementById("studioPower");
  const studioHighlights = document.getElementById("studioHighlights");
  const studioOrderBtn = document.getElementById("studioOrderBtn");
  const studioShareBtn = document.getElementById("studioShareBtn");

  // View Switcher Elements
  const studioBtnExt = document.getElementById("studioBtnExt");
  const studioBtnInt = document.getElementById("studioBtnInt");
  const studioExtContainer = document.getElementById("studioExtContainer");
  const studioIntContainer = document.getElementById("studioIntContainer");
  const studioIntMainImg = document.getElementById("studioIntMainImg");
  const studioIntThumbs = document.getElementById("studioIntThumbs");

  if (!studioCarImage || !window.TOYOTA_DATA) return;

  // Selected popular models for studio showcase (verified against window.TOYOTA_DATA.vehicles)
  const studioModelIds = [
    "innova-zenix", 
    "all-new-avanza",
    "all-new-veloz",
    "fortuner-gr",
    "yaris-cross-hev", 
    "raize-turbo", 
    "agya-gr-s", 
    "rush-gr", 
    "calya", 
    "alphard-hev", 
    "gr-supra",
    "hilux-rangga",
    "voxy"
  ];
  
  const studioCars = window.TOYOTA_DATA.vehicles.filter(v => studioModelIds.includes(v.id));

  let currentCarIndex = 0;
  let currentColorIndex = 0;
  let currentInteriorIndex = 0;
  let activeView = "exterior"; // "exterior" or "interior"

  // Setup View Switcher
  if (studioBtnExt && studioBtnInt) {
    studioBtnExt.addEventListener("click", () => {
      activeView = "exterior";
      studioBtnExt.className = "btn btn-sm btn-primary active";
      studioBtnInt.className = "btn btn-sm btn-secondary";
      if (studioExtContainer) studioExtContainer.style.display = "block";
      if (studioIntContainer) studioIntContainer.style.display = "none";
    });

    studioBtnInt.addEventListener("click", () => {
      activeView = "interior";
      studioBtnInt.className = "btn btn-sm btn-primary active";
      studioBtnExt.className = "btn btn-sm btn-secondary";
      if (studioIntContainer) studioIntContainer.style.display = "block";
      if (studioExtContainer) studioExtContainer.style.display = "none";
      renderInteriorGallery();
    });
  }

  // Render Model Tabs
  if (modelTabsContainer) {
    modelTabsContainer.innerHTML = "";
    studioCars.forEach((car, index) => {
      const tab = document.createElement("button");
      tab.className = `studio-tab ${index === 0 ? "active" : ""}`;
      tab.innerHTML = `<span>${car.name.replace("All New ", "").replace("The New ", "").replace("Toyota ", "")}</span>`;
      tab.addEventListener("click", () => {
        document.querySelectorAll(".studio-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentCarIndex = index;
        currentColorIndex = 0;
        currentInteriorIndex = 0;
        updateStudio(true);
      });
      modelTabsContainer.appendChild(tab);
    });
  }

  function renderInteriorGallery() {
    const car = studioCars[currentCarIndex];
    if (!car || !studioIntMainImg || !studioIntThumbs) return;

    const interiorList = car.interiors || car.interior || [];
    if (interiorList.length === 0) {
      studioIntMainImg.src = car.image;
      studioIntThumbs.innerHTML = `<span style="font-size: 0.8rem; color: #94A3B8; padding: 0.5rem;">Foto interior standar dealer</span>`;
      return;
    }

    if (currentInteriorIndex >= interiorList.length) currentInteriorIndex = 0;
    studioIntMainImg.src = interiorList[currentInteriorIndex];

    studioIntThumbs.innerHTML = "";
    interiorList.forEach((imgUrl, idx) => {
      const thumb = document.createElement("div");
      thumb.style.width = "64px";
      thumb.style.height = "42px";
      thumb.style.borderRadius = "var(--radius-sm)";
      thumb.style.overflow = "hidden";
      thumb.style.cursor = "pointer";
      thumb.style.flexShrink = "0";
      thumb.style.border = idx === currentInteriorIndex ? "2px solid var(--toyota-red)" : "2px solid transparent";
      thumb.style.boxShadow = "0 1px 3px rgba(0,0,0,0.15)";
      thumb.style.transition = "all 0.2s ease";
      
      thumb.innerHTML = `<img src="${imgUrl}" alt="Interior ${idx+1}" style="width: 100%; height: 100%; object-fit: cover;" />`;
      
      const selectInterior = () => {
        currentInteriorIndex = idx;
        studioIntMainImg.style.opacity = "0.3";
        setTimeout(() => {
          studioIntMainImg.src = imgUrl;
          studioIntMainImg.style.opacity = "1";
        }, 150);
        renderInteriorGallery();
      };

      thumb.addEventListener("click", selectInterior);

      studioIntThumbs.appendChild(thumb);
    });
  }

  function updateStudio(carChanged = false) {
    const car = studioCars[currentCarIndex];
    if (!car) return;

    const colors = car.colors || [];
    const currentColor = colors[currentColorIndex] || { name: "Standar", hex: "#ffffff", img: car.image, image: car.image };
    const targetImgSrc = currentColor.img || currentColor.image || car.image;

    // Image transition effect for exterior
    studioCarImage.classList.add("fade-out");
    setTimeout(() => {
      studioCarImage.src = targetImgSrc;
      studioCarImage.alt = `${car.name} - ${currentColor.name}`;
      studioCarImage.classList.remove("fade-out");
      studioCarImage.classList.add("fade-in");
      setTimeout(() => studioCarImage.classList.remove("fade-in"), 400);
    }, 150);

    // Text updates
    if (studioCarName) studioCarName.textContent = car.name;
    if (studioCarTagline) studioCarTagline.textContent = car.tagline;
    if (studioCarPrice) studioCarPrice.textContent = car.priceOtrFormatted;
    if (studioColorName) studioColorName.textContent = currentColor.name;

    if (studioEngine) studioEngine.textContent = car.engine || car.specs?.engine || "-";
    if (studioTrans) studioTrans.textContent = car.transmission || car.specs?.transmission || "-";
    if (studioSeating) studioSeating.textContent = car.seating || car.specs?.seats || "-";
    if (studioPower) studioPower.textContent = car.power || car.specs?.power || "-";

    // Highlights list
    if (studioHighlights) {
      studioHighlights.innerHTML = "";
      const highlights = car.highlights || car.features || [];
      highlights.forEach(hl => {
        const li = document.createElement("li");
        li.innerHTML = `
          <svg class="check-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          <span>${hl}</span>
        `;
        studioHighlights.appendChild(li);
      });
    }

    // Color Swatches
    if (studioColorPalette) {
      studioColorPalette.innerHTML = "";
      colors.forEach((col, idx) => {
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = `color-swatch ${idx === currentColorIndex ? "active" : ""}`;
        swatch.title = col.name;
        swatch.setAttribute("aria-label", col.name);

        if (col.hex && col.hex.includes("/")) {
          const parts = col.hex.split("/");
          swatch.style.background = `linear-gradient(135deg, ${parts[0]} 50%, ${parts[1]} 50%)`;
        } else if (col.hex) {
          swatch.style.backgroundColor = col.hex;
        }

        const handleSelectColor = (e) => {
          if (e) e.preventDefault();
          if (currentColorIndex === idx) return;
          document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
          swatch.classList.add("active");
          currentColorIndex = idx;
          updateStudio(false);
        };

        swatch.addEventListener("click", handleSelectColor);

        studioColorPalette.appendChild(swatch);
      });
    }

    // Update Interior Gallery if active or changed
    renderInteriorGallery();

    // Order CTA Update
    if (studioOrderBtn) {
      const waNumber = window.TOYOTA_DATA?.showroom?.whatsappDefault || "6282211206439";
      const message = `Halo Tunas Toyota Kiara Condong, saya tertarik dengan unit *${car.name}* warna *${currentColor.name}* (OTR Bandung ${car.priceOtrFormatted}). Mohon info ketersediaan stok & promo terbaiknya ya.`;
      studioOrderBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    }

    // Share to WA
    if (studioShareBtn) {
      studioShareBtn.onclick = () => {
        const text = `🎨 *PILIHAN MOBIL & WARNA TOYOTA*
🚗 *Unit*: ${car.name}
🎨 *Pilihan Warna*: ${currentColor.name}
💰 *Harga OTR Bandung*: ${car.priceOtrFormatted}
⚙️ *Spesifikasi*: ${car.engine} | ${car.transmission} | ${car.seating}

🏢 *Tunas Toyota Kiara Condong (Bandung)*
Jalan Jendral Jl. Ibrahim Adjie No.47, Bandung
📞 Kontak Sales: Pak Dery Nursandi (+62 822-1120-6439)`;
        const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
        window.open(shareUrl, "_blank");
      };
    }
  }

  // Initial load
  updateStudio(true);
});
