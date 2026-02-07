// ===== DATA RESEP =====
const recipes = {
  fries: {
    name: "Kentang Goreng",
    image: "021248500_1440846143-header_chiantilvpa_com.jpg",
    ingredients: [
      "3 kentang besar (sekitar 1 kg)",
      "Bawang putih (3 siung, cincang halus)",
      "Garam dan lada hitam sesuai selera",
      "Tepung maizena (3 sendok makan)",
      "Minyak goreng (untuk menggoreng)",
      "Saus tomat atau mayo (untuk penyajian)"
    ],
    steps: [
      "Kupas kulit kentang dan rendam dalam air dingin selama 30 menit untuk menghilangkan pati berlebih",
      "Potong kentang memanjang dengan ukuran ±7 mm tebal atau sesuai selera",
      "Rebus kentang dalam air mendidih selama 5-7 menit hingga setengah matang, lalu tiriskan dengan baik",
      "Masukkan kentang ke dalam mangkuk dan tambahkan bawang putih cincang, garam, dan lada",
      "Taburkan tepung maizena dan aduk rata agar semua kentang terlapisi",
      "Panaskan minyak goreng hingga 170°C (cek dengan memasukkan satu kentang, jika berbuih langsung minyak sudah siap)",
      "Goreng kentang secara bertahap hingga berwarna kuning keemasan (±8-10 menit per batch)",
      "Angkat dan tiriskan di atas kertas minyak untuk mengeluarkan minyak berlebih",
      "Sajikan selagi panas dengan saus tomat, mayo, atau saus pilihan Anda"
    ],
    time: "Waktu Persiapan: 40 menit | Waktu Memasak: 20 menit | Porsi: 4 orang"
  },
  burger: {
    name: "Burger Amerika",
    image: "Homemade-Beef-Burgers-4-768x1024.webp",
    ingredients: [
      "500 g daging sapi cincang (80% lean, 20% fat)",
      "½ cup panko (roti parutan)",
      "1 butir telur",
      "2 sendok makan saus Worcestershire",
      "2 sendok makan ketchup",
      "Garam dan lada hitam sesuai selera",
      "4 lembar keju cheddar",
      "4 lembar selada",
      "2 buah tomat (iris tebal)",
      "1 bawang bombay (iris bulat)",
      "4 buah roti burger",
      "Mayonnaise atau saus pilihan"
    ],
    steps: [
      "Dalam mangkuk besar, campur daging cincang, panko, telur, saus Worcestershire, ketchup, garam, dan lada",
      "Aduk hingga bahan tercampur rata, jangan terlalu banyak diaduk agar daging tidak menjadi keras",
      "Bagi adonan menjadi 4 bagian sama rata dan bentuk menjadi 4 patty dengan ketebalan ±2 cm",
      "Buat sedikit cekungan di tengah setiap patty agar tidak membengkak saat dimasak",
      "Panaskan wajan atau grill dengan api sedang-tinggi, olesi dengan minyak",
      "Letakkan patty di wajan dan masak selama 3-4 menit per sisi tanpa terlalu sering dibalik (jangan ditekan)",
      "Saat patty hampir matang, letakkan keju di atasnya dan tutup wajan sebentar agar keju meleleh",
      "Panggang atau tumbuk roti burger hingga sedikit kecoklatan",
      "Oleskan mayonnaise pada roti, susun dengan urutan: roti bawah, selada, patty + keju, tomat, bawang, roti atas",
      "Sajikan langsung selagi hangat bersama kentang goreng dan minuman dingin"
    ],
    time: "Waktu Persiapan: 15 menit | Waktu Memasak: 12 menit | Porsi: 4 burger"
  },
  cheesecake: {
    name: "NYC Cheesecake",
    image: "id5765581-cheesecake-1080x720.webp",
    ingredients: [
      "200 g graham cracker (hancur)",
      "100 g mentega (leleh)",
      "800 g cream cheese (suhu ruangan)",
      "250 g gula pasir",
      "30 g tepung maizena",
      "3 butir telur (suhu ruangan)",
      "1 cup (240 ml) sour cream",
      "1 sendok teh ekstrak vanilla",
      "2 sendok makan jus lemon segar",
      "Sedikit garam",
      "Air untuk water bath"
    ],
    steps: [
      "Panaskan oven ke suhu 160°C dan siapkan loyang springform diameter 9 inchi (lapisi dasar dengan kertas timah)",
      "Campur graham cracker yang sudah hancur dengan mentega leleh, tekan merata di dasar loyang hingga ketinggian 1 cm",
      "Panggang dasar selama 10 menit, keluarkan dan biarkan agak dingin",
      "Dengan mixer, kocok cream cheese hingga lembut dan creamy (±2 menit), jangan sampai ada gumpalan",
      "Perlahan-lahan tambahkan gula pasir sambil terus dikocok, kemudian tambahkan tepung maizena dan aduk rata",
      "Masukkan telur satu per satu sambil dikocok hingga rata, jangan terlalu banyak dikocok agar tidak banyak udara",
      "Tambahkan sour cream, ekstrak vanilla, jus lemon, dan sedikit garam, aduk hingga bercampur rata",
      "Tuang adonan ke atas dasar graham cracker yang sudah disiapkan",
      "Siapkan loyang yang lebih besar, masukkan loyang cheesecake di dalamnya, lalu tuang air hangat hingga setengah tinggi loyang (water bath)",
      "Panggang selama 60-75 menit hingga pinggir set tapi bagian tengah masih sedikit bergetar saat digoyangkan",
      "Matikan oven, buka pintu oven sedikit, dan biarkan cheesecake di dalam selama 1 jam untuk pendinginan bertahap",
      "Keluarkan dari oven dan oven masker dengan hati-hati, lalu letakkan di kulkas selama minimum 4 jam atau semalaman sebelum disajikan"
    ],
    time: "Waktu Persiapan: 20 menit | Waktu Memasak: 75 menit + pendinginan 4 jam | Porsi: 8-10 orang"
  },
  wings: {
    name: "Chicken Wings",
    image: "chicken-wings.jpg",
    ingredients: [
      "1.5 kg sayap ayam (dibersihkan dan dipisah menjadi drumette dan flat)",
      "6 siung bawang putih (cincang halus)",
      "3 sendok makan saus soy (kecap asin)",
      "2 sendok makan saus Worcestershire",
      "2 sendok makan madu",
      "1 sendok makan sambal atau hot sauce",
      "1 sendok teh paprika",
      "½ sendok teh cayenne pepper",
      "Garam dan lada hitam sesuai selera",
      "2 sendok makan minyak zaitun",
      "Minyak goreng (untuk menggoreng)",
      "Wijen dan parsley segar (untuk garnish)"
    ],
    steps: [
      "Persiapkan sayap ayam dengan memastikan sudah bersih dan kering sepenuhnya dengan kertas tisu",
      "Dalam mangkuk besar, campurkan bawang putih, saus soy, saus Worcestershire, madu, sambal, paprika, cayenne pepper, garam, lada, dan minyak zaitun",
      "Masukkan sayap ayam ke dalam adonan dan aduk rata hingga semua bagian terlapisi sempurna",
      "Diamkan sayap ayam dalam lemari es selama minimum 30 menit agar bumbu meresap (atau semalaman untuk hasil lebih baik)",
      "Panaskan minyak goreng dalam wajan atau deep fryer hingga suhu 180°C",
      "Goreng sayap ayam secara bertahap (jangan terlalu penuh) hingga warna kuning keemasan dan matang sempurna (±15-18 menit)",
      "Angkat dan tiriskan di atas kertas minyak untuk mengeluarkan minyak berlebih",
      "Dalam mangkuk terpisah, panaskan sisa marinade atau buat glaze baru dengan madu dan bumbu",
      "Lapisi sayap ayam dengan glaze atau saus pilihan",
      "Taburkan wijen dan parsley segar sebagai garnish, sajikan selagi panas dengan sauce sampingan"
    ],
    time: "Waktu Persiapan: 40 menit | Waktu Memasak: 20 menit | Porsi: 4-6 orang"
  },
  hotdog: {
    name: "Hotdog Amerika",
    image: "hotdog.jpg",
    ingredients: [
      "6 sosis hotdog premium",
      "6 roti hotdog",
      "Mentega (untuk menumis roti)",
      "3 sendok makan mustard kuning",
      "3 sendok makan ketchup",
      "1 bawang bombay besar (iris bulat)",
      "200 ml relish atau potongan acar kecil",
      "Keju parut (opsional)",
      "Onion crisp atau fried onion",
      "Mayonnaise",
      "Garam dan lada sesuai selera"
    ],
    steps: [
      "Panaskan wajan dengan api sedang dan masukkan sosis hotdog",
      "Masak sosis hingga kecoklatan dan matang sempurna di semua sisi (±8-10 menit), sesekali putar agar matang merata",
      "Sementara sosis masak, panaskan mentega dalam wajan terpisah dengan api sedang",
      "Letakkan roti hotdog di wajan mentega dan tumis hingga sedikit kecoklatan dan garing (±2-3 menit per sisi)",
      "Ambil roti hotdog yang sudah disiapkan dan oleskan mustard kuning di dasar roti",
      "Letakkan sosis hotdog yang sudah matang di tengah roti",
      "Tambahkan lapisan ketchup di atas sosis",
      "Taruh potongan bawang bombay dan relish di atas sosis",
      "Jika diinginkan, taburkan keju parut dan onion crisp",
      "Sajikan langsung dengan napkin, mayonnaise, atau saus sampingan pilihan Anda"
    ],
    time: "Waktu Persiapan: 10 menit | Waktu Memasak: 15 menit | Porsi: 6 hotdog"
  },
  donut: {
    name: "Donuts",
    image: "donut.jpg",
    ingredients: [
      "2 cup tepung terigu",
      "¾ cup gula pasir",
      "1 sendok teh baking powder",
      "½ sendok teh garam",
      "½ sendok teh nutmeg bubuk",
      "1 butir telur besar",
      "1 cup susu cair hangat",
      "2 sendok makan minyak sayur",
      "1 sendok teh ekstrak vanilla",
      "Minyak goreng (untuk menggoreng)",
      "Gula halus atau gula cincin (untuk coating)",
      "Chocolate glaze atau topping pilihan"
    ],
    steps: [
      "Dalam mangkuk besar, ayak tepung terigu, gula pasir, baking powder, garam, dan nutmeg bubuk",
      "Dalam mangkuk terpisah, kocok telur bersama susu cair hangat, minyak sayur, dan ekstrak vanilla hingga rata",
      "Tuang campuran basah ke dalam campuran kering dan aduk hingga adonan mulai terbentuk",
      "Uleni adonan di permukaan yang ditaburi tepung hingga halus dan elastis (±5-7 menit)",
      "Letakkan adonan dalam mangkuk beroles minyak, tutupi dengan kain lembab, dan biarkan mengembang selama 1-1.5 jam",
      "Gilas adonan setipis ±1.5 cm di atas meja berlepas tepung",
      "Gunakan pemotong donut atau gelas untuk membuat lingkaran dan lubang di tengahnya",
      "Letakkan potongan donut di atas kain lembab dan biarkan mengembang lagi selama 30 menit",
      "Panaskan minyak goreng hingga 175°C dalam deep fryer atau wajan",
      "Goreng donut secara bertahap hingga warna cokelat keemasan di kedua sisi (±2-3 menit per sisi)",
      "Angkat dan tiriskan di atas kertas minyak",
      "Lapisi dengan gula halus, gula cincin, atau glaze sesuai selera sambil masih hangat"
    ],
    time: "Waktu Persiapan: 30 menit | Waktu Memasak: 20 menit + 1.5 jam pengembangan | Porsi: 12-15 donut"
  }
};

// ===== NAVIGASI HALAMAN =====
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);
    const pages = document.querySelectorAll(".page");

    // Sembunyikan semua halaman
    pages.forEach(page => {
      page.classList.remove("active");
    });

    // Tampilkan halaman yang dipilih
    const targetPage = document.getElementById(targetId);
    if (targetPage) {
      targetPage.classList.add("active");
      window.scrollTo(0, 0);
    }
  });
});

// ===== MENU CARD CLICK =====
const menuCards = document.querySelectorAll(".menu-card");
const recipeModal = document.getElementById("recipeModal");
const closeModal = document.querySelector(".close-modal");

menuCards.forEach(card => {
  card.addEventListener("click", function() {
    const menuType = this.getAttribute("data-menu");
    showRecipe(menuType);
  });

  // Buat tombol juga bisa diklik
  const btn = card.querySelector(".menu-btn");
  btn.addEventListener("click", function(e) {
    e.stopPropagation();
    const menuType = card.getAttribute("data-menu");
    showRecipe(menuType);
  });
});

// Fungsi tampilkan resep
function showRecipe(menuType) {
  const recipe = recipes[menuType];
  
  if (!recipe) return;

  // Set gambar
  document.getElementById("recipeImage").src = recipe.image;
  document.getElementById("recipeImage").alt = recipe.name;
  
  // Set nama menu
  document.getElementById("recipeName").textContent = recipe.name;
  
  // Set bahan-bahan
  const ingredientsList = document.getElementById("ingredientsList");
  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });
  
  // Set langkah-langkah
  const stepsList = document.getElementById("stepsList");
  stepsList.innerHTML = "";
  recipe.steps.forEach((step, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>Langkah ${index + 1}:</strong> ${step}`;
    stepsList.appendChild(li);
  });
  
  // Set waktu dan porsi
  document.getElementById("timeInfo").innerHTML = `<p><strong>${recipe.time}</strong></p>`;
  
  // Tampilkan modal
  recipeModal.classList.add("show");
}

// Tutup modal
closeModal.addEventListener("click", function() {
  recipeModal.classList.remove("show");
});

// Tutup modal jika klik di luar modal content
window.addEventListener("click", function(event) {
  if (event.target === recipeModal) {
    recipeModal.classList.remove("show");
  }
});

// ===== FEEDBACK DENGAN ADMIN LOGIN =====
const DEFAULT_ADMIN_PASSWORD = "admin123"; // Password default - bisa diubah
let feedbackData = JSON.parse(localStorage.getItem("feedbackData")) || [];
let isAdminLoggedIn = false;

// DOM Elements - Feedback Form
const daftarKomentar = document.getElementById("daftarKomentar");
const btnKirim = document.getElementById("btnKirim");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputFeedback = document.getElementById("isiKomentar");

// DOM Elements - Admin Login
const adminPassword = document.getElementById("adminPassword");
const btnAdminLogin = document.getElementById("btnAdminLogin");
const btnAdminLogout = document.getElementById("btnAdminLogout");
const feedbackListSection = document.getElementById("feedbackListSection");

// Event Listeners
btnAdminLogin.addEventListener("click", loginAdmin);
btnAdminLogout.addEventListener("click", logoutAdmin);
adminPassword.addEventListener("keypress", function(e) {
  if (e.key === "Enter") loginAdmin();
});
tampilkanFeedback();

// ===== FUNGSI ADMIN LOGIN =====
function loginAdmin() {
  const password = adminPassword.value.trim();
  
  if (password === "") {
    alert("Silakan masukkan password!");
    return;
  }
  
  if (password !== DEFAULT_ADMIN_PASSWORD) {
    alert("❌ Password salah! Akses ditolak.");
    adminPassword.value = "";
    return;
  }
  
  // Login berhasil
  isAdminLoggedIn = true;
  document.querySelector(".admin-login-section").style.display = "none";
  feedbackListSection.style.display = "block";
  adminPassword.value = "";
  tampilkanFeedbackAdmin();
}

function logoutAdmin() {
  isAdminLoggedIn = false;
  document.querySelector(".admin-login-section").style.display = "block";
  feedbackListSection.style.display = "none";
  adminPassword.value = "";
  daftarKomentar.innerHTML = "";
}

function tampilkanFeedbackAdmin() {
  daftarKomentar.innerHTML = "";
  
  if (feedbackData.length === 0) {
    daftarKomentar.innerHTML = '<div class="empty-message">Belum ada feedback masuk. 📭</div>';
    return;
  }
  
  // Tampilkan dari yang paling baru ke paling lama
  feedbackData.slice().reverse().forEach(function(item) {
    const div = document.createElement("div");
    div.className = "feedback-item";
    
    const deleteBtn = `<button class="btn-delete-feedback" onclick="hapusFeedback(${item.id})" style="float: right; padding: 3px 8px; font-size: 11px; background-color: #ff6b6b; color: white; border: none; border-radius: 4px; cursor: pointer;">Hapus</button>`;
    
    div.innerHTML = `
      ${deleteBtn}
      <div class="feedback-header">
        <span class="feedback-nama">👤 ${escapeHtml(item.nama)}</span>
        <span class="feedback-waktu">📅 ${item.waktu}</span>
      </div>
      <p class="feedback-text"><strong>Email:</strong> ${escapeHtml(item.email)}</p>
      <p class="feedback-text">${escapeHtml(item.isi)}</p>
    `;
    daftarKomentar.appendChild(div);
  });
}

function hapusFeedback(id) {
  if (confirm("Hapus feedback ini?")) {
    feedbackData = feedbackData.filter(f => f.id !== id);
    localStorage.setItem("feedbackData", JSON.stringify(feedbackData));
    tampilkanFeedbackAdmin();
  }

// Event Listener untuk Kirim Feedback
if (btnKirim) {
  btnKirim.addEventListener("click", kirimFeedback);
  inputFeedback.addEventListener("keypress", function(e) {
    if (e.key === "Enter" && e.ctrlKey) kirimFeedback();
  });
}

// Event Listener untuk Kirim Feedback
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const isi = inputFeedback.value.trim();
  
  if (nama === "") {
    alert("Nama tidak boleh kosong!");
    inputNama.focus();
    return;
  }
  
  if (isi === "") {
    alert("Feedback tidak boleh kosong!");
    inputFeedback.focus();
    return;
  }
  
  const waktu = new Date().toLocaleString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  
  const dataFeedback = {
    id: Date.now(),
    nama: nama,
    email: email || "Tidak diberikan",
    isi: isi,
    waktu: waktu
  };
  
  feedbackData.push(dataFeedback);
  localStorage.setItem("feedbackData", JSON.stringify(feedbackData));
  
  // Tampilkan pesan sukses
  alert("✅ Terima kasih! Feedback Anda telah terkirim dengan sukses.");
  
  // Reset form
  inputNama.value = "";
  inputEmail.value = "";
  inputFeedback.value = "";
  inputNama.focus();
  
  // Tampilkan feedback terbaru
  tampilkanFeedback();
}


// Fungsi Tampilkan Feedback (DIPANGGIL HANYA UNTUK CEK, TIDAK DITAMPILKAN KE PUBLIK)
function tampilkanFeedback() {
  // Fungsi ini hanya dipanggil saat feedback dikirim (untuk validasi internal)
  // Feedback list HANYA ditampilkan kepada admin yang login dengan password
}
// Fungsi untuk escape HTML (mencegah XSS)
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
