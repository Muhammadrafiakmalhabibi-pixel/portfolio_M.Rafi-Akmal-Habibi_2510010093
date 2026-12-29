// Data awal (fiktif), kembali seperti semula saat halaman dimuat ulang
const data = [
  ["PS-001", "Aluh", "Gigi Haruan", 2, "Menunggu"],
  ["PS-002", "Utuh", "Bayam Raja", 1, "Diproses"],
  ["PS-003", "Diang", "Hiris Pudak", 4, "Dikirim"],
  ["PS-004", "Amang", "Naga Balimbur", 1, "Selesai"],
  ["PS-005", "Galuh", "Kulat Karikit", 3, "Menunggu"],
  ["PS-006", "Anang", "Gigi Haruan", 5, "Diproses"],
  ["PS-007", "Acil", "Kangkung Kaombakan", 2, "Selesai"],
  ["PS-008", "Julak", "Bayam Raja", 6, "Dikirim"],
];
const warna = { Menunggu: "warning", Diproses: "info", Dikirim: "primary", Selesai: "success" };
const $ = (s) => document.querySelector(s);
// Membuat elemen dengan teks yang aman (textContent)
function buat(tag, teks = "", kelas = "") {
  const el = document.createElement(tag);
  el.textContent = teks;
  el.className = kelas;
  return el;
}
const menunggu = () => data.filter((d) => d[4] === "Menunggu");
function ringkas() {
  $("#notif").textContent = menunggu().length;
  if (!$("#statistik")) return;
  [
    ["Total pesanan", data.length],
    ["Menunggu", menunggu().length],
    ["Lembar dipesan", data.reduce((n, d) => n + d[3], 0)],
  ].forEach(([judul, nilai]) => {
    const kolom = buat("div", "", "col");
    const kartu = buat("div", "", "card h-100 card-body");
    kartu.append(buat("h2", judul, "h6"), buat("p", nilai, "display-6 mb-0"));
    kolom.append(kartu);
    $("#statistik").append(kolom);
  });
  menunggu().forEach((d) =>
    $("#antre").append(buat("li", `${d[0]}: ${d[1]}, ${d[2]}`, "list-group-item")),
  );
}
function tampil() {
  const q = $("#cari").value.toLowerCase();
  const s = $("#status").value;
  const hasil = data.filter((d) => d.join(" ").toLowerCase().includes(q) && (!s || d[4] === s));
  $("#isi").replaceChildren(
    ...hasil.map((d) => {
      const tr = document.createElement("tr");
      d.slice(0, 4).forEach((v) => tr.append(buat("td", v)));
      const st = buat("td");
      st.append(buat("span", d[4], `badge text-bg-${warna[d[4]]}`));
      const aksi = buat("td");
      const tombol = buat("button", "Hapus", "btn btn-sm btn-outline-danger");
      tombol.type = "button";
      Object.assign(tombol.dataset, { bsToggle: "modal", bsTarget: "#hapus", kode: d[0] });
      aksi.append(tombol);
      tr.append(st, aksi);
      return tr;
    }),
  );
  $("#jumlah").textContent = `${hasil.length} pesanan ditemukan`;
  $("#notif").textContent = menunggu().length;
}
function toast(teks) {
  $("#pesanToast").textContent = teks;
  bootstrap.Toast.getOrCreateInstance($("#toast")).show();
}
ringkas();
if ($("#isi")) {
  let dipilih;
  $("#cari").addEventListener("input", tampil);
  $("#status").addEventListener("change", tampil);
  $("#formTambah").addEventListener("submit", (e) => {
    e.preventDefault();
    const [kode, nama, produk, qty] = ["#kode", "#pelanggan", "#produk", "#qty"].map((i) =>
      $(i).value.trim(),
    );
    let galat = "";
    if (!kode || !nama || !produk || !(Number.isInteger(+qty) && +qty > 0))
      galat = "Lengkapi semua isian, jumlah minimal 1.";
    else if (data.some((d) => d[0].toLowerCase() === kode.toLowerCase()))
      galat = "Kode sudah dipakai. Gunakan kode lain.";
    $("#galat").textContent = galat;
    $("#galat").classList.toggle("d-none", !galat);
    if (galat) return;
    data.push([kode, nama, produk, +qty, "Menunggu"]);
    e.target.reset();
    tampil();
    bootstrap.Modal.getInstance($("#tambah")).hide();
    toast(`Pesanan ${kode} ditambahkan.`);
  });
  $("#hapus").addEventListener("show.bs.modal", (e) => {
    dipilih = e.relatedTarget.dataset.kode;
    $("#tanya").textContent = `Hapus pesanan ${dipilih}?`;
  });
  $("#ya").addEventListener("click", () => {
    data.splice(
      data.findIndex((d) => d[0] === dipilih),
      1,
    );
    tampil();
    toast(`Pesanan ${dipilih} dihapus.`);
  });
  tampil();
}
