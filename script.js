/* ============================================================
   FlowerChic — script.js
   ============================================================ */

/* ---- 1. Render the signature 5-petal flower icon ----
   Matches the logo mark. Used everywhere via:
   <span class="flower" data-flower="pink"></span>            */
function flowerSVG(variant){
  const palette = {
    pink:  { petal: "#E31C79", center: "#FFFFFF" },
    white: { petal: "#FFFFFF", center: "#E31C79" },
    soft:  { petal: "#F4569D", center: "#FCE4EF" },
    brown: { petal: "#5C3826", center: "#FCE4EF" }
  };
  const c = palette[variant] || palette.pink;
  let petals = "";
  for(let i=0;i<5;i++){
    const angle = i * 72;
    petals += `<ellipse cx="50" cy="27" rx="14" ry="20" fill="${c.petal}" transform="rotate(${angle} 50 50)"/>`;
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${petals}
    <circle cx="50" cy="50" r="12" fill="${c.center}"/>
  </svg>`;
}

document.querySelectorAll("[data-flower]").forEach(el=>{
  el.innerHTML = flowerSVG(el.getAttribute("data-flower"));
});

/* ---- 1b. Render bouquet illustrations for product catalog ----
   <div class="bouquet" data-bouquet="bloom-pink"></div>          */
function flowerGroup(cx, cy, scale, petalColor, centerColor){
  let petals = "";
  for(let i=0;i<5;i++){
    const angle = i * 72;
    petals += `<ellipse cx="${cx}" cy="${cy-9*scale}" rx="${5*scale}" ry="${8*scale}" fill="${petalColor}" transform="rotate(${angle} ${cx} ${cy})"/>`;
  }
  return petals + `<circle cx="${cx}" cy="${cy}" r="${3.4*scale}" fill="${centerColor}"/>`;
}
function leafShape(x1,y1,x2,y2,color){
  const mx=(x1+x2)/2, my=(y1+y2)/2;
  return `<path d="M${x1},${y1} Q${mx},${my-14} ${x2},${y2} Q${mx},${my+5} ${x1},${y1} Z" fill="${color}"/>`;
}
function bouquetSVG(cfg){
  const stems = cfg.flowers.map(f=>`<line x1="100" y1="152" x2="${f.x}" y2="${f.y+7}" stroke="${cfg.stemColor}" stroke-width="2"/>`).join("");
  const flowers = cfg.flowers.map(f=>flowerGroup(f.x,f.y,f.scale,f.color,f.center)).join("");
  const leaves = (cfg.leaves||[]).map(l=>leafShape(...l)).join("");
  const wrap = `<path d="M58,150 L142,150 L124,198 Q100,208 76,198 Z" fill="${cfg.wrap}"/>`;
  const ribbon = `<rect x="87" y="149" width="26" height="15" rx="4" fill="${cfg.ribbon}"/>
    <path d="M87,156 Q78,148 83,139 Q92,144 92,156 Z" fill="${cfg.ribbon}"/>
    <path d="M113,156 Q122,148 117,139 Q108,144 108,156 Z" fill="${cfg.ribbon}"/>`;
  return `<svg viewBox="0 0 200 214" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${leaves}${stems}${wrap}${flowers}${ribbon}</svg>`;
}

const fanPositions = [
  { x:100, y:66,  scale:1.3  },
  { x:74,  y:82,  scale:1.05 },
  { x:126, y:82,  scale:1.05 },
  { x:58,  y:104, scale:0.9  },
  { x:142, y:104, scale:0.9  },
  { x:86,  y:98,  scale:0.85 },
  { x:114, y:98,  scale:0.85 }
];

const bouquetVariants = {
  "bloom-pink": {
    wrap:"#FBD6E6", ribbon:"#5C3826", stemColor:"#8B6152",
    flowers: fanPositions.map((p,i)=>({ ...p, color: i%3===0 ? "#F4569D" : "#E31C79", center:"#FFFFFF" })),
    leaves:[[100,150,60,110,"#9CBE8B"],[100,150,140,110,"#9CBE8B"]]
  },
  "sunny-chic": {
    wrap:"#FFF3D6", ribbon:"#C17A52", stemColor:"#8B6152",
    flowers: fanPositions.map(p=>({ ...p, color:"#F4A93E", center:"#5C3826" })),
    leaves:[[100,150,55,115,"#8FAE6B"],[100,150,145,115,"#8FAE6B"]]
  },
  "rustic-brown": {
    wrap:"#D8B48C", ribbon:"#5C3826", stemColor:"#A97C50",
    flowers: fanPositions.map((p,i)=>({ ...p, color: i%2===0 ? "#C17A52" : "#E0A377", center:"#5C3826" })),
    leaves:[[100,150,58,112,"#B7B48C"],[100,150,142,112,"#B7B48C"]]
  },
  "sweet-confession": {
    wrap:"#FADCE6", ribbon:"#B8860B", stemColor:"#8B6152",
    flowers: fanPositions.map((p,i)=>({ ...p, color: i%2===0 ? "#E31C79" : "#C9166B", center:"#FFF6FA" })),
    leaves:[[100,150,60,110,"#8FAE6B"],[100,150,140,110,"#8FAE6B"]]
  },
  "white-serenity": {
    wrap:"#DCE8DA", ribbon:"#8FAE6B", stemColor:"#7C9A6E",
    flowers: fanPositions.map(p=>({ ...p, color:"#FFFFFF", center:"#F4E9D8" })),
    leaves:[[100,150,55,105,"#7C9A6E"],[100,150,145,105,"#7C9A6E"],[100,150,100,88,"#7C9A6E"]]
  },
  "golden-achievement": {
    wrap:"#FBEBC2", ribbon:"#8B6152", stemColor:"#8B6152",
    flowers: fanPositions.map(p=>({ ...p, color:"#F6C445", center:"#8B5E20" })),
    leaves:[[100,150,58,112,"#9CBE8B"],[100,150,142,112,"#9CBE8B"]]
  },
  "pastel-mix": {
    wrap:"#FFF7FA", ribbon:"#F4569D", stemColor:"#8B6152",
    flowers: fanPositions.map((p,i)=>({ ...p, color:["#F4569D","#C9A7E0","#F7B5A0","#FCE4EF","#F4A93E","#F4569D","#C9A7E0"][i], center:"#FFFFFF" })),
    leaves:[[100,150,60,112,"#9CBE8B"],[100,150,140,112,"#9CBE8B"]]
  },
  "blush-romance": {
    wrap:"#FADCE6", ribbon:"#5C3826", stemColor:"#8B6152",
    flowers: fanPositions.map(p=>({ ...p, color:"#F4A6C2", center:"#FFFFFF" })),
    leaves:[[100,150,60,110,"#9CBE8B"],[100,150,140,110,"#9CBE8B"]]
  }
};

document.querySelectorAll("[data-bouquet]").forEach(el=>{
  const cfg = bouquetVariants[el.getAttribute("data-bouquet")];
  if(cfg) el.innerHTML = bouquetSVG(cfg);
});

/* ---- 2. Mobile nav toggle ---- */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if(navToggle && navLinks){
  navToggle.addEventListener("click", ()=>{
    navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", navLinks.classList.contains("open"));
  });
  navLinks.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click", ()=> navLinks.classList.remove("open"));
  });
}

/* ---- 3. Scroll reveal ---- */
const revealEls = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window && revealEls.length){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el=> io.observe(el));
} else {
  revealEls.forEach(el=> el.classList.add("in"));
}

/* ---- 4. Filter produk (only present on produk.html) ---- */
const filterBtns = document.querySelectorAll(".filter-btn");
const produkCards = document.querySelectorAll(".produk-card");
if(filterBtns.length && produkCards.length){
  filterBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      filterBtns.forEach(b=> b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.filter;
      produkCards.forEach(card=>{
        const match = target === "semua" || card.dataset.kategori === target;
        card.style.display = match ? "flex" : "none";
      });
    });
  });
}

/* ---- 5. Keranjang mini (simulasi jumlah item, tanpa backend) ---- */
const cartCountEls = document.querySelectorAll("[data-cart-count]");
let cartCount = 0;
document.querySelectorAll(".produk-add").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    cartCount++;
    cartCountEls.forEach(el=> el.textContent = cartCount);
    btn.animate(
      [{ transform:"scale(1)" }, { transform:"scale(1.25)" }, { transform:"scale(1)" }],
      { duration: 320, easing: "ease-out" }
    );
  });
});

/* ---- 6. Form kontak & newsletter — validasi sederhana front-end ---- */
function handleFormSubmit(formEl, msgEl){
  if(!formEl) return;
  formEl.addEventListener("submit", (e)=>{
    e.preventDefault();
    const required = formEl.querySelectorAll("[required]");
    let valid = true;
    required.forEach(field=>{
      if(!field.value.trim()){ valid = false; field.style.borderColor = "#E31C79"; }
      else{ field.style.borderColor = "rgba(92,56,38,0.15)"; }
    });
    if(!valid){
      if(msgEl){
        msgEl.textContent = "Mohon lengkapi semua kolom yang wajib diisi ya.";
        msgEl.className = "form-msg show";
      }
      return;
    }
    if(msgEl){
      msgEl.textContent = "Terima kasih! Pesan kamu sudah kami terima. Kami akan segera menghubungi kamu 🌸";
      msgEl.className = "form-msg show ok";
    }
    formEl.reset();
  });
}
handleFormSubmit(document.querySelector("#kontak-form"), document.querySelector("#kontak-msg"));
handleFormSubmit(document.querySelector("#newsletter-form"), document.querySelector("#newsletter-msg"));
handleFormSubmit(document.querySelector("#pesanan-form"), document.querySelector("#pesanan-msg"));

/* ---- 6b. Halaman Pesan — prefill produk dari URL + kalkulasi total ---- */
const produkSelect = document.querySelector("#produk");
if(produkSelect){
  const qtyInput = document.querySelector("#qty");
  const qtyMin = document.querySelector("#qty-min");
  const qtyPlus = document.querySelector("#qty-plus");
  const ringkasanNama = document.querySelector("#ringkasan-nama");
  const ringkasanHarga = document.querySelector("#ringkasan-harga");
  const totalHarga = document.querySelector("#total-harga");

  function formatRupiah(n){
    return "Rp" + n.toLocaleString("id-ID");
  }

  function updateSummary(){
    const opt = produkSelect.options[produkSelect.selectedIndex];
    const harga = opt ? Number(opt.dataset.harga || 0) : 0;
    const qty = Number(qtyInput.value || 1);
    if(opt && opt.value){
      ringkasanNama.textContent = opt.value;
      ringkasanHarga.textContent = harga > 0 ? formatRupiah(harga) + " / buket" : "Harga menyesuaikan permintaan";
    }
    totalHarga.textContent = formatRupiah(harga * qty);
  }

  // Prefill dari query string ?produk=NamaProduk (dikirim dari tombol "Pesan" di katalog)
  const params = new URLSearchParams(window.location.search);
  const produkDariURL = params.get("produk");
  if(produkDariURL){
    [...produkSelect.options].forEach(opt=>{
      if(opt.value.toLowerCase() === produkDariURL.toLowerCase()){
        produkSelect.value = opt.value;
      }
    });
  }

  qtyMin.addEventListener("click", ()=>{
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
    updateSummary();
  });
  qtyPlus.addEventListener("click", ()=>{
    qtyInput.value = Math.min(20, Number(qtyInput.value) + 1);
    updateSummary();
  });
  produkSelect.addEventListener("change", updateSummary);
  updateSummary();
}

/* ---- 7. Form Pesan (pesan.html) — hitung total & kirim ke WhatsApp ---- */
const pesanForm = document.querySelector("#pesan-form");
if(pesanForm){
  const produkSelect = document.querySelector("#produk-pilihan");
  const jumlahInput = document.querySelector("#jumlah");
  const pengirimanRadios = document.querySelectorAll('input[name="pengiriman"]');
  const alamatField = document.querySelector("#alamat-field");
  const alamatInput = document.querySelector("#alamat");
  const sumSubtotal = document.querySelector("#sum-subtotal");
  const sumOngkir = document.querySelector("#sum-ongkir");
  const sumTotal = document.querySelector("#sum-total");
  const pesanMsg = document.querySelector("#pesan-msg");
  const NOMOR_ADMIN_WA = "6281234567890"; // ganti dengan nomor WhatsApp admin toko

  const formatRupiah = (angka)=> "Rp" + angka.toLocaleString("id-ID");

  function hitungTotal(){
    const opt = produkSelect.options[produkSelect.selectedIndex];
    const harga = Number(opt?.dataset.harga || 0);
    const jumlah = Math.max(1, Number(jumlahInput.value || 1));
    const pengirimanTerpilih = document.querySelector('input[name="pengiriman"]:checked');
    const ongkir = Number(pengirimanTerpilih?.dataset.ongkir || 0);

    const subtotal = harga * jumlah;
    const total = subtotal + ongkir;

    sumSubtotal.textContent = formatRupiah(subtotal);
    sumOngkir.textContent = formatRupiah(ongkir);
    sumTotal.textContent = formatRupiah(total);

    // Tampilkan/sembunyikan kolom alamat sesuai metode pengiriman
    const isDiantar = pengirimanTerpilih?.value === "diantar";
    alamatField.style.display = isDiantar ? "block" : "none";
    alamatInput.required = isDiantar;

    return { produk: opt?.value || "", harga, jumlah, subtotal, ongkir, total, pengiriman: pengirimanTerpilih?.value };
  }

  produkSelect.addEventListener("change", hitungTotal);
  jumlahInput.addEventListener("input", hitungTotal);
  pengirimanRadios.forEach(r=> r.addEventListener("change", hitungTotal));

  // Prefill produk dari query string, misal pesan.html?produk=Sweet%20Confession
  const params = new URLSearchParams(window.location.search);
  const produkDariUrl = params.get("produk");
  if(produkDariUrl){
    [...produkSelect.options].forEach(opt=>{
      if(opt.value === produkDariUrl) produkSelect.value = produkDariUrl;
    });
  }
  hitungTotal();

  pesanForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    const required = pesanForm.querySelectorAll("[required]");
    let valid = true;
    required.forEach(field=>{
      if(field.offsetParent !== null && !field.value.trim()){
        valid = false; field.style.borderColor = "#E31C79";
      } else {
        field.style.borderColor = "rgba(92,56,38,0.15)";
      }
    });
    if(!valid){
      pesanMsg.textContent = "Mohon lengkapi semua kolom yang wajib diisi ya.";
      pesanMsg.className = "form-msg show";
      return;
    }

    const data = hitungTotal();
    const nama = document.querySelector("#nama").value;
    const telepon = document.querySelector("#telepon").value;
    const tanggal = document.querySelector("#tanggal").value;
    const alamat = alamatInput.value;
    const pembayaran = document.querySelector('input[name="pembayaran"]:checked')?.value;
    const ucapan = document.querySelector("#ucapan").value;

    const pesanWA = `Halo FlowerChic, saya ingin memesan:
- Produk: ${data.produk} x${data.jumlah}
- Subtotal: ${formatRupiah(data.subtotal)}
- Ongkir: ${formatRupiah(data.ongkir)}
- Total: ${formatRupiah(data.total)}
- Metode Pengiriman: ${data.pengiriman === "diantar" ? "Diantar ke alamat" : "Ambil di toko"}${alamat ? "\n- Alamat: " + alamat : ""}
- Tanggal Pengiriman: ${tanggal}
- Metode Pembayaran: ${pembayaran}
- Nama Pemesan: ${nama}
- No. WhatsApp: ${telepon}${ucapan ? "\n- Pesan Kartu Ucapan: " + ucapan : ""}

Mohon konfirmasinya, terima kasih!`;

    window.open(`https://wa.me/${NOMOR_ADMIN_WA}?text=${encodeURIComponent(pesanWA)}`, "_blank");

    pesanMsg.textContent = "Pesanan kamu sudah disiapkan! Silakan lanjutkan & kirim chat di tab WhatsApp yang baru terbuka 🌸";
    pesanMsg.className = "form-msg show ok";
  });
}

/* ---- 8. Tahun otomatis di footer ---- */
document.querySelectorAll("[data-year]").forEach(el=> el.textContent = new Date().getFullYear());
