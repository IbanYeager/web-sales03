/**
 * Tunas Toyota Kiara Condong - Financial Credit Simulation Engine
 */

document.addEventListener("DOMContentLoaded", () => {
  const carSelect = document.getElementById("calcCarSelect");
  const priceInput = document.getElementById("calcPrice");
  const dpPercentRange = document.getElementById("calcDpRange");
  const dpPercentDisplay = document.getElementById("calcDpPercentVal");
  const dpAmountDisplay = document.getElementById("calcDpAmountDisplay");
  const tenorButtons = document.querySelectorAll(".tenor-btn");
  const monthlyDisplay = document.getElementById("calcMonthlyInstallment");
  const totalLoanDisplay = document.getElementById("calcTotalLoan");
  const firstPaymentDisplay = document.getElementById("calcFirstPayment");
  const btnShareWa = document.getElementById("calcShareWaBtn");

  if (!carSelect) return;

  // Populate car selector from TOYOTA_DATA
  if (window.TOYOTA_DATA && window.TOYOTA_DATA.vehicles) {
    carSelect.innerHTML = "";
    window.TOYOTA_DATA.vehicles.forEach(car => {
      const option = document.createElement("option");
      option.value = car.id;
      option.textContent = `${car.name} (${car.priceOtrFormatted})`;
      option.dataset.price = car.priceOtr;
      option.dataset.name = car.name;
      carSelect.appendChild(option);
    });
  }

  let state = {
    selectedCarId: carSelect.value,
    selectedCarName: carSelect.options[0]?.dataset.name || "Toyota",
    carPrice: parseInt(carSelect.options[0]?.dataset.price || "439900000", 10),
    dpPercent: 20,
    tenorMonths: 36, // 3 Years
    interestRatePerYear: 0.045 // 4.5% flat avg
  };

  // Rates mapped by tenor
  const interestRates = {
    12: 0.032, // 1 Year (3.2%)
    24: 0.038, // 2 Years (3.8%)
    36: 0.045, // 3 Years (4.5%)
    48: 0.052, // 4 Years (5.2%)
    60: 0.060, // 5 Years (6.0%)
    72: 0.072  // 6 Years (7.2%)
  };

  function formatIDR(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(Math.round(amount));
  }

  function calculate() {
    const carPrice = state.carPrice;
    const dpPercent = state.dpPercent;
    const tenor = state.tenorMonths;
    const annualRate = interestRates[tenor] || 0.045;

    // DP amount
    const dpAmount = carPrice * (dpPercent / 100);
    // Principal Loan (Pokok Hutang)
    const principalLoan = carPrice - dpAmount;

    // Total Interest (Bunga Flat)
    const years = tenor / 12;
    const totalInterest = principalLoan * annualRate * years;

    // Total Loan (Pokok + Bunga)
    const totalPayable = principalLoan + totalInterest;

    // Monthly Installment
    const monthlyInstallment = totalPayable / tenor;

    // Total First Payment (TDP = DP + Asuransi/Admin estimasi ~ 3-4% OTR)
    const adminInsuranceEst = carPrice * 0.035;
    const totalFirstPayment = dpAmount + adminInsuranceEst;

    // Update UI
    if (priceInput) {
      priceInput.value = formatIDR(carPrice);
    }
    if (dpPercentDisplay) {
      dpPercentDisplay.textContent = `${dpPercent}%`;
    }
    if (dpAmountDisplay) {
      dpAmountDisplay.textContent = formatIDR(dpAmount);
    }
    if (monthlyDisplay) {
      monthlyDisplay.textContent = formatIDR(monthlyInstallment);
      // add pop animation
      monthlyDisplay.classList.remove("calc-pop");
      void monthlyDisplay.offsetWidth; // trigger reflow
      monthlyDisplay.classList.add("calc-pop");
    }
    if (totalLoanDisplay) {
      totalLoanDisplay.textContent = formatIDR(principalLoan);
    }
    if (firstPaymentDisplay) {
      firstPaymentDisplay.textContent = formatIDR(totalFirstPayment);
    }

    // Update WhatsApp link for Sales
    if (btnShareWa) {
      let waNumber = "6282211206439";
      let salesName = "Pak Dery Nursandi";
      try {
        const saved = localStorage.getItem("tunas_sales_profile");
        if (saved) {
          const p = JSON.parse(saved);
          if (p.waLink && p.waLink !== "6282111441488") waNumber = p.waLink;
          if (p.name) salesName = "Pak " + p.name;
        }
      } catch (e) {}

      const message = `Halo ${salesName} (Tunas Toyota Kiara Condong), saya ingin mengajukan simulasi kredit yang telah saya hitung di website dengan rincian berikut:

🚗 *Unit*: ${state.selectedCarName}
💰 *Harga OTR Bandung*: ${formatIDR(carPrice)}
💵 *Uang Muka (DP ${dpPercent}%)*: ${formatIDR(dpAmount)}
⏳ *Tenor*: ${tenor} Bulan (${years} Tahun)
💳 *Estimasi Cicilan*: ${formatIDR(monthlyInstallment)} / bulan
📝 *Estimasi Total Pembayaran Pertama (TDP)*: ${formatIDR(totalFirstPayment)}

Mohon informasi promo diskon terbaik, cashback, dan persyaratan pengajuan kreditnya ya ${salesName}. Terima kasih!`;

      btnShareWa.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    }

    // Share to Friend / Family via WA
    const btnShareFriend = document.getElementById("calcShareFriendBtn");
    if (btnShareFriend) {
      btnShareFriend.onclick = () => {
        const text = `💳 *ESTIMASI SIMULASI KREDIT TOYOTA*
🚗 *Mobil*: ${state.selectedCarName}
💰 *Harga OTR Bandung*: ${formatIDR(carPrice)}
💵 *Uang Muka (DP ${dpPercent}%)*: ${formatIDR(dpAmount)}
⏳ *Tenor*: ${tenor} Bulan (${years} Tahun)
🏷️ *Estimasi Cicilan*: ${formatIDR(monthlyInstallment)} / bulan
📝 *Total Estimasi Pembayaran Pertama (TDP)*: ${formatIDR(totalFirstPayment)}

🏢 *Dealer*: Tunas Toyota Kiara Condong (Bandung)
📞 *Sales Executive*: Pak Dery Nursandi (+62 822-1120-6439)`;
        const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
        window.open(shareUrl, "_blank");
      };
    }
  }

  // Event Listeners
  carSelect.addEventListener("change", (e) => {
    const selectedOption = carSelect.options[carSelect.selectedIndex];
    state.selectedCarId = e.target.value;
    state.selectedCarName = selectedOption.dataset.name;
    state.carPrice = parseInt(selectedOption.dataset.price, 10);
    calculate();
  });

  if (dpPercentRange) {
    dpPercentRange.addEventListener("input", (e) => {
      state.dpPercent = parseInt(e.target.value, 10);
      calculate();
    });
  }

  tenorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tenorButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.tenorMonths = parseInt(btn.dataset.tenor, 10);
      calculate();
    });
  });

  // Initial calculation
  calculate();
});
