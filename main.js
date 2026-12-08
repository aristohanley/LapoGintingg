var NOMOR_WA = "62895338226022";
var PRODUK = [
  {id:1, nama:"Bandrek Gula Aren Karo", kat:"Minuman", harga:18000, em:"🧋", foto:"images/bandrek-gula-aren-karo.webp", ket:"Espresso, susu segar, gula aren"},
  {id:2, nama:"Kopi Karo", kat:"Minuman", harga:12000, em:"☕", foto:"images/kopi-karo.jpg", ket:"Robusta pilihan, seduh tradisional"},
  {id:3, nama:"Teh Susu Telur", kat:"Minuman", harga:15000, em:"🍵", foto:"images/teh-susu-telur.webp", ket:"Teh hangat dengan rempah"},
  {id:4, nama:"Cimpa Unung Unung", kat:"Jajanan", harga:10000, em:"🍌", foto:"images/cimpa-unung-unung.jpeg", ket:"Renyah, madu dan keju"},
  {id:5, nama:"Cimpa Tuang", kat:"Jajanan", harga:14000, em:"🍞", foto:"images/cimpa-tuang.jpeg", ket:"Cokelat leleh dan kacang"},
  {id:6, nama:"Gulamei", kat:"Jajanan", harga:8000, em:"🟢", foto:"images/gulamei.jpg", ket:"Isi gula merah, taburan kelapa"},
  {id:7, nama:"Babi Panggang Karo", kat:"Oleh-oleh", harga:55000, em:"🫘", foto:"images/bpk.jpg", ket:"Arabika Gayo, sangrai medium"},
  {id:8, nama:"Arsik Ikan Mas", kat:"Oleh-oleh", harga:120000, em:"🎁", foto:"images/Resep-Arsik-ikan-mas.webp", ket:"Kopi, kue kering, dan cangkir"}
];
var kategori = ["Semua","Minuman","Jajanan","Oleh-oleh"];
var aktif = "Semua";
var keranjang = {}; // id -> jumlah

function rp(n){ return "Rp " + n.toLocaleString("id-ID"); }

function renderTabs(){
  var el = document.getElementById("tabs"); el.innerHTML = "";
  kategori.forEach(function(k){
    var b = document.createElement("button");
    b.className = "tab" + (k === aktif ? " on" : "");
    b.textContent = k;
    b.onclick = function(){ aktif = k; renderTabs(); renderGrid(); };
    el.appendChild(b);
  });
}

function renderGrid(){
  var el = document.getElementById("grid"); el.innerHTML = "";
  PRODUK.filter(function(p){ return aktif === "Semua" || p.kat === aktif; }).forEach(function(p){
    var d = document.createElement("div"); d.className = "item";
    var gambar = p.foto
      ? '<img class="foto" src="' + p.foto + '" alt="' + p.nama + '" loading="lazy">'
      : '<span class="em">' + p.em + '</span>';
    d.innerHTML = gambar + '<b>' + p.nama + '</b><small>' + p.ket + '</small>' +
      '<div class="row"><span class="price">' + rp(p.harga) + '</span><button class="add">+ Tambah</button></div>';
    d.querySelector(".add").onclick = function(){ ubah(p.id, 1); };
    el.appendChild(d);
  });
}


function ubah(id, d){
  keranjang[id] = (keranjang[id] || 0) + d;
  if (keranjang[id] <= 0) delete keranjang[id];
  renderCart();
}

function renderCart(){
  var el = document.getElementById("lines"); el.innerHTML = "";
  var total = 0, ids = Object.keys(keranjang);
  if (!ids.length) el.innerHTML = '<p class="empty">Belum ada pesanan. Pilih menu di atas.</p>';
  ids.forEach(function(id){
    var p = PRODUK.filter(function(x){ return x.id == id; })[0];
    var j = keranjang[id]; total += p.harga * j;
    var r = document.createElement("div"); r.className = "line";
    r.innerHTML = '<span>' + p.em + ' ' + p.nama + '<br><small class="empty">' + rp(p.harga) + '</small></span>' +
      '<span class="qty"><button>−</button><span>' + j + '</span><button>+</button></span>';
    var bt = r.querySelectorAll("button");
    bt[0].onclick = function(){ ubah(p.id, -1); };
    bt[1].onclick = function(){ ubah(p.id, 1); };
    el.appendChild(r);
  });
  document.getElementById("total").textContent = rp(total);
  document.getElementById("kirim").disabled = !ids.length;
}

document.getElementById("kirim").onclick = function(){
  var nama = document.getElementById("nama").value.trim() || "Pelanggan";
  var cat = document.getElementById("catatan").value.trim();
  var teks = "Halo, saya " + nama + " ingin memesan:\n", total = 0;
  Object.keys(keranjang).forEach(function(id){
    var p = PRODUK.filter(function(x){ return x.id == id; })[0];
    var j = keranjang[id]; total += p.harga * j;
    teks += "- " + p.nama + " x" + j + " = " + rp(p.harga * j) + "\n";
  });
  teks += "\nTotal: " + rp(total);
  if (cat) teks += "\nCatatan: " + cat;
  window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
};

renderTabs(); renderGrid(); renderCart();