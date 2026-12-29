// Menu ponsel
const menu = document.querySelector("#menu");
menu.addEventListener("click", () => {
  const buka = document.querySelector("#nav").classList.toggle("buka");
  menu.setAttribute("aria-expanded", buka);
});
// Filter katalog
document.querySelectorAll("[data-filter]").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const pilih = tombol.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((t) => t.setAttribute("aria-pressed", t === tombol));
    document
      .querySelectorAll(".kain")
      .forEach((k) => (k.hidden = pilih !== "semua" && k.dataset.jenis !== pilih));
  });
});
// Validasi formulir

// Validasi formulir
const form = document.querySelector("#form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Periksa hanya kolom input dan textarea
    const kolom = [...form.querySelectorAll("input, textarea")];

    const salah = kolom.find(
      (el) => !el.checkValidity() || !el.value.trim()
    );

    const hasil = document.querySelector("#hasil");

    if (salah) {
      hasil.textContent =
        `Periksa isian "${salah.labels?.[0]?.textContent || salah.id}".`;
      salah.focus();
    } else {
      window.location.href = "konfirmasi.html";
    }
  });
}

