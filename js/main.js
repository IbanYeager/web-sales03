/**
 * Tunas Toyota Kiara Condong - Main Application Controller
 * Handles Navigation, Dynamic Sections, Delivery Photo Marquee & Lightbox, FAQ, and Modals.
 */

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================================
     1. SMART STICKY HEADER
     ========================================================================= */
  const header = document.getElementById("mainHeader");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 30) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }, { passive: true });
  }

  /* =========================================================================
     2. MOBILE NAVIGATION DRAWER
     ========================================================================= */
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileClose = document.getElementById("mobileClose");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

  function openMobileMenu() {
    if (mobileMenu) mobileMenu.classList.add("active");
    if (mobileDrawerBackdrop) mobileDrawerBackdrop.classList.add("active");
    document.body.classList.add("menu-open");
  }

  function closeMobileMenu() {
    if (mobileMenu) mobileMenu.classList.remove("active");
    if (mobileDrawerBackdrop) mobileDrawerBackdrop.classList.remove("active");
    document.body.classList.remove("menu-open");
  }

  if (mobileToggle) mobileToggle.addEventListener("click", openMobileMenu);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileMenu);
  if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener("click", closeMobileMenu);

  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* =========================================================================
     3. DYNAMIC SECTION RENDERING: PROMO PACKAGES
     ========================================================================= */
  const promoGrid = document.getElementById("promoGrid");
  const defaultPromos = [
    {
      id: "promo-1",
      badge: "POPULER DI BANDUNG",
      expiry: "Berlaku Bulan Ini",
      title: "Paket DP Super Ringan 10%",
      subtitle: "Mulai DP 13 Jt-an • OTR Bandung & Jawa Barat",
      desc: "Bawa pulang Toyota impian keluarga Anda dengan uang muka paling minim, angsuran terjangkau, dan proses persetujuan cepat.",
      perks: [
        "Berlaku untuk Avanza, Veloz, Agya, Calya, & Raize",
        "Free Asuransi All Risk & Jiwa selama masa kredit",
        "Bonus Kaca Film V-Kool, Karpet Beludru, & Talang Air Original"
      ],
      waText: "Halo Pak Dery Tunas Toyota Kiara Condong, saya ingin info Promo DP Super Ringan 10%."
    },
    {
      id: "promo-2",
      badge: "BEST DEAL HYBRID",
      expiry: "Unit Terbatas",
      title: "Program Bunga 0% Tenor 1-2 Thn",
      subtitle: "Khusus Zenix Hybrid, Yaris Cross, & Fortuner",
      desc: "Nikmati kemudahan pembiayaan tanpa beban bunga tambahan untuk line-up kendaraan premium dan ramah lingkungan Toyota.",
      perks: [
        "Tenor 1 s/d 2 tahun dengan bunga 0% flat",
        "Free Biaya Provisi & Subsidi Biaya Administrasi",
        "Garansi Baterai Hybrid Resmi Toyota 8 Tahun / 160.000 KM"
      ],
      waText: "Halo Pak Dery Tunas Toyota Kiara Condong, saya ingin info Program Bunga 0% Toyota."
    },
    {
      id: "promo-3",
      badge: "TRADE-IN BONUS",
      expiry: "Promo Spesial",
      title: "Subsidi Tukar Tambah Ekstra 5 Jt",
      subtitle: "Tukar Mobil Lama Semua Merk ke Toyota Baru",
      desc: "Jual mobil lama Anda dengan penaksiran harga pasar tertinggi dan dapatkan tambahan cashback langsung untuk DP mobil baru.",
      perks: [
        "Menerima mobil lama semua merk dan tahun perakitan",
        "Proses appraisal cepat, transparan, dan gratis di tempat",
        "Bisa langsung potong DP pembelian mobil Toyota baru"
      ],
      waText: "Halo Pak Dery Tunas Toyota Kiara Condong, saya ingin info Program Tukar Tambah (Trade-In) Toyota."
    },
    {
      id: "promo-4",
      badge: "T-CARE RESMI",
      expiry: "Garansi Nasional",
      title: "Gratis Servis & Oli s/d 3 Tahun",
      subtitle: "Bebas Biaya Perawatan s/d 60.000 KM",
      desc: "Setiap pembelian mobil baru Toyota di Tunas Kiara Condong sudah terlindungi program T-Care di seluruh bengkel resmi se-Indonesia.",
      perks: [
        "Gratis biaya jasa servis berkala ke-1 sampai ke-7",
        "Gratis penggantian oli mesin dan suku cadang berkala resmi",
        "Layanan darurat Emergency Roadside Assistance 24 Jam"
      ],
      waText: "Halo Pak Dery Tunas Toyota Kiara Condong, saya ingin konsultasi promo dan paket servis resmi Toyota."
    }
  ];

  let promosData = defaultPromos;
  try {
    const savedPromos = localStorage.getItem("tunas_promos");
    if (savedPromos) {
      const parsed = JSON.parse(savedPromos);
      if (Array.isArray(parsed) && parsed.length > 0) {
        promosData = parsed;
      }
    }
  } catch (e) { }

  if (promoGrid) {
    promoGrid.innerHTML = promosData.map(p => `
      <div class="promo-card">
        <div class="promo-badge-wrap">
          <span class="promo-badge">${p.badge}</span>
          <span class="promo-expiry">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            ${p.expiry}
          </span>
        </div>
        <h3 class="promo-title">${p.title}</h3>
        <div class="promo-subtitle">${p.subtitle}</div>
        <p class="promo-desc">${p.desc}</p>
        <ul class="promo-perks">
          ${p.perks.map(perk => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EB0A1E" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${perk}</span>
            </li>
          `).join('')}
        </ul>
        <div class="promo-btn">
          <a href="https://wa.me/6282211206439?text=${encodeURIComponent(p.waText)}" target="_blank" class="btn btn-primary btn-block">
            <span>Klaim Promo Ini</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </div>
    `).join('');
  }

  /* =========================================================================
     4. DYNAMIC SECTION RENDERING: TRUST PILLARS (KENAPA TUNAS TOYOTA?)
     ========================================================================= */
  const reasonsGrid = document.getElementById("reasonsGrid");
  const reasonsData = [
    {
      title: "Dealer Resmi 3S Terbesar",
      desc: "Showroom modern di Jalan Jendral Jl. Ibrahim Adjie No.47 Kiara Condong dengan fasilitas Sales, Service berkala, dan Suku Cadang Toyota asli terlengkap.",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`
    },
    {
      title: "Harga OTR Resmi & Promo Terbuka",
      desc: "Penawaran harga OTR Jawa Barat transparan tanpa biaya tersembunyi, diskon cashback maksimal, dan bonus aksesoris original.",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><line x1="12" y1="6" x2="12" y2="8"></line><line x1="12" y1="16" x2="12" y2="18"></line></svg>`
    },
    {
      title: "Proses Kredit Cepat 24 Jam ACC",
      desc: "Kerjasama leasing terpercaya (TAF, ACC, BCA Finance, Mandiri Utama Finance). Berkas dibantu dan didampingi sampai disetujui.",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`
    },
    {
      title: "Unit Ready Stock Siap Antar",
      desc: "Ketersediaan unit paling komplit (All New Avanza, Veloz, Zenix, Fortuner, Raize, Calya, Hilux) pengiriman langsung ke garasi Anda.",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`
    }
  ];

  if (reasonsGrid) {
    reasonsGrid.innerHTML = reasonsData.map(r => `
      <div class="reason-card">
        <div class="reason-icon-wrap">${r.icon}</div>
        <h3 class="reason-title">${r.title}</h3>
        <p class="reason-desc">${r.desc}</p>
      </div>
    `).join('');
  }

  /* =========================================================================
     5. DYNAMIC SECTION RENDERING: SALES CONSULTANT PROFILE
     ========================================================================= */
  const consultantsGrid = document.getElementById("consultantsGrid");
  let salesProfile = {
    name: "Dery Nursandi",
    role: "Senior Sales Executive • Tunas Toyota Kiara Condong Bandung",
    specialty: "⭐ 10+ Thn Pengalaman • 1.500+ Unit Terkirim",
    quote: "Komitmen saya adalah memberikan transparansi harga terbaik, promo diskon maksimal, dan pelayanan ramah tuntas sampai mobil impian terparkir di garasi rumah Anda.",
    phone: "+62 822-1120-6439",
    waPhone: "6282211206439",
    email: "derynursandi2@gmail.com",
    instagram: "https://www.instagram.com/dery_toyotajabar?dmpr=aTUycjZkcThnNzlt",
    facebook: "https://www.facebook.com/share/1Mb6jDzSnb/",
    tiktok: "https://www.tiktok.com/@dery_toyotajabar?_r=1&_t=ZS-9BjB3DBXIxk",
    image: "assets/images/dery_profile.jpg"
  };

  try {
    const savedProfile = localStorage.getItem("tunas_sales_profile");
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      if (parsed && parsed.name && parsed.waPhone !== "6282111441488" && parsed.waLink !== "6282111441488") {
        salesProfile = Object.assign(salesProfile, parsed);
      } else {
        localStorage.removeItem("tunas_sales_profile");
      }
    }
  } catch (e) { }

  if (consultantsGrid) {
    consultantsGrid.innerHTML = `
      <div class="consultant-card">
        <div class="consultant-photo-wrap">
          <img src="${salesProfile.image}" alt="${salesProfile.name} - ${salesProfile.role}" class="consultant-img" onerror="this.src='assets/images/dery_profile.jpg'">
          <div class="consultant-badge">VERIFIED OFFICIAL</div>
        </div>
        <h3 class="consultant-name">${salesProfile.name}</h3>
        <div class="consultant-role">${salesProfile.role}</div>
        <div class="consultant-specialty">
          <span>${salesProfile.specialty}</span>
        </div>
        <p class="consultant-quote">
          "${salesProfile.quote}"
        </p>

        <div class="consultant-contact-box">
          <div class="consultant-phone-pill">
            <span class="phone-label">Kontak Resmi Sales:</span>
            <a href="tel:${salesProfile.phone.replace(/[^0-9]/g, '')}" class="phone-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>${salesProfile.phone}</span>
            </a>
          </div>

          <div class="consultant-phone-pill" style="margin-top: 0.4rem;">
            <span class="phone-label">Email Resmi:</span>
            <a href="mailto:${salesProfile.email || 'derynursandi2@gmail.com'}" class="phone-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>${salesProfile.email || 'derynursandi2@gmail.com'}</span>
            </a>
          </div>

          <div class="consultant-social-pills" style="display: flex; gap: 0.65rem; justify-content: center; margin: 0.9rem 0 0.5rem;">
            <a href="${salesProfile.instagram}" target="_blank" class="social-link" title="Instagram Resmi @dery_toyotajabar" style="width: 38px; height: 38px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #FFF1F2; color: #E11D48; border: 1px solid #FECDD3; transition: all 0.2s ease;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="${salesProfile.tiktok}" target="_blank" class="social-link" title="TikTok Resmi @dery_toyotajabar" style="width: 38px; height: 38px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #F8FAFC; color: #0F172A; border: 1px solid #E2E8F0; transition: all 0.2s ease;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
            </a>
            <a href="${salesProfile.facebook}" target="_blank" class="social-link" title="Facebook Resmi Dery Toyota Jabar" style="width: 38px; height: 38px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; transition: all 0.2s ease;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
          </div>

          <div class="consultant-actions">
            <a href="https://wa.me/${salesProfile.waPhone}?text=${encodeURIComponent(`Halo Pak ${salesProfile.name}, saya ingin konsultasi harga resmi dan promo mobil Toyota di Tunas Toyota Kiara Condong.`)}" target="_blank" class="btn btn-whatsapp btn-block consultant-btn-wa">
              <svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.364 2.76 1.057 3.96L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
              </svg>
              <span>Chat WhatsApp ${salesProfile.name}</span>
            </a>
            <a href="tel:${salesProfile.phone.replace(/[^0-9]/g, '')}" class="btn btn-outline-call btn-block">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>Telepon: ${salesProfile.phone}</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================================
     6. DELIVERY PHOTO MARQUEE & LIGHTBOX CONTROLLER
     ========================================================================= */
  const marqueeContainer = document.getElementById("photoMarqueeContainer");
  const marqueeTrack = document.getElementById("photoMarqueeTrack");
  const prevBtn = document.getElementById("prevTestimo");
  const nextBtn = document.getElementById("nextTestimo");
  const lightboxModal = document.getElementById("photoLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const lightboxBackdrop = document.getElementById("photoLightboxBackdrop");

  const defaultTestimonials = [
    { id: "testi-1", img: "testimoni/delivery-01.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-2", img: "testimoni/delivery-02.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-3", img: "testimoni/delivery-03.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-4", img: "testimoni/delivery-04.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-5", img: "testimoni/delivery-05.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-6", img: "testimoni/delivery-06.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-7", img: "testimoni/delivery-07.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-8", img: "testimoni/delivery-08.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-9", img: "testimoni/delivery-09.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-10", img: "testimoni/delivery-10.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-11", img: "testimoni/delivery-11.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-12", img: "testimoni/delivery-12.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-13", img: "testimoni/delivery-13.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-14", img: "testimoni/delivery-14.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" },
    { id: "testi-15", img: "testimoni/delivery-15.jpg", title: "Serah Terima Mobil Baru", sub: "Tunas Toyota Bandung", badge: "Unit Terkirim" }
  ];

  function getTestimonials() {
    try {
      const saved = localStorage.getItem("tunas_custom_testimonials");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return defaultTestimonials;
  }

  if (marqueeContainer && marqueeTrack) {
    // Dynamically render testimonial cards from storage or default
    const list = getTestimonials();
    const displayList = list.length < 5 ? list.concat(list, list, list) : list.concat(list);

    marqueeTrack.innerHTML = displayList.map(item => `
      <div class="delivery-photo-card" data-full="${item.img}">
        <img src="${item.img}" alt="${item.title || 'Dokumentasi Serah Terima Unit Toyota'}" class="delivery-photo-img" loading="lazy" onerror="this.src='testimoni/delivery-01.jpg'" />
        <div class="delivery-zoom-badge" title="Klik untuk memperbesar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
        </div>
        <div class="delivery-photo-overlay">
          <span class="delivery-verified-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            ${item.badge || 'Unit Terkirim'}
          </span>
          <span class="delivery-meta-title">${item.title || 'Serah Terima Mobil Baru'}</span>
          <span class="delivery-meta-sub">${item.sub || 'Tunas Toyota Bandung'}</span>
        </div>
      </div>
    `).join('');

    let currentX = 0;
    let isPaused = false;
    let isDragging = false;
    let startX = 0;
    let dragDelta = 0;
    const speed = 0.65; // ~39px/sec at 60fps for smooth reading

    // Turn off CSS keyframe animation so JS transform provides seamless pause, resume, and navigation
    marqueeTrack.style.animation = "none";

    function getHalfWidth() {
      return (marqueeTrack.scrollWidth / 2) || 2400;
    }

    function animateMarquee() {
      if (!isPaused && !isDragging) {
        const halfWidth = getHalfWidth();
        currentX += speed;
        if (currentX >= halfWidth) {
          currentX -= halfWidth;
        }
        marqueeTrack.style.transform = `translateX(-${currentX}px)`;
      }
      requestAnimationFrame(animateMarquee);
    }
    requestAnimationFrame(animateMarquee);

    // Pause on mouse hover & focus
    marqueeContainer.addEventListener("mouseenter", () => { isPaused = true; });
    marqueeContainer.addEventListener("mouseleave", () => {
      if (!isDragging) isPaused = false;
    });

    // Arrow navigation
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const halfWidth = getHalfWidth();
        currentX = (currentX + 320) % halfWidth;
        marqueeTrack.style.transform = `translateX(-${currentX}px)`;
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const halfWidth = getHalfWidth();
        currentX = (currentX - 320 + halfWidth) % halfWidth;
        marqueeTrack.style.transform = `translateX(-${currentX}px)`;
      });
    }

    // Touch & Mouse Dragging
    function startDrag(clientX) {
      isDragging = true;
      isPaused = true;
      startX = clientX;
      dragDelta = 0;
      marqueeContainer.classList.add("is-dragging");
    }

    function moveDrag(clientX) {
      if (!isDragging) return;
      const diff = startX - clientX;
      dragDelta += Math.abs(diff);
      startX = clientX;
      const halfWidth = getHalfWidth();
      currentX = (currentX + diff + halfWidth) % halfWidth;
      marqueeTrack.style.transform = `translateX(-${currentX}px)`;
    }

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      marqueeContainer.classList.remove("is-dragging");
      setTimeout(() => { isPaused = false; }, 1200);
    }

    marqueeContainer.addEventListener("mousedown", (e) => {
      startDrag(e.clientX);
    });
    window.addEventListener("mousemove", (e) => {
      if (isDragging) {
        e.preventDefault();
        moveDrag(e.clientX);
      }
    });
    window.addEventListener("mouseup", endDrag);

    marqueeContainer.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        startDrag(e.touches[0].clientX);
      }
    }, { passive: true });

    marqueeContainer.addEventListener("touchmove", (e) => {
      if (isDragging && e.touches.length === 1) {
        moveDrag(e.touches[0].clientX);
      }
    }, { passive: true });

    marqueeContainer.addEventListener("touchend", endDrag);

    // Lightbox open on photo click
    const photoCards = marqueeTrack.querySelectorAll(".delivery-photo-card");
    photoCards.forEach(card => {
      card.addEventListener("click", (e) => {
        if (dragDelta > 10) return; // Ignore drag release
        const fullSrc = card.getAttribute("data-full");
        if (fullSrc && lightboxModal && lightboxImg) {
          lightboxImg.src = fullSrc;
          lightboxModal.classList.add("active");
          document.body.classList.add("modal-open");
        }
      });
    });

    function closeLightbox() {
      if (lightboxModal) {
        lightboxModal.classList.remove("active");
        document.body.classList.remove("modal-open");
      }
    }

    if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxModal && lightboxModal.classList.contains("active")) {
        closeLightbox();
      }
    });
  }

  /* =========================================================================
     7. DYNAMIC SECTION RENDERING: FAQ ACCORDION
     ========================================================================= */
  const faqAccordion = document.getElementById("faqAccordion");
  const faqData = [
    {
      q: "Apa saja syarat yang dibutuhkan untuk pengajuan kredit mobil di Tunas Toyota Kiara Condong?",
      a: "Syarat kredit perorangan sangat mudah dan fleksibel: Fotokopi KTP Suami & Istri, Fotokopi Kartu Keluarga, Fotokopi NPWP, Slip Gaji atau Surat Keterangan Usaha, dan Mutasi Rekening 3 bulan terakhir. Tim Sales Tunas Toyota Kiara Condong siap membantu kelengkapan berkas sampai ACC!"
    },
    {
      q: "Berapa lama proses persetujuan (ACC) leasing kredit mobil baru?",
      a: "Jika berkas administrasi lengkap, proses survei dan persetujuan leasing rekanan resmi kami (TAF, ACC, Mandiri, BCA Finance) hanya membutuhkan waktu 1 x 24 jam kerja."
    },
    {
      q: "Apakah bisa melakukan tukar tambah (Trade-In) mobil lama saya dengan mobil Toyota baru?",
      a: "Tentu sangat bisa! Kami menerima tukar tambah mobil bekas segala merk dan tahun dengan harga penaksiran transparan dan tertinggi di pasaran Bandung. Nilai mobil lama Anda bisa langsung dialokasikan untuk memotong uang muka (DP) unit baru."
    },
    {
      q: "Apakah melayani pemesanan mobil untuk luar Kota Bandung?",
      a: "Ya, kami melayani penjualan unit Toyota resmi untuk seluruh wilayah Jawa Barat (Kab. Bandung, Cimahi, Sumedang, Subang, Garut, Tasikmalaya, Cianjur, Purwakarta, dll) dengan pengiriman unit langsung sampai ke depan pintu rumah Anda."
    },
    {
      q: "Bagaimana cara melakukan booking Test Drive ke rumah atau kantor?",
      a: "Anda cukup mengisi formulir Test Drive di website ini atau langsung menghubungi Senior Sales Executive kami Pak Dery via WhatsApp. Jadwal dan unit test drive akan kami antarkan langsung ke alamat Anda tanpa biaya apapun (Gratis)."
    }
  ];

  if (faqAccordion) {
    faqAccordion.innerHTML = faqData.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'active' : ''}">
        <button type="button" class="faq-question">
          <span>${item.q}</span>
          <svg class="faq-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div class="faq-answer">
          <p>${item.a}</p>
        </div>
      </div>
    `).join('');

    const faqItems = faqAccordion.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
      const qBtn = item.querySelector(".faq-question");
      if (qBtn) {
        qBtn.addEventListener("click", () => {
          const isActive = item.classList.contains("active");
          faqItems.forEach(other => other.classList.remove("active"));
          if (!isActive) {
            item.classList.add("active");
          }
        });
      }
    });
  }

  /* =========================================================================
     8. GENERAL MODAL OVERLAY & POPUP HANDLERS
     ========================================================================= */
  const allModals = document.querySelectorAll(".modal-overlay");

  function closeAllModals() {
    allModals.forEach(m => m.classList.remove("active"));
    document.body.classList.remove("modal-open");
  }

  allModals.forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeAllModals();
      }
    });

    const closeBtn = modal.querySelector(".modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeAllModals);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      closeMobileMenu();
    }
  });

  // Open Test Drive modal trigger buttons
  document.querySelectorAll(".open-test-drive-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      const tdModal = document.getElementById("testDriveModal");
      if (tdModal) {
        tdModal.classList.add("active");
        document.body.classList.add("modal-open");
      }
    });
  });

  // Test Drive Form Submit Handler
  const tdForm = document.getElementById("testDriveForm");
  if (tdForm) {
    tdForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("tdName")?.value || "";
      const phone = document.getElementById("tdPhone")?.value || "";
      const car = document.getElementById("tdCarSelect")?.value || "";
      const address = document.getElementById("tdAddress")?.value || "";
      const date = document.getElementById("tdDate")?.value || "";

      const msg = `Halo Tunas Toyota Kiara Condong, saya ingin booking Test Drive:
Nama: ${name}
No HP: ${phone}
Mobil: ${car}
Lokasi: ${address}
Rencana Tanggal: ${date}`;

      const waNumber = window.TOYOTA_DATA?.showroom?.whatsappDefault || "6282211206439";
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");

      closeAllModals();
      tdForm.reset();
    });
  }

  /* =========================================================================
     9. VISITOR QUESTIONNAIRE MODAL & LEAD CAPTURE CONTROLLER
     ========================================================================= */
  const visitorModal = document.getElementById("visitorQuestionnaireModal");
  const questionnaireCloseBtn = document.getElementById("questionnaireCloseBtn");
  const questionnaireBackdrop = document.getElementById("questionnaireBackdrop");
  const vqForm = document.getElementById("visitorQuestionnaireForm");
  const vqSuccessState = document.getElementById("vqSuccessState");
  const vqContinueBrowseBtn = document.getElementById("vqContinueBrowseBtn");
  const vqSkipBtn = document.getElementById("vqSkipBtn");

  function openQuestionnaireModal() {
    if (visitorModal) {
      visitorModal.classList.add("active");
      document.body.classList.add("modal-open");
    }
  }

  function closeQuestionnaireModal() {
    if (visitorModal) {
      visitorModal.classList.remove("active");
      document.body.classList.remove("modal-open");
      try {
        sessionStorage.setItem("tunas_vq_dismissed", "true");
      } catch (e) { }
    }
  }

  if (questionnaireCloseBtn) questionnaireCloseBtn.addEventListener("click", closeQuestionnaireModal);
  if (questionnaireBackdrop) questionnaireBackdrop.addEventListener("click", closeQuestionnaireModal);
  if (visitorModal) {
    visitorModal.addEventListener("click", (e) => {
      if (e.target === visitorModal) {
        closeQuestionnaireModal();
      }
    });
  }
  if (vqContinueBrowseBtn) vqContinueBrowseBtn.addEventListener("click", closeQuestionnaireModal);
  if (vqSkipBtn) vqSkipBtn.addEventListener("click", closeQuestionnaireModal);

  // Trigger from any manual button (.open-questionnaire-modal)
  document.querySelectorAll(".open-questionnaire-modal").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openQuestionnaireModal();
    });
  });

  // Auto-open Questionnaire Popup after 2.5s if not yet dismissed in current session
  try {
    const hasSeenQuestionnaire = sessionStorage.getItem("tunas_vq_dismissed");
    if (!hasSeenQuestionnaire) {
      setTimeout(() => {
        const anyModalActive = document.querySelector(".modal-overlay.active");
        if (!anyModalActive && visitorModal) {
          openQuestionnaireModal();
        }
      }, 2500);
    }
  } catch (e) { }

  if (vqForm) {
    vqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("vqName")?.value || "";
      const phone = document.getElementById("vqPhone")?.value || "";
      const city = document.getElementById("vqCity")?.value || "";
      const car = document.getElementById("vqCarInterest")?.value || "";
      const plan = document.getElementById("vqPurchasePlan")?.value || "";
      const payment = document.getElementById("vqPaymentMethod")?.value || "";
      const budget = document.getElementById("vqBudget")?.value || "";

      // Save lead into localStorage for Admin Portal inspection
      try {
        const existingLeads = JSON.parse(localStorage.getItem("tunas_leads") || "[]");
        const newLead = {
          id: "LEAD-" + Date.now().toString(36).toUpperCase(),
          date: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
          name,
          phone,
          city,
          car,
          plan,
          payment,
          budget: budget || "-"
        };
        existingLeads.unshift(newLead);
        localStorage.setItem("tunas_leads", JSON.stringify(existingLeads));
        sessionStorage.setItem("tunas_vq_dismissed", "true");
      } catch (e) { }

      if (vqSuccessState) {
        vqForm.style.display = "none";
        vqSuccessState.style.display = "block";
        const directWa = document.getElementById("vqDirectWaBtn");
        if (directWa) {
          const waMessage = `Halo Pak Dery (Tunas Toyota Kiara Condong), saya telah mengisi Kuesioner Pengunjung di website:\n\n` +
            `👤 *Nama*: ${name}\n` +
            `📱 *WhatsApp*: ${phone}\n` +
            `📍 *Domisili*: ${city}\n` +
            `🚗 *Unit Diminati*: ${car}\n` +
            `⏳ *Rencana Beli*: ${plan}\n` +
            `💳 *Metode Pembayaran*: ${payment}\n` +
            (budget ? `📝 *Budget DP/Catatan*: ${budget}\n\n` : `\n`) +
            `Mohon dibantu simulasi angsuran resmi, ketersediaan unit, dan promo diskon OTR Bandung terbaiknya ya Pak Dery. Terima kasih!`;

          directWa.href = `https://wa.me/6282211206439?text=${encodeURIComponent(waMessage)}`;
        }
      }
    });
  }

  // Populate vehicle options in questionnaire and test drive modals
  const vqCarSelect = document.getElementById("vqCarInterest");
  const tdCarSelect = document.getElementById("tdCarSelect");
  if (window.TOYOTA_DATA && window.TOYOTA_DATA.vehicles) {
    const optionsHtml = window.TOYOTA_DATA.vehicles.map(v =>
      `<option value="${v.name}">${v.name} (${v.priceFormatted || v.priceOtrFormatted || ''})</option>`
    ).join("");

    if (vqCarSelect) vqCarSelect.innerHTML = optionsHtml;
    if (tdCarSelect) tdCarSelect.innerHTML = optionsHtml;
  }

  /* =========================================================================
     10. MOBILE BOTTOM NAVIGATION & SCROLL SPY CONTROLLER
     ========================================================================= */
  const mBottomTabs = document.querySelectorAll(".m-bottom-tab");
  const sectionsToTrack = [
    { id: "hero", target: "hero" },
    { id: "katalog", target: "katalog" },
    { id: "featured", target: "katalog" },
    { id: "studio", target: "katalog" },
    { id: "promo", target: "promo" },
    { id: "keunggulan", target: "promo" },
    { id: "simulasi", target: "simulasi" },
    { id: "sales", target: "sales" },
    { id: "testimoni", target: "sales" },
    { id: "faq", target: "sales" },
    { id: "lokasi", target: "sales" }
  ];

  function setActiveTab(targetName) {
    if (!targetName) return;
    mBottomTabs.forEach(tab => {
      if (tab.dataset.target === targetName) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });

    // Also update desktop nav links
    document.querySelectorAll(".nav-links .nav-link").forEach(link => {
      const href = link.getAttribute("href");
      if (href && (href === `#${targetName}` || (targetName === "hero" && href === "#hero"))) {
        link.classList.add("active");
      } else if (href && (
        (targetName === "katalog" && href === "#katalog") ||
        (targetName === "promo" && href === "#promo") ||
          (targetName === "simulasi" && href === "#simulasi") ||
        (targetName === "sales" && (href === "#sales" || href === "#kontak"))
      )) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  // Handle Tab Click
  mBottomTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      const targetId = tab.dataset.target;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        setActiveTab(targetId);
        window.history.replaceState(null, null, `#${targetId}`);
        const headerOffset = 70;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });

  // Handle hash change & initial load
  window.addEventListener("hashchange", () => {
    const currentHash = window.location.hash.replace("#", "");
    if (currentHash) {
      setActiveTab(currentHash);
    }
  });

  setTimeout(() => {
    const initHash = window.location.hash.replace("#", "");
    if (initHash) {
      setActiveTab(initHash);
      const targetEl = document.getElementById(initHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, 250);

  // Dynamic Scroll Spy with Viewport Center Detection
  let isScrollThrottled = false;
  window.addEventListener("scroll", () => {
    if (!isScrollThrottled) {
      window.requestAnimationFrame(() => {
        let activeTarget = "hero";

              // Top edge case
              if (window.scrollY < 100) {
                activeTarget = "hero";
              } else if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 80)) {
                // Bottom of page edge case (Lokasi / Footer)
                activeTarget = "sales";
              } else {
                // Viewport reading zone (around 38% from top of screen)
                const focalPoint = window.innerHeight * 0.38;
                let matched = false;

                for (let i = 0; i < sectionsToTrack.length; i++) {
                  const sec = document.getElementById(sectionsToTrack[i].id);
                  if (sec) {
                    const rect = sec.getBoundingClientRect();
                    if (rect.top <= focalPoint && rect.bottom >= focalPoint) {
                      activeTarget = sectionsToTrack[i].target;
                      matched = true;
                      break;
                    }
                  }
                }

                if (!matched) {
                  // Fallback: whichever section has top closest to focalPoint
                  let closestDist = Infinity;
                  for (let i = 0; i < sectionsToTrack.length; i++) {
                    const sec = document.getElementById(sectionsToTrack[i].id);
                    if (sec) {
                      const rect = sec.getBoundingClientRect();
                      if (rect.bottom > 0 && rect.top < window.innerHeight) {
                        const dist = Math.abs(rect.top - focalPoint);
                        if (dist < closestDist) {
                          closestDist = dist;
                          activeTarget = sectionsToTrack[i].target;
                        }
                      }
                    }
                  }
                }
              }

              setActiveTab(activeTarget);
              isScrollThrottled = false;
            });
      isScrollThrottled = true;
    }
  }, { passive: true });
});

