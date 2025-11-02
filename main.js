// let barang = [
//   { nama: "indomei", harga: 3000 },
//   { nama: "telur", harga: 4000 },
//   { nama: "Beras", harga: 10000 },
// ];

// function tampilkanBarang() {
//   let daftar = document.getElementById("daftarBarang");
//   daftar.innerHTML = "";
//   barang.forEach((item, index) => {
//     let li = document.createElement("li");
//     li.innerHTML = `${item.nama} - Rp ${item.harga}
//     <button onclick = "hapusBarang(${index})">Hapus</button>`;
//     daftar.appendChild(li);
//   });
// }

// function tambahBarang() {
//   let nama = document.getElementById("namaBarang").value;
//   let harga = document.getElementById("hargaBarang").value;

//   if (nama.trim() === "" || harga.trim() === "") {
//     alert("Nama dan harga harus di isi");
//     return;
//   }
//   barang.push({ nama, harga: Number(harga) });
//   tampilkanBarang();

//   document.getElementById("namaBarang").value;
//   document.getElementById("hargaBarang").value;
// }

// function hapusBarang(index) {
//   barang.splice(index, 1);
//   tampilkanBarang();
// }

// document.getElementById("tambahBtn").addEventListener("click", tambahBarang);
// tampilkanBarang();

// Bismilah yuu mulai
let barang = JSON.parse(localStorage.getItem("barang")) || [];
let editIndex = null;

// funsi menampilkan data ketable
function tampilkanBarang() {
  let tabel = document.getElementById("tabelBarang");
  tabel.innerHTML = "";

  barang.forEach((item, index) => {
    let row = `
    <tr>
    <td>${index + 1}</td>
    <td>${item.nama}</td>
    <td>${item.harga}</td>
    <td>
        <button onclick="editBarang(${index})">Edit</button>
        <button onclick="hapusBarang(${index})">Hapus</button>
    </td>
    </tr>`;
    tabel.innerHTML += row;
  });
  simpanData();
}

// Fungsi tambah /update barang
function tambahBarang() {
  let nama = document.getElementById("namaBarang").value.trim();
  let harga = document.getElementById("hargaBarang").value.trim();

  if (nama === "" || harga === "") {
    alert("Nama dan harga tidak boleh kosong!");
    return;
  }
  if (editIndex !== null) {
    // mode edit
    barang[editIndex] = { nama, harga: Number(harga) };
    editIndex = null;
    document.getElementById("tambahBtn").textContent = "Tambah / Update";
  } else {
    // mode tambah baru
    barang.push({ nama, harga: Number(harga) });
  }
  document.getElementById("namaBarang").value = "";
  document.getElementById("hargaBarang").value = "";

  tampilkanBarang();
}
// Fungsi hapus barang
function hapusBarang(index) {
  if (confirm("Yakin mau hapus barang ini")) {
    barang.splice(index, 1);
    tampilkanBarang();
  }
}

// fungsi edit barang
function editBarang(index) {
  let item = barang[index];
  document.getElementById("namaBarang").value = item.nama;
  document.getElementById("hargaBarang").value = item.harga;
  document.getElementById("tambahBtn").textContent = "Simpan Perubahan";
  editIndex = index;
}
// fungsi simpan ke localstorage
function simpanData() {
  localStorage.setItem("barang", JSON.stringify(barang));
}
document.getElementById("tambahBtn").addEventListener("click", tambahBarang);
tampilkanBarang();
