/**
 * Tunas Toyota Kiara Condong - Dynamic Vehicle Catalog Engine
 * Fully responsive mobile & desktop catalog with live color visualizer and complete specs modal.
 */

document.addEventListener("DOMContentLoaded", () => {
  const catalogGrid = document.getElementById("catalogGrid");
  const filterPills = document.querySelectorAll(".filter-pill");
  const searchInput = document.getElementById("catalogSearchInput");

  if (!catalogGrid || !window.TOYOTA_DATA || !window.TOYOTA_DATA.vehicles) return;

  const allVehicles = window.TOYOTA_DATA.vehicles;
  let currentFilter = "all";
  let searchKeyword = "";

  // Helper for changing car card image via color dots directly on the catalog
  window.changeCardColor = function(dotElement, carId, imgSrc, colorName) {
    if (!dotElement || !imgSrc) return;
    const card = document.querySelector(`.car-card[data-id="${carId}"]`);
    if (!card) return;

    // Update active dot
    const dots = card.querySelectorAll(".card-color-dot");
    dots.forEach(d => d.classList.remove("active"));
    dotElement.classList.add("active");

    // Fade switch image
    const img = card.querySelector(".car-img");
    if (img) {
      img.style.opacity = "0.3";
      img.style.transform = "scale(0.96)";
      setTimeout(() => {
        img.src = imgSrc;
        img.alt = `${carId} - ${colorName}`;
        img.style.opacity = "1";
        img.style.transform = "scale(1)";
      }, 150);
    }

    // Update active color name badge if present
    const colorLabel = card.querySelector(".card-active-color-name");
    if (colorLabel) {
      colorLabel.textContent = colorName;
    }

    // Update WhatsApp link with chosen color
    const waBtn = card.querySelector(".btn-wa");
    const car = allVehicles.find(v => v.id === carId);
    if (waBtn && car) {
      const waNumber = window.TOYOTA_DATA?.showroom?.whatsappDefault || "6282211206439";
      const waMsg = encodeURIComponent(`Halo Tunas Toyota Kiara Condong, saya tertarik dengan unit ${car.name} warna ${colorName} (OTR ${car.priceOtrFormatted || car.priceFormatted}). Boleh minta rincian DP dan promo diskonnya?`);
      waBtn.href = `https://wa.me/${waNumber}?text=${waMsg}`;
    }
  };

  function renderCatalog() {
    let filtered = allVehicles.filter(car => {
      // Category filter
      const matchesCategory = () => {
        if (currentFilter === "all") return true;
        if (currentFilter === "hybrid") return car.isHybrid || (car.subCategory && car.subCategory.toLowerCase().includes("hybrid")) || car.name.toLowerCase().includes("hybrid");
        if (currentFilter === "mpv") return car.category && car.category.toLowerCase().includes("mpv");
        if (currentFilter === "suv") return car.category && car.category.toLowerCase().includes("suv");
        if (currentFilter === "hatchback") return car.category && car.category.toLowerCase().includes("hatchback");
        if (currentFilter === "commercial") return car.category && (car.category.toLowerCase().includes("commercial") || car.category.toLowerCase().includes("pickup") || car.category.toLowerCase().includes("van"));
        return true;
      };

      // Search keyword filter
      const matchesSearch = () => {
        if (!searchKeyword.trim()) return true;
        const q = searchKeyword.toLowerCase();
        return car.name.toLowerCase().includes(q) ||
               (car.tagline && car.tagline.toLowerCase().includes(q)) ||
               (car.category && car.category.toLowerCase().includes(q));
      };

      return matchesCategory() && matchesSearch();
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-xl); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);">
          <div style="font-size: 2.5rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="font-size: 1.35rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.5rem;">Mobil Toyota Tidak Ditemukan</h3>
          <p style="color: var(--text-secondary); font-size: 0.95rem; max-width: 420px; margin: 0 auto 1.5rem;">Coba gunakan kata kunci pencarian lain atau pilih filter kategori "Semua" untuk melihat katalog lengkap.</p>
          <button id="resetCatalogSearch" class="btn btn-primary btn-sm">Tampilkan Semua Mobil</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetCatalogSearch");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          currentFilter = "all";
          searchKeyword = "";
          if (searchInput) searchInput.value = "";
          filterPills.forEach(p => p.classList.toggle("active", p.dataset.filter === "all"));
          renderCatalog();
        });
      }
      return;
    }

    catalogGrid.innerHTML = filtered.map(car => {
      const isHybrid = car.isHybrid || car.name.toLowerCase().includes("hybrid") || (car.subCategory && car.subCategory.toLowerCase().includes("hybrid"));
      const badgeHtml = car.badge ? `<div class="badge-tag">${car.badge}</div>` : '';
      const hybridHtml = isHybrid ? `
        <div class="hybrid-tag">
          <span class="pulse-dot"></span>
          <span>HYBRID</span>
        </div>` : '';

      const specs = car.specs || {};
      const fuelVal = specs.fuelType || specs.fuelCons || (isHybrid ? 'Hybrid' : 'Bensin');
      const transVal = specs.transmission || car.transmission || 'CVT / AT';
      const seatsVal = specs.seats || car.seating || '5-7 Seats';

      const colors = car.colors || [];
      const hasColors = colors.length > 0;
      const initialColor = hasColors ? colors[0] : null;
      const initialImg = (initialColor && (initialColor.img || initialColor.image)) ? (initialColor.img || initialColor.image) : car.image;

      const waNumber = window.TOYOTA_DATA?.showroom?.whatsappDefault || "6282211206439";
      const waMsg = encodeURIComponent(`Halo Tunas Toyota Kiara Condong, saya tertarik dengan informasi harga dan promo ${car.name}. Boleh minta rincian DP dan simulasi kreditnya?`);

      // Color dots preview on car card
      let colorsPreviewHtml = '';
      if (hasColors) {
        const visibleDots = colors.slice(0, 4);
        const remainingCount = colors.length - visibleDots.length;
        colorsPreviewHtml = `
          <div class="card-colors-preview" title="Pilihan Warna (Tap untuk ganti warna)">
            ${visibleDots.map((c, idx) => {
              const bgStyle = c.hex && c.hex.includes('/') 
                ? `linear-gradient(135deg, ${c.hex.split('/')[0]} 50%, ${c.hex.split('/')[1]} 50%)`
                : (c.hex || '#CCCCCC');
              const cImg = c.img || c.image || car.image;
              return `
                <button type="button" 
                  class="card-color-dot ${idx === 0 ? 'active' : ''}" 
                  style="background: ${bgStyle};" 
                  title="${c.name}" 
                  aria-label="${c.name}"
                  onclick="event.stopPropagation(); window.changeCardColor(this, '${car.id}', '${cImg}', '${c.name.replace(/'/g, "\\'")}')">
                </button>
              `;
            }).join('')}
            ${remainingCount > 0 ? `
              <span class="card-colors-more" onclick="event.stopPropagation(); window.viewCarDetail('${car.id}')">+${remainingCount}</span>
            ` : ''}
          </div>
        `;
      }

      return `
        <article class="car-card" data-id="${car.id}">
          <div class="car-card-image-wrap" onclick="window.viewCarDetail('${car.id}')" style="cursor: pointer;">
            <div class="car-badge-group">
              ${badgeHtml}
              ${hybridHtml}
            </div>
            <a href="https://wa.me/${waNumber}?text=${waMsg}" target="_blank" class="card-quick-share" title="Tanya Promo via WhatsApp" onclick="event.stopPropagation();">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.364 2.76 1.057 3.96L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
              </svg>
            </a>
            <img src="${initialImg}" alt="${car.name}" class="car-img" loading="lazy" />
          </div>

          <div class="car-card-body">
            <div class="car-top-meta">
              <span class="car-category-label">${(car.category || 'Toyota').toUpperCase()} ${isHybrid ? '• HYBRID' : ''}</span>
              ${colorsPreviewHtml}
            </div>

            <h3 class="car-name" onclick="window.viewCarDetail('${car.id}')" style="cursor: pointer;">${car.name}</h3>
            
            <p class="car-tagline">${car.tagline || 'Pilihan berkendara nyaman dan bertenaga khas Toyota.'}</p>

            <div class="car-specs-row">
              <div class="spec-pill" title="Tipe Bahan Bakar / Efisiensi">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M3 22h12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16z"></path>
                  <path d="M15 10a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2"></path>
                </svg>
                <span>${fuelVal.split(' ')[0]}</span>
              </div>
              <div class="spec-pill" title="Transmisi">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
                <span>${transVal.split(' ')[0]}</span>
              </div>
              <div class="spec-pill" title="Kapasitas">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                </svg>
                <span>${seatsVal.split(' ')[0]}</span>
              </div>
            </div>

            <div class="car-price-box">
              <div class="price-label">Harga OTR Bandung Mulai</div>
              <div class="price-val">${car.priceOtrFormatted || ('Rp ' + Number(car.priceOtr || 0).toLocaleString('id-ID'))}</div>
              <div class="dp-val">${car.dpFormatted ? `DP Mulai ${car.dpFormatted}` : (car.angsuranEstimate ? `Cicilan ${car.angsuranEstimate}` : 'Promo DP 10%')}</div>
            </div>

            <div class="car-card-actions">
              <button type="button" class="btn btn-secondary btn-sm btn-detail" onclick="window.viewCarDetail('${car.id}')">
                <span>Detail & Warna</span>
              </button>
              <a href="https://wa.me/${waNumber}?text=${waMsg}" target="_blank" class="btn btn-whatsapp btn-sm btn-wa" title="Konsultasi WhatsApp">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.364 2.76 1.057 3.96L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                </svg>
                <span class="btn-wa-text">WA</span>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Bind filter pills
  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilter = pill.dataset.filter || "all";
      renderCatalog();
    });
  });

  // Bind search input with debouncing
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchKeyword = e.target.value;
        renderCatalog();
      }, 160);
    });
  }

  // =========================================================================
  // COMPLETE VEHICLE DETAIL MODAL & COLOR VISUALIZER ENGINE
  // =========================================================================
  window.viewCarDetail = function(carId) {
    const car = allVehicles.find(v => v.id === carId);
    if (!car) return;

    const modal = document.getElementById("carDetailModal");
    const modalTitle = document.getElementById("modalCarTitle");
    const modalTagline = document.getElementById("modalCarTagline");
    const modalImage = document.getElementById("modalCarImage");
    const modalPrice = document.getElementById("modalCarPrice");
    const modalSelectedColorName = document.getElementById("modalSelectedColorName");
    const modalColorPalette = document.getElementById("modalColorPalette");
    
    // View Switcher Elements
    const modalTabExterior = document.getElementById("modalTabExterior");
    const modalTabInterior = document.getElementById("modalTabInterior");
    const modalExteriorView = document.getElementById("modalExteriorView");
    const modalInteriorView = document.getElementById("modalInteriorView");
    const modalInteriorGallery = document.getElementById("modalInteriorGallery");

    // Specs Elements
    const modalCarEngine = document.getElementById("modalCarEngine");
    const modalCarTrans = document.getElementById("modalCarTrans");
    const modalCarSeating = document.getElementById("modalCarSeating");
    const modalCarPower = document.getElementById("modalCarPower");
    const modalCarHighlights = document.getElementById("modalCarHighlights");
    const modalCarVariants = document.getElementById("modalCarVariants");

    // Action Buttons
    const modalCarTestDriveBtn = document.getElementById("modalCarTestDriveBtn");
    const modalCarWaBtn = document.getElementById("modalCarWaBtn");
    const modalCarShareWaBtn = document.getElementById("modalCarShareWaBtn");

    const waNumber = window.TOYOTA_DATA?.showroom?.whatsappDefault || "6282211206439";

    // Set Header
    if (modalTitle) modalTitle.textContent = car.name;
    if (modalTagline) modalTagline.textContent = car.tagline || 'Pilihan mobil Toyota terbaik dengan promo resmi Tunas Toyota.';
    if (modalPrice) modalPrice.textContent = car.priceOtrFormatted || car.priceFormatted || 'Hubungi Sales';

    // Reset View to Exterior
    if (modalExteriorView) modalExteriorView.style.display = "block";
    if (modalInteriorView) modalInteriorView.style.display = "none";
    if (modalTabExterior) {
      modalTabExterior.classList.add("active");
    }
    if (modalTabInterior) {
      modalTabInterior.classList.remove("active");
    }

    // Colors Handling
    const colors = car.colors || [];
    let selectedColor = colors.length > 0 ? colors[0] : { name: "Standar Dealer", hex: "#FFFFFF", img: car.image };

    const updateModalCarImage = (col) => {
      selectedColor = col;
      if (modalSelectedColorName) {
        modalSelectedColorName.innerHTML = `Pilihan Warna: <span style="color: var(--toyota-red);">${col.name}</span>`;
      }

      if (modalImage) {
        const targetImg = col.img || col.image || car.image;
        modalImage.style.opacity = "0.2";
        modalImage.style.transform = "scale(0.97)";
        setTimeout(() => {
          modalImage.src = targetImg;
          modalImage.alt = `${car.name} - ${col.name}`;
          modalImage.style.opacity = "1";
          modalImage.style.transform = "scale(1)";
        }, 150);
      }

      // Update Order WA Button Link
      if (modalCarWaBtn) {
        const msg = `Halo Tunas Toyota Kiara Condong, saya tertarik dengan unit *${car.name}* warna *${col.name}* (OTR Bandung ${car.priceOtrFormatted || car.priceFormatted}). Boleh minta info diskon dan simulasi kredit terbaiknya?`;
        modalCarWaBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
      }

      // Update Share WA Button
      if (modalCarShareWaBtn) {
        modalCarShareWaBtn.onclick = () => {
          const shareText = `🚗 *SPESIFIKASI & HARGA TOYOTA*
🏷️ *Mobil*: ${car.name}
🎨 *Warna*: ${col.name}
💰 *Harga OTR Bandung*: ${car.priceOtrFormatted || car.priceFormatted}
⚙️ *Spesifikasi*: ${car.engine || car.specs?.engine || '-'} | ${car.transmission || car.specs?.transmission || '-'} | ${car.seating || car.specs?.seats || '-'}

🏢 *Tunas Toyota Kiara Condong (Bandung)*
Jalan Jendral Jl. Ibrahim Adjie No.47, Bandung
📞 Kontak Sales: Pak Dery Nursandi (+62 822-1120-6439)`;
          window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
        };
      }
    };

    // Render Color Swatches
    if (modalColorPalette) {
      modalColorPalette.innerHTML = "";
      if (colors.length === 0) {
        modalColorPalette.innerHTML = `<span style="font-size: 0.8rem; color: #94A3B8;">Tersedia pilihan warna resmi Toyota Astra Motor.</span>`;
        if (modalSelectedColorName) {
          modalSelectedColorName.innerHTML = `Pilihan Warna: <span>Standar Dealer</span>`;
        }
        if (modalImage) modalImage.src = car.image;
      } else {
        colors.forEach((col, idx) => {
          const swatch = document.createElement("button");
          swatch.type = "button";
          swatch.className = `modal-color-swatch ${idx === 0 ? "active" : ""}`;
          swatch.title = col.name;
          swatch.setAttribute("aria-label", col.name);

          if (col.hex && col.hex.includes("/")) {
            const parts = col.hex.split("/");
            swatch.style.background = `linear-gradient(135deg, ${parts[0]} 50%, ${parts[1]} 50%)`;
          } else if (col.hex) {
            swatch.style.backgroundColor = col.hex;
          }

          swatch.addEventListener("click", () => {
            modalColorPalette.querySelectorAll(".modal-color-swatch").forEach(s => s.classList.remove("active"));
            swatch.classList.add("active");
            updateModalCarImage(col);
          });

          modalColorPalette.appendChild(swatch);
        });

        // Set initial first color
        updateModalCarImage(colors[0]);
      }
    }

    // View Switcher Tabs Handlers
    if (modalTabExterior) {
      modalTabExterior.onclick = () => {
        modalTabExterior.classList.add("active");
        if (modalTabInterior) modalTabInterior.classList.remove("active");
        if (modalExteriorView) modalExteriorView.style.display = "block";
        if (modalInteriorView) modalInteriorView.style.display = "none";
      };
    }

    if (modalTabInterior) {
      modalTabInterior.onclick = () => {
        modalTabInterior.classList.add("active");
        if (modalTabExterior) modalTabExterior.classList.remove("active");
        if (modalExteriorView) modalExteriorView.style.display = "none";
        if (modalInteriorView) modalInteriorView.style.display = "block";

        // Render interior gallery
        if (modalInteriorGallery) {
          const interiors = car.interiors || car.interior || [];
          if (interiors.length === 0) {
            modalInteriorGallery.innerHTML = `
              <div style="grid-column: 1 / -1; text-align: center; padding: 2rem 1rem; color: #64748B;">
                <p>Foto interior unit ${car.name} dapat dilihat langsung di showroom kami.</p>
              </div>
            `;
          } else {
            modalInteriorGallery.innerHTML = interiors.map((imgUrl, i) => `
              <div class="interior-thumb-card" style="border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border); background: #000;">
                <img src="${imgUrl}" alt="Interior ${car.name} ${i+1}" style="width: 100%; height: 160px; object-fit: cover; display: block;" loading="lazy" />
              </div>
            `).join("");
          }
        }
      };
    }

    // Set Specs
    if (modalCarEngine) modalCarEngine.textContent = car.engine || car.specs?.engine || car.specs?.displacement || "-";
    if (modalCarTrans) modalCarTrans.textContent = car.transmission || car.specs?.transmission || "-";
    if (modalCarSeating) modalCarSeating.textContent = car.seating || car.specs?.seats || "-";
    if (modalCarPower) modalCarPower.textContent = car.power || car.specs?.power || "-";

    // Set Highlights
    if (modalCarHighlights) {
      const highlights = car.highlights || car.features || [];
      if (highlights.length === 0) {
        modalCarHighlights.innerHTML = `<li style="color: #64748B;">Fitur keselamatan terlengkap & kenyamanan premium Toyota.</li>`;
      } else {
        modalCarHighlights.innerHTML = highlights.map(hl => `
          <li style="display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5;">
            <svg style="color: #16A34A; flex-shrink: 0; margin-top: 2px;" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span>${hl}</span>
          </li>
        `).join("");
      }
    }

    // Set Variants & Price List
    if (modalCarVariants) {
      const variants = car.variants || [];
      if (variants.length === 0) {
        modalCarVariants.innerHTML = `
          <div class="variant-item-box" style="padding: 0.85rem 1rem; background: var(--color-bg-light); border-radius: var(--radius-md); border: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 700; color: var(--text-primary);">${car.name} (Tipe Standar)</span>
            <span style="font-weight: 800; color: var(--toyota-red);">${car.priceOtrFormatted || car.priceFormatted || '-'}</span>
          </div>
        `;
      } else {
        modalCarVariants.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${variants.map(v => {
              const vPrice = v.price ? ('Rp ' + Number(v.price).toLocaleString('id-ID')) : (v.priceFormatted || '-');
              return `
                <div class="variant-item-box" style="padding: 0.75rem 1rem; background: #FFFFFF; border-radius: 10px; border: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.35rem;">
                  <div>
                    <div style="font-weight: 700; font-size: 0.88rem; color: var(--text-primary);">${v.name || v.type}</div>
                    ${v.transmission ? `<div style="font-size: 0.75rem; color: #64748B;">${v.transmission}</div>` : ''}
                  </div>
                  <div style="font-weight: 800; font-size: 0.95rem; color: var(--toyota-red);">${vPrice}</div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }
    }

    // Test Drive Button - opens Test Drive modal with this vehicle selected
    if (modalCarTestDriveBtn) {
      modalCarTestDriveBtn.onclick = () => {
        // Close car detail modal
        if (modal) modal.classList.remove("active");
        
        // Open test drive modal
        const tdModal = document.getElementById("testDriveModal");
        const tdSelect = document.getElementById("tdCarSelect");
        if (tdSelect) {
          // Find option matching car name
          for (let opt of tdSelect.options) {
            if (opt.value.toLowerCase().includes(car.name.toLowerCase()) || car.name.toLowerCase().includes(opt.value.toLowerCase())) {
              tdSelect.value = opt.value;
              break;
            }
          }
        }
        if (tdModal) {
          tdModal.classList.add("active");
          document.body.classList.add("modal-open");
        }
      };
    }

    // Open Modal
    if (modal) {
      modal.classList.add("active");
      document.body.classList.add("modal-open");
    }
  };

  // Initial render
  renderCatalog();
});
