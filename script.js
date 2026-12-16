
  // Letakkan variabel ini di baris paling atas di dalam tag <script>
let kuisBelajarBenar = 0;
let b4Selesai = false; // Tambahkan flag ini agar poin materi 4 tidak dihitung berulang-ulang
/* ##############################################################
   #  BAGIAN A — KONFIGURASI (EDIT DI SINI SAJA)               #
   ############################################################## */

/* ##############################################################
   #  BAGIAN A — KONFIGURASI (EDIT DI SINI SAJA)               #
   ############################################################# */

/* --- 1) IDENTITAS MATERI & PROFIL --- */
const CONFIG = {
  judul:    "Kue Mania",
  subJudul: "Gim Edukasi\nSistem Pertidaksamaan Linear Dua Variabel",
  fase:     "Fase E • Kelas X",
  mapel:    "Matematika",
  unit:     "Aljabar",
  subUnit:  "Pertidaksamaan Linear",
  tp:       "Menyelesaikan masalah yang berkaitan dengan sistem pertidaksamaan linear dua variabel.",
  logo:     "./asset/img/logo.png",
  bgJudul:  "./asset/img/bg_judul.jpg",
  profil: {
    nama:     "Mochamad Helmi Firmansyah, S.Pd., Gr.",
    instansi: "SMAN 3 Probolinggo",
    jenis:    "Media Pembelajaran Interaktif (MPI)",
    foto:     "./asset/img/profil.png"
  }
};

/* --- 2) BELAJAR — PENYESUAIAN HOOK & INTERAKTIVITAS INTERNAL --- */
const MATERI = [
  { 
    judul: "1. Konsep Dasar PtLDV", 
    img: "./asset/img/materi_1.png",
    intro: "Mengenal Pertidaksamaan Linear Dua Variabel lewat kehidupan nyata.",
    isi: `
      <p>Perhatikan gambar di samping! Ibu kantin sedang melayani siswa-siswi yang membeli jajanan saat istirahat sekolah. Pasti Ibu Kantin juga perlu memikirkan berapa banyak kue yang bisa dibuat dengan batasan uang/modal atau keterbatasan bahan baku yang dimilikinya.</p>
      <p>Untuk mengatasi masalah batasan atau kendala tersebut, di dalam matematika kita akan mempelajari tentang <b>Pertidaksamaan Linear Dua Variabel (PtLDV)</b>.</p>
      <p>PtLDV merupakan sebuah kalimat terbuka matematika yang memuat dua variabel dengan pangkat tertinggi dari tiap variabelnya adalah satu, serta dihubungkan oleh tanda ketaksamaan (&lt;, &gt;, &le;, atau &ge;).</p>
      <ul>
        <li><b>Bentuk Umum:</b> ax + by &lt; c, ax + by &gt; c, ax + by &le; c, ax + by &ge; c.</li>
        <li>Variabelnya adalah x dan y, koefisiennya a dan b, serta konstantanya c.</li>
      </ul>
    `,
    kuis: { 
      tanya: "Manakah tanda berikut yang TIDAK boleh digunakan dalam PtLDV?", 
      o: ["Tanda Sama Dengan (=)", "Tanda Kurang Dari Sama Dengan (≤)"], 
      j: 0 
    } 
  },
  { 
    judul: "2. Menggambar Grafik PtLDV", 
    img: "./asset/img/materi_2.png",
    intro: "Langkah terstruktur menentukan Daerah Himpunan Penyelesaian (DHP).",
    isi: `
      <p>Menemukan DHP dari sebuah PtLDV dapat dilakukan dengan mudah melalui langkah-langkah sistematis grafik koordinat Kartesius:</p>
      <ul>
        <li>1. Ubah sementara tanda ketaksamaan menjadi persamaan biasa (=) untuk membuat garis batas.</li>
        <li>2. Cari titik potong grafik terhadap sumbu X (syarat y=0) dan sumbu Y (syarat x=0).</li>
        <li>3. Hubungkan kedua titik potong menjadi garis utuh jika tandanya (&le; / &ge;), atau menjadi <b>garis putus-putus</b> jika tandanya murni (&lt; / &gt;).</li>
        <li>4. Lakukan uji titik (paling mudah gunakan koordinat (0,0)) ke dalam pertidaksamaan asli untuk menentukan wilayah arsiran penyelesaian.</li>
      </ul>
    `,
    kuis: { 
      tanya: "Jika ketaksamaannya memakai tanda (>), jenis garis pembatasnya adalah...", 
      o: ["Garis tegas/utuh", "Garis putus-putus"], 
      j: 1 
    } 
  },
  { 
    judul: "3. Konsep Sistem (SPtLDV)", 
    img: "./asset/img/materi_3.png",
    intro: "Memadukan berbagai pertidaksamaan linear menjadi kesatuan sistem.",
    isi: `
      <p>Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV) merupakan gabungan dari dua atau lebih pertidaksamaan linear dua variabel yang berlaku secara serentak.</p>
      <p>Perhatikan gambar di samping! Ada 2 grafik yang telah digambar yaitu <b>2x + 3y &lt; 12</b> dengan wilayah arsiran warna jingga dan <b>x + 3y &ge; 6</b> dengan wilayah arsiran warna biru.</p>
      <p>Setiap grafik tersebut akan saling mengarsir sehingga ada daerah yang terarsir biru saja, ada daerah yang terarsir jingga saja, dan ada daerah khusus yang <b>terarsir oleh kedua warna secara bersamaan (biru dan jingga)</b>.</p>
      
      <div class="km-css-generated-extra-058">
        <p class="km-css-generated-extra-057">✨ Ayo Tebak - Pertanyaan 1: Dapatkah kamu menentukan DHPnya?</p>
        <div class="km-css-generated-extra-056">
          <button class="btn btn-kuning km-css-generated-extra-055" onclick="cekKuisMini(this, false, 'materi-2-dhp')">Arsiran biru saja</button>
          <button class="btn btn-kuning km-css-generated-extra-055" onclick="cekKuisMini(this, false, 'materi-2-dhp')">Arsiran jingga saja</button>
          <button class="btn btn-kuning km-css-generated-extra-055" onclick="cekKuisMini(this, true, 'materi-2-dhp')">Arsiran biru dan jingga</button>
        </div>
      </div>
    `,
    kuis: { 
      tanya: "Ayo Tebak - Pertanyaan 2: DHP pada sebuah SPtLDV merupakan ....", 
      o: ["Gabungan semua daerah", "Irisan semua daerah"], 
      j: 1 
    } 
  },
  { 
    judul: "4. Model Matematika & Soal Cerita", 
    img: "./asset/img/materi_4.png",
    intro: "Mengonversi kendala kontekstual menjadi model matematika interaktif.",
    isi: `
      <p>Perhatikan gambar di samping! Ibu Kantin sedang memikirkan banyak jajanan kue yang dapat dibuat dari <b>5 kg</b> tepung dan <b>2 liter</b> susu. Jika Kue A membutuhkan <b>50 gram</b> tepung dan <b>20 ml</b> susu, sedangkan Kue B membutuhkan <b>60 gram</b> tepung dan <b>50 ml</b> susu.</p>
      <p>Dapatkah kamu membantunya? Berapakah kue A dan kue B yang bisa dibuat Ibu Kantin? Dari batasan tersebut dapat dituliskan menjadi model matematika dengan menyusun balok komponen berikut!</p>
      
      <div class="km-css-generated-extra-054">
        <div id="b4-papan" class="km-css-generated-extra-053">
          <div class="km-css-generated-extra-052">
            <span>Tepung:</span>
            <span id="slot-1" onclick="resetSlotB4(1)" class="km-css-generated-extra-050">___</span>
            <span>+</span>
            <span id="slot-2" onclick="resetSlotB4(2)" class="km-css-generated-extra-050">___</span>
            <span>&le;</span>
            <span id="slot-3" onclick="resetSlotB4(3)" class="km-css-generated-extra-050">___</span>
          </div>
          <div class="km-css-generated-extra-051">
            <span>Susu:</span>
            &nbsp;&nbsp;<span id="slot-4" onclick="resetSlotB4(4)" class="km-css-generated-extra-050">___</span>
            <span>+</span>
            <span id="slot-5" onclick="resetSlotB4(5)" class="km-css-generated-extra-050">___</span>
            <span>&le;</span>
            <span id="slot-6" onclick="resetSlotB4(6)" class="km-css-generated-extra-050">___</span>
          </div>
          <div class="km-css-generated-extra-049"><button class="btn btn-biru km-css-generated-extra-048" onclick="periksaModelB4()">Periksa Susunan</button></div>
        </div>
        
        <div id="b4-opsi" class="km-css-generated-extra-047">
          <button class="word-btn km-css-generated-extra-046" id="b4o1" onclick="isiSlotB4('50 gram','b4o1')">50 gram</button>
          <button class="word-btn km-css-generated-extra-046" id="b4o2" onclick="isiSlotB4('60 gram','b4o2')">60 gram</button>
          <button class="word-btn km-css-generated-extra-046" id="b4o3" onclick="isiSlotB4('5 kg','b4o3')">5 kg</button>
          <button class="word-btn km-css-generated-extra-046" id="b4o4" onclick="isiSlotB4('20 ml','b4o4')">20 ml</button>
          <button class="word-btn km-css-generated-extra-046" id="b4o5" onclick="isiSlotB4('50 ml','b4o5')">50 ml</button>
          <button class="word-btn km-css-generated-extra-046" id="b4o6" onclick="isiSlotB4('2 liter','b4o6')">2 liter</button>
        </div>
      </div>
    `,
    kuis: null
  }
];

/* --- 2a) GUIDED LEARNING — penyelesaian masalah kontekstual Bonar --- */
const GUIDED = [
  {
    judul:'Mencoba Menyelesaikan Masalah — (a) Model Matematika',
    intro:'Baca masalah Bonar. Susun modelnya satu bagian demi satu bagian menggunakan token di bawah.',
    tokens:['x','y','waktu mengantar barang (jam)','waktu mencuci piring (jam)','≤','≥','0','0'],
    body:()=>`<div class="guide-prompt"><b>Masalah Bonar</b><br>Bonar dibayar Rp15.000,00 per jam untuk mengantar barang dan Rp9.000,00 per jam untuk mencuci piring. Waktu kerjanya paling banyak 10 jam dan ia membutuhkan sekurang-kurangnya Rp120.000,00.</div>
      <div class="guide-task"><b>1. Tentukan variabel</b><br>Misalkan <span class="guide-slot" data-answer="x">___</span> = <span class="guide-slot" data-answer="waktu mengantar barang (jam)">___</span><br>dan <span class="guide-slot" data-answer="y">___</span> = <span class="guide-slot" data-answer="waktu mencuci piring (jam)">___</span>.</div>
      <div class="guide-task"><b>2. Bonar tidak dapat bekerja lebih dari 10 jam.</b><br>Model: x + y <span class="guide-slot" data-answer="≤">___</span> 10</div>
      <div class="guide-task"><b>3. Bonar membutuhkan uang minimal Rp120.000,00.</b><br>Model: 15000x + 9000y <span class="guide-slot" data-answer="≥">___</span> 120000</div>
      <div class="guide-task"><b>4. Lama kerja tidak mungkin negatif.</b><br>x ≥ <span class="guide-slot" data-answer="0">___</span> &nbsp;&nbsp; y ≥ <span class="guide-slot" data-answer="0">___</span></div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (b) Mengenali Sistem',
    intro:'Periksa bentuk model pada halaman sebelumnya. Lengkapi alasanmu untuk menentukan apakah model itu SPtLDV.',
    tokens:['Ya','gabungan beberapa pertidaksamaan linear dua variabel','berlaku secara bersamaan'],
    body:()=>`<div class="guide-prompt">Model Bonar menggabungkan batas waktu, batas pendapatan, serta syarat x dan y tidak negatif.</div>
      <div class="guide-task">Apakah model tersebut merupakan sistem pertidaksamaan linear dua variabel? <span class="guide-slot" data-answer="Ya">___</span>.</div>
      <div class="guide-task">Alasannya, model merupakan <span class="guide-slot" data-answer="gabungan beberapa pertidaksamaan linear dua variabel">___</span> yang <span class="guide-slot" data-answer="berlaku secara bersamaan">___</span>.</div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (c) Mengamati Grafik',
    intro:'Amati grafik model Bonar. Daerah berwarna adalah daerah yang memenuhi semua kendala secara bersamaan.',
    tokens:['garis utuh','≤ dan ≥'],
    body:()=>`<div class="guide-chart-wrap">${guidedBonarGraphHTML()}</div>
      <div class="guide-task">Karena kedua pertidaksamaan memakai tanda yang memuat sama dengan, garis batasnya berupa <span class="guide-slot" data-answer="garis utuh">___</span> (solid). Tanda yang digunakan adalah <span class="guide-slot" data-answer="≤ dan ≥">___</span>.</div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (d) Titik Potong',
    intro:'Gunakan grafik dan persamaan garis batas untuk mengisi koordinat titik potong dengan sumbu.',
    tokens:['(10, 0)','(0, 10)','(8, 0)','(0, 13⅓)','(5, 5)'],
    body:()=>`<div class="guide-prompt">Garis waktu: x + y = 10. Garis pendapatan: 15000x + 9000y = 120000 (atau 5x + 3y = 40).</div>
      <div class="guide-task">Garis x + y = 10 memotong sumbu X di <span class="guide-slot" data-answer="(10, 0)">___</span> dan sumbu Y di <span class="guide-slot" data-answer="(0, 10)">___</span>.</div>
      <div class="guide-task">Garis 5x + 3y = 40 memotong sumbu X di <span class="guide-slot" data-answer="(8, 0)">___</span> dan sumbu Y di <span class="guide-slot" data-answer="(0, 13⅓)">___</span>.</div>
      <div class="guide-task">Dua garis tersebut berpotongan di titik <span class="guide-slot" data-answer="(5, 5)">___</span>. (Titik ini juga tampak pada grafik.)</div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (e) Daerah Penyelesaian',
    intro:'Baca daerah yang diarsir pada grafik. Tentukan bentuk dan titik sudut daerah yang memenuhi sistem.',
    tokens:['segitiga','(8, 0), (10, 0), (5, 5)','kuadran I'],
    body:()=>`<div class="guide-prompt">Gunakan grafik yang sudah diamati pada halaman (c). Daerah berwarna menunjukkan irisan semua kendala, termasuk x ≥ 0 dan y ≥ 0.</div>
      <div class="guide-task">Daerah Himpunan Penyelesaian (DHP) berbentuk <span class="guide-slot" data-answer="segitiga">___</span> dengan titik sudut <span class="guide-slot" data-answer="(8, 0), (10, 0), (5, 5)">___</span>.</div>
      <div class="guide-task">Seluruh daerah berada di <span class="guide-slot" data-answer="kuadran I">___</span>, sesuai syarat x ≥ 0 dan y ≥ 0.</div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (f) Empat Jam Mengantar',
    intro:'Uji kemungkinan ketika Bonar mengantar barang selama 4 jam. Untuk memenuhi batas waktu, paling banyak berapa jam tersisa untuk mencuci piring?',
    tokens:['6 jam','Rp114.000','Tidak'],
    body:()=>`<div class="guide-prompt">Untuk memaksimalkan pendapatan setelah 4 jam mengantar barang, gunakan seluruh sisa waktu (hingga 10 jam) untuk mencuci piring.</div>
      <div class="guide-task">Sisa waktu paling banyak <span class="guide-slot" data-answer="6 jam">___</span>. Pendapatan maksimum = 4 × Rp15.000 + 6 × Rp9.000 = <span class="guide-slot" data-answer="Rp114.000">___</span>.</div>
      <div class="guide-task">Apakah Bonar bisa memperoleh minimal Rp120.000 dengan 4 jam mengantar barang? <span class="guide-slot" data-answer="Tidak">___</span>, karena Rp114.000 kurang dari Rp120.000.</div>`
  },
  {
    judul:'Mencoba Menyelesaikan Masalah — (g) Bekerja Selama 9 Jam',
    intro:'Periksa satu contoh kombinasi kerja selama 9 jam. Ingat, upah mengantar barang lebih besar per jam.',
    tokens:['9 jam','Rp135.000','Ya','(9, 0)'],
    body:()=>`<div class="guide-prompt">Contoh yang mudah diuji: Bonar menggunakan seluruh 9 jam untuk mengantar barang (x = 9 dan y = 0).</div>
      <div class="guide-task">Kombinasi tersebut ditulis sebagai titik <span class="guide-slot" data-answer="(9, 0)">___</span> dan jumlah waktunya <span class="guide-slot" data-answer="9 jam">___</span> (tidak lebih dari 10 jam).</div>
      <div class="guide-task">Pendapatannya 9 × Rp15.000 = <span class="guide-slot" data-answer="Rp135.000">___</span>.</div>
      <div class="guide-task">Jadi, apakah Bonar bisa memperoleh uang yang dibutuhkan jika bekerja selama 9 jam? <span class="guide-slot" data-answer="Ya">___</span>, sebab kombinasi ini memenuhi batas waktu dan menghasilkan setidaknya Rp120.000.</div>`
  }
];

function guidedBonarGraphHTML(){return `<svg class="guide-chart" viewBox="0 0 400 320" role="img" aria-label="Grafik sistem pertidaksamaan Bonar dengan DHP">
  <rect x="0" y="0" width="400" height="320" rx="12" fill="#fff"/>
  <g stroke="#e4eeec" stroke-width="1">${Array.from({length:15},(_,i)=>`<line x1="60" y1="${280-i*18}" x2="312" y2="${280-i*18}"/><line x1="${60+i*18}" y1="28" x2="${60+i*18}" y2="280"/>`).join('')}</g>
  <polygon points="204,280 240,280 150,190" fill="#7de2d1" fill-opacity=".55" stroke="#339989" stroke-width="2"/>
  <line x1="60" y1="100" x2="240" y2="280" stroke="#1d3557" stroke-width="3"/>
  <line x1="60" y1="40" x2="204" y2="280" stroke="#d97706" stroke-width="3"/>
  <line x1="60" y1="280" x2="330" y2="280" stroke="#263238" stroke-width="2"/><line x1="60" y1="292" x2="60" y2="24" stroke="#263238" stroke-width="2"/>
  <g fill="#263238" font-size="12" font-family="sans-serif"><text x="328" y="285">x (jam)</text><text x="43" y="20">y (jam)</text><text x="196" y="300">8</text><text x="232" y="300">10</text><text x="43" y="194">5</text><text x="45" y="105">10</text><text x="45" y="46">13⅓</text>
  <text x="120" y="112" fill="#1d3557">x + y = 10</text><text x="90" y="66" fill="#b45309">5x + 3y = 40</text><text x="260" y="230" fill="#246d61" font-weight="bold">DHP</text></g>
  <g fill="#131515"><circle cx="204" cy="280" r="4"/><circle cx="240" cy="280" r="4"/><circle cx="150" cy="190" r="4"/></g></svg>`;}

/* Injection Engine Helper khusus untuk Interaktivitas Mandiri Bagian 4 */
window.isiSlotB4 = function(val, btnId) {
  for (let i = 1; i <= 6; i++) {
    let slot = document.getElementById('slot-' + i);
    if (slot && slot.textContent === '___') {
      slot.textContent = val; slot.dataset.originBtn = btnId;
      document.getElementById(btnId).style.opacity = '0.3';
      document.getElementById(btnId).style.pointerEvents = 'none';
      if (typeof play === 'function') play('klik');
      break;
    }
  }
};
window.resetSlotB4 = function(i) {
  let slot = document.getElementById('slot-' + i);
  if (slot && slot.textContent !== '___') {
    let btnId = slot.dataset.originBtn;
    if (btnId) {
      document.getElementById(btnId).style.opacity = '1';
      document.getElementById(btnId).style.pointerEvents = 'auto';
    }
    slot.textContent = '___'; delete slot.dataset.originBtn;
    if (typeof play === 'function') play('klik');
  }
};
window.periksaModelB4 = function() {
  let s1 = document.getElementById('slot-1').textContent;
  let s2 = document.getElementById('slot-2').textContent;
  let s3 = document.getElementById('slot-3').textContent;
  let s4 = document.getElementById('slot-4').textContent;
  let s5 = document.getElementById('slot-5').textContent;
  let s6 = document.getElementById('slot-6').textContent;

  if (s1==='50 gram' && s2==='60 gram' && s3==='5 kg' && s4==='20 ml' && s5==='50 ml' && s6==='2 liter') {
    if (typeof play === 'function') play('benar');
    if (typeof showConfetti === 'function') showConfetti();
    
    // VALIDASI TAMBAHAN: Tambahkan poin belajar jika aktivitas materi ke-4 ini berhasil diselesaikan
    if (!b4Selesai) {
      kuisBelajarBenar++;
      b4Selesai = true;
    }

    document.getElementById('b4-opsi').style.display = 'none';
    document.getElementById('b4-papan').innerHTML = `<div class="km-css-generated-extra-045">✅ Jawaban Tepat! Menyederhanakan Pertidaksamaan...</div>`;
    
    setTimeout(() => {
      const papan=document.getElementById('b4-papan');
      if(papan)papan.innerHTML = `
        <div class="km-css-generated-extra-044">
          <p class="km-css-generated-extra-043">📊 Hasil Penyederhanaan Model Matematika:</p>
          <div class="km-css-generated-extra-042">
            • 50x + 60y &le; 5000 &nbsp;&rarr;&nbsp; <b>5x + 6y &le; 500</b> (Tepung)<br>
            • 20x + 50y &le; 2000 &nbsp;&rarr;&nbsp; <b>2x + 5y &le; 200</b> (Susu)<br>
            • Syarat Logis Objek Fisik: <b>x &ge; 0, y &ge; 0</b>
          </div>
        </div>
      `;
      if(belajar.step===3){belajarSolved.add(3);const next=document.getElementById('belajar-next');if(next)next.disabled=false;}
    }, 1000);
  } else {
    if (typeof play === 'function') play('salah');
    if (typeof triggerSalah === 'function') triggerSalah();
  }
};

/* --- 3) BERMAIN — 10 PERMAINAN SPtLDV --- */
const dataBermain = [
  { t:'jodoh', sub:'Menjodohkan Tanda', ins:'Jodohkan simbol ketaksamaan dengan maknanya!',
    pairs:[{n:1,teks:'Lebih dari'},{n:2,teks:'Kurang dari sama dengan'},{n:3,teks:'Kurang dari'}],
    imgs:[{n:1,i:'./asset/img/jodoh1_1.png',name:'>'},{n:2,i:'./asset/img/jodoh1_2.png',name:'≤'},{n:3,i:'./asset/img/jodoh1_3.png',name:'<'}] },
  { t:'klik', sub:'Memilih Bentuk Garis pembatas', ins:'Bentuk garis batas untuk grafik ketaksamaan murni berkriteria (>) atau (<) berbentuk...',
    opsi:[
      {imgPath:'./asset/img/klik1_1.png', t:'Garis Putus-Putus', b:true,  msg:'Tepat sekali! Batas tidak masuk wilayah DHP.'},
      {imgPath:'./asset/img/klik1_2.png', t:'Garis Lurus Utuh', b:false, msg:'Kurang tepat, garis utuh untuk tanda bermuatan sama dengan (≤ atau ≥).'},
      {imgPath:'./asset/img/klik1_3.png', t:'Kurva Melengkung', b:false, msg:'Salah, materi ini merupakan ketaksamaan linear.'},
      {imgPath:'./asset/img/klik1_4.png', t:'Garis Zig-zag', b:false, msg:'Bukan bentuk ini.'}
    ] },
  { t:'urut', sub:'Mengurutkan Langkah Grafik', ins:'Urutkan tahapan sketsa daerah grafik PtLDV!',
    urut:['Ubah ketaksamaan ke bentuk persamaan (=)','Cari koordinat potong sumbu X dan sumbu Y','Tarik garis lurus antar titik potong','Lakukan uji titik (0,0) untuk mengarsir DHP'] },
  { t:'kumpul', sub:'Uji Validitas Titik (0,0)', ins:'Kumpulkan/Ketuk nilai substitusi (0,0) yang berstatus BENAR!',
    benar:'./asset/img/kumpul1_benar.png',
    salah:['./asset/img/kumpul1_salah1.png','./asset/img/kumpul1_salah2.png'] },
  { t:'sambung', sub:'Definisi DHP Sistem', ins:'Lanjutkan penyusunan urutan definisi DHP pada sistem!',
    hasil:'Daerah himpunan penyelesaian SPtLDV adalah irisan dari semua daerah arsiran.',
    steps:[
      { prev:'Daerah himpunan...', benar:'penyelesaian SPtLDV', salah:['gabungan PtLDV','transformasi grafik'] },
      { prev:'penyelesaian SPtLDV...',   benar:'adalah irisan', salah:['adalah gabungan total','adalah komplemen luar'] },
      { prev:'adalah irisan...',  benar:'dari semua daerah arsiran.', salah:['dari sumbu koordinat saja.','dari satu PtLDV saja.'] }
    ] },
  { t:'jodoh', sub:'Verbal ke Aljabar', ins:'Pasangkan batasan verbal kontekstual dengan pemodelannya!',
    pairs:[{n:1,teks:'Maksimal modal 50'},{n:2,teks:'Bahan paling sedikit 10'},{n:3,teks:'Tidak kurang dari 5'}],
    imgs:[{n:1,i:'./asset/img/jodoh2_1.png',name:'≤ 50'},{n:2,i:'./asset/img/jodoh2_2.png',name:'≥ 10'},{n:3,i:'./asset/img/jodoh2_3.png',name:'≥ 5'}] },
  { t:'klik', sub:'Kawasan Syarat Non-Negatif', ins:'Manakah area kuadran yang merepresentasikan kendala x ≥ 0 dan y ≥ 0?',
    opsi:[
      {imgPath:'./asset/img/klik2_1.png', t:'Kuadran I', b:true,  msg:'Luar biasa! Kuadran I adalah wilayah koordinat bernilai serba positif.'},
      {imgPath:'./asset/img/klik2_2.png', t:'Kuadran II', b:false, msg:'Salah, variabel x bernilai negatif di kuadran II.'},
      {imgPath:'./asset/img/klik2_3.png', t:'Kuadran III', b:false, msg:'Salah, x dan y serba bernilai negatif di sini.'},
      {imgPath:'./asset/img/klik2_4.png', t:'Kuadran IV', b:false, msg:'Salah, variabel y bernilai negatif di kuadran IV.'}
    ] },
  { t:'urut', sub:'Alur Pemodelan Soal Cerita', ins:'Urutkan skema pembentukan model matematika dari masalah kontekstual!',
    urut:['Tetapkan variabel x dan y pada objek','Kelompokkan data menggunakan tabel bantu','Rangkai pertidaksamaan fungsi kendala','Cantumkan syarat non-negatif x ≥ 0, y ≥ 0'] },
  { t:'kumpul', sub:'Titik Anggota DHP', ins:'Ketuk koordinat titik penyelesaian yang VALID memuaskan x + y < 5 !',
    benar:'./asset/img/kumpul2_benar.png',
    salah:['./asset/img/kumpul2_salah1.png','./asset/img/kumpul2_salah2.png'] },
  { t:'sambung', sub:'Logika Arsiran Uji', ins:'Lengkapi aturan pengerjaan arsiran!',
    hasil:'Jika titik uji membuat pernyataan bernilai salah, arsir daerah yang tidak memuat titik tersebut.',
    steps:[
      { prev:'Jika titik uji membuat...', benar:'pernyataan bernilai salah,', salah:['garis batas terhapus,','persamaan menjadi hilang,'] },
      { prev:'pernyataan bernilai salah,...',   benar:'arsir daerah yang', salah:['tandai daerah koordinat','arsir titik pusat'] },
      { prev:'arsir daerah yang...',  benar:'tidak memuat titik tersebut.', salah:['terletak tepat di sumbu X.','mendekati titik (0,0).'] }
    ] }
];

/* --- 4) BERLATIH — 10 SOAL EVALUASI EVALUATIF --- */
const dtLatih = [
  { t:'pg', soal:'Manakah opsi di bawah ini yang mencerminkan pertidaksamaan linear dua variabel?', opsi:['2x + 5y = 10','x² - y > 3','4x + 3y &le; 12','x + 5 &lt; 8'], j:2, msg:'PtLDV wajib bermuatan 2 variabel berderajat satu dengan relasi tanda ketaksamaan.' },
  { t:'bs', soal:'Pernyataan: Grafik garis pembatas untuk formula pertidaksamaan 3x + 2y &ge; 6 dilukis menggunakan garis utuh/tegas.', j:true, msg:'Pernyataan BENAR karena tanda ketaksamaan memiliki komponen sama dengan (&ge;).' },
  { t:'drag_word', soal:'Kawasan penyelesaian yang sukses beririsan memenuhi seluruh kriteria sistem dinamakan Daerah Himpunan <span class="blank-slot" data-id="1">___</span>.', w:['Penyelesaian','Persamaan','Pertaksamaan'], j:['Penyelesaian'], msg:'Daerah ini populer disingkat dengan istilah DHP.' },
  { t:'pg_kompleks', soal:'Pilih dua simbol ketaksamaan yang mewajibkan garis batasnya digambar terputus-putus pada grafik koordinat! (Pilih 2)', opsi:['&lt;','&le;','&gt;','&ge;'], j:[0,2], msg:'Ketaksamaan murni (&lt; atau &gt;) digambar terputus-putus.' },
  { t:'jodoh', soal:'Hubungkan frasa bahasa soal dengan representasi simbol ketaksamaan yang sesuai!', pairs:[{n:1,t:'Paling banyak / Maksimal'},{n:2,t:'Paling sedikit / Minimal'}], imgs:[{n:1,i:'./asset/img/latih_jodoh1_1.png',name:'&le;'},{n:2,i:'./asset/img/latih_jodoh1_2.png',name:'&ge;'}] },
  { t:'pg', soal:'Tentukan titik potong terhadap sumbu Y dari persamaan garis pembatas 2x + 4y = 8 !', opsi:['(4, 0)','(0, 2)','(0, 4)','(2, 0)'], j:1, msg:'Titik potong sumbu Y diperoleh saat x = 0. Maka 4y = 8, menghasilkan y = 2. Titiknya (0,2).' },
  { t:'bs', soal:'Pernyataan: Titik koordinat (1,1) bernilai valid memenuhi daerah pertidaksamaan 2x + 3y &le; 6.', j:true, msg:'BENAR, substitusi (1,1) menghasilkan 2(1) + 3(1) = 5. Nilai 5 &le; 6 berstatus valid.' },
  { t:'pg_kompleks', soal:'Pilih dua syarat mutlak tak-negatif yang wajib disertakan pada pemodelan kuantitas barang konkrit! (Pilih 2)', opsi:['x &le; 0','x &ge; 0','y &le; 0','y &ge; 0'], j:[1,3], msg:'Kuantitas barang fisik dalam kehidupan nyata mustahil bernilai negatif.' },
  { t:'drag_word', soal:'Konsep penentuan DHP gabungan pertidaksamaan pada grafik program linear bertumpu pada pencarian wilayah <span class="blank-slot" data-id="1">___</span>.', w:['irisan','gabungan','selisih'], j:['irisan'], msg:'Hanya daerah yang dilalui seluruh arsiran komponen yang sah menjadi DHP.' },
  { t:'jodoh', soal:'Pasangkan soal cerita berikut ke bentuk model aljabar: "Daya tampung parkir motor (x) tidak lebih dari 5 unit"', pairs:[{n:1,t:'Tidak lebih dari 5'},{n:2,t:'Sedikitnya 5'}], imgs:[{n:1,i:'./asset/img/latih_jodoh2_1.png',name:'x &le; 5'},{n:2,i:'./asset/img/latih_jodoh2_2.png',name:'x &ge; 5'}] },
  { t:'pg', soal:'Rani membeli kue lapis (x) seharga Rp5.000 per potong dan pastel (y) seharga Rp10.000 per buah. Ia ingin membeli sedikitnya 12 kue dengan uang paling banyak Rp90.000. Model yang tepat (dalam ribuan rupiah) adalah …', opsi:['x + y ≤ 12 dan 5x + 10y ≤ 90','x + y ≥ 12 dan 5x + 10y ≤ 90','x + y ≥ 12 dan 5x + 10y ≥ 90','x + y ≤ 12 dan x,y ≤ 0'], j:1, msg:'“Sedikitnya 12” berarti x + y ≥ 12, sedangkan anggaran paling banyak Rp90.000 berarti 5x + 10y ≤ 90.' },
  { t:'pg', soal:'Sebuah pesanan berisi putu ayu (x) seharga Rp4.000 per buah dan risoles (y) seharga Rp7.000 per buah. Jumlahnya tidak boleh lebih dari 18 buah dan anggaran maksimal Rp100.000. Model yang tepat (dalam ribuan rupiah) adalah …', opsi:['x + y ≥ 18 dan 4x + 7y ≤ 100','x + y ≤ 18 dan 4x + 7y ≥ 100','x + y ≤ 18 dan 4x + 7y ≤ 100','x + y ≥ 18 dan 4x + 7y ≥ 100'], j:2, msg:'“Tidak lebih dari 18” dan “anggaran maksimal” sama-sama berarti batas ≤.' },
  { t:'pg', soal:'Panitia acara menyiapkan kursi (x) yang menampung 1 orang dan bangku panjang (y) yang menampung 3 orang. Sedikitnya 60 orang harus mendapat tempat duduk. Ruang yang tersedia maksimal 45 satuan; kursi memakai 1 satuan dan bangku memakai 2 satuan. Modelnya adalah …', opsi:['x + 3y ≤ 60 dan x + 2y ≤ 45','x + 3y ≥ 60 dan x + 2y ≤ 45','x + 3y ≥ 60 dan x + 2y ≥ 45','x + y ≥ 60 dan 2x + y ≤ 45'], j:1, msg:'Kapasitas duduk harus sedikitnya 60 (≥), sedangkan pemakaian ruang maksimal 45 (≤).' },
  { t:'pg', soal:'Untuk kebun sekolah, x menyatakan jumlah paket bibit sayur dan y jumlah paket pupuk. Kebun memerlukan sedikitnya 8 paket seluruhnya. Setiap bibit memakai 2 satuan lahan dan setiap pupuk 1 satuan lahan, sedangkan lahan tersedia paling banyak 20 satuan. Modelnya adalah …', opsi:['x + y ≤ 8 dan 2x + y ≥ 20','x + y ≥ 8 dan 2x + y ≤ 20','x + y ≥ 8 dan 2x + y ≥ 20','x + y ≤ 8 dan 2x + y ≤ 20'], j:1, msg:'Jumlah paket minimal 8 ditulis x + y ≥ 8; batas lahan maksimal 20 ditulis 2x + y ≤ 20.' },
  { t:'pg', soal:'Kelas akan menyewa minibus (x) berkapasitas 12 orang dan bus (y) berkapasitas 40 orang. Mereka perlu mengangkut sedikitnya 100 orang dan jumlah kendaraan paling banyak 4. Model yang sesuai adalah …', opsi:['12x + 40y ≤ 100 dan x + y ≥ 4','12x + 40y ≥ 100 dan x + y ≤ 4','12x + 40y ≥ 100 dan x + y ≥ 4','12x + 40y ≤ 100 dan x + y ≤ 4'], j:1, msg:'Kapasitas total harus sedikitnya 100 orang (≥), sementara kendaraan yang disewa paling banyak 4 (≤).' }
];

/* ##############################################################
   #  BAGIAN B — MESIN APLIKASI (umumnya tidak perlu diubah)   #
   ############################################################## */

/* ---- Placeholder gambar otomatis bila aset belum tersedia ---- */
function imgErr(el){
  el.onerror=null;
  const label=(el.alt||'gambar').replace(/[<>&]/g,'').slice(0,20);
  const svg="<svg xmlns='http://www.w3.org/2000/svg' width='220' height='160'><rect width='100%' height='100%' rx='14' fill='#F1F5F9' stroke='#CBD5E1' stroke-width='3' stroke-dasharray='9'/><text x='50%' y='44%' font-size='44' text-anchor='middle'>🖼️</text><text x='50%' y='74%' font-size='15' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='#64748B'>"+label+"</text></svg>";
  el.src="data:image/svg+xml;utf8,"+encodeURIComponent(svg);
}
/* ---- Terapkan CONFIG ke tampilan ---- */
function setTxt(id,v){ const e=document.getElementById(id); if(e) e.textContent=v; }
function setSrc(id,v){ const e=document.getElementById(id); if(e) e.setAttribute('src',v); }
function applyConfig(){
  const C=CONFIG;
  setTxt('cfg-fase',C.fase); setTxt('cfg-judul',C.judul); setTxt('cfg-subjudul',C.subJudul);
  setSrc('cfg-logo',C.logo); setSrc('cfg-bgjudul',C.bgJudul); setTxt('cfg-judul-menu',C.judul);
  setTxt('cfg-mapel',C.mapel); setTxt('cfg-unit',C.unit); setTxt('cfg-subunit',C.subUnit); setTxt('cfg-tp',C.tp);
  setTxt('cfg-nama',C.profil.nama); setTxt('cfg-nama2',C.profil.nama);
  setTxt('cfg-instansi',C.profil.instansi); setTxt('cfg-jenis',C.profil.jenis); setSrc('cfg-foto',C.profil.foto);
  document.title=C.judul+' — MPI';
}

/* ---- 1) SCALING PANGGUNG 16:9 ---- */
const stage = document.getElementById('stage');
function resizeStage(){
  const w = window.innerWidth, h = window.innerHeight;
  const scale = Math.min(w/1280, h/720);
  stage.style.transform = 'scale(' + scale + ')';
  stage.style.setProperty('--stage-inverse-scale',String(1/scale));
  stage.style.setProperty('--tutorial-scale',String(Math.min(1.35,Math.max(1,Math.pow(1/scale,.55)))));
  stage.style.left = ((w - 1280*scale)/2) + 'px';
  stage.style.top  = ((h - 720*scale)/2) + 'px';
}
window.addEventListener('resize', resizeStage); resizeStage();

/* Fallback gulir teks materi untuk Safari iOS yang terkadang tidak menggerakkan
   overflow di dalam panggung yang diskalakan. */
const isAppleTouchDevice=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(isAppleTouchDevice){
  let lessonTouchScroll=null;
  document.addEventListener('touchstart',event=>{
    const scroller=event.target.closest('.belajar-teks-sisi');
    if(!scroller||scroller.scrollHeight<=scroller.clientHeight)return;
    lessonTouchScroll={element:scroller,y:event.touches[0].clientY};
  },{passive:true});
  document.addEventListener('touchmove',event=>{
    if(!lessonTouchScroll)return;
    const touch=event.touches[0],element=lessonTouchScroll.element;
    const inverseScale=parseFloat(getComputedStyle(stage).getPropertyValue('--stage-inverse-scale'))||1;
    const maxScroll=element.scrollHeight-element.clientHeight;
    element.scrollTop=Math.max(0,Math.min(maxScroll,element.scrollTop+(lessonTouchScroll.y-touch.clientY)*inverseScale));
    lessonTouchScroll.y=touch.clientY;
    if(event.cancelable)event.preventDefault();
  },{passive:false});
  const clearLessonTouchScroll=()=>{lessonTouchScroll=null;};
  document.addEventListener('touchend',clearLessonTouchScroll,{passive:true});
  document.addEventListener('touchcancel',clearLessonTouchScroll,{passive:true});
}

/* ---- KUNCI ORIENTASI LANDSCAPE ---- */
const orientationQuery=window.matchMedia?window.matchMedia('(orientation: portrait)'):null;
function syncOrientationGate(){
  const locked=orientationQuery?orientationQuery.matches:window.innerHeight>window.innerWidth;
  const gate=document.getElementById('orientation-lock');
  document.body.classList.toggle('orientation-locked',locked);
  stage.toggleAttribute('inert',locked);
  if(locked)stage.setAttribute('aria-hidden','true');else stage.removeAttribute('aria-hidden');
  if(gate)gate.setAttribute('aria-hidden',String(!locked));
}
syncOrientationGate();
if(orientationQuery){
  if(orientationQuery.addEventListener)orientationQuery.addEventListener('change',syncOrientationGate);
  else if(orientationQuery.addListener)orientationQuery.addListener(syncOrientationGate);
}
window.addEventListener('resize',syncOrientationGate);

/* ---- FULLSCREEN ---- */
let fullscreenNoticeTimer=null;
function kmShowFullscreenMessage(message){
  let notice=document.getElementById('km-fullscreen-status');
  if(!notice){notice=document.createElement('div');notice.id='km-fullscreen-status';notice.className='km-fullscreen-status';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');stage.appendChild(notice);}
  notice.textContent=message;notice.classList.add('visible');
  clearTimeout(fullscreenNoticeTimer);fullscreenNoticeTimer=setTimeout(()=>notice.classList.remove('visible'),3200);
}
function kmSyncFullscreenButtons(){
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement);
  document.querySelectorAll('.km-fullscreen-button').forEach(button=>{
    const label=active?'Keluar dari layar penuh':'Masuk ke layar penuh';
    button.setAttribute('aria-label',label);button.title=label;
    button.innerHTML=active?'<svg class="km-fullscreen-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V3h5M3 3l7 7m11-2V3h-5m5 0-7 7M3 16v5h5m-5 0 7-7m11 2v5h-5m5 0-7-7"/></svg>':'<svg class="km-fullscreen-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M3 3l7 7M16 3h5v5m0-5-7 7M8 21H3v-5m0 5 7-7m6 7h5v-5m0 5-7-7"/></svg>';
  });
}
async function toggleFullscreen(){
  const root=document.documentElement;
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement);
  const change=active?(document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen):(root.requestFullscreen||root.webkitRequestFullscreen||root.msRequestFullscreen);
  if(!change){kmShowFullscreenMessage('Browser ini belum mengizinkan layar penuh lewat tombol. Coba gunakan opsi layar penuh pada browser atau buka MPI di browser lain.');return;}
  try{await change.call(active?document:root);kmSyncFullscreenButtons();}
  catch(error){kmShowFullscreenMessage('Mode layar penuh ditolak browser. Coba buka MPI melalui browser yang mendukung fullscreen.');}
}
document.addEventListener('fullscreenchange',kmSyncFullscreenButtons);
document.addEventListener('webkitfullscreenchange',kmSyncFullscreenButtons);
document.addEventListener('MSFullscreenChange',kmSyncFullscreenButtons);
kmSyncFullscreenButtons();

/* ---- 2) AUDIO ---- */
const MUSIC_CHOICE_KEY='kue-mania-bgm-choice', MUSIC_VOLUME_KEY='kue-mania-bgm-volume';
const MUSIC_TRACKS={market:{title:'Market Stall Sunrise',src:'./asset/audio/Market_Stall_Sunrise.mp3'},bamboo:{title:'Bamboo Stall Sunrise',src:'./asset/audio/Bamboo_Stall_Sunrise.mp3'}};
let bgmChoice='market',savedVolume=1;
try{const storedTrack=localStorage.getItem(MUSIC_CHOICE_KEY);if(MUSIC_TRACKS[storedTrack])bgmChoice=storedTrack;const storedVolume=parseFloat(localStorage.getItem(MUSIC_VOLUME_KEY));if(Number.isFinite(storedVolume))savedVolume=Math.max(0,Math.min(1,storedVolume));}catch(e){}
let soundOn = savedVolume>0, globalVolume = savedVolume;
const AUDIO = {};
function loadAudio(key, src){ try{ const a=new Audio(src); a.preload='auto'; AUDIO[key]=a; }catch(e){} }
function kmActiveScreenId(){const active=document.querySelector('.screen.active');return active?active.id:'scr-judul';}
loadAudio('bgm',MUSIC_TRACKS[bgmChoice].src); if(AUDIO['bgm']) AUDIO['bgm'].loop = true;
loadAudio('gameBgm','./asset/audio/marketsound.mp3'); if(AUDIO['gameBgm']) AUDIO['gameBgm'].loop = true;
loadAudio('klik','./asset/audio/sfx_klik.mp3');
loadAudio('benar','./asset/audio/sfx_benar.mp3');
loadAudio('salah','./asset/audio/sfx_salah.mp3');
loadAudio('orderSuccess','./asset/audio/kamuberhasil.mp3');
loadAudio('orderFailure','./asset/audio/kamubelumberhasil.mp3');
loadAudio('welcome','./asset/audio/selamatdatang.mp3');
loadAudio('transisi','./asset/audio/sfx_transisi.mp3');
loadAudio('bintang','./asset/audio/sfx_bintang.mp3');
function play(key){
  if(!soundOn || globalVolume === 0) return;
  const a = AUDIO[key]; if(!a) return;
  try{ a.volume = globalVolume; if(key !== 'bgm'&&key!=='gameBgm') a.currentTime=0; const p=a.play(); if(p&&p.catch) p.catch(()=>{}); } catch(e){}
}
function kmSyncMusicForScreen(screenId){
  const playing=screenId==='scr-bermain',activeKey=playing?'gameBgm':'bgm',otherKey=playing?'bgm':'gameBgm',active=AUDIO[activeKey],other=AUDIO[otherKey];
  if(other)other.pause();
  if(!active)return;
  active.volume=soundOn?globalVolume:0;
  if(!soundOn||globalVolume===0){active.pause();return;}
  if(active.paused){try{const p=active.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
}
function changeVolume(val){
  globalVolume = parseFloat(val);
  try{localStorage.setItem(MUSIC_VOLUME_KEY,String(globalVolume));}catch(e){}
  if (globalVolume === 0){ soundOn=false; }
  else { soundOn=true; kmSyncMusicForScreen(kmActiveScreenId()); }
  for(let k in AUDIO){ if(AUDIO[k]) AUDIO[k].volume = globalVolume; }
  document.querySelectorAll('.km-volume-slider').forEach(slider=>{if(Number(slider.value)!==globalVolume)slider.value=globalVolume;});
  const label=document.getElementById('km-volume-value');if(label)label.textContent=Math.round(globalVolume*100)+'%';
  const mute=document.getElementById('km-settings-sound');if(mute)mute.textContent=soundOn?'Matikan suara':'Nyalakan suara';
}
function toggleSound(){
  if(soundOn){ soundOn=false; for(let k in AUDIO){ if(AUDIO[k]){ AUDIO[k].volume=0; if(k==='bgm'||k==='gameBgm') AUDIO[k].pause(); } }try{localStorage.setItem(MUSIC_VOLUME_KEY,'0');}catch(e){} }
  else { soundOn=true; globalVolume = globalVolume===0?0.4:globalVolume; for(let k in AUDIO){ if(AUDIO[k]) AUDIO[k].volume=globalVolume; }try{localStorage.setItem(MUSIC_VOLUME_KEY,String(globalVolume));}catch(e){}kmSyncMusicForScreen(kmActiveScreenId()); }
  document.querySelectorAll('.km-volume-slider').forEach(input=>input.value=globalVolume);
  const label=document.getElementById('km-volume-value');if(label)label.textContent=Math.round(globalVolume*100)+'%';
  const mute=document.getElementById('km-settings-sound');if(mute)mute.textContent=soundOn?'Matikan suara':'Nyalakan suara';
}
function pilihMusikLatar(id){const lagu=MUSIC_TRACKS[id];if(!lagu)return;bgmChoice=id;try{localStorage.setItem(MUSIC_CHOICE_KEY,id);}catch(e){}const audio=AUDIO['bgm'];if(audio){audio.pause();audio.src=lagu.src;audio.loop=true;audio.load();audio.volume=soundOn?globalVolume:0;}kmSyncMusicForScreen(kmActiveScreenId());document.querySelectorAll('[data-music-track]').forEach(button=>{const selected=button.dataset.musicTrack===id;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});}
document.addEventListener('click', function(e){
  const t = e.target.closest('[data-sfx]'); if(t && t.getAttribute('data-sfx') !== 'no') play('klik');
});

/* ---- EFEK VISUAL ---- */
function triggerSalah(){ const el=document.getElementById('efek-salah'); if(el){ el.classList.add('nyala'); setTimeout(()=>el.classList.remove('nyala'),50);} }
function showConfetti(){
  const container=document.getElementById('stage');
  const colors=['#E63946','#F4A261','#2ECC71','#E74C3C','#ffffff'];
  for(let i=0;i<60;i++){
    const conf=document.createElement('div'); conf.className='confetti';
    conf.style.left='50%'; conf.style.top='50%';
    conf.style.backgroundColor=colors[Math.floor(Math.random()*colors.length)];
    const angle=Math.random()*Math.PI*2, velocity=100+Math.random()*400;
    conf.style.setProperty('--tx', (Math.cos(angle)*velocity)+'px');
    conf.style.setProperty('--ty', (Math.sin(angle)*velocity-200)+'px');
    if(Math.random()>0.5) conf.style.borderRadius='50%';
    container.appendChild(conf); setTimeout(()=>conf.remove(),1500);
  }
}

/* ---- IDENTITAS ---- */
let infoMurid = { nama:"Murid Hebat", sekolah:"-" };
function mulaiTanpaIdentitas(){ play('bgm'); goMenu(); }
/* FORM IDENTITAS LAMA — pertahankan untuk digunakan kembali bila diperlukan.
function simpanIdentitas(){
  const nm=document.getElementById('in-nama').value.trim();
  const sk=document.getElementById('in-sekolah').value.trim();
  const pesan=document.getElementById('login-pesan');
  if(!nm){ pesan.style.display='block'; return; }
  infoMurid.nama=nm; infoMurid.sekolah=sk||"-";
  closeModal('modal-login'); play('bgm'); goMenu();
}
*/

/* ---- UTIL ---- */
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function getOffset(el, parent){ let top=0,left=0; while(el&&el!==parent){ top+=el.offsetTop; left+=el.offsetLeft; el=el.offsetParent; } return {top,left}; }
function drawLine(el1, el2, containerId){
  const wrap=document.getElementById(containerId);
  if(!wrap) return;
  let svg=wrap.querySelector('.jodoh-svg');
  if(!svg){
    svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('class','jodoh-svg');
    svg.style.position='absolute'; svg.style.top='0'; svg.style.left='0'; svg.style.width='100%'; svg.style.height='100%'; svg.style.pointerEvents='none'; svg.style.zIndex='0';
    wrap.appendChild(svg);
  }
  const o1=getOffset(el1,wrap), o2=getOffset(el2,wrap);
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1', o1.left+el1.offsetWidth); line.setAttribute('y1', o1.top+el1.offsetHeight/2);
  line.setAttribute('x2', o2.left); line.setAttribute('y2', o2.top+el2.offsetHeight/2);
  line.setAttribute('stroke','#27AE60'); line.setAttribute('stroke-width','5'); line.setAttribute('stroke-linecap','round'); line.setAttribute('class','jodoh-line');
  svg.appendChild(line);
}
function setProgress(fillId, labelId, cur, total){ document.getElementById(fillId).style.width=(cur/total*100)+'%'; document.getElementById(labelId).textContent=cur+'/'+total; }
function showFb(id,kind,msg){ const fb=document.getElementById(id); if(!fb) return; fb.className='feedback show '+kind; fb.innerHTML=msg; }

/* ---- ROUTER ---- */
function showScreen(id){
  if(id!=='scr-berlatih')stopEvaluationTimer();
  clearKumpul();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  kmSyncMusicForScreen(id);
  if(id!=='scr-judul') play('transisi'); resizeStage();
}
function goJudul(){ showScreen('scr-judul'); }
function goMenu(){ if(kmState)kmClearSessionTimers(kmState);showScreen('scr-menu');kmSyncTutorialReplayButton(); requestAnimationFrame(()=>kmCenterMenuItem(kmMenuActiveIndex,false)); }

/* ============================================================
   BELAJAR — satu frame: gambar kiri, teks kanan
   ============================================================ */
const belajar = { step:0 };
let guidedDone = new Set();
let belajarSolved = new Set();
let belajarAnsweredChecks = new Set();
const belajarCheckRequirements={0:['materi-0-mini'],1:['materi-1-mini'],2:['materi-2-dhp','materi-2-mini']};
function startBelajar(){ belajar.step=0; guidedDone=new Set(); belajarSolved=new Set(); belajarAnsweredChecks=new Set(); showScreen('scr-belajar'); renderBelajar(); }
function renderBelajar(){
  const total=MATERI.length+GUIDED.length;
  setProgress('belajar-pfill','belajar-plabel', belajar.step+1, total);
  document.getElementById('belajar-prev').textContent = belajar.step===0 ? "☰ Menu" : "◀ Sebelumnya";
  document.getElementById('belajar-next').textContent = belajar.step===total-1 ? "Selesai ✔" : "Selanjutnya ▶";
  document.getElementById('belajar-next').disabled=!belajarSolved.has(belajar.step);
  if(belajar.step>=MATERI.length){ renderGuided(); return; }
  const m=MATERI[belajar.step];
  document.getElementById('belajar-sub').textContent=m.judul;
  let kuisHTML='';
  if(m.kuis){
    const checkId=`materi-${belajar.step}-mini`;
    kuisHTML=`<div class="belajar-kuis">
      <p class="bk-tanya">✨ Ayo Tebak! &nbsp; ${m.kuis.tanya}</p>
      <div class="bk-opsi">
        <button class="btn btn-kuning km-css-generated-extra-041" onclick="cekKuisMini(this, ${m.kuis.j===0}, '${checkId}')">${m.kuis.o[0]}</button>
        <button class="btn btn-kuning km-css-generated-extra-041" onclick="cekKuisMini(this, ${m.kuis.j===1}, '${checkId}')">${m.kuis.o[1]}</button>
      </div></div>`;
  }
  const learningGoal=belajar.step===0?'<div class="belajar-goal-callout"><b>Tujuan pembelajaran</b><p>Kamu akan belajar menyusun model, menggambar grafik, menentukan DHP, dan memilih solusi dari masalah sehari-hari.</p></div>':'';
  document.getElementById('belajar-content').innerHTML = `
    <div class="belajar-frame">
      <div class="belajar-img-sisi"><img src="${m.img}" alt="${m.judul}" onerror="imgErr(this)"></div>
      <div class="belajar-teks-sisi">
        <h2>${m.judul}</h2>
        <div class="belajar-intro">${m.intro}</div>
        ${learningGoal}
        <div class="belajar-isi">${m.isi}</div>
        ${kuisHTML}
      </div>
    </div>`;
  if(belajarSolved.has(belajar.step))document.getElementById('belajar-next').disabled=false;
}
function escapeHTML(value){ return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function renderGuided(){
  const gi=belajar.step-MATERI.length, g=GUIDED[gi];
  document.getElementById('belajar-sub').textContent=g.judul;
  const tokens=g.tokens.map((t,i)=>`<button type="button" class="guide-token" draggable="true" data-token-index="${i}">${escapeHTML(t)}</button>`).join('');
  const gambarSisi=gi>=4?`<div class="guide-chart-aside">${guidedBonarGraphHTML()}</div>`:`<img src="${MATERI[3].img}" alt="Ilustrasi masalah Bonar" onerror="imgErr(this)">`;
  document.getElementById('belajar-content').innerHTML=`<div class="belajar-frame">
    <div class="belajar-img-sisi">${gambarSisi}</div>
    <div class="belajar-teks-sisi"><h2>${g.judul}</h2><div class="belajar-intro">${g.intro}</div>
    <div class="guide-body" id="guide-body">${g.body()}</div>
    <p class="km-css-generated-extra-040">Token jawaban — klik untuk mengisi otomatis atau seret ke kotak:</p>
    <div class="guide-tokens">${tokens}</div>
    <button class="btn btn-biru guide-check" type="button" onclick="checkGuided()">Periksa Jawaban</button>
    <div class="guide-feedback" id="guide-feedback" aria-live="polite"></div></div></div>`;
  document.querySelectorAll('#guide-body .guide-slot').forEach(slot=>{
    slot.addEventListener('click',()=>clearGuideSlot(slot));
    slot.addEventListener('dragover',e=>e.preventDefault());
    slot.addEventListener('drop',e=>{e.preventDefault();const index=e.dataTransfer.getData('text/plain');placeGuideToken(index,slot);});
  });
  document.querySelectorAll('.guide-token').forEach(btn=>{
    btn.addEventListener('click',()=>placeGuideToken(btn.dataset.tokenIndex));
    btn.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',btn.dataset.tokenIndex));
  });
  const next=document.getElementById('belajar-next');
  next.disabled=!guidedDone.has(belajar.step);
  if(guidedDone.has(belajar.step)) document.getElementById('guide-feedback').textContent='✅ Halaman ini sudah diselesaikan.';
}
function placeGuideToken(index, target=null){
  const token=document.querySelector(`.guide-token[data-token-index="${index}"]`);
  if(!token||token.disabled)return;
  const slot=target||Array.from(document.querySelectorAll('#guide-body .guide-slot')).find(s=>!s.dataset.tokenIndex);
  if(!slot)return;
  if(slot.dataset.tokenIndex) clearGuideSlot(slot);
  slot.textContent=token.textContent; slot.dataset.tokenIndex=index; slot.classList.add('filled'); token.disabled=true; play('klik');
}
function clearGuideSlot(slot){
  if(!slot.dataset.tokenIndex)return;
  const token=document.querySelector(`.guide-token[data-token-index="${slot.dataset.tokenIndex}"]`);
  if(token)token.disabled=false;
  slot.textContent='___'; delete slot.dataset.tokenIndex; slot.classList.remove('filled'); slot.classList.remove('guide-wrong');
}
function checkGuided(){
  const slots=Array.from(document.querySelectorAll('#guide-body .guide-slot'));
  const missing=slots.filter(s=>!s.dataset.tokenIndex);
  const wrong=slots.filter(s=>s.dataset.tokenIndex&&s.textContent.trim()!==s.dataset.answer);
  const feedback=document.getElementById('guide-feedback');
  if(!missing.length&&!wrong.length){
    guidedDone.add(belajar.step); feedback.textContent='✅ Tepat! Kamu bisa melanjutkan ke bagian berikutnya.'; feedback.style.color='var(--hijau-tua)';
    document.getElementById('belajar-next').disabled=false; play('benar'); showConfetti();
  } else {
    feedback.textContent=missing.length?`Masih ada ${missing.length} kotak yang belum diisi.`:`Ada ${wrong.length} jawaban yang perlu diperbaiki. Klik kotak untuk mengosongkannya.`;
    feedback.style.color='var(--salah)'; wrong.forEach(s=>s.classList.add('guide-wrong')); play('salah'); triggerSalah();
  }
}
function checkBelajarPageComplete(){
  const step=belajar.step,requirements=belajarCheckRequirements[step];
  if(requirements&&requirements.every(id=>belajarAnsweredChecks.has(id))){
    belajarSolved.add(step);
    const next=document.getElementById('belajar-next');if(next)next.disabled=false;
  }
}
function cekKuisMini(btn, isBenar, checkId=`materi-${belajar.step}-mini`){
  if(!btn||btn.disabled||belajarSolved.has(belajar.step))return;
  play('klik');
  if(isBenar){
    btn.parentNode.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b===btn){b.style.background='var(--hijau-tua)';b.style.color='#fff';b.innerHTML+=' ✔️';}});
    belajarAnsweredChecks.add(checkId);kuisBelajarBenar++;play('benar');showConfetti();checkBelajarPageComplete();
  }else{
    btn.disabled=true;btn.style.background='var(--salah)';btn.style.color='#fff';btn.innerHTML+=' ❌';play('salah');triggerSalah();
  }
}
function belajarNext(){
  const bolehLanjut=belajar.step<MATERI.length?belajarSolved.has(belajar.step):guidedDone.has(belajar.step);
  if(!bolehLanjut)return;
  if(belajar.step < MATERI.length+GUIDED.length-1){ belajar.step++; renderBelajar(); } else kmOpenReflection('study');
}
function belajarPrev(){ if(belajar.step > 0){ belajar.step--; renderBelajar(); } else goMenu(); }

/* ============================================================
   BERMAIN — 10 permainan (jodoh / klik / urut / kumpul / sambung)
   ============================================================ */
let skorBermain=0, main={step:0}, activeGame=null;
function tambahSkor(val){ skorBermain=Math.max(0,skorBermain+val); document.getElementById('skor-bermain-angka').textContent=skorBermain; }
function startBermain(){ main.step=0; skorBermain=0; tambahSkor(0); showScreen('scr-bermain'); renderBermain(); }
function bermainNext(){ if(main.step<dataBermain.length-1){ main.step++; renderBermain(); } else { clearKumpul(); renderSkorBermain(); } }
function bermainPrev(){
  clearKumpul();
  document.querySelector('#scr-bermain .nav-back').textContent="◀ Sebelumnya";
  document.getElementById('bermain-next').textContent="Selanjutnya ▶";
  if(main.step>0){ main.step--; renderBermain(); } else goMenu();
}
function renderBermain(){
  clearKumpul();
  setProgress('bermain-pfill','bermain-plabel', main.step+1, dataBermain.length);
  document.getElementById('bermain-next').disabled=true;
  const game=dataBermain[main.step];
  document.getElementById('bermain-sub').textContent='Permainan '+(main.step+1)+': '+game.sub;
  if(game.t==='jodoh') initJodoh(game);
  else if(game.t==='klik') initKlik(game);
  else if(game.t==='urut') initUrut(game);
  else if(game.t==='kumpul') initKumpul(game);
  else if(game.t==='sambung') initSambung(game);
}
/* ---- JODOH ---- */
function initJodoh(game){
  activeGame={ s:null, c:0, total:game.pairs.length };
  let kHTML='', rHTML='';
  game.pairs.forEach(p=>{ kHTML+=`<div class="pair-item" data-side="kiri" data-n="${p.n}" onclick="handleJodoh(this)">${p.teks}</div>`; });
  shuffle(game.imgs).forEach(p=>{ rHTML+=`<div class="pair-item" data-side="kanan" data-n="${p.n}" onclick="handleJodoh(this)"><img src="${p.i}" class="img-pair" alt="${p.name}" onerror="imgErr(this)"><span>${p.name}</span></div>`; });
  document.getElementById('bermain-content').innerHTML=`<div class="center-col km-css-generated-extra-024"><p class="akt-instruksi">${game.ins}</p><div class="jodoh-wrap" id="jw-main"><div class="jodoh-kol">${kHTML}</div><div class="jodoh-kol">${rHTML}</div></div><div class="feedback" id="play-fb"></div></div>`;
}
function handleJodoh(el){
  if(el.classList.contains('locked')) return;
  if(el.dataset.side==='kiri'){ document.querySelectorAll('#bermain-content [data-side="kiri"]').forEach(x=>x.classList.remove('sel')); el.classList.add('sel'); activeGame.s=el; play('klik'); return; }
  if(!activeGame.s){ showFb('play-fb','no','❌ Pilih kotak di sebelah kiri dahulu.'); return; }
  if(el.dataset.n===activeGame.s.dataset.n){
    play('benar'); tambahSkor(10); showConfetti();
    el.classList.add('locked'); activeGame.s.classList.add('locked'); drawLine(activeGame.s,el,'jw-main');
    activeGame.s.classList.remove('sel'); activeGame.s=null; activeGame.c++;
    showFb('play-fb','ok','✅ <b>Cocok! (+10 poin)</b>');
    if(activeGame.c===activeGame.total){ document.getElementById('bermain-next').disabled=false; showFb('play-fb','ok','🎉 <b>Hebat! Semua berhasil dicocokkan.</b>'); }
  } else {
    play('salah'); tambahSkor(-5); triggerSalah(); el.classList.add('salah'); setTimeout(()=>el.classList.remove('salah'),400);
    showFb('play-fb','no','❌ <b>Belum tepat (-5 poin).</b>');
  }
}
/* ---- KLIK ---- */
function initKlik(game){
  const opsi=shuffle(game.opsi);
  activeGame={ c:0, total:game.opsi.filter(o=>o.b).length };
  let html='';
  opsi.forEach((o,i)=> html+=`<div class="obj-card" id="oc-${i}"><img src="${o.imgPath}" class="img-obj" alt="${o.t}" onerror="imgErr(this)"><span>${o.t}</span></div>`);
  document.getElementById('bermain-content').innerHTML=`<div class="center-col"><p class="akt-instruksi">${game.ins}</p><div class="scene-grid">${html}</div><div class="feedback" id="play-fb"></div></div>`;
  opsi.forEach((o,i)=>{ const el=document.getElementById('oc-'+i); el.onclick=()=>handleKlik(el,o.b,o.msg); });
}
function handleKlik(el,isBenar,msg){
  if(el.classList.contains('benar')||el.classList.contains('salah')) return;
  if(isBenar){
    play('benar'); tambahSkor(20); showConfetti(); el.classList.add('benar'); activeGame.c++;
    showFb('play-fb','ok',`✅ <b>Tepat! (+20 poin)</b><br>${msg}`);
    if(activeGame.c===activeGame.total) document.getElementById('bermain-next').disabled=false;
  } else {
    play('salah'); tambahSkor(-5); el.classList.add('salah'); triggerSalah();
    showFb('play-fb','no',`❌ <b>Kurang tepat (-5 poin).</b><br>${msg}`);
    setTimeout(()=>el.classList.remove('salah'),500);
  }
}
/* ---- URUT ---- */
function initUrut(game){ activeGame={g:game}; do{ activeGame.now=shuffle(game.urut); }while(activeGame.now.join('|')===game.urut.join('|')); drawUrutUI(); }
function drawUrutUI(){
  let items='';
  activeGame.now.forEach((t,i)=>{
    items+=`<div class="urut-item"><span class="num">${i+1}</span><span>${t}</span>
      <button class="btn btn-kuning" onclick="moveUrut(${i},-1)" ${i===0?'disabled':''}>▲</button>
      <button class="btn btn-kuning" onclick="moveUrut(${i},1)" ${i===activeGame.now.length-1?'disabled':''}>▼</button></div>`;
  });
  document.getElementById('bermain-content').innerHTML=`<div class="center-col km-css-generated-extra-039"><p class="akt-instruksi km-css-generated-extra-038">${activeGame.g.ins}</p><div class="km-css-generated-extra-037">${items}</div><button class="btn btn-biru km-css-generated-extra-036" onclick="checkUrut()">Periksa Urutan</button><div class="feedback" id="play-fb"></div></div>`;
}
function moveUrut(i,dir){ play('klik'); const j=i+dir; if(j<0||j>=activeGame.now.length) return; [activeGame.now[i],activeGame.now[j]]=[activeGame.now[j],activeGame.now[i]]; drawUrutUI(); }
function checkUrut(){
  if(activeGame.now.join('|')===activeGame.g.urut.join('|')){ play('benar'); tambahSkor(20); showConfetti(); showFb('play-fb','ok','✅ <b>Urutan tepat! (+20 poin)</b>'); document.getElementById('bermain-next').disabled=false; }
  else { play('salah'); tambahSkor(-5); triggerSalah(); showFb('play-fb','no','❌ <b>Belum tepat (-5 poin).</b> Coba lagi!'); }
}
/* ---- KUMPUL (ketuk berwaktu) ---- */
let kumpulTimer=null, kumpulSpawn=null, kumpulCollected=0, kumpulTime=0, activeKumpul={benar:'',salah:[]};
function clearKumpul(){ if(kumpulTimer){clearInterval(kumpulTimer);kumpulTimer=null;} if(kumpulSpawn){clearInterval(kumpulSpawn);kumpulSpawn=null;} }
function initKumpul(game){
  clearKumpul(); kumpulCollected=0; kumpulTime=30; activeKumpul={ benar:game.benar, salah:game.salah||[] };
  document.getElementById('bermain-content').innerHTML=`
    <div class="center-col km-css-generated-extra-035">
      <p class="akt-instruksi">${game.ins}</p>
      <div class="kumpul-hud"><div class="hud-box hud-time">⏱️ <span id="kumpul-time">30</span> dtk</div><div class="hud-box hud-coll">⭐ Terkumpul: <span id="kumpul-coll">0</span></div></div>
      <div class="kumpul-area" id="kumpul-area"></div>
      <div class="feedback" id="play-fb"></div>
    </div>`;
  kumpulTimer=setInterval(()=>{ kumpulTime--; const t=document.getElementById('kumpul-time'); if(t)t.textContent=kumpulTime; if(kumpulTime<=0) endKumpul(); },1000);
  kumpulSpawn=setInterval(spawnFlag,1200); spawnFlag(); spawnFlag(); spawnFlag();
}
function spawnFlag(){
  const area=document.getElementById('kumpul-area'); if(!area) return;
  const benar=Math.random()<0.6;
  const f=document.createElement('div'); f.className='kumpul-flag';
  const img= benar ? activeKumpul.benar : (activeKumpul.salah.length? activeKumpul.salah[Math.floor(Math.random()*activeKumpul.salah.length)] : activeKumpul.benar);
  f.innerHTML=`<img src="${img}" alt="objek" onerror="imgErr(this)">`;
  const maxX=Math.max(0,area.clientWidth-100), maxY=Math.max(0,area.clientHeight-110);
  f.style.left=(Math.random()*maxX)+'px'; f.style.top=(Math.random()*maxY)+'px';
  f.onclick=()=>tapFlag(f,benar); area.appendChild(f);
  setTimeout(()=>{ if(f.parentNode) f.remove(); },3000);
}
function tapFlag(f,benar){
  if(!f.parentNode) return;
  if(benar){ play('benar'); kumpulCollected++; tambahSkor(5); const c=document.getElementById('kumpul-coll'); if(c)c.textContent=kumpulCollected; f.remove(); }
  else { play('salah'); tambahSkor(-3); triggerSalah(); f.style.filter='grayscale(1) brightness(0.7)'; setTimeout(()=>{ if(f.parentNode) f.remove(); },200); }
}
function endKumpul(){
  clearKumpul();
  const area=document.getElementById('kumpul-area');
  if(area) area.innerHTML=`<div class="km-css-generated-extra-034"><div class="km-css-generated-extra-033">🎉</div><div class="km-css-generated-extra-032">Waktu Habis!</div></div>`;
  showConfetti(); play('bintang');
  showFb('play-fb','ok',`⭐ <b>Kamu mengumpulkan ${kumpulCollected} objek benar!</b> Tekan Selanjutnya ▶`);
  document.getElementById('bermain-next').disabled=false;
}
/* ---- SAMBUNG ---- */
let sambungStep=0, activeSambung=null;
function initSambung(game){ sambungStep=0; activeSambung=game; drawSambung(); }
function drawSambung(){
  const g=activeSambung;
  if(sambungStep>=g.steps.length){
    document.getElementById('bermain-content').innerHTML=`<div class="center-col"><div class="akhir km-css-generated-extra-031"><div class="km-css-generated-extra-030">🎯</div><h2 class="km-css-generated-extra-029">Lengkap!</h2><div class="sambung-lirik km-css-generated-extra-028">${g.hasil}</div><p class="km-css-generated-extra-027">Hebat! Tekan <b>Selanjutnya ▶</b></p></div></div>`;
    return;
  }
  const s=g.steps[sambungStep];
  let btns=''; shuffle([s.benar,...s.salah]).forEach(o=> btns+=`<button class="sambung-btn" onclick="cekSambung(this, ${o===s.benar})">${o}</button>`);
  document.getElementById('bermain-content').innerHTML=`<div class="center-col"><p class="akt-instruksi">${g.ins} (${sambungStep+1}/${g.steps.length})</p><div class="sambung-lirik">${s.prev}</div><div class="sambung-opsi">${btns}</div><div class="feedback" id="play-fb"></div></div>`;
}
function cekSambung(btn,benar){
  document.querySelectorAll('.sambung-btn').forEach(b=>b.style.pointerEvents='none');
  if(benar){
    btn.classList.add('benar'); play('benar'); tambahSkor(10); showConfetti(); showFb('play-fb','ok','✅ <b>Tepat! (+10 poin)</b>');
    sambungStep++;
    setTimeout(()=>{ if(sambungStep>=activeSambung.steps.length) document.getElementById('bermain-next').disabled=false; drawSambung(); },900);
  } else {
    btn.classList.add('salah'); play('salah'); tambahSkor(-5); triggerSalah(); showFb('play-fb','no','❌ <b>Belum tepat (-5 poin).</b> Coba lagi!');
    setTimeout(()=> document.querySelectorAll('.sambung-btn').forEach(b=>{ b.style.pointerEvents='auto'; b.classList.remove('salah'); }),800);
  }
}
function renderSkorBermain(){
  document.getElementById('bermain-sub').textContent='Selesai';
  document.getElementById('bermain-next').disabled=true; play('bintang');
  document.getElementById('bermain-content').innerHTML=`
    <div class="akhir"><h2>🏆 Permainan Selesai!</h2>
      <div class="identitas">${infoMurid.nama} • ${infoMurid.sekolah}</div>
      <p class="km-css-generated-extra-023">Total Skor Bermain Kamu:</p>
      <p class="skor-angka">${skorBermain}</p>
      <div class="km-css-generated-extra-026">
        <button class="btn btn-biru km-css-generated-extra-018" onclick="startBermain()">🔄 Main Lagi</button>
        <button class="btn btn-merah km-css-generated-extra-018" onclick="goMenu()">☰ Menu Utama</button>
      </div></div>`;
}

/* ============================================================
   EVALUASI — 15 soal pilihan ganda dan latihan kontekstual
   ============================================================ */
let latih={ step:0, skor:0, state:[] },evaluationTimerInterval=null;
function stopEvaluationTimer(){if(evaluationTimerInterval){clearInterval(evaluationTimerInterval);evaluationTimerInterval=null;}}
function updateEvaluationTimer(){if(!latih||latih.remainingSeconds==null)return;latih.remainingSeconds=Math.max(0,latih.remainingSeconds-1);const timer=document.getElementById('berlatih-timer');if(timer)timer.textContent=`${String(Math.floor(latih.remainingSeconds/60)).padStart(2,'0')}:${String(latih.remainingSeconds%60).padStart(2,'0')}`;if(latih.remainingSeconds===0){stopEvaluationTimer();latih.timeExpired=true;renderSkorLatih();}}
function kmPrepareEvaluationQuestions(){return shuffle(dtLatih.map(source=>{const q=JSON.parse(JSON.stringify(source));if(q.t==='pg'||q.t==='pg_kompleks'){const correct=q.t==='pg'?new Set([q.j]):new Set(q.j),options=shuffle(q.opsi.map((text,index)=>({text,correct:correct.has(index)})));q.opsi=options.map(option=>option.text);if(q.t==='pg')q.j=options.findIndex(option=>option.correct);else q.j=options.map((option,index)=>option.correct?index:-1).filter(index=>index>=0);}if(q.t==='bs')q.choiceOrder=shuffle([true,false]);if(q.t==='drag_word')q.w=shuffle(q.w);if(q.t==='jodoh'){q.pairs=shuffle(q.pairs);q.imgs=shuffle(q.imgs);}return q;}));}
function startBerlatih(){stopEvaluationTimer();latih={step:0,skor:0,state:[],questions:kmPrepareEvaluationQuestions()};latih.remainingSeconds=latih.questions.length*3*60;latih.questions.forEach((_,i)=>latih.state[i]={done:false,attempted:false,answered:false,correct:false});showScreen('scr-berlatih');renderBerlatih();updateEvaluationTimerDisplay();evaluationTimerInterval=setInterval(updateEvaluationTimer,1000);}
function updateEvaluationTimerDisplay(){const timer=document.getElementById('berlatih-timer');if(timer&&latih.remainingSeconds!=null)timer.textContent=`${String(Math.floor(latih.remainingSeconds/60)).padStart(2,'0')}:${String(latih.remainingSeconds%60).padStart(2,'0')}`;}
function berlatihNext(){ if(latih.step<latih.questions.length){ latih.step++; renderBerlatih(); } }
function berlatihPrev(){
  document.querySelector('#scr-berlatih .nav-back').textContent="◀ Sebelumnya";
  document.getElementById('berlatih-next').textContent="Selanjutnya ▶";
  if(latih.step>0){ latih.step--; renderBerlatih(); } else goMenu();
}
function lockLatih(){ document.querySelectorAll('.opsi, .bs-btn, .opsi-kompleks, .word-btn, .pair-item, #btn-cek').forEach(el=>el.style.pointerEvents='none'); }
function restoreFeedback(q){ const st=latih.state[latih.step];if(st.answered){setTimeout(()=>{showFb('bl-fb',st.correct?'ok':'no',`${st.correct?'✅ <b>Jawaban benar.</b>':'❌ <b>Jawaban kurang tepat.</b>'}<br>${q.msg||''}${st.correct?'':'<br>Kamu tetap bisa melanjutkan ke soal berikutnya.'}`);lockLatih();},50);} }
function renderBerlatih(){
  if(latih.step>=latih.questions.length){ renderSkorLatih(); return; }
  setProgress('berlatih-pfill','berlatih-plabel', latih.step+1, latih.questions.length);
  document.getElementById('berlatih-next').disabled=!latih.state[latih.step].answered;
  const q=latih.questions[latih.step], c=document.getElementById('berlatih-content');
  if(q.t==='pg') r_PG(c,q);
  else if(q.t==='bs') r_BS(c,q);
  else if(q.t==='pg_kompleks') r_PG_Komp(c,q);
  else if(q.t==='drag_word') r_Drag(c,q);
  else if(q.t==='jodoh') r_JodohLatih(c,q);
  restoreFeedback(q);
}
function evLatih(benar){
  const q=latih.questions[latih.step], st=latih.state[latih.step];
  if(st.answered)return;
  st.answered=true;st.correct=!!benar;st.done=!!benar;
  if(benar){latih.skor++;play('benar');showConfetti();showFb('bl-fb','ok',`✅ <b>Benar!</b><br>${q.msg||''}`);}
  else{st.attempted=true;play('salah');triggerSalah();showFb('bl-fb','no',`❌ <b>Kurang tepat.</b><br>${q.msg||''}<br>Kamu tetap bisa melanjutkan ke soal berikutnya.`);}
  document.getElementById('berlatih-next').disabled=false;lockLatih();
}
function r_PG(c,q){
  let opsi=''; const h=['A','B','C','D'];
  q.opsi.forEach((o,i)=> opsi+=`<div class="opsi ${latih.state[latih.step].done && i===q.j ? 'benar':''}" onclick="if(!latih.state[latih.step].answered){ play('klik'); evLatih(${i===q.j}); }"><span class="bul">${h[i]}</span>${o}</div>`);
  c.innerHTML=`<div class="center-col"><div class="soal">${q.soal}</div><div class="opsi-grid">${opsi}</div><div class="feedback" id="bl-fb"></div></div>`;
}
function r_BS(c,q){
  const choices=(q.choiceOrder||[true,false]).map(choice=>`<button class="bs-btn ${choice?'bs-benar':'bs-salah'}" onclick="if(!latih.state[latih.step].answered){ play('klik'); evLatih(${choice===q.j}); }">${choice?'✔ BENAR':'✘ SALAH'}</button>`).join('');
  c.innerHTML=`<div class="center-col"><div class="soal">${q.soal}</div><div class="bs-grid">${choices}</div><div class="feedback" id="bl-fb"></div></div>`;
}
function r_PG_Komp(c,q){
  latih.temp=[]; let opsi=''; const h=['A','B','C','D'];
  q.opsi.forEach((o,i)=> opsi+=`<div class="opsi opsi-kompleks" id="pk-${i}" onclick="toggleKomp(${i})"><span class="bul">${h[i]}</span>${o}</div>`);
  c.innerHTML=`<div class="center-col"><div class="soal">${q.soal}</div><div class="opsi-grid">${opsi}</div><button class="btn btn-biru km-css-generated-extra-025" id="btn-cek" onclick="cekKomp()">Periksa</button><div class="feedback" id="bl-fb"></div></div>`;
}
function toggleKomp(i){ if(latih.state[latih.step].answered) return; const el=document.getElementById(`pk-${i}`); play('klik'); el.classList.toggle('terpilih'); const idx=latih.temp.indexOf(i); if(idx>-1) latih.temp.splice(idx,1); else latih.temp.push(i); }
function cekKomp(){
  const q=latih.questions[latih.step];
  const benar=latih.temp.length===q.j.length && latih.temp.every(v=>q.j.includes(v));
  document.querySelectorAll('.opsi-kompleks').forEach((el,i)=>{ if(q.j.includes(i)) el.classList.add('benar'); });
  evLatih(benar);
}
function r_Drag(c,q){
  let words=''; q.w.forEach((w,i)=> words+=`<button class="word-btn" id="wb-${i}" onclick="tapWord(this, '${w.replace(/'/g,"\\'")}')">${w}</button>`);
  c.innerHTML=`<div class="center-col"><div class="kalimat-drag" id="k-drag">${q.soal}</div><div class="word-pool">${words}</div><button class="btn btn-biru km-css-generated-extra-025" id="btn-cek" onclick="cekDrag()">Periksa</button><div class="feedback" id="bl-fb"></div></div>`;
  setTimeout(()=> document.querySelectorAll('#k-drag .blank-slot').forEach(b=>b.addEventListener('click',()=>tapBlank(b))),50);
}
function tapWord(btn,w){
  if(latih.state[latih.step].answered) return;
  const blanks=Array.from(document.querySelectorAll('#k-drag .blank-slot'));
  const target=blanks.find(b=>!b.classList.contains('terisi'));
  if(target){ play('klik'); target.textContent=w; target.classList.add('terisi'); btn.classList.add('dipakai'); target.dataset.wb=btn.id; }
}
function tapBlank(blank){
  if(latih.state[latih.step].answered || !blank.classList.contains('terisi')) return;
  play('klik'); const btn=document.getElementById(blank.dataset.wb); if(btn) btn.classList.remove('dipakai');
  blank.textContent='___'; blank.classList.remove('terisi'); delete blank.dataset.wb;
}
function cekDrag(){
  const q=latih.questions[latih.step];
  const ans=Array.from(document.querySelectorAll('#k-drag .blank-slot')).map(b=>b.textContent.trim());
  evLatih(ans.join('|')===q.j.join('|'));
}
function r_JodohLatih(c,q){
  activeGame={ s:null, c:0, t:q.pairs.length };
  let k='', r='';
  q.pairs.forEach(p=>{ k+=`<div class="pair-item" data-side="kiri" data-n="${p.n}" onclick="latJodohLatih(this)"><span>${p.t}</span></div>`; });
  q.imgs.forEach(p=>{ r+=`<div class="pair-item" data-side="kanan" data-n="${p.n}" onclick="latJodohLatih(this)"><img src="${p.i}" class="img-pair" alt="${p.name}" onerror="imgErr(this)"><span>${p.name}</span></div>`; });
  c.innerHTML=`<div class="center-col km-css-generated-extra-024"><div class="soal">${q.soal}</div><div class="jodoh-wrap" id="jw-latih"><div class="jodoh-kol">${k}</div><div class="jodoh-kol">${r}</div></div><div class="feedback" id="bl-fb"></div></div>`;
}
function latJodohLatih(el){
  if(latih.state[latih.step].answered || el.classList.contains('locked')) return;
  if(el.dataset.side==='kiri'){ document.querySelectorAll('#berlatih-content [data-side="kiri"]').forEach(x=>x.classList.remove('sel')); el.classList.add('sel'); activeGame.s=el; play('klik'); return; }
  if(!activeGame.s) return;
  if(el.dataset.n===activeGame.s.dataset.n){
    play('klik'); el.classList.add('locked'); activeGame.s.classList.add('locked','benar'); drawLine(activeGame.s,el,'jw-latih');
    activeGame.s.classList.remove('sel'); activeGame.s=null; activeGame.c++;
    if(activeGame.c===activeGame.t) evLatih(true);
  } else { evLatih(false); }
}
function renderSkorLatih(){
  stopEvaluationTimer();
  document.getElementById('berlatih-sub').textContent='Selesai';
  document.getElementById('berlatih-next').disabled=true;
  const total=latih.questions.length, persen=Math.round(latih.skor/total*100);
  let pesan = latih.timeExpired?'Waktu habis. Skor dihitung dari jawaban benar yang sudah kamu kerjakan.':persen>=80?'🎉 <b>Luar biasa! Pemahamanmu sudah sangat baik.</b>' : persen>=50?'Bagus! Ayo pelajari lagi bagian yang belum tepat.' : 'Tetap semangat! Ulangi materi Belajar lalu kerjakan lagi.';
  play('bintang');
  document.getElementById('berlatih-content').innerHTML=`
    <div class="akhir"><h2>Kerja Bagus, Murid Hebat!</h2>
      <div class="identitas">${infoMurid.nama} • ${infoMurid.sekolah}</div>
      <p class="km-css-generated-extra-023">Jawaban benarmu:</p>
      <p class="skor-angka">${latih.skor} <span class="km-css-generated-extra-022">dari ${total}</span></p>
      <p class="km-css-generated-extra-021">Skor Akhir: ${persen}</p>
      <p class="km-css-generated-extra-020">${pesan}</p>
      ${kmReflectionFormHTML('evaluation')}
      <div class="km-css-generated-extra-019">
        <button class="btn btn-biru km-css-generated-extra-018" onclick="startBerlatih()">🔄 Ulangi Ujian</button>
        <button class="btn btn-merah km-css-generated-extra-018" onclick="goMenu()">☰ Menu Utama</button>
      </div></div>`;
}

/* ---- MODAL ---- */
function openModal(id){ document.getElementById(id).classList.add('show'); play('transisi'); }
function closeModal(id){ document.getElementById(id).classList.remove('show'); play('klik'); }
document.querySelectorAll('.modal-bg').forEach(m=>{ m.addEventListener('click', e=>{ if(e.target===m) closeModal(m.id); }); });

/* ---- INISIALISASI ---- */
applyConfig();
/* ============================================================
   EVALUASI — Kalkulasi Rapor Tiga Kategori & Rata-rata Akhir
   ============================================================ */
/* ============================================================
   EVALUASI — Kalkulasi Rapor Tiga Kategori & Rata-rata Akhir
   ============================================================ */
/* ============================================================
   EVALUASI — Kalkulasi Rapor Tiga Kategori & Rata-rata Akhir
   ============================================================ */
const KM_REFLECTION_STORAGE_KEY='kue-mania-reflection-history-v1';
const KM_EMBLEM_STORAGE_KEY='kue-mania-emblem-best-v1';
const KM_EMBLEM_DEFS=[
 {id:'precision',name:'Ketelitian',image:'emblem_ketelitian.png',tagline:'Cermat memeriksa model dan grafik',levels:{A:'Konsisten',B:'Berkembang',C:'Perlu latihan'}},
 {id:'responsibility',name:'Tanggung Jawab',image:'emblem_tanggungjawab.png',tagline:'Menuntaskan pesanan yang diterima',levels:{A:'Tuntas',B:'Terus berusaha',C:'Perlu mencoba lagi'}},
 {id:'empathy',name:'Empati',image:'emblem_empati.png',tagline:'Memilih tawaran sesuai kebutuhan pembeli',levels:{A:'Sangat memahami',B:'Mulai memahami',C:'Perlu mencermati kebutuhan'}}
];
function kmReadBestEmblems(){try{const data=JSON.parse(localStorage.getItem(KM_EMBLEM_STORAGE_KEY)||'{}');return data&&typeof data==='object'?data:{}}catch{return{}}}
function kmGradeRank(grade){return({C:1,B:2,A:3})[grade]||0}
function kmCalculateSessionEmblems(state){const m=state.metrics||{},served=state.servedCount||0,firstFit=m.firstTryMatches||0,errors=m.precisionErrors||0,total=state.buyers.length,precisionA=Math.floor(total*.4),precisionB=Math.ceil(total*1.4),responsibilityB=Math.ceil(total*.6),empathyA=Math.ceil(total*.8),empathyB=Math.ceil(total*.4);const grades={precision:errors<=precisionA?'A':errors<=precisionB?'B':'C',responsibility:served===total?'A':served>=responsibilityB?'B':'C',empathy:firstFit>=empathyA?'A':firstFit>=empathyB?'B':'C'};return KM_EMBLEM_DEFS.map(def=>({id:def.id,name:def.name,icon:def.icon,grade:grades[def.id],level:def.levels[grades[def.id]],detail:def.id==='precision'?`${errors} kali mengoreksi jawaban matematika dalam sesi ${total} pembeli.`:def.id==='responsibility'?`${served} dari ${total} pesanan berhasil diselesaikan.`:`${firstFit} dari ${total} tawaran pertama langsung memenuhi batas kebutuhan.`}));}
function kmSaveBestEmblems(results){if(!results||!results.length)return;const best=kmReadBestEmblems();let changed=false;results.forEach(result=>{if(kmGradeRank(result.grade)>kmGradeRank(best[result.id]?.grade)){best[result.id]={grade:result.grade,level:result.level,updatedAt:new Date().toISOString()};changed=true;}});if(changed){try{localStorage.setItem(KM_EMBLEM_STORAGE_KEY,JSON.stringify(best));}catch{}}}
function kmEmblemMarkup(def,grade,compact=false){const achieved=!!grade;return `<article class="km-emblem-sticker ${achieved?'is-earned':'is-unearned'} ${compact?'is-compact':''} km-grade-${achieved?grade.toLowerCase():'none'}" title="${def.name}: ${achieved?`tingkat ${grade} · ${def.levels[grade]}`:'belum diperoleh'}"><img class="km-emblem-art" src="./asset/img/${def.image}" alt="" loading="lazy" decoding="async"><strong>${def.name}</strong><b>${achieved?grade:'—'}</b>${compact?'':`<small>${achieved?def.levels[grade]:'Belum diperoleh'}</small>`}</article>`;}
function kmSessionEmblemResultHTML(results){if(!results)return'';return `<section class="km-session-emblems"><div><span class="km-eyebrow">LENCANA SESI INI</span><h3>Apresiasi cara kamu bermain</h3></div><div class="km-emblem-row">${results.map(result=>{const def=KM_EMBLEM_DEFS.find(item=>item.id===result.id);return def?`${kmEmblemMarkup(def,result.grade)}<p class="km-emblem-evidence">${escapeHTML(result.detail)}</p>`:''}).join('')}</div><small>Tingkat menggambarkan tindakanmu pada sesi ini dan bukan label tetap. Coba lagi untuk melihat perkembanganmu.</small></section>`;}
function kmEmblemSettingsHTML(){const best=kmReadBestEmblems();return `<section class="km-emblem-settings"><div class="km-settings-section-head"><span class="km-settings-stamp">✦</span><div><span class="km-eyebrow">APRESIASI PERMAINAN</span><h2>Emblem karakter</h2></div></div><p class="km-settings-description">Emblem adalah umpan balik dari tindakan yang tercatat selama bermain. Tingkat terbaik tiap emblem tersimpan di perangkat ini.</p><div class="km-emblem-settings-grid">${KM_EMBLEM_DEFS.map(def=>{const earned=best[def.id];return `<article class="km-emblem-setting-card">${kmEmblemMarkup(def,earned?.grade||'')}<p>${def.id==='precision'?'Ketelitian dinilai dari jumlah koreksi saat menjawab tahap matematika.':def.id==='responsibility'?'Tanggung jawab dinilai dari jumlah pesanan yang berhasil dituntaskan.':`Empati dilihat dari tawaran pertama yang sesuai batas kebutuhan pembeli; ini menilai kecocokan tawaran, bukan niat pemain.`}</p>${earned?`<small>Hasil terbaik tersimpan: ${earned.grade} · ${def.levels[earned.grade]}</small>`:'<small>Selesaikan sesi bermain untuk memperoleh emblem.</small>'}</article>`;}).join('')}</div><p class="km-emblem-disclaimer">A, B, dan C menunjukkan hasil pada aktivitas permainan, bukan penilaian kepribadian murid. Setiap sesi memberi kesempatan untuk berkembang.</p></section>`;}
function kmOpenEmblemDetails(){startProgressBelajar();document.querySelector('#scr-progress .km-progress-emblems')?.scrollIntoView({behavior:'smooth',block:'start'});}
const KM_REFLECTIONS={
 study:{title:'Setelah Belajar',intro:'Ceritakan pemahamanmu setelah menyelesaikan materi dan latihan.',fields:[
  {name:'model',label:'Seberapa paham kamu tentang menyusun model?',type:'radio',options:['Masih bingung','Paham','Sangat paham']},
  {name:'graph',label:'Seberapa paham kamu tentang titik potong dan grafik?',type:'radio',options:['Masih bingung','Paham','Sangat paham']},
  {name:'dhp',label:'Seberapa paham kamu tentang daerah himpunan penyelesaian (DHP)?',type:'radio',options:['Masih bingung','Paham','Sangat paham']},
  {name:'solution',label:'Seberapa paham kamu tentang memilih solusi?',type:'radio',options:['Masih bingung','Paham','Sangat paham']},
  {name:'learned',label:'Apa hal penting yang kamu pelajari?',type:'textarea'},
  {name:'unclear',label:'Bagian apa yang masih membingungkan atau membuatmu penasaran?',type:'textarea'},
  {name:'next',label:'Apa yang akan kamu lakukan berikutnya?',type:'select',options:['Baca ulang materi','Coba contoh lagi','Lanjut bermain']}
 ]},
 play:{title:'Setelah Bermain',intro:'Pikirkan kembali strategi yang kamu gunakan selama sesi bermain.',fields:[
  {name:'hardest',label:'Tahap mana yang paling sulit?',type:'select',options:['Menyusun model','Menentukan titik potong','Menggambar garis','Menentukan DHP','Memilih tawaran']},
  {name:'strategy',label:'Strategi apa yang membantumu menemukan kombinasi kue yang tepat?',type:'textarea'},
  {name:'correction',label:'Apa yang kamu lakukan setelah menemukan kesalahan dalam model atau grafik?',type:'textarea'},
  {name:'responsible',label:'Bagaimana kamu menunjukkan tanggung jawab saat menyelesaikan pesanan?',type:'textarea'},
  {name:'empathy',label:'Bagaimana kamu memastikan tawaranmu sesuai dengan kebutuhan pembeli?',type:'textarea'},
  {name:'different',label:'Jika bermain lagi, hal apa yang ingin kamu coba dengan cara berbeda?',type:'textarea'}
 ]},
 evaluation:{title:'Setelah Evaluasi',intro:'Gunakan hasil evaluasi untuk menentukan langkah belajarmu berikutnya.',fields:[
  {name:'scoreFeeling',label:'Seberapa sesuai skor dengan perkiraanmu?',type:'radio',options:['Lebih rendah','Sesuai','Lebih tinggi']},
  {name:'review',label:'Materi apa yang perlu kamu ulangi?',type:'textarea'},
  {name:'next',label:'Apa langkah belajar berikutnya?',type:'textarea'}
 ]}
};
function kmReadReflectionHistory(){try{const records=JSON.parse(localStorage.getItem(KM_REFLECTION_STORAGE_KEY)||'[]');return Array.isArray(records)?records:[];}catch{return[];}}
function kmReflectionFieldHTML(activity,field){const name=`${activity}-${field.name}`,label=`<span>${escapeHTML(field.label)}</span>`;if(field.type==='radio')return `<fieldset class="km-reflection-field"><legend>${label}</legend><div class="km-reflection-options">${field.options.map((option,index)=>`<label><input type="radio" name="${name}" value="${escapeHTML(option)}"><span>${escapeHTML(option)}</span></label>`).join('')}</div></fieldset>`;if(field.type==='select')return `<label class="km-reflection-field">${label}<select name="${name}"><option value="">Pilih jawaban (opsional)</option>${field.options.map(option=>`<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`).join('')}</select></label>`;return `<label class="km-reflection-field">${label}<textarea name="${name}" rows="2" placeholder="Tulis jawabanmu (opsional)"></textarea></label>`;}
function kmReflectionFormHTML(activity){const config=KM_REFLECTIONS[activity];if(!config)return'';return `<section class="km-reflection-card" aria-labelledby="reflection-title-${activity}"><div class="km-reflection-heading"><span class="km-settings-stamp">✎</span><div><span class="km-eyebrow">REFLEKSI DIRI · OPSIONAL</span><h3 id="reflection-title-${activity}">${config.title}</h3></div></div><p>${config.intro}</p><form data-reflection-form="${activity}" onsubmit="return false"><div class="km-reflection-fields">${config.fields.map(field=>kmReflectionFieldHTML(activity,field)).join('')}</div><div class="km-reflection-actions"><button type="button" class="km-reflection-save" onclick="kmSaveReflection('${activity}')">Simpan refleksi</button><button type="button" class="km-reflection-skip" onclick="kmSkipReflection()">Lewati</button></div><small class="km-reflection-note">Jawaban tidak wajib diisi. Refleksi yang disimpan hanya tersimpan di perangkat ini.</small></form></section>`;}
function kmOpenReflection(activity){const config=KM_REFLECTIONS[activity],content=document.getElementById('reflection-content');if(!config||!content)return;content.innerHTML=`<div class="km-reflection-page">${kmReflectionFormHTML(activity)}</div>`;showScreen('scr-refleksi');}
function kmSaveReflection(activity){const config=KM_REFLECTIONS[activity],form=document.querySelector(`[data-reflection-form="${activity}"]`);if(!config||!form)return;const answers=config.fields.map(field=>{const selected=form.querySelector(`[name="${activity}-${field.name}"]:checked`),input=selected||form.querySelector(`[name="${activity}-${field.name}"]`);return{label:field.label,value:input?String(input.value||'').trim():''};}).filter(answer=>answer.value);if(!answers.length){const note=form.querySelector('.km-reflection-note');if(note)note.textContent='Isi satu atau lebih jawaban untuk menyimpan. Pilih Lewati jika ingin keluar tanpa menyimpan.';return;}const records=kmReadReflectionHistory();records.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,activity,title:config.title,createdAt:new Date().toISOString(),answers});try{localStorage.setItem(KM_REFLECTION_STORAGE_KEY,JSON.stringify(records));}catch{const message=form.querySelector('.km-reflection-note');if(message)message.textContent='Penyimpanan perangkat penuh. Hapus sebagian data situs lalu coba lagi.';return;}goMenu();}
function kmSkipReflection(){goMenu();}
function kmReflectionRecordsHTML(activity){const titles={study:'Setelah Belajar',play:'Setelah Bermain',evaluation:'Setelah Evaluasi'},records=kmReadReflectionHistory().filter(record=>record.activity===activity),body=records.length?records.map(record=>{const date=new Date(record.createdAt),when=Number.isNaN(date.getTime())?'Tanggal tidak diketahui':date.toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}),answers=(record.answers||[]).length?(record.answers||[]).map(answer=>`<li><b>${escapeHTML(answer.label)}</b><span>${escapeHTML(answer.value)}</span></li>`).join(''):'<li>Refleksi disimpan tanpa jawaban.</li>';return `<article class="km-reflection-record"><header><strong>${escapeHTML(record.title||titles[activity])}</strong><time>${when}</time></header><ul>${answers}</ul></article>`;}).join(''):`<p class="km-reflection-empty">Belum ada catatan refleksi ${titles[activity].toLowerCase()}.</p>`;return body;}
function kmReflectionHistoryHTML(){return `<section id="km-reflection-history" class="km-reflection-history"><div class="km-settings-section-head"><span class="km-settings-stamp">✎</span><div><span class="km-eyebrow">CATATAN PRIBADI</span><h2>Catatan Refleksi</h2></div></div><p class="km-settings-description">Refleksi tersimpan di perangkat dan browser ini saja.</p><div class="km-reflection-filters" role="tablist" aria-label="Pilih kategori catatan refleksi"><button type="button" class="km-reflection-filter is-active" role="tab" aria-selected="true" data-reflection-filter="study" onclick="kmFilterReflectionHistory('study')">Setelah Belajar</button><button type="button" class="km-reflection-filter" role="tab" aria-selected="false" data-reflection-filter="play" onclick="kmFilterReflectionHistory('play')">Setelah Bermain</button><button type="button" class="km-reflection-filter" role="tab" aria-selected="false" data-reflection-filter="evaluation" onclick="kmFilterReflectionHistory('evaluation')">Setelah Evaluasi</button></div><div class="km-reflection-record-list" role="tabpanel" data-reflection-records>${kmReflectionRecordsHTML('study')}</div></section>`;}
function kmFilterReflectionHistory(activity){if(!['study','play','evaluation'].includes(activity))return;const section=document.getElementById('km-reflection-history');if(!section)return;section.querySelectorAll('[data-reflection-filter]').forEach(button=>{const selected=button.dataset.reflectionFilter===activity;button.classList.toggle('is-active',selected);button.setAttribute('aria-selected',String(selected));});const records=section.querySelector('[data-reflection-records]');if(records)records.innerHTML=kmReflectionRecordsHTML(activity);}
function kmOpenReflectionHistory(){startProgressBelajar();document.querySelector('#scr-progress .km-progress-reflections')?.scrollIntoView({behavior:'smooth',block:'start'});}
function kmActivityScores(){const studyTotal=Math.max(1,MATERI.length),playTotal=250,evalTotal=Math.max(1,dtLatih.length),study=Math.min(100,Math.round(kuisBelajarBenar/studyTotal*100)),playScore=Math.max(0,Math.min(playTotal,skorBermain)),playPct=Math.round(playScore/playTotal*100),evalScore=Math.max(0,Math.min(evalTotal,latih.skor)),evalPct=Math.round(evalScore/evalTotal*100);return{study:{score:kuisBelajarBenar,total:MATERI.length,pct:study},play:{score:playScore,total:playTotal,pct:playPct,orders:kmCompleted||0,ordersTotal:kmLastSessionTotal},evaluation:{score:evalScore,total:dtLatih.length,pct:evalPct},average:Math.round((study+playPct+evalPct)/3)};}
function kmSetProgressBar(id,value){const bar=document.getElementById(id);if(bar)bar.style.width=Math.max(0,Math.min(100,value))+'%';}
function startPengaturan(){showScreen('scr-pengaturan');renderPengaturan();}
function startProgressBelajar(){showScreen('scr-progress');renderProgressBelajar();}
function startEvaluasi(){startPengaturan();}
function startTentang(){setTxt('km-about-name',CONFIG.profil.nama);setTxt('km-about-school',CONFIG.profil.instansi+' · '+CONFIG.profil.jenis);showScreen('scr-tentang');}
function renderPengaturan(){const content=document.getElementById('evaluasi-content'),title=document.querySelector('#scr-pengaturan .judul-bar');if(!content)return;if(title){title.childNodes[0].textContent='Pengaturan';const subtitle=title.querySelector('small');if(subtitle)subtitle.textContent='Musik dan volume';}content.innerHTML=`<div class="km-settings-grid"><section class="km-settings-audio"><div class="km-settings-section-head"><span class="km-settings-stamp">♫</span><div><span class="km-eyebrow">SUASANA LAPAK</span><h2>Musik dan volume</h2></div></div><p class="km-settings-description">Pilih irama untuk menemani kegiatanmu. Volume bisa diatur kapan saja.</p><div class="km-track-list"><button type="button" class="km-track-choice ${bgmChoice==='market'?'selected':''}" data-music-track="market" aria-pressed="${bgmChoice==='market'}"><span class="km-track-symbol">☀</span><span class="km-track-copy"><strong>Market Stall Sunrise</strong><small>Hangat dan ramai seperti pasar pagi</small></span><span class="km-track-check">✓</span></button><button type="button" class="km-track-choice ${bgmChoice==='bamboo'?'selected':''}" data-music-track="bamboo" aria-pressed="${bgmChoice==='bamboo'}"><span class="km-track-symbol">♫</span><span class="km-track-copy"><strong>Bamboo Stall Sunrise</strong><small>Tenang dengan suasana bambu</small></span><span class="km-track-check">✓</span></button></div><div class="km-volume-heading"><div><strong>Volume musik</strong><span>Atur keras-lembut suara latar</span></div><b id="km-volume-value">${Math.round(globalVolume*100)}%</b></div><input class="km-volume-slider" id="km-settings-volume" type="range" min="0" max="1" step="0.05" value="${globalVolume}" aria-label="Volume musik"><div class="km-volume-actions"><span>🔈 Pelan</span><button type="button" id="km-settings-sound" class="km-sound-toggle">${soundOn?'Matikan suara':'Nyalakan suara'}</button><span>Keras 🔊</span></div></section></div>`;content.querySelectorAll('[data-music-track]').forEach(button=>button.addEventListener('click',()=>pilihMusikLatar(button.dataset.musicTrack)));const slider=document.getElementById('km-settings-volume');if(slider)slider.addEventListener('input',event=>changeVolume(event.currentTarget.value));const mute=document.getElementById('km-settings-sound');if(mute)mute.addEventListener('click',toggleSound);}
function renderProgressBelajar(){const p=kmActivityScores(),content=document.getElementById('km-progress-content'),title=document.querySelector('#scr-progress .judul-bar');if(!content)return;if(title){title.childNodes[0].textContent='Progress Belajar';const subtitle=title.querySelector('small');if(subtitle)subtitle.textContent='Ringkasan hasil, emblem, dan refleksi';}content.innerHTML=`<div class="km-progress-grid"><section class="km-progress-panel km-progress-summary"><div class="km-settings-section-head"><span class="km-settings-stamp km-stamp-green">↗</span><div><span class="km-eyebrow">RAPOR DAN CAPAIAN</span><h2>Progres belajar</h2></div></div><p class="km-settings-description">Ringkasan hasil dari tiga kegiatan Kue Mania.</p><div class="km-score-list"><div class="km-score-row"><div class="km-score-row-top"><span><i class="km-score-dot km-dot-study"></i><strong>Belajar</strong></span><b>${p.study.pct}%</b></div><div class="km-score-track"><i id="progress-study-fill"></i></div><small>${p.study.score} dari ${p.study.total} kuis materi</small></div><div class="km-score-row"><div class="km-score-row-top"><span><i class="km-score-dot km-dot-play"></i><strong>Bermain</strong></span><b>${p.play.pct}%</b></div><div class="km-score-track"><i id="progress-play-fill"></i></div><small>${p.play.score} dari ${p.play.total} poin · ${p.play.orders} dari ${p.play.ordersTotal} pesanan sesi terakhir</small></div><div class="km-score-row"><div class="km-score-row-top"><span><i class="km-score-dot km-dot-eval"></i><strong>Evaluasi</strong></span><b>${p.evaluation.pct}%</b></div><div class="km-score-track"><i id="progress-eval-fill"></i></div><small>${p.evaluation.score} dari ${p.evaluation.total} soal latihan</small></div></div><div class="km-final-score"><span>Nilai rata-rata</span><strong>${p.average}</strong><small>Gabungan Belajar, Bermain, dan Evaluasi</small></div></section><div class="km-progress-panel km-progress-emblems">${kmEmblemSettingsHTML()}</div><div class="km-progress-panel km-progress-reflections">${kmReflectionHistoryHTML()}</div></div>`;kmSetProgressBar('progress-study-fill',p.study.pct);kmSetProgressBar('progress-play-fill',p.play.pct);kmSetProgressBar('progress-eval-fill',p.evaluation.pct);}/* ===== KUE MANIA — vertical slice SPtLDV ===== */
const kmOrders=[
 {name:'Bu Rina',avatar:'👩🏻',items:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Onde-onde',emoji:'🟤',price:3000}],qty:{a:1,b:1,c:4,op:'≥'},budget:{a:2000,b:3000,c:15000,op:'≤'},choices:[[3,2],[1,1],[6,2],[0,6]]},
 {name:'Pak Budi',avatar:'👨🏽',items:[{name:'Lemper',emoji:'🍙',price:4000},{name:'Klepon',emoji:'🟢',price:2000}],qty:{a:1,b:1,c:5,op:'≤'},budget:{a:4000,b:2000,c:16000,op:'≤'},choices:[[3,1],[6,0],[0,8],[4,4]]},
 {name:'Mbak Sari',avatar:'👩🏾',items:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Lemper',emoji:'🍙',price:4000}],qty:{a:1,b:1,c:5,op:'≥'},budget:{a:2000,b:4000,c:16000,op:'≤'},choices:[[5,1],[1,3],[4,3],[0,5]]},
 {name:'Kak Dimas',avatar:'🧑🏻',items:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Onde-onde',emoji:'🟤',price:3000}],qty:{a:1,b:1,c:7,op:'≤'},budget:{a:2000,b:3000,c:18000,op:'≤'},choices:[[3,2],[6,4],[0,7],[8,0]]},
 {name:'Bu Tuti',avatar:'👵🏻',items:[{name:'Lemper',emoji:'🍙',price:4000},{name:'Klepon',emoji:'🟢',price:2000}],qty:{a:1,b:1,c:4,op:'≥'},budget:{a:4000,b:2000,c:14000,op:'≤'},choices:[[1,4],[1,1],[4,2],[0,8]]},
 {name:'Pola 6',avatar:'',items:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Onde-onde',emoji:'🟤',price:3000}],qty:{a:1,b:1,c:4,op:'>'},budget:{a:2000,b:3000,c:18000,op:'<'},choices:[[3,2],[2,2],[6,2],[0,6]]},
 {name:'Pola 7',avatar:'',items:[{name:'Onde-onde',emoji:'🟤',price:3000},{name:'Lemper',emoji:'🍙',price:4000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:3000,b:4000,c:18000,op:'≤'},choices:[[6,0],[2,3],[3,4],[0,6]]},
 {name:'Pola 8',avatar:'',items:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Lemper',emoji:'🍙',price:4000}],qty:{a:1,b:1,c:8,op:'≤'},budget:{a:2000,b:4000,c:20000,op:'<'},choices:[[4,2],[10,0],[0,5],[5,3]]},
 {name:'Pola 9',avatar:'',items:[{name:'Lemper',emoji:'🍙',price:4000},{name:'Onde-onde',emoji:'🟤',price:3000}],qty:{a:1,b:1,c:7,op:'<'},budget:{a:4000,b:3000,c:24000,op:'≤'},choices:[[3,2],[7,0],[4,3],[0,9]]},
 {name:'Pola 10',avatar:'',items:[{name:'Onde-onde',emoji:'🟤',price:3000},{name:'Klepon',emoji:'🟢',price:2000}],qty:{a:1,b:1,c:6,op:'≥'},budget:{a:3000,b:2000,c:18000,op:'<'},choices:[[4,2],[4,1],[5,3],[0,10]]}
];
let kmState=null,kmMoney=0,kmViral=0,kmCompleted=0,kmLastServed=null,kmOutcomeTimer=null,kmLastSessionTotal=5;
const kmPhases=['model','simple','intercepts','graph','shade','offer'];
const KM_FIRST_ARRIVAL_DELAY=500,KM_ARRIVAL_INTERVAL=120000,KM_QUICK_ARRIVAL_DELAY=500,KM_BUYER_WAIT_LIMIT=300000,KM_ANGRY_LEAVE_DELAY=1100,KM_WAIT_VIRAL_PENALTY=3;
const KM_SCORE_STAGE_WEIGHTS={model:.20,simplify:.15,intercepts:.20,graph:.20,dhp:.15,offer:.10},KM_SCORE_STAGE_ERROR_FRACTION=.25;
const kmCustomers=[
 {customerKey:'Bu Rina',name:'Bu Rina',avatar:'👩🏻',customerIndex:0},
 {customerKey:'Pak Budi',name:'Pak Budi',avatar:'👨🏽',customerIndex:1},
 {customerKey:'Mbak Sari',name:'Mbak Sari',avatar:'👩🏾',customerIndex:2},
 {customerKey:'Kak Dimas',name:'Kak Dimas',avatar:'🧑🏻',customerIndex:3},
 {customerKey:'Bu Tuti',name:'Bu Tuti',avatar:'👵🏻',customerIndex:4}
];
const kmAssetName={ 'Bu Rina':'burina.png','Kak Dimas':'kakdimas.png','Mbak Sari':'mbaksari.png','Bu Tuti':'bututi.png','Pak Budi':'pakbudi.png','Klepon':'klepon.png','Onde-onde':'ondeonde.png','Lemper':'lemper.png' };
Object.assign(kmAssetName,{'Ote-ote':'oteote.png','Wajik':'wajik.png','Kue lapis':'lapis.png','Pastel':'pastel.png','Getuk':'getuk.png','Dadar gulung':'dadargulung.png'});
function kmAssetImage(name,className,alt){const file=kmAssetName[name];return file?`<img class="${className}" src="./asset/img/${file}" alt="${kmEscape(alt||name)}" draggable="false">`:kmEscape(name);}
const kmOrderTemplates=kmOrders.map((order,index)=>({...order,templateIndex:index}));
const KM_LEVELS={
 level1:{id:'level1',title:'Level 1 · Pemula',buyerCount:3,rule:'≤ dan ≥',cakes:[{name:'Klepon',emoji:'🟢',price:2000},{name:'Onde-onde',emoji:'🟤',price:3000},{name:'Lemper',emoji:'🍙',price:4000}]},
 level2:{id:'level2',title:'Level 2 · Menantang',buyerCount:4,rule:'< dan >',cakes:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Wajik',emoji:'🟫',price:2000},{name:'Kue lapis',emoji:'🟩',price:3000}]},
 level3:{id:'level3',title:'Level 3 · Mahir',buyerCount:5,rule:'≤, ≥, <, dan >',cakes:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Getuk',emoji:'🟣',price:2000},{name:'Dadar gulung',emoji:'🟢',price:3000}]}
};
const KM_LEVEL_PROGRESS_KEY='kue-mania-unlocked-levels-v1';
const KM_LEVEL_COMPLETION_KEY='kue-mania-completed-levels-v1';
function kmReadUnlockedLevels(){try{const saved=JSON.parse(localStorage.getItem(KM_LEVEL_PROGRESS_KEY)||'[]');return new Set(['level1',...(Array.isArray(saved)?saved:[])]);}catch{return new Set(['level1']);}}
function kmReadCompletedLevels(){let completed=new Set();try{const saved=JSON.parse(localStorage.getItem(KM_LEVEL_COMPLETION_KEY)||'[]');if(Array.isArray(saved))completed=new Set(saved);}catch{}const unlocked=kmReadUnlockedLevels();if(unlocked.has('level2'))completed.add('level1');if(unlocked.has('level3'))completed.add('level2');return completed;}
function kmMarkLevelComplete(levelId){const completed=kmReadCompletedLevels();completed.add(levelId);try{localStorage.setItem(KM_LEVEL_COMPLETION_KEY,JSON.stringify([...completed]));}catch{}kmSyncLevelUnlockCards();}
function kmUnlockLevel(levelId){const unlocked=kmReadUnlockedLevels();if(unlocked.has(levelId))return;unlocked.add(levelId);try{localStorage.setItem(KM_LEVEL_PROGRESS_KEY,JSON.stringify([...unlocked]));}catch{}kmSyncLevelUnlockCards();}
function kmSyncLevelUnlockCards(){const unlocked=kmReadUnlockedLevels(),completed=kmReadCompletedLevels();document.querySelectorAll('[data-level-card]').forEach(card=>{const levelId=card.dataset.levelCard,locked=!unlocked.has(levelId),note=card.querySelector('.km-level-lock-note'),action=card.querySelector('.km-level-action'),badge=card.querySelector('.km-level-completion');card.disabled=locked;card.classList.toggle('is-locked',locked);if(note){note.hidden=!locked;note.textContent=locked?`Selesaikan ${levelId==='level2'?'Level 1':'Level 2'} dengan berhasil untuk membuka.`:'';}if(badge){badge.hidden=!completed.has(levelId);badge.textContent=completed.has(levelId)?'Tuntas':'';}if(action){action.textContent=locked?'Terkunci':`Pilih Level ${levelId.slice(-1)} ›`;}});}
const KM_LEVEL_DATABASES={
 level1:kmOrders.slice(0,5),
 level2:[
  {name:'Pesanan 1',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Wajik',emoji:'🟫',price:2000}],qty:{a:1,b:1,c:4,op:'>'},budget:{a:1000,b:2000,c:7000,op:'<'},answer:[4,1]},
  {name:'Pesanan 2',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:3,op:'>'},budget:{a:1000,b:3000,c:9000,op:'<'},answer:[3,1]},
  {name:'Pesanan 3',items:[{name:'Wajik',emoji:'🟫',price:2000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:4,op:'>'},budget:{a:2000,b:3000,c:15000,op:'<'},answer:[4,1]},
  {name:'Pesanan 4',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Wajik',emoji:'🟫',price:2000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:1000,b:2000,c:9000,op:'<'},answer:[5,1]},
  {name:'Pesanan 5',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:4,op:'>'},budget:{a:1000,b:3000,c:9000,op:'<'},answer:[4,1]},
  {name:'Pesanan 6',items:[{name:'Wajik',emoji:'🟫',price:2000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:2000,b:3000,c:15000,op:'<'},answer:[4,2]},
  {name:'Pesanan 7',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Wajik',emoji:'🟫',price:2000}],qty:{a:1,b:1,c:6,op:'>'},budget:{a:1000,b:2000,c:9000,op:'<'},answer:[6,1]},
  {name:'Pesanan 8',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:1000,b:3000,c:9000,op:'<'},answer:[5,1]},
  {name:'Pesanan 9',items:[{name:'Wajik',emoji:'🟫',price:2000},{name:'Kue lapis',emoji:'🟩',price:3000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:2000,b:3000,c:15000,op:'<'},answer:[4,2]},
  {name:'Pesanan 10',items:[{name:'Ote-ote',emoji:'🟠',price:1000},{name:'Wajik',emoji:'🟫',price:2000}],qty:{a:1,b:1,c:7,op:'>'},budget:{a:1000,b:2000,c:10000,op:'<'},answer:[7,1]}
 ],
 level3:[
  {name:'Pesanan 1',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Getuk',emoji:'🟣',price:2000}],qty:{a:1,b:1,c:4,op:'≥'},budget:{a:1000,b:2000,c:8000,op:'≤'},answer:[2,2]},
  {name:'Pesanan 2',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:6,op:'<'},budget:{a:1000,b:3000,c:6000,op:'≥'},answer:[2,2]},
  {name:'Pesanan 3',items:[{name:'Getuk',emoji:'🟣',price:2000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:4,op:'>'},budget:{a:2000,b:3000,c:12000,op:'≤'},answer:[4,1]},
  {name:'Pesanan 4',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Getuk',emoji:'🟣',price:2000}],qty:{a:1,b:1,c:7,op:'≤'},budget:{a:1000,b:2000,c:5000,op:'>'},answer:[2,2]},
  {name:'Pesanan 5',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:5,op:'≥'},budget:{a:1000,b:3000,c:9000,op:'<'},answer:[5,1]},
  {name:'Pesanan 6',items:[{name:'Getuk',emoji:'🟣',price:2000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:6,op:'<'},budget:{a:2000,b:3000,c:12000,op:'≥'},answer:[2,3]},
  {name:'Pesanan 7',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Getuk',emoji:'🟣',price:2000}],qty:{a:1,b:1,c:5,op:'>'},budget:{a:1000,b:2000,c:9000,op:'≤'},answer:[5,1]},
  {name:'Pesanan 8',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:7,op:'≤'},budget:{a:1000,b:3000,c:9000,op:'>'},answer:[4,2]},
  {name:'Pesanan 9',items:[{name:'Getuk',emoji:'🟣',price:2000},{name:'Dadar gulung',emoji:'🟢',price:3000}],qty:{a:1,b:1,c:5,op:'≥'},budget:{a:2000,b:3000,c:15000,op:'<'},answer:[4,1]},
  {name:'Pesanan 10',items:[{name:'Pastel',emoji:'🥟',price:1000},{name:'Getuk',emoji:'🟣',price:2000}],qty:{a:1,b:1,c:8,op:'<'},budget:{a:1000,b:2000,c:10000,op:'≥'},answer:[4,3]}
 ]
};
const kmLevelTemplates=Object.fromEntries(Object.entries(KM_LEVEL_DATABASES).map(([levelId,orders])=>[levelId,orders.map((order,index)=>({...order,templateIndex:index}))]));
const kmPreviousOrderByCustomer=new Map();
let kmSelectedLevelId=null;
const KM_PLAY_TUTORIAL_KEY='kue-mania-play-tutorial-complete';
let kmTutorialReturnTimer=null;
const kmTutorialCopy={
 buyer:'Klik pembeli yang memiliki ikon uang untuk membuka pesanannya.',
 readChat:'Baca pesan pembeli. Setelah selesai, klik area pesan ini untuk lanjut ke tombol memasukkan model.',
 openModel:'Klik “Masukkan model persamaan” pada chat penjual.',
 model:'',
 simple:'',
 confirmModel:'Modelnya sudah benar. Tekan OK untuk melanjutkan percakapan.',
 readOffer:'Baca balasan penjual, lalu klik tombol Cari penawaran terbaik yang disorot untuk mulai menghitung.',
 openOffer:'Klik “Cari penawaran terbaik” untuk mulai menggambar grafik.',
 intercepts:'',
 graph:'',
 shade:'',
 offer:'',
 waitHandover:'Kue sedang bergerak ke meja pesanan. Tunggu sampai tombol serahkan muncul.',
 handover:'Kue pesanan sudah disiapkan. Klik “Serahkan” untuk mengantarkannya kepada pembeli.'
};
function kmTutorialEquation(c){const term=(coefficient,variable)=>coefficient===0?'':`${coefficient===1?'':coefficient}${variable}`;return `${term(c.a,'x')}${c.a&&c.b?' + ':''}${term(c.b,'y')} ${c.op} ${kmFmt(c.c)}`;}
function kmTutorialMessage(step){
 const o=kmState&&kmState.selected;
 if(!o)return kmTutorialCopy[step]||'Ikuti bagian yang disorot.';
 if(step==='model'){
  const qtySign=o.qty.op,budgetSign=o.budget.op;
  return `Misalkan <b>x = jumlah ${o.items[0].name}</b> dan <b>y = jumlah ${o.items[1].name}</b>.<br>Susun batas jumlah dari permintaan ${qtySign==='≥'?'minimal':'maksimal'} ${o.qty.c} kue: <b>x + y ${qtySign} ${o.qty.c}</b>.<br>Susun biaya dari harga tiap kue: <b>${o.items[0].price}x + ${o.items[1].price}y ${budgetSign} ${o.budget.c}</b>. Kata “maksimal” berarti gunakan ≤.`;
 }
 if(step==='simple'){
  const cs=kmGraphConstraints(o);
  return `Batas jumlah tetap: <b>${kmTutorialEquation(cs[0])}</b>.<br>Untuk biaya, ubah rupiah menjadi ribuan dengan membagi <b>semua suku dan ruas kanan</b> dengan 1.000: <b>${kmTutorialEquation({a:o.budget.a,b:o.budget.b,c:o.budget.c,op:o.budget.op})}</b> menjadi <b>${kmTutorialEquation(cs[1])}</b>.`;
 }
 if(step==='intercepts'){
  const cs=kmGraphConstraints(o);
  const substitution=(c,index)=>{const eq=kmTutorialEquation({...c,op:'='}),xTerm=c.a===1?'x':`${c.a}x`,yTerm=c.b===1?'y':`${c.b}y`,xZeroFirst=c.a===1?'0':`${c.a}(0)`,yZeroTerm=c.b===1?'0':`${c.b}(0)`;return `<b>Garis ${index+1}: ${eq}</b><br>• Untuk potong sumbu-y, tetapkan x = 0: ${xZeroFirst} + ${yTerm} = ${c.c} → ${yTerm} = ${c.c} → <b>y = ${kmFmt(c.c/c.b)}</b>, jadi titiknya (0, ${kmFmt(c.c/c.b)}).<br>• Untuk potong sumbu-x, tetapkan y = 0: ${xTerm} + ${yZeroTerm} = ${c.c} → ${xTerm} = ${c.c} → <b>x = ${kmFmt(c.c/c.a)}</b>, jadi titiknya (${kmFmt(c.c/c.a)}, 0).`;};
  return `${substitution(cs[0],0)}<br><br>${substitution(cs[1],1)}<br><br>Angka 0 pada tabel sudah disediakan. Isikan nilai y atau x hasil substitusi pada kotak yang kosong.`;
 }
 if(step==='graph'){
  const pts=kmRequiredPoints(o).map((p,i)=>`titik ${i+1} <b>(${kmFmt(p.x)}, ${kmFmt(p.y)})</b>`);
  return `Gunakan titik potong yang sudah kamu hitung untuk menggambar dua garis batas.<br>Garis 1 (${kmTutorialEquation({...kmGraphConstraints(o)[0],op:'='})}): klik ${pts[0]} lalu ${pts[1]}.<br>Garis 2 (${kmTutorialEquation({...kmGraphConstraints(o)[1],op:'='})}): klik ${pts[2]} lalu ${pts[3]}.`;
 }
 if(step==='shade'){const checks=kmGraphConstraints(o).map((c,i)=>{const truth=c.op==='≤'?0<=c.c:0>=c.c;return `Garis ${i+1} (${kmTutorialEquation(c)}): 0 ${c.op} ${c.c} bernilai <b>${truth?'benar':'salah'}</b>, jadi pilih arsiran yang ${truth?'memuat':'tidak memuat'} titik (0, 0).`;});return `Uji titik (0, 0) dengan mengganti x dan y menjadi 0 pada tiap batas:<br>${checks.join('<br>')}<br>DHP adalah irisan sisi yang memenuhi kedua pertidaksamaan.`;}
 if(step==='offer')return `Periksa setiap tawaran (x, y) pada kedua batas. Contoh (3, 2): jumlahnya 3 + 2 = 5 kue dan biayanya ${kmFmt(o.items[0].price/1000)}(3) + ${kmFmt(o.items[1].price/1000)}(2) ribu rupiah. Cocokkan hasilnya dengan batas jumlah dan anggaran, lalu pilih tawaran bilangan bulat nonnegatif yang ada di DHP.`;
 return kmTutorialCopy[step]||'Ikuti bagian yang disorot.';
}
function kmTutorialWasCompleted(){try{return localStorage.getItem(KM_PLAY_TUTORIAL_KEY)==='1';}catch(e){return false;}}
function kmTutorialMarkCompleted(){try{localStorage.setItem(KM_PLAY_TUTORIAL_KEY,'1');}catch(e){}kmSyncTutorialReplayButton();}
function kmSyncTutorialReplayButton(){const button=document.getElementById('km-replay-tutorial');if(button)button.hidden=!kmTutorialWasCompleted();}
function kmReplayTutorial(){kmMenuActiveIndex=1;startBermain(false,true);}
function kmTutorialRemoveLayer(){const layer=document.getElementById('km-tutorial-layer');if(layer)layer.remove();}
function kmTutorialSetStep(step){if(!kmState||!kmState.tutorial||!kmState.tutorial.active)return;kmState.tutorial.step=step;kmState.tutorial.acknowledged=false;requestAnimationFrame(kmTutorialRender);}
function kmTutorialTarget(step){
 if(step==='buyer')return document.querySelector('#bermain-content .km-buyer:not(.km-buyer-angry)');
 if(step==='readChat')return document.querySelector('#bermain-content .km-buyer-bubble');
 if(step==='openModel')return document.getElementById('km-open-model-action');
 if(step==='model'||step==='simple')return document.querySelector('#bermain-content .km-inline-task');
 if(step==='confirmModel')return document.querySelector('#bermain-content .km-dialog-modelDone footer .km-action');
 if(step==='readOffer')return document.querySelector('#bermain-content #km-open-offer-action')||document.querySelector('#bermain-content .km-seller-bubble');
 if(step==='openOffer')return document.getElementById('km-open-offer-action');
 if(step==='intercepts')return document.querySelector('#bermain-content .km-dialog-intercepts');
 if(step==='graph')return document.querySelector('#bermain-content .km-dialog-graph');
 if(step==='shade')return document.querySelector('#bermain-content .km-dialog-shade');
 if(step==='offer')return document.querySelector('#bermain-content .km-dialog-offer');
 if(step==='waitHandover')return document.querySelector('#bermain-content .km-handoff');
 if(step==='handover')return document.querySelector('#bermain-content .km-handover-button');
 return null;
}
function kmTutorialRender(){
 const tutorial=kmState&&kmState.tutorial;
 if(!tutorial||!tutorial.active){kmTutorialRemoveLayer();return;}
 let layer=document.getElementById('km-tutorial-layer');
 if(!layer){layer=document.createElement('div');layer.id='km-tutorial-layer';layer.className='km-tutorial-layer';stage.appendChild(layer);}
 const step=tutorial.step;
 if(step==='intro'||step==='introValues'||step==='ending'){
  const ending=step==='ending';
  const values=step==='introValues',welcome='Selamat datang! Aku penjual Kue Mania Mantap. Aku menjual aneka kue tradisional Indonesia. Hari ini hari pertama lapak ini buka. Bantu aku mencarikan tawaran yang sesuai untuk pembeli, ya!',valuesCopy='Saat melayani, kita perlu menerapkan <span class="km-tutorial-highlight">ketelitian</span> saat memeriksa model dan grafik, <span class="km-tutorial-highlight">tanggung jawab</span> untuk menuntaskan pesanan, serta <span class="km-tutorial-highlight">empati</span> dalam memahami kebutuhan pembeli. Permainan akan memberi emblem sebagai umpan balik atas tindakanmu selama sesi.',copy=ending?'Kamu sudah paham tata cara menjual kue tradisional di toko kami. Silakan mulai bermain untuk melanjutkan.':values?valuesCopy:welcome;
  const actions=ending?'<button type="button" class="km-tutorial-primary" onclick="kmTutorialGoToMenu()">Kembali ke menu bermain</button><small>Menu akan terbuka otomatis sebentar lagi.</small>':`<button type="button" class="km-tutorial-primary" onclick="kmTutorialContinue()">${values?'Mulai tutorial':'Lanjut'}</button><button type="button" class="km-tutorial-skip" onclick="kmTutorialSkip()">Lewati</button>`;
  layer.innerHTML=`<div class="km-tutorial-full-dim"></div><section class="km-tutorial-scene ${ending?'is-ending':''}" role="dialog" aria-modal="true" aria-live="polite"><div class="km-tutorial-avatar"><img src="./asset/img/penjualtutor.png" alt="Penjual Kue Mania"></div><div class="km-tutorial-dialog"><strong>Penjual Kue Mania</strong><p>${copy}</p><div class="km-tutorial-actions">${actions}</div></div></section>`;
  return;
 }
 const target=kmTutorialTarget(step);
 const stageRect=stage.getBoundingClientRect(),scaleX=stageRect.width/1280,scaleY=stageRect.height/720;
 const inverse=parseFloat(getComputedStyle(stage).getPropertyValue('--tutorial-scale'))||1;
 let x=0,y=0,w=1280,h=720,hasTarget=!!target;
 if(target){const rect=target.getBoundingClientRect(),pad=10*inverse;x=Math.max(0,(rect.left-stageRect.left)/scaleX-pad);y=Math.max(0,(rect.top-stageRect.top)/scaleY-pad);w=Math.min(1280-x,rect.width/scaleX+pad*2);h=Math.min(720-y,rect.height/scaleY+pad*2);}
 const right=Math.max(0,1280-x-w),bottom=Math.max(0,720-y-h);
 const title=step==='buyer'?'Pilih pembeli':step==='readChat'?'Baca pesanan':step==='openModel'?'Buka pesanan':step==='model'?'Susun model':step==='simple'?'Sederhanakan model':step==='confirmModel'?'Lanjutkan chat':step==='readOffer'?'Baca balasan':step==='openOffer'?'Cari penawaran':step==='intercepts'?'Titik potong':step==='graph'?'Gambar grafik':step==='shade'?'Tentukan DHP':step==='offer'?'Pilih tawaran':step==='waitHandover'?'Antarkan kue':step==='handover'?'Serahkan pesanan':'Perhatikan langkah ini';
 const message=hasTarget?kmTutorialMessage(step):step==='buyer'?'Menunggu pembeli pertama tiba di salah satu jalur.':(kmTutorialCopy[step]||'Tunggu hingga bagian berikutnya muncul.');
 const tipWidth=Math.min((step==='intercepts'?520:390)*inverse,1280-44*inverse),tipHeight=(step==='intercepts'?420:300)*inverse,margin=16*inverse;
 const gap=18*inverse,leftSpace=x,rightSpace=1280-(x+w),below=hasTarget?720-(y+h):720,above=hasTarget?y:0;
 let tipLeft=hasTarget?Math.max(margin,Math.min(1280-tipWidth-margin,x+w/2-tipWidth/2)):(1280-tipWidth)/2;
 let tipTop=Math.max(margin,720-tipHeight-margin),side=null;
 if(hasTarget&&below>=tipHeight+gap)tipTop=Math.min(720-tipHeight-margin,y+h+gap);
 else if(hasTarget&&above>=tipHeight+gap)tipTop=Math.max(margin,y-tipHeight-gap);
 else if(hasTarget&&(leftSpace>=tipWidth+gap||rightSpace>=tipWidth+gap)){
  side=leftSpace>=tipWidth+gap&&(rightSpace<tipWidth+gap||leftSpace>=rightSpace)?'left':'right';
  tipLeft=side==='left'?Math.max(margin,x-tipWidth-gap):Math.min(1280-tipWidth-margin,x+w+gap);
  tipTop=Math.max(margin,Math.min(720-tipHeight-margin,y+h/2-tipHeight/2));
 }else if(hasTarget)tipTop=Math.max(margin,Math.min(720-tipHeight-margin,y+h/2-tipHeight/2));
 const helper=`<p>${message}</p>`;
 const hitArea=step==='readChat'&&hasTarget?`<button type="button" class="km-tutorial-target-hit" aria-label="Lanjut dari pesan pembeli" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" onclick="kmTutorialContinue()"></button>`:'';
 const shields=hasTarget?`<svg class="km-tutorial-shield-mask" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1280V720H0Z M${x} ${y}H${x+w}V${y+h}H${x}Z" fill="rgba(9,12,12,.72)" fill-rule="evenodd"/></svg><div class="km-tutorial-shield km-tutorial-shield-hit" style="left:0;top:0;width:1280px;height:${y}px"></div><div class="km-tutorial-shield km-tutorial-shield-hit" style="left:0;top:${y}px;width:${x}px;height:${h}px"></div><div class="km-tutorial-shield km-tutorial-shield-hit" style="left:${x+w}px;top:${y}px;width:${right}px;height:${h}px"></div><div class="km-tutorial-shield km-tutorial-shield-hit" style="left:0;top:${y+h}px;width:1280px;height:${bottom}px"></div>`:'<div class="km-tutorial-shield" style="left:0;top:0;width:1280px;height:720px"></div>';
 layer.innerHTML=`${shields}${hasTarget?`<div class="km-tutorial-outline" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`:''}${hitArea}<section class="km-tutorial-tip km-tutorial-tip-${step}" style="left:${tipLeft}px;top:${tipTop}px;width:${tipWidth}px" role="status"><small>KENALAN DENGAN LAPAK</small><strong>${title}</strong>${helper}<div class="km-tutorial-actions"><button type="button" class="km-tutorial-skip" onclick="kmTutorialSkip()">Lewati tutorial</button></div></section>`;
}
function kmTutorialContinue(){const tutorial=kmState&&kmState.tutorial;if(!tutorial||!tutorial.active)return;if(tutorial.step==='intro'){kmTutorialSetStep('introValues');return;}if(tutorial.step==='introValues'){kmTutorialSetStep('buyer');return;}if(tutorial.step==='readChat'&&kmState.sellerAck)kmTutorialSetStep('openModel');}
function kmTutorialSkip(){if(!kmState||!kmState.tutorial||!kmState.tutorial.active)return;kmTutorialMarkCompleted();kmTutorialRemoveLayer();kmClearSessionTimers(kmState);startBermain(true,false,true);}
function kmTutorialGoToMenu(){kmTutorialMarkCompleted();clearTimeout(kmTutorialReturnTimer);kmTutorialReturnTimer=null;kmTutorialRemoveLayer();if(kmState)kmClearSessionTimers(kmState);showScreen('scr-menu');requestAnimationFrame(()=>kmCenterMenuItem(1,false));}
function kmTutorialFinish(){if(!kmState||!kmState.tutorial||!kmState.tutorial.active)return;kmTutorialMarkCompleted();kmState.tutorial.step='ending';kmTutorialRender();clearTimeout(kmTutorialReturnTimer);kmTutorialReturnTimer=setTimeout(kmTutorialGoToMenu,7000);}
function kmShuffle(list){const shuffled=list.slice();for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}return shuffled;}
function kmOpenLevelSelect(){kmMenuActiveIndex=1;kmSyncLevelUnlockCards();showScreen('scr-level');}
function kmChooseLevel(levelId){if(!KM_LEVELS[levelId]||!kmReadUnlockedLevels().has(levelId))return;kmSelectedLevelId=levelId;startBermain(false,false,false,levelId);}
function kmRandomOrderAssignment(customers,templates,levelId){
 const assign=(index,available,result)=>{
  if(index>=customers.length)return result;
  const previous=kmPreviousOrderByCustomer.get(`${levelId}:${customers[index].customerKey}`);
  for(const templateIndex of kmShuffle(available)){
   if(previous===templateIndex)continue;
   const next=assign(index+1,available.filter(value=>value!==templateIndex),result.concat(templateIndex));
   if(next)return next;
  }
  return null;
 };
 const indices=templates.map(template=>template.templateIndex);
 return assign(0,indices,[])||kmShuffle(indices);
}
function kmOfferChoices(order){const answer=order.answer||((order.choices||[]).find(point=>kmFeasible({x:point[0],y:point[1]},kmGraphConstraints(order)))||[1,1]);const wrong=order.choices?order.choices.filter(point=>point[0]!==answer[0]||point[1]!==answer[1]):kmShuffle(Array.from({length:121},(_,index)=>[index%11,Math.floor(index/11)]).filter(point=>(point[0]!==answer[0]||point[1]!==answer[1])&&!kmFeasible({x:point[0],y:point[1]},kmGraphConstraints(order)))).slice(0,3);return kmShuffle([answer,...wrong.slice(0,3)]);}
function kmLater(state,callback,delay){
 const timer=setTimeout(()=>{state.timers.delete(timer);if(kmState===state)callback();},delay);state.timers.add(timer);return timer;
}
function kmClearSessionTimers(state){if(!state||!state.timers)return;state.timers.forEach(timer=>clearTimeout(timer));state.timers.clear();if(state.clockTicker){clearInterval(state.clockTicker);state.clockTicker=null;}}
function kmClearBuyerWait(state,buyer){if(buyer&&buyer.waitTimer){clearTimeout(buyer.waitTimer);state.timers.delete(buyer.waitTimer);buyer.waitTimer=null;}}
function kmWaitTimeText(deadline){const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;}
function kmUpdateWaitClocks(state){if(kmState!==state)return;document.querySelectorAll('[data-wait-clock]').forEach(clock=>{const buyer=state.buyers.find(item=>String(item.id)===clock.dataset.waitClock);if(buyer)clock.textContent=state.tutorial&&state.tutorial.active?'Tutorial':kmWaitTimeText(buyer.deadline||Date.now());});}
function kmPromoteLane(state,slot){
 if(state.lanes[slot])return;
 const index=state.queue.findIndex(buyer=>buyer.queueLane===slot&&buyer.status==='waiting');
 if(index<0)return;
 const next=state.queue.splice(index,1)[0];next.slot=slot;state.lanes[slot]=next;
}
function kmCompleteSessionIfResolved(state){if(state.resolved>=state.buyers.length){state.done=true;state.arrivalsComplete=true;kmClearSessionTimers(state);if(!(state.tutorial&&state.tutorial.active)){if(state.servedCount===state.buyers.length){kmMarkLevelComplete(state.level.id);if(state.level.id==='level1')kmUnlockLevel('level2');if(state.level.id==='level2')kmUnlockLevel('level3');}state.emblemResults=kmCalculateSessionEmblems(state);kmSaveBestEmblems(state.emblemResults);}}}
function kmPlaceArrivingBuyer(state,buyer){
 const openSlots=state.lanes.map((value,index)=>value?null:index).filter(index=>index!==null);
 let slot;
 if(openSlots.length)slot=openSlots[Math.floor(Math.random()*openSlots.length)];
 else{
  const lengths=[0,1,2].map(i=>state.queue.filter(item=>item.queueLane===i).length),shortest=Math.min(...lengths),candidates=[0,1,2].filter(i=>lengths[i]===shortest);
  slot=candidates[Math.floor(Math.random()*candidates.length)];
 }
 buyer.slot=slot;buyer.queueLane=slot;buyer.status='waiting';buyer.arrivedAt=Date.now();buyer.deadline=buyer.arrivedAt+(state.tutorial&&state.tutorial.active?86400000:KM_BUYER_WAIT_LIMIT);
 if(state.lanes[slot])state.queue.push(buyer);else state.lanes[slot]=buyer;
 if(!(state.tutorial&&state.tutorial.active))buyer.waitTimer=kmLater(state,()=>kmTimeoutBuyer(state,buyer),KM_BUYER_WAIT_LIMIT);
}
function kmScheduleBuyerArrivals(state){
 if(state.arrivalsComplete||state.arrivalIndex>=state.buyers.length){state.arrivalsComplete=true;return;}
 const delay=state.arrivalIndex===0?KM_FIRST_ARRIVAL_DELAY:KM_ARRIVAL_INTERVAL;
 const timer=kmLater(state,()=>{
  if(state.arrivalTimer===timer)state.arrivalTimer=null;
  if(state.done)return;
  const buyer=state.buyers[state.arrivalIndex++];kmPlaceArrivingBuyer(state,buyer);kmRender();kmScheduleBuyerArrivals(state);
 },delay);
 state.arrivalTimer=timer;
}
function kmExpediteNextBuyer(state,buyer){
 if(!state||state.tutorial&&state.tutorial.active||state.arrivalsComplete||state.arrivalIndex>=state.buyers.length||!state.arrivalTimer||!buyer||!buyer.arrivedAt)return;
 if(Date.now()-buyer.arrivedAt>=KM_ARRIVAL_INTERVAL)return;
 clearTimeout(state.arrivalTimer);state.timers.delete(state.arrivalTimer);state.arrivalTimer=null;
 const timer=kmLater(state,()=>{
  if(state.arrivalTimer===timer)state.arrivalTimer=null;
  if(state.done||state.arrivalsComplete||state.arrivalIndex>=state.buyers.length)return;
  const next=state.buyers[state.arrivalIndex++];kmPlaceArrivingBuyer(state,next);kmRender();kmScheduleBuyerArrivals(state);
 },KM_QUICK_ARRIVAL_DELAY);
 state.arrivalTimer=timer;
}
function kmTimeoutBuyer(state,buyer){
 if(!['waiting','active'].includes(buyer.status)||state.pendingServe&&state.pendingServe.buyer===buyer)return;
 buyer.waitTimer=null;buyer.status='angry';kmViral-=KM_WAIT_VIRAL_PENALTY;play('orderFailure');
 if(state.selected===buyer){state.selected=null;state.phase='idle';state.dialog=null;state.sellerAck=false;state.offerInvite=false;state.inputs={};state.stockNotice=null;}
 state.feedback=`${buyer.name} menunggu terlalu lama lalu pergi. Viral −${KM_WAIT_VIRAL_PENALTY}.`;state.feedbackBad=true;
 kmSetText('km-viral',kmViral);kmRender();kmShowOutcome('failure','PEMBELI PERGI',[`Poin viral −${KM_WAIT_VIRAL_PENALTY}`,`${buyer.name} terlalu lama menunggu.`]);
 kmLater(state,()=>{
  if(buyer.status!=='angry')return;
  const slot=buyer.slot,wasInLane=state.lanes[slot]===buyer;
  if(wasInLane)state.lanes[slot]=null;else state.queue=state.queue.filter(item=>item!==buyer);
  buyer.status='left';state.left++;state.resolved++;
  if(wasInLane)kmPromoteLane(state,slot);
  kmCompleteSessionIfResolved(state);kmRender();
 },KM_ANGRY_LEAVE_DELAY);
}
function kmFormatMoney(n){return 'Rp'+Math.round(n).toLocaleString('id-ID')+',00';}
function kmConstraintText(c){return `${c.a}x + ${c.b}y ${c.op} ${c.c}`;}
function kmInterceptTableMarkup(c,i){const xKey=`cut${i}x`,yKey=`cut${i}y`,yValue=kmValue(yKey)||'…',xValue=kmValue(xKey)||'…';return `<div class="km-help km-intercept-card"><b>Garis ${i+1}: ${kmConstraintText(c)}</b><table class="km-intercept-table"><thead><tr><th>x</th><th>y</th><th></th><th>Titik potong</th></tr></thead><tbody><tr><td><span class="km-given-zero">0</span></td><td><input aria-label="Nilai y saat x sama dengan 0, garis ${i+1}" data-km-input="${yKey}" onfocus="kmSetActiveInput('${yKey}')" value="${yValue==='…'?'':yValue}" oninput="kmSetInput('${yKey}',this.value)" placeholder="Isi jawabanmu"></td><td class="km-intercept-arrow">➜</td><td class="km-intercept-result" data-km-output="${yKey}">(0, ${yValue})</td></tr><tr><td><input aria-label="Nilai x saat y sama dengan 0, garis ${i+1}" data-km-input="${xKey}" onfocus="kmSetActiveInput('${xKey}')" value="${xValue==='…'?'':xValue}" oninput="kmSetInput('${xKey}',this.value)" placeholder="Isi jawabanmu"></td><td><span class="km-given-zero">0</span></td><td class="km-intercept-arrow">➜</td><td class="km-intercept-result" data-km-output="${xKey}">(${xValue}, 0)</td></tr></tbody></table></div>`;}
function kmModelConstraint(c){return {a:c.a,b:c.b,c:c.c,op:c.op};}
function kmGraphConstraints(o){return [o.qty,{a:o.budget.a/1000,b:o.budget.b/1000,c:o.budget.c/1000,op:o.budget.op}];}
function kmBuyerText(o){const [a,b]=o.items,qtyText={'≥':`sekurang-kurangnya ${o.qty.c}`,'≤':`paling banyak ${o.qty.c}`,'>':`lebih dari ${o.qty.c}`,'<':`kurang dari ${o.qty.c}`},budgetText=o.budget.op==='<'?`Uang yang harus kukeluarkan kurang dari ${kmFormatMoney(o.budget.c)}`:o.budget.op==='>'?`Uang yang harus kukeluarkan lebih dari ${kmFormatMoney(o.budget.c)}`:o.budget.op==='≥'?`Uang yang harus kukeluarkan sekurang-kurangnya ${kmFormatMoney(o.budget.c)}`:`Uang yang harus kukeluarkan paling banyak ${kmFormatMoney(o.budget.c)}`;return `Aku ingin membeli ${a.name} dan ${b.name}. Jumlah totalnya harus ${qtyText[o.qty.op]} kue. ${budgetText}. Bisa bantu pilih kombinasi yang pas?`;}
function startBermain(skipTutorial=false,replayTutorial=false,suppressWelcome=false,chosenLevelId=null){
 if(arguments.length===0){kmOpenLevelSelect();return;}
 kmClearSessionTimers(kmState);
 kmMoney=0;kmViral=0;kmCompleted=0;kmLastServed=null;skorBermain=0;
 const showTutorial=replayTutorial||(!skipTutorial&&!kmTutorialWasCompleted());
 const requestedLevelId=chosenLevelId||kmSelectedLevelId||'level1',levelId=showTutorial?'level1':requestedLevelId,level=KM_LEVELS[levelId]||KM_LEVELS.level1,templates=kmLevelTemplates[levelId];kmLastSessionTotal=level.buyerCount;
 const tutorialCustomer=kmCustomers.find(customer=>customer.customerKey==='Bu Rina');
 const customers=showTutorial?[tutorialCustomer]:kmShuffle(kmCustomers).slice(0,level.buyerCount),assignment=showTutorial?[0]:kmRandomOrderAssignment(customers,templates,levelId);
 const buyers=customers.map((customer,index)=>{const order={...templates[assignment[index]],choices:kmOfferChoices(templates[assignment[index]])};return{...order,...customer,id:index,status:'scheduled',slot:-1,queueLane:-1,waitTimer:null,offerAttempts:0,emblemOfferRecorded:false,scorePenalties:{}};});
 buyers.forEach(buyer=>kmPreviousOrderByCustomer.set(`${levelId}:${buyer.customerKey}`,buyer.templateIndex));
 const stock=Object.fromEntries(level.cakes.map(cake=>[cake.name,20]));
 kmState={level,lanes:[null,null,null],queue:[],selected:null,phase:'idle',dialog:null,workStep:'model',sellerAck:false,offerInvite:false,inputs:{},feedback:'',feedbackBad:false,clicks:[],shades:[null,null],buyers,arrivalIndex:0,arrivalsComplete:false,resolved:0,left:0,servedCount:0,scoreAccrued:0,metrics:{precisionErrors:0,offerMismatches:0,firstTryMatches:0},done:false,pendingServe:null,timers:new Set(),stock,stockNotice:null,tutorial:showTutorial?{active:true,step:'intro'}:null};
 showScreen('scr-bermain');if(!suppressWelcome)play('welcome');kmRender();if(showTutorial)kmTutorialRender();kmScheduleBuyerArrivals(kmState);kmState.clockTicker=setInterval(()=>kmUpdateWaitClocks(kmState),1000);
}
function bermainNext(){startBermain();}
function bermainPrev(){goMenu();}
function kmChooseBuyer(slot){const buyer=kmState&&kmState.lanes[slot];if(!buyer||buyer.status==='angry'||kmState.done||kmState.selected===buyer)return;if(kmState.selected&&kmState.selected!==buyer){kmState.feedback='Selesaikan pesanan yang sedang aktif dahulu.';kmState.feedbackBad=false;kmRender();return;}kmState.selected=buyer;buyer.status='active';kmState.phase='chat';kmState.dialog=null;kmState.workStep='model';kmState.sellerAck=false;kmState.offerInvite=false;kmState.inputs={};kmState.feedback='';kmState.feedbackBad=false;kmState.clicks=[];kmState.shades=[null,null];play('klik');kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('readChat');setTimeout(()=>{if(kmState&&kmState.selected===buyer&&kmState.phase==='chat'){kmState.sellerAck=true;kmRender();}},720);}
function kmOpenDialog(which){if(!kmState||!kmState.selected)return;kmState.dialog=which;if(which==='offer'&&kmState.workStep==='modelDone')kmState.workStep='intercepts';kmState.feedback='';kmState.feedbackBad=false;kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep(which==='model'?'model':'intercepts');}
function kmCloseDialog(){if(!kmState||kmState.tutorial&&kmState.tutorial.active)return;kmState.dialog=null;kmState.feedback='';kmState.feedbackBad=false;kmRender();}
function kmSetInput(key,value){kmState.inputs[key]=value;const output=document.querySelector(`[data-km-output="${key}"]`);if(output){const shown=value.trim()||'…';output.textContent=key.endsWith('y')?`(0, ${shown})`:`(${shown}, 0)`;}}
function kmSetActiveInput(key){if(!kmState)return;kmState.activeInput=key;document.querySelectorAll('[data-km-input]').forEach(el=>el.classList.toggle('km-input-active',el.dataset.kmInput===key));}
function kmTokenPress(token){if(!kmState)return;let key=kmState.activeInput||'modelQty',input=document.querySelector(`[data-km-input="${key}"]`);if(!input){input=document.querySelector('[data-km-input]');if(!input)return;key=input.dataset.kmInput;}let start=input.selectionStart===null?input.value.length:input.selectionStart,end=input.selectionEnd===null?input.value.length:input.selectionEnd,value=input.value;if(token==='clear'){value='';start=0;}else if(token==='back'){if(start===end&&start>0)start--;value=value.slice(0,start)+value.slice(end);}else{value=value.slice(0,start)+token+value.slice(end);start+=token.length;}input.value=value;kmSetInput(key,value);kmSetActiveInput(key);input.focus();input.setSelectionRange(start,start);}
function kmTokenKeyboard(kind){const digits=['0','1','2','3','4','5','6','7','8','9'],symbols=kind==='number'?[',','.']:['x','y','+','-','≤','≥','<','>'];return `<div class="km-token-bank" aria-label="Token keyboard"><strong>Token Keyboard</strong><div class="km-token-buttons"><div class="km-token-row km-token-digits">${digits.map(v=>`<button type="button" class="km-token-button" onmousedown="event.preventDefault()" onclick="kmTokenPress('${v}')">${v}</button>`).join('')}</div><div class="km-token-row km-token-symbols">${symbols.map(v=>`<button type="button" class="km-token-button" onmousedown="event.preventDefault()" onclick="kmTokenPress('${v}')">${v}</button>`).join('')}<button type="button" class="km-token-button km-token-utility" onmousedown="event.preventDefault()" onclick="kmTokenPress('back')" aria-label="Hapus satu karakter">⌫</button><button type="button" class="km-token-button km-token-clear" onmousedown="event.preventDefault()" onclick="kmTokenPress('clear')">C</button></div></div></div>`;}
function kmValue(key){return kmEscape(kmState.inputs[key]||'');}
function kmEscape(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function kmCurrentScoreStage(){return({model:'model',simple:'simplify',intercepts:'intercepts',graph:'graph',shade:'dhp',offer:'offer'})[kmState?.workStep]||null;}
function kmApplyScoreStagePenalty(){const state=kmState,buyer=state?.selected,stage=kmCurrentScoreStage();if(!state||!buyer||!stage||state.tutorial?.active)return 0;buyer.scorePenalties=buyer.scorePenalties||{};const stageMaximum=250/state.level.buyerCount*KM_SCORE_STAGE_WEIGHTS[stage],alreadyLost=buyer.scorePenalties[stage]||0,loss=Math.min(stageMaximum-alreadyLost,stageMaximum*KM_SCORE_STAGE_ERROR_FRACTION);buyer.scorePenalties[stage]=alreadyLost+loss;return loss;}
function kmFormatPoints(value){return Number(value.toFixed(1)).toLocaleString('id-ID',{maximumFractionDigits:1});}
function kmFeedback(message,bad){kmState.feedback=message;kmState.feedbackBad=!!bad;if(bad){if(kmState&&! (kmState.tutorial&&kmState.tutorial.active))kmState.metrics.precisionErrors++;const scoreLoss=kmApplyScoreStagePenalty();kmViral-=3;play('orderFailure');const box=document.querySelector('#bermain-content .km-feedback');if(box){box.textContent=message;box.classList.toggle('bad',true);}kmSetText('km-viral',kmViral);const outcomeLines=[];if(scoreLoss)outcomeLines.push(`Jatah skor tahap ini −${kmFormatPoints(scoreLoss)} poin`);outcomeLines.push('Poin viral −3','Periksa kembali langkah dan coba lagi.');kmShowOutcome('failure','BELUM BERHASIL',outcomeLines);return;}play('benar');const box=document.querySelector('#bermain-content .km-feedback');if(box){box.textContent=message;box.classList.remove('bad');}}
function kmShowOutcome(kind,title,lines){const old=document.getElementById('km-outcome-toast');if(old)old.remove();clearTimeout(kmOutcomeTimer);const toast=document.createElement('div');toast.id='km-outcome-toast';toast.className=`km-outcome-toast km-outcome-${kind}`;toast.setAttribute('role','status');toast.setAttribute('aria-live','assertive');const icon=document.createElement('span');icon.className='km-outcome-icon';icon.setAttribute('aria-hidden','true');icon.textContent=kind==='success'?'✓':'!';const copy=document.createElement('div');copy.className='km-outcome-copy';const heading=document.createElement('strong');heading.textContent=title;copy.appendChild(heading);lines.forEach(line=>{const item=document.createElement('span');item.textContent=line;copy.appendChild(item);});toast.append(icon,copy);stage.appendChild(toast);requestAnimationFrame(()=>toast.classList.add('is-visible'));kmOutcomeTimer=setTimeout(()=>{toast.classList.add('is-leaving');setTimeout(()=>toast.remove(),350);},2600);}
function kmSetText(id,value){const node=document.getElementById(id);if(node)node.textContent=value;}
function kmRender(){
 if(!kmState)return;
 kmSetText('km-cash',kmFormatMoney(kmMoney));kmSetText('km-viral',kmViral);kmSetText('bermain-sub',`Level ${kmState.level.id.slice(-1)} · Pembeli ${kmState.resolved}/${kmState.buyers.length}`);kmSetText('km-session-status',kmState.done?`Sesi selesai · ${kmCompleted} dilayani · ${kmState.left} pergi`:`${kmCompleted} pesanan selesai · ${kmState.left} pembeli pergi`);
 const catalog=kmState.level.cakes;
 const lanes=kmState.lanes.map((buyer,i)=>{const waiting=kmState.queue.filter(b=>b.queueLane===i),stack=waiting.map((b,j)=>`<div class="km-back-chip km-stack-position-${j} ${b.status==='angry'?'km-queue-angry':''}"><span>${b.status==='angry'?'😠':kmAssetImage(b.name,'km-queue-person',b.name)}</span><small>${b.name}</small><small class="km-queue-clock" data-wait-clock="${b.id}">${kmWaitTimeText(b.deadline||Date.now())}</small></div>`).join('');return `<div class="km-lane"><span class="km-lane-label">JALUR ${i+1}</span>${waiting.length?`<div class="km-behind-stack"><small class="km-stack-label">ANTRE</small>${stack}</div>`:''}${buyer?`<button class="km-buyer ${kmState.selected===buyer?'km-active':''} ${buyer.status==='angry'?'km-buyer-angry':''} km-customer-enter" data-buyer-id="${buyer.id}" onclick="kmChooseBuyer(${i})" aria-label="${buyer.status==='angry'?'Pembeli marah dan akan pergi':`Buka pesanan ${buyer.name}`}"><span class="km-money-bubble ${buyer.status==='angry'?'km-angry-bubble':''}">${buyer.status==='angry'?'😠':'💰'}</span>${buyer.status==='angry'?'<span class="km-buyer-emoji">😠</span>':kmAssetImage(buyer.name,'km-buyer-portrait',buyer.name)}<span class="km-buyer-name">${buyer.name}</span><span class="km-buyer-order">${buyer.items.map(x=>x.name).join(' + ')}</span><span class="km-buyer-timer" data-wait-clock="${buyer.id}">${buyer.status==='angry'?'Waktu habis':kmWaitTimeText(buyer.deadline||Date.now())}</span></button>`:'<div class="km-empty-lane">Jalur kosong<br>pembeli berikutnya maju</div>'}</div>`;}).join('');
 const pending=kmState.pendingServe,deliveryItems=pending?pending.buyer.items.flatMap((item,kind)=>Array.from({length:pending.point[kind]},()=>item)).map(item=>`<span class="km-delivery-piece${pending.landed?' km-delivery-landed':''}" data-delivery-piece data-delivery-name="${item.name}" title="${item.name}" aria-label="${item.name}">${kmAssetImage(item.name,'km-food-image',item.name)}</span>`).join(''):'';
 const handoff=`<div class="km-handoff" aria-label="Meja pengantaran"><div class="km-delivery-tray">${deliveryItems}</div>${pending&&pending.ready?'<button class="km-action km-handover-button" onclick="kmHandOver()">Serahkan</button>':''}</div>`;
 const stockAlert=kmState.stockNotice?`<div class="km-stock-alert" role="status"><span>Stok kurang: ${kmState.stockNotice.shortages.map(s=>`${s.name} perlu ${s.need}, tersedia ${s.have}`).join(' · ')}</span><button type="button" class="km-stock-add" onclick="kmAddStock()">Tambahkan stok</button></div>`:'';
 const left=`<section class="km-stall"><div class="km-stall-head"><strong>🏪 Lapak Kue Pasar</strong><span>${kmState.queue.length} pembeli mengantre di belakang jalur</span></div><div class="km-lanes">${lanes}</div>${handoff}<div class="km-cake-shelf"><div class="km-shelf-title">🍽️ MEJA DISPLAY · STOK KUE</div>${stockAlert}<div class="km-cake-row">${catalog.map(c=>`<div class="km-cake-card"><div class="km-cake-card-head"><b>${c.name}</b><small>${kmFormatMoney(c.price)} / buah · ${kmState.stock[c.name]} stok</small></div><div class="km-cake-tiles">${Array.from({length:kmState.stock[c.name]},()=>`<span data-cake-source="${c.name}" aria-hidden="true">${kmAssetImage(c.name,'km-food-image',c.name)}</span>`).join('')}</div></div>`).join('')}</div></div></section>`;
 const content=document.getElementById('bermain-content');if(!content)return;content.innerHTML=`<div class="km-layout">${left}${kmPanel()}</div>`;if(kmState.dialog){const task=document.querySelector('.km-inline-task');if(task)task.scrollIntoView({block:'nearest'});}
 if(kmState.dialog&&kmState.dialog==='offer'&&kmState.workStep==='graph'){const svg=document.getElementById('km-chart');if(svg)svg.addEventListener('click',kmGraphClick);}
 if(kmState.tutorial&&kmState.tutorial.active)kmTutorialRender();
}
function kmPanel(){
 const o=kmState.selected;
 if(kmState.done)return `<section class="km-panel"><div class="km-chat-top"><strong>💬 Kue Mania</strong><span class="km-phase-tag">${kmState.level.title.toUpperCase()}</span></div><div class="km-chat-conversation"><div class="km-chat-bubble km-seller-bubble"><b>Lapak tutup!</b><br>${kmCompleted} dari ${kmState.buyers.length} pembeli dilayani dan ${kmState.left} pergi sebelum dilayani. Uang terkumpul <b>${kmFormatMoney(kmMoney)}</b>, poin viral <b>${kmViral}</b>, dan skor bermain <b>${skorBermain}/250</b>.</div>${kmState.tutorial&&kmState.tutorial.active?'':kmSessionEmblemResultHTML(kmState.emblemResults)}${kmState.tutorial&&kmState.tutorial.active?'':kmReflectionFormHTML('play')}<button class="km-action" onclick="startBermain()">Pilih level / main lagi</button></div></section>`;
 if(!o){const scheduled=kmState.buyers.some(buyer=>buyer.status==='scheduled'),arrivalHint=scheduled?(kmState.arrivalIndex===0?'Pembeli pertama segera datang.':'Pembeli datang bertahap, sekitar dua menit sekali.'):'Klik pembeli berikon uang untuk membuka pesanan. Setiap pembeli menunggu paling lama lima menit.';return `<section class="km-panel"><div class="km-chat-top"><strong>💬 Chat pesanan</strong><span class="km-phase-tag">${kmState.level.title.toUpperCase()}</span></div><div class="km-chat-conversation"><div class="km-chat-bubble km-buyer-bubble"><b>Kue Mania</b><br>Lapak siap! ${arrivalHint}</div></div></section>`;}
 const honorific=o.name,buyerMessage=kmBuyerText(o);
 const chatBuyer=`<div class="km-chat-bubble km-buyer-bubble"><b>${o.name}</b><br>${buyerMessage}<small>${o.items.map(x=>`<span class="km-chat-price-item">${kmAssetImage(x.name,'km-chat-food-image',x.name)}<span>${x.name}: ${kmFormatMoney(x.price)}/buah</span></span>`).join('<span class="km-chat-price-separator">·</span>')}</small></div>`;
 const chatSeller=!kmState.dialog&&!kmState.pendingServe&&kmState.sellerAck?`<div class="km-chat-bubble km-seller-bubble"><b>Penjual</b><br>Baik, ${honorific}! Saya catat pesanannya.<button id="km-open-model-action" class="km-chat-action" onclick="kmOpenDialog('model')">${kmState.workStep==='modelDone'?'Lihat model persamaan ✓':'Masukkan model persamaan'}</button></div>`:'';
 const chatOffer=!kmState.dialog&&!kmState.pendingServe&&kmState.offerInvite?`<div class="km-chat-bubble km-seller-bubble"><b>Penjual</b><br>Baik, ${honorific}. Saya pikirkan dulu kombinasi jajanan kue yang terbaik untukmu.<button id="km-open-offer-action" class="km-chat-action" onclick="kmOpenDialog('offer')">${kmState.workStep==='complete'?'Lihat hasil penawaran ✓':'Cari penawaran terbaik'}</button></div>`:'';
 const chatDelivery=kmState.pendingServe?`<div class="km-chat-bubble km-seller-bubble"><b>Penjual</b><br><span id="km-delivery-chat-copy">${kmState.pendingServe.ready?'Pesanan sudah siap. Silakan serahkan kepada pembeli.':'Saya sedang menyiapkan kue pesananmu…'}</span></div>`:'';
 const task=kmState.dialog?kmDialogMarkup(o):'';
 return `<section class="km-panel"><div class="km-chat-top"><strong>Pesanan pembeli ${kmState.resolved+1} dari ${kmState.buyers.length}</strong><span class="km-phase-tag">${kmState.pendingServe?'PESANAN SIAP':kmState.dialog?'TAHAP MATEMATIKA':'CHAT AKTIF'}</span></div><div class="km-chat-conversation">${chatBuyer}${chatSeller}${chatOffer}${chatDelivery}${task}${!kmState.dialog?`<div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`:''}</div></section>`;
}
function kmDialogMarkup(o){
 const titles={model:'Masukkan model persamaan',simple:'Penyederhanaan model',modelDone:'Model pesanan selesai',intercepts:'Titik potong sumbu',graph:'Gambar garis pada bidang Kartesius',shade:'Tentukan arsiran dan DHP',offer:'Pilih penawaran terbaik'};
 const step=kmState.workStep;let body='',footer='';
 if(step==='model'){
  body=`<label class="km-field">Batas jumlah kue<input data-km-input="modelQty" onfocus="kmSetActiveInput('modelQty')" value="${kmValue('modelQty')}" oninput="kmSetInput('modelQty',this.value)" placeholder="Isi jawabanmu"></label><label class="km-field">Batas anggaran dalam rupiah<input data-km-input="modelBudget" onfocus="kmSetActiveInput('modelBudget')" value="${kmValue('modelBudget')}" oninput="kmSetInput('modelBudget',this.value)" placeholder="Isi jawabanmu"></label>${kmTokenKeyboard('math')}<div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;
  footer=`<button class="km-action" onclick="kmCheckModel()">Periksa model →</button>`;
 }else if(step==='simple'){
  const cs=kmGraphConstraints(o);body=`<label class="km-field">Batas jumlah<small class="km-model-source">Model: ${kmValue('modelQty')}</small><input data-km-input="simpleQty" onfocus="kmSetActiveInput('simpleQty')" value="${kmValue('simpleQty')}" oninput="kmSetInput('simpleQty',this.value)" placeholder="Isi jawabanmu"></label><label class="km-field">Batas anggaran (ribuan rupiah)<small class="km-model-source">Model: ${kmValue('modelBudget')}</small><input data-km-input="simpleBudget" onfocus="kmSetActiveInput('simpleBudget')" value="${kmValue('simpleBudget')}" oninput="kmSetInput('simpleBudget',this.value)" placeholder="Isi jawabanmu"></label>${kmTokenKeyboard('math')}<div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;footer=`<button class="km-action" onclick="kmCheckSimple()">Periksa penyederhanaan →</button>`;
 }else if(step==='modelDone'){
  body=`<p class="km-stage-intro">Model dan penyederhanaannya sudah dicatat. Tutup dialog untuk melanjutkan percakapan.</p><div class="km-help"><b>${kmConstraintText(o.qty)}</b><br><b>${kmConstraintText(kmGraphConstraints(o)[1])}</b></div>`;footer=`<button class="km-action" onclick="kmConfirmModel()">OK</button>`;
 }else if(step==='intercepts'){
  const cs=kmGraphConstraints(o);body=`<p class="km-stage-intro">Isi nilai yang belum diketahui. Nilai 0 disediakan untuk substitusi; koordinat di kanan terisi otomatis.</p>${cs.map((c,i)=>kmInterceptTableMarkup(c,i)).join('')}${kmTokenKeyboard('number')}<div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;footer=`<button class="km-action" onclick="kmCheckIntercepts()">Periksa titik potong →</button>`;
 }else if(step==='graph'){
  body=`<p class="km-stage-intro">Klik titik potong sesuai urutan. ${kmState.clicks.length} dari 4 titik sudah ditandai.</p><div class="km-chart-wrap">${kmChartMarkup(false)}<div class="km-chart-hint">Titik berikutnya: ${kmState.clicks.length<4?`(${kmFmt(kmRequiredPoints(o)[kmState.clicks.length].x)}, ${kmFmt(kmRequiredPoints(o)[kmState.clicks.length].y)})`:'lengkap'}</div></div><div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;
 }else if(step==='shade'){
  body=`<p class="km-stage-intro">Pilih sisi yang memenuhi tiap pertidaksamaan. Sistem lalu menampilkan irisan DHP.</p><div class="km-chart-wrap">${kmChartMarkup(false)}</div>${kmGraphConstraints(o).map((c,i)=>`<div class="km-help"><b>Garis ${i+1}: ${kmConstraintText(c)}</b><div class="km-shade-grid"><button class="km-shade-btn" onclick="kmChooseShade(${i},'below')">Arsir di bawah</button><button class="km-shade-btn" onclick="kmChooseShade(${i},'above')">Arsir di atas</button></div>${kmState.shades[i]?'<small>✓ Arah arsiran benar</small>':''}</div>`).join('')}<div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;
 }else if(step==='offer'){
  body=`<p class="km-stage-intro">Pilih penawaran dengan memilih Titik A, B, C, atau D pada grafik atau kartu pilihan.</p><div class="km-chart-wrap">${kmChartMarkup(true)}</div><div class="km-choice-grid">${o.choices.map((p,i)=>{const total=p[0]+p[1],cost=p[0]*o.items[0].price+p[1]*o.items[1].price,letter=String.fromCharCode(65+i);return `<button class="km-choice" onclick="kmChooseOffer(${i})"><strong><span class="km-choice-letter">Titik ${letter}</span> (${p[0]}, ${p[1]})</strong><span>${o.items[0].emoji} ${p[0]} ${o.items[0].name} · ${o.items[1].emoji} ${p[1]} ${o.items[1].name}<br>${total} kue · ${kmFormatMoney(cost)}</span></button>`;}).join('')}</div><div class="km-feedback ${kmState.feedbackBad?'bad':''}">${kmState.feedback}</div>`;
 }
 return `<section class="km-math-dialog km-dialog-${step} km-inline-task" role="region" aria-label="${titles[step]}"><header><strong>${titles[step]}</strong><button class="km-close-dialog" aria-label="Tutup tahap matematika" title="Kembali ke chat" onclick="kmCloseDialog()">×</button></header><div class="km-modal-body">${body}</div><footer>${footer}</footer></section>`;
}function kmFmt(n){return Number.isInteger(n)?String(n):Number(n.toFixed(2)).toString();}
function kmRequiredPoints(o){return kmGraphConstraints(o).flatMap(c=>[{x:c.c/c.a,y:0},{x:0,y:c.c/c.b}]);}
function kmCheckLinear(input,target){
 const raw=String(input||'').toLowerCase().replace(/\s/g,'').replace(/−/g,'-').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/×/g,'*');const m=raw.match(/^(.*?)(<=|>=|<|>)(.*)$/);if(!m)return false;const inputStrict=m[2]==='<'||m[2]==='>',targetStrict=target.op==='<'||target.op==='>';if(inputStrict!==targetStrict)return false;
 function parse(s){s=s.replace(/\*/g,'');if(!s)return null;const parts=s.replace(/-/g,'+-').split('+').filter(Boolean),v={x:0,y:0,c:0};for(const part of parts){const t=part.match(/^([+-]?)(?:(\d+(?:\.\d*)?|\.\d+))?([xy])?$/);if(!t)return null;const sg=t[1]==='-'?-1:1,n=t[2]==null?1:Number(t[2]),key=t[3]||'c';if(!t[3]&&t[2]==null)return null;v[key]+=sg*n;}return v;}
 const l=parse(m[1]),r=parse(m[3]);if(!l||!r)return false;const sg=m[2]==='>='||m[2]==='>'?-1:1,got=[sg*(l.x-r.x),sg*(l.y-r.y),sg*(l.c-r.c)],targetIsGreater=target.op==='≥'||target.op==='>',want=targetIsGreater?[-target.a,-target.b,target.c]:[target.a,target.b,-target.c];let ratio=null;for(let i=0;i<3;i++){if(Math.abs(want[i])>1e-9){ratio=got[i]/want[i];if(!(ratio>0))return false;break;}if(Math.abs(got[i])>1e-9)return false;}return ratio!==null&&got.every((v,i)=>Math.abs(v-ratio*want[i])<1e-7*Math.max(1,Math.abs(v),Math.abs(ratio*want[i])));
}
function kmCheckModel(){const o=kmState.selected,good=kmCheckLinear(kmState.inputs.modelQty,kmModelConstraint(o.qty))&&kmCheckLinear(kmState.inputs.modelBudget,kmModelConstraint(o.budget));if(!good){kmFeedback('Belum sesuai. Cocokkan koefisien dengan harga dan pilih tanda <, ≤, >, atau ≥ sesuai batas pada pesanan.',true);return;}play('benar');kmState.workStep='simple';kmState.feedback='';kmState.feedbackBad=false;kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('simple');}
function kmCheckSimple(){const o=kmState.selected,cs=kmGraphConstraints(o),good=kmCheckLinear(kmState.inputs.simpleQty,cs[0])&&kmCheckLinear(kmState.inputs.simpleBudget,cs[1]);if(!good){kmFeedback('Periksa pembagian koefisien. Semua suku, termasuk ruas kanan, harus dibagi dengan faktor yang sama.',true);return;}play('benar');kmState.workStep='modelDone';kmState.feedback='';kmState.feedbackBad=false;kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('confirmModel');}
function kmConfirmModel(){const buyer=kmState.selected;play('benar');kmState.dialog=null;kmState.offerInvite=false;kmState.feedback='';kmState.feedbackBad=false;kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('readOffer');setTimeout(()=>{if(kmState&&kmState.selected===buyer&&kmState.phase==='chat'&&kmState.workStep==='modelDone'){kmState.offerInvite=true;kmRender();}},520);}
function kmNumberInput(id){const raw=document.getElementById(id).value.trim().replace(',','.');return raw===''?NaN:Number(raw);}
function kmCheckIntercepts(){const o=kmState.selected,expected=kmRequiredPoints(o),ids=['cut0x','cut0y','cut1x','cut1y'];const good=expected.every((p,i)=>{const raw=String(kmState.inputs[ids[i]]||'').trim().replace(',','.');const v=raw===''?NaN:Number(raw),target=i%2===0?p.x:p.y;return Number.isFinite(v)&&Math.abs(v-target)<.01;});if(!good){kmFeedback('Ada titik potong yang belum tepat. Substitusikan 0 pada variabel yang sesuai, lalu bagi dengan koefisiennya.',true);return;}play('benar');kmState.clicks=[];kmState.workStep='graph';kmState.feedback='';kmState.feedbackBad=false;kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('graph');}
function kmChartMarkup(showDhp){const o=kmState.selected,cs=kmGraphConstraints(o),points=kmRequiredPoints(o),L=48,T=16,W=400,H=300,X=x=>L+x/10*W,Y=y=>T+H-y/10*H,canClick=kmState.dialog==='offer'&&kmState.workStep==='graph';let svg=`<svg id="km-chart" class="km-chart ${canClick?'':'km-noclick'}" viewBox="0 0 480 360" role="img" aria-label="Bidang koordinat Kartesius untuk menggambar model pesanan"><rect x="${L}" y="${T}" width="${W}" height="${H}" fill="#fbfefd"/>`;
 for(let i=0;i<=10;i++)svg+=`<path d="M${X(i)} ${T}V${T+H} M${L} ${Y(i)}H${L+W}" stroke="#dce8e2"/><text x="${X(i)}" y="${T+H+18}" text-anchor="middle" font-size="14" font-weight="600" fill="#3f554c">${i}</text><text x="${L-13}" y="${Y(i)+5}" text-anchor="middle" font-size="14" font-weight="600" fill="#3f554c">${i}</text>`;
 if(showDhp){const poly=kmFeasiblePolygon(cs);if(poly.length>2)svg+=`<polygon points="${poly.map(p=>`${X(p.x)},${Y(p.y)}`).join(' ')}" fill="#72c69a" opacity=".37" stroke="#29875a" stroke-width="2"/>`;}
 cs.forEach((c,i)=>{const line=kmLineSegment(c);if(line){const pair=canClick?kmState.clicks.slice(i*2,i*2+2).length===2:true;if(pair){const color=i?'#cc7740':'#4783bf',dash=c.op==='<'||c.op==='>'?' stroke-dasharray="7 5"':'',xIntercept=Math.min(10,c.c/c.a),labelX=Math.max(.25,Math.min(9,xIntercept*(i?.86:.22)+.18)),lineY=(c.c-c.a*labelX)/c.b,labelY=Math.max(.28,Math.min(9.72,lineY+(i?-.42:.42)));svg+=`<line x1="${X(line[0].x)}" y1="${Y(line[0].y)}" x2="${X(line[1].x)}" y2="${Y(line[1].y)}" stroke="${color}" stroke-width="3"${dash}/><text x="${X(labelX)}" y="${Y(labelY)}" font-size="13" font-weight="900" fill="${color}" stroke="#fbfefd" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${kmConstraintText(c)}</text>`;}}});
 if(showDhp&&kmState.workStep==='offer')o.choices.forEach((p,i)=>{const colors=['#167a50','#bf5a37','#7153ad','#187f9f'],letter=String.fromCharCode(65+i),cx=X(p[0]),cy=Y(p[1]);svg+=`<g class="km-offer-point" role="button" tabindex="0" aria-label="Pilih Titik ${letter}, koordinat ${p[0]}, ${p[1]}" onclick="kmChooseOffer(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();kmChooseOffer(${i})}"><circle cx="${cx}" cy="${cy}" r="10" fill="${colors[i]}" stroke="#fff" stroke-width="3"/><text x="${cx+12}" y="${cy-10}" font-size="13" font-weight="900" fill="${colors[i]}" stroke="#fff" stroke-width="3" paint-order="stroke">${letter}</text></g>`;});
 if(canClick)kmState.clicks.forEach((idx,n)=>{const p=points[idx];svg+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="7" fill="#268351" stroke="#fff" stroke-width="2"/><text x="${X(p.x)+7}" y="${Y(p.y)-7}" font-size="10" font-weight="bold" fill="#236b43">${n+1}</text>`;});
 svg+=`<path d="M${L} ${T+H}V${T} M${L} ${T+H}H${L+W}" fill="none" stroke="#263d35" stroke-width="2"/><text x="${L+W-2}" y="${T+H+36}" font-size="16" font-weight="bold">x</text><text x="${L-23}" y="${T+10}" font-size="16" font-weight="bold">y</text></svg>`;return svg;}
function kmLineSegment(c){const pts=[],add=(x,y)=>{if(x>=-1e-6&&x<=10.0001&&y>=-1e-6&&y<=10.0001&&!pts.some(p=>Math.hypot(p.x-x,p.y-y)<1e-5))pts.push({x,y});};if(c.b)add(0,c.c/c.b),add(10,(c.c-c.a*10)/c.b);if(c.a)add(c.c/c.a,0),add((c.c-c.b*10)/c.a,10);if(pts.length<2)return null;let best=[pts[0],pts[1]],dist=0;for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);if(d>dist){dist=d;best=[pts[i],pts[j]];}}return best;}
function kmGraphClick(event){if(!kmState.dialog||kmState.workStep!=='graph')return;const svg=event.currentTarget,pt=svg.createSVGPoint();pt.x=event.clientX;pt.y=event.clientY;const loc=pt.matrixTransform(svg.getScreenCTM().inverse()),x=(loc.x-48)/40,y=(316-loc.y)/30,idx=kmState.clicks.length,target=kmRequiredPoints(kmState.selected)[idx];if(!target)return;if(Math.hypot((x-target.x)*40,(y-target.y)*30)>17){kmFeedback(`Belum tepat. Titik ke-${idx+1} ada di sekitar (${kmFmt(target.x)}, ${kmFmt(target.y)}).`,true);return;}kmState.clicks.push(idx);if(kmState.clicks.length===4){kmState.workStep='shade';kmState.feedback='Keempat titik sudah benar. Sekarang tentukan sisi yang memenuhi tiap garis.';}else{kmState.feedback=`Titik ${idx+1} benar. Lanjutkan ke titik berikutnya.`;kmState.feedbackBad=false;}play('benar');kmRender();if(kmState.tutorial&&kmState.tutorial.active&&kmState.workStep==='shade')kmTutorialSetStep('shade');}
function kmChooseShade(i,side){const op=kmGraphConstraints(kmState.selected)[i].op,correct=op==='≤'||op==='<'?'below':'above';if(side!==correct){kmFeedback('Sisi itu belum memenuhi pertidaksamaan. Gunakan titik uji, misalnya (0,0), lalu substitusikan ke model.',true);return;}kmState.shades[i]=side;kmState.feedback=`Arsiran garis ${i+1} benar.`;kmState.feedbackBad=false;play('benar');if(kmState.shades.every(Boolean))kmState.workStep='offer';kmRender();if(kmState.tutorial&&kmState.tutorial.active&&kmState.workStep==='offer')kmTutorialSetStep('offer');}
function kmConstraintSatisfied(value,c){if(c.op==='≤')return value<=c.c+1e-7;if(c.op==='<')return value<c.c-1e-7;if(c.op==='>')return value>c.c+1e-7;return value>=c.c-1e-7;}
function kmFeasible(point,cs){return point.x>=0&&point.y>=0&&cs.every(c=>kmConstraintSatisfied(c.a*point.x+c.b*point.y,c));}
function kmFeasiblePolygon(cs){let poly=[{x:0,y:0},{x:10,y:0},{x:10,y:10},{x:0,y:10}];for(const c of cs){const val=p=>c.a*p.x+c.b*p.y-c.c,inside=p=>c.op==='≤'||c.op==='<'?val(p)<=1e-8:val(p)>=-1e-8,next=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=val(a),fb=val(b),ia=inside(a),ib=inside(b);if(ia&&ib)next.push(b);else if(ia&&!ib){const t=fa/(fa-fb);next.push({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});}else if(!ia&&ib){const t=fa/(fa-fb);next.push({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)},b);}}poly=next;}return poly;}
function kmAnimateDelivery(){const pending=kmState&&kmState.pendingServe;if(!pending)return;const targets=Array.from(document.querySelectorAll('[data-delivery-piece]')),sources=Array.from(document.querySelectorAll('[data-cake-source]')),used={};const markReady=()=>{if(!kmState||kmState.pendingServe!==pending)return;pending.landed=true;pending.ready=true;const handoff=document.querySelector('.km-handoff');if(handoff&&!handoff.querySelector('.km-handover-button'))handoff.insertAdjacentHTML('beforeend','<button class="km-action km-handover-button" onclick="kmHandOver()">Serahkan</button>');const message=document.getElementById('km-delivery-chat-copy');if(message)message.textContent='Pesanan sudah siap. Silakan serahkan kepada pembeli.';const tag=document.querySelector('.km-panel-head .km-phase-tag, .km-chat-top .km-phase-tag');if(tag)tag.textContent='PESANAN SIAP';if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('handover');};if(!targets.length){markReady();return;}const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;const flights=targets.map((target,index)=>new Promise(resolve=>{const name=target.dataset.deliveryName,candidates=sources.filter(source=>source.dataset.cakeSource===name),source=candidates.length?candidates[(used[name]||0)%candidates.length]:null;used[name]=(used[name]||0)+1;if(reduce||!source||typeof target.animate!=='function'){if(source)source.style.visibility='hidden';setTimeout(()=>{target.classList.add('km-delivery-landed');resolve();},index*65);return;}const from=source.getBoundingClientRect(),to=target.getBoundingClientRect(),clone=document.createElement('span');source.style.visibility='hidden';clone.className='km-flight-piece';clone.innerHTML=source.innerHTML;clone.style.left=`${from.left+from.width/2-15}px`;clone.style.top=`${from.top+from.height/2-15}px`;document.body.appendChild(clone);const dx=to.left+to.width/2-(from.left+from.width/2),dy=to.top+to.height/2-(from.top+from.height/2),animation=clone.animate([{transform:'translate(0px,0px) scale(.75)',opacity:.7},{transform:`translate(${dx}px,${dy}px) scale(1.12)`,opacity:1,offset:.82},{transform:`translate(${dx}px,${dy}px) scale(1)`,opacity:1}],{duration:650,delay:index*85,easing:'cubic-bezier(.22,.78,.26,1)'});animation.onfinish=()=>{clone.remove();target.classList.add('km-delivery-landed');resolve();};animation.oncancel=()=>{clone.remove();target.classList.add('km-delivery-landed');resolve();};}));Promise.all(flights).then(markReady);}
function kmChooseOffer(i){const o=kmState.selected,p=o.choices[i],cs=kmGraphConstraints(o);if(kmState.pendingServe)return;o.offerAttempts=(o.offerAttempts||0)+1;if(!kmFeasible({x:p[0],y:p[1]},cs)){kmState.metrics.offerMismatches++;kmFeedback('Tawaran ini belum berada di DHP. Periksa jumlah total dan biaya kedua kue.',true);return;}if(!o.emblemOfferRecorded){o.emblemOfferRecorded=true;if(o.offerAttempts===1)kmState.metrics.firstTryMatches++;}const shortages=o.items.map((item,index)=>({name:item.name,need:p[index],have:kmState.stock[item.name]})).filter(item=>item.need>item.have);if(shortages.length){kmState.stockNotice={point:p.slice(),shortages};kmState.feedback=`Stok belum cukup untuk jumlah kue yang dipilih.`;kmState.feedbackBad=false;kmRender();return;}kmState.stockNotice=null;kmClearBuyerWait(kmState,o);const value=p[0]*o.items[0].price+p[1]*o.items[1].price;kmState.pendingServe={buyer:o,point:p.slice(),value,ready:false,landed:false};kmState.dialog=null;kmState.feedback='';kmState.feedbackBad=false;play('benar');kmRender();if(kmState.tutorial&&kmState.tutorial.active)kmTutorialSetStep('waitHandover');requestAnimationFrame(kmAnimateDelivery);}
function kmAddStock(){if(!kmState||!kmState.stockNotice)return;const names=kmState.stockNotice.shortages.map(item=>item.name);names.forEach(name=>{kmState.stock[name]=20;});kmState.stockNotice=null;kmState.feedback=`Stok ${names.join(' dan ')} sudah ditambahkan. Silakan pilih kembali tawarannya.`;kmState.feedbackBad=false;kmRender();}
function kmHandOver(){const pending=kmState&&kmState.pendingServe;if(!pending||!pending.ready||pending.animating)return;pending.animating=true;if(kmState.tutorial&&kmState.tutorial.active)kmTutorialRemoveLayer();const button=document.querySelector('.km-handover-button');if(button){button.disabled=true;button.textContent='Mengantar…';}const tag=document.querySelector('.km-chat-top .km-phase-tag');if(tag)tag.textContent='MENYERAHKAN';const note=document.getElementById('km-delivery-chat-copy');if(note)note.textContent='Kue sedang diserahkan kepada pembeli…';const pieces=Array.from(document.querySelectorAll('[data-delivery-piece]')),person=document.querySelector(`[data-buyer-id="${pending.buyer.id}"] .km-buyer-portrait`),reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;const startDeparture=()=>{if(!kmState||kmState.pendingServe!==pending)return;setTimeout(()=>{if(!kmState||kmState.pendingServe!==pending)return;const buyer=document.querySelector(`[data-buyer-id="${pending.buyer.id}"]`);if(buyer){buyer.classList.add('km-buyer-leaving');setTimeout(()=>kmCompleteHandover(pending),420);}else kmCompleteHandover(pending);},500);};if(reduce||!person||!pieces.length||typeof pieces[0].animate!=='function'){pieces.forEach(piece=>piece.style.visibility='hidden');setTimeout(startDeparture,300);return;}const destination=person.getBoundingClientRect(),flights=pieces.map((piece,index)=>new Promise(resolve=>{const from=piece.getBoundingClientRect(),clone=document.createElement('span');piece.style.visibility='hidden';clone.className='km-flight-piece km-flight-to-buyer';clone.innerHTML=piece.innerHTML;clone.style.left=`${from.left+from.width/2-15}px`;clone.style.top=`${from.top+from.height/2-15}px`;document.body.appendChild(clone);const spreadX=((index%3)-1)*11,spreadY=Math.floor(index/3)*7,dx=destination.left+destination.width/2+spreadX-(from.left+from.width/2),dy=destination.top+destination.height/2+spreadY-(from.top+from.height/2),animation=clone.animate([{transform:'translate(0px,0px) scale(1)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.82)`,opacity:.95}],{duration:580,delay:index*70,easing:'cubic-bezier(.3,.05,.7,.35)'});animation.onfinish=()=>{clone.remove();resolve();};animation.oncancel=()=>{clone.remove();resolve();};}));Promise.all(flights).then(startDeparture);}
function kmCompleteHandover(pending){if(!kmState||kmState.pendingServe!==pending)return;const state=kmState,o=pending.buyer,p=pending.point,value=pending.value,oTutorial=state.tutorial&&state.tutorial.active,scoreBefore=skorBermain;o.items.forEach((item,index)=>{state.stock[item.name]=Math.max(0,state.stock[item.name]-p[index]);});kmMoney+=value;kmViral+=10;kmCompleted++;state.servedCount++;const orderBase=250/state.level.buyerCount,orderPenalty=Object.values(o.scorePenalties||{}).reduce((total,loss)=>total+loss,0);state.scoreAccrued+=oTutorial?50:Math.max(0,orderBase-orderPenalty);skorBermain=Math.min(250,Math.round(state.scoreAccrued));const scoreGain=Math.max(0,skorBermain-scoreBefore);state.resolved++;kmLastServed={name:o.name,combo:`${p[0]} ${o.items[0].name} + ${p[1]} ${o.items[1].name}`,value};const slot=o.slot;kmClearBuyerWait(state,o);o.status='served';state.lanes[slot]=null;kmPromoteLane(state,slot);state.selected=null;state.pendingServe=null;state.stockNotice=null;state.feedback='';state.phase='idle';kmExpediteNextBuyer(state,o);kmCompleteSessionIfResolved(state);play('orderSuccess');showConfetti();kmRender();const outcomeLines=[`Uang masuk +${kmFormatMoney(value)}`,'Poin viral +10'];if(scoreGain)outcomeLines.push(`Skor bermain +${scoreGain}`);kmShowOutcome('success','PESANAN BERHASIL!',outcomeLines);if(state.tutorial&&state.tutorial.active)kmTutorialFinish();}

document.addEventListener('click', event => {
  const control = event.target.closest('[data-mpi-click]');
  if (!control) return;
  const handler = window[control.dataset.mpiClick];
  if (typeof handler !== 'function') return;
  const args = control.hasAttribute('data-mpi-arg') ? [control.dataset.mpiArg] : [];
  handler.apply(control, args);
});

document.addEventListener('input', event => {
  const control = event.target.closest('[data-mpi-input]');
  if (!control) return;
  const handler = window[control.dataset.mpiInput];
  if (typeof handler === 'function') handler.call(control, control.value);
});

document.addEventListener('error', event => {
  const image = event.target;
  const handlerName = image && image.dataset && image.dataset.mpiError;
  const handler = handlerName && window[handlerName];
  if (typeof handler === 'function') handler.call(image, image);
}, true);

/* Jalur menu bergeser seperti roda: pilihan terdekat selalu ditonjolkan di tengah. */
let kmMenuActiveIndex=0,kmMenuPhysicalIndex=0,kmMenuFrame=0,kmMenuCount=0;
function kmUpdateMenuWheel(){
  const nav=document.querySelector('#scr-menu .km-menu-scroll');if(!nav)return;
  if(!nav.clientWidth)return;
  const cards=Array.from(nav.querySelectorAll('.km-journey-item'));if(!cards.length)return;
  const center=nav.scrollLeft+nav.clientWidth/2;let active=0,min=Infinity;
  cards.forEach((card,index)=>{
    const cardCenter=card.offsetLeft+card.offsetWidth/2,distance=Math.abs(center-cardCenter),ratio=Math.max(0,1-distance/(nav.clientWidth*.58));
    card.style.transform=`translateY(${(1-ratio)*7}px) scale(${.82+ratio*.22})`;
    card.style.opacity=String(.34+ratio*.66);card.style.zIndex=String(Math.round(ratio*10));
    if(distance<min){min=distance;active=index;}
  });
  const logical=Number(cards[active].dataset.menuIndex)||0;
  if(kmMenuCount&&(active<kmMenuCount||active>=kmMenuCount*2)){
    const targetIndex=active<kmMenuCount?active+kmMenuCount:active-kmMenuCount,target=cards[targetIndex];
    if(target){nav.scrollLeft+=target.offsetLeft-cards[active].offsetLeft;active=targetIndex;}
  }
  kmMenuActiveIndex=logical;kmMenuPhysicalIndex=active;
  cards.forEach((card,index)=>{const selected=index===active;card.classList.toggle('active-center',selected);card.setAttribute('aria-pressed',String(selected));});
  const heading=cards[active].querySelector('.km-journey-copy strong'),title=heading?heading.textContent:'Kegiatan';
  const open=document.getElementById('km-open-selected');
  if(open)open.innerHTML=`Buka ${title} <span>›</span>`;
}
function kmScheduleMenuWheel(){if(kmMenuFrame)return;kmMenuFrame=requestAnimationFrame(()=>{kmMenuFrame=0;kmUpdateMenuWheel();});}
function kmCenterMenuItem(index,halus=true,physicalIndex=null){
  const nav=document.querySelector('#scr-menu .km-menu-scroll');if(!nav)return;
  const cards=nav.querySelectorAll('.km-journey-item');if(!cards.length)return;
  const count=kmMenuCount||Math.floor(cards.length/3),logical=((index%count)+count)%count;
  if(physicalIndex===null){const wrappedForward=index>kmMenuActiveIndex&&logical<kmMenuActiveIndex,wrappedBackward=index<kmMenuActiveIndex&&logical>kmMenuActiveIndex;physicalIndex=wrappedForward?2*count+logical:wrappedBackward?logical:count+logical;}
  const card=cards[Math.max(0,Math.min(cards.length-1,physicalIndex))];if(!card)return;
  kmMenuActiveIndex=logical;kmMenuPhysicalIndex=physicalIndex;
  nav.scrollTo({left:card.offsetLeft+card.offsetWidth/2-nav.clientWidth/2,behavior:halus?'smooth':'auto'});
  kmScheduleMenuWheel();
}
function kmOpenMenuSelection(){
  const cards=document.querySelectorAll('#scr-menu .km-journey-item'),card=cards[(kmMenuCount||Math.floor(cards.length/3))+kmMenuActiveIndex];
  const action=card&&window[card.dataset.activity];if(typeof action==='function')action();
}
function kmInitMenuWheel(){
  const nav=document.querySelector('#scr-menu .km-menu-scroll');if(!nav)return;
  const originals=Array.from(nav.querySelectorAll('.km-journey-item'));kmMenuCount=originals.length;
  const makeCopies=()=>{const fragment=document.createDocumentFragment();originals.forEach(card=>{const copy=card.cloneNode(true);copy.dataset.carouselCopy='true';copy.tabIndex=-1;copy.setAttribute('aria-hidden','true');fragment.appendChild(copy);});return fragment;};
  nav.insertBefore(makeCopies(),originals[0]);nav.appendChild(makeCopies());
  const cards=Array.from(nav.querySelectorAll('.km-journey-item'));
  cards.forEach((card,index)=>card.addEventListener('click',()=>{const logical=Number(card.dataset.menuIndex)||0;if(logical!==kmMenuActiveIndex)kmCenterMenuItem(logical,true,index);}));
  nav.addEventListener('scroll',kmScheduleMenuWheel,{passive:true});
  nav.addEventListener('wheel',event=>{if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();nav.scrollLeft+=event.deltaY;}},{passive:false});
  let pointerStartX=0,pointerStartScroll=0,pointerDragging=false,suppressMenuClick=false;
  nav.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    pointerStartX=event.clientX;pointerStartScroll=nav.scrollLeft;pointerDragging=true;suppressMenuClick=false;
    if(nav.setPointerCapture)nav.setPointerCapture(event.pointerId);
  });
  nav.addEventListener('pointermove',event=>{
    if(!pointerDragging)return;
    const dx=event.clientX-pointerStartX;
    if(Math.abs(dx)>5){nav.classList.add('dragging');suppressMenuClick=true;nav.scrollLeft=pointerStartScroll-dx;}
  });
  const finishPointer=event=>{
    if(!pointerDragging)return;pointerDragging=false;nav.classList.remove('dragging');
    if(nav.hasPointerCapture&&nav.hasPointerCapture(event.pointerId))nav.releasePointerCapture(event.pointerId);
    if(suppressMenuClick)setTimeout(()=>{suppressMenuClick=false;},350);
  };
  nav.addEventListener('pointerup',finishPointer);nav.addEventListener('pointercancel',finishPointer);
  nav.addEventListener('click',event=>{if(suppressMenuClick){event.preventDefault();event.stopImmediatePropagation();suppressMenuClick=false;}},true);
  const open=document.getElementById('km-open-selected');if(open)open.addEventListener('click',kmOpenMenuSelection);
  document.addEventListener('keydown',event=>{
    const menu=document.getElementById('scr-menu'),tag=event.target&&event.target.tagName;
    if(!menu||!menu.classList.contains('active')||!['ArrowLeft','ArrowRight'].includes(event.key)||/^(INPUT|TEXTAREA|SELECT)$/.test(tag||''))return;
    event.preventDefault();kmCenterMenuItem(kmMenuActiveIndex+(event.key==='ArrowRight'?1:-1),true);
  });
  if(window.ResizeObserver){const observer=new ResizeObserver(()=>{const menu=document.getElementById('scr-menu');if(menu&&menu.classList.contains('active'))kmCenterMenuItem(kmMenuActiveIndex,false);});observer.observe(nav);}
  requestAnimationFrame(()=>kmCenterMenuItem(kmMenuActiveIndex,false));
}
kmInitMenuWheel();

const KM_PRELOAD_IMAGES=[
 'bg_judul.jpg','bg_menu.png','logo.png','profil.png','penjualtutor.png','latarlapak.png','mejapesanan.png',
 'pakbudi.png','burina.png','kakdimas.png','mbaksari.png','bututi.png','klepon.png','ondeonde.png','lemper.png','oteote.png','wajik.png','lapis.png','pastel.png','getuk.png','dadargulung.png',
 'menu_belajar.png','menu_bermain.png','menu_berlatih.png','menu_evaluasi.png',
 'materi_1.png','materi_2.png','materi_3.png','materi_4.png',
 'jodoh1_1.png','jodoh1_2.png','jodoh1_3.png','jodoh2_1.png','jodoh2_2.png','jodoh2_3.png',
 'latih_jodoh1_1.png','latih_jodoh1_2.png','latih_jodoh2_1.png','latih_jodoh2_2.png',
 'klik1_1.png','klik1_2.png','klik1_3.png','klik1_4.png','klik2_1.png','klik2_2.png','klik2_3.png','klik2_4.png',
 'kumpul1_benar.png','kumpul1_salah1.png','kumpul1_salah2.png','kumpul2_benar.png','kumpul2_salah1.png','kumpul2_salah2.png'
];
function kmPreloadImage(file){return new Promise(resolve=>{const image=new Image();image.decoding='async';const finish=async ok=>{if(ok&&image.decode){try{await image.decode();}catch(error){}}resolve({file,ok});};image.onload=()=>finish(true);image.onerror=()=>finish(false);image.src=`./asset/img/${file}`;if(image.complete)setTimeout(()=>finish(image.naturalWidth>0),0);});}
function kmPreloadVideo(){return new Promise(resolve=>{const video=document.getElementById('asset-loader-video');if(!video)return resolve({file:'videoawal.mp4',ok:false});let settled=false;const finish=ok=>{if(settled)return;settled=true;clearTimeout(fallback);video.removeEventListener('loadeddata',ready);video.removeEventListener('error',failed);resolve({file:'videoawal.mp4',ok});};const ready=()=>{video.play().catch(()=>{});finish(true);};const failed=()=>finish(false);const fallback=setTimeout(()=>finish(video.readyState>=2),12000);video.addEventListener('loadeddata',ready,{once:true});video.addEventListener('error',failed,{once:true});video.load();if(video.readyState>=2)ready();});}
function kmStartAssetLoading(){const loader=document.getElementById('asset-loader'),fill=document.getElementById('asset-loader-fill'),percent=document.getElementById('asset-loader-percent'),track=document.getElementById('asset-loader-track'),status=document.getElementById('asset-loader-status'),detail=document.getElementById('asset-loader-detail');if(!loader)return;const startedAt=performance.now(),minimumDisplayMs=3000,slowdownFactor=1.5,total=KM_PRELOAD_IMAGES.length+1;let complete=0,failed=0;const update=result=>{complete++;if(!result.ok)failed++;const value=Math.round(complete/total*100);if(fill)fill.style.width=`${value}%`;if(percent)percent.textContent=`${value}%`;if(track)track.setAttribute('aria-valuenow',String(value));if(status)status.textContent=value===100?'Siap dimainkan':'Memuat aset…';if(detail)detail.textContent=value===100?(failed?`${failed} aset tidak tersedia; permainan akan memakai tampilan cadangan.`:'Semua aset permainan siap.'):`${complete} dari ${total} aset siap`;};const tasks=KM_PRELOAD_IMAGES.map(file=>kmPreloadImage(file).then(update));tasks.push(kmPreloadVideo().then(update));Promise.all(tasks).then(()=>{const actualLoadMs=performance.now()-startedAt,displayMs=Math.max(minimumDisplayMs,actualLoadMs*slowdownFactor),remainingMs=Math.max(0,displayMs-actualLoadMs);setTimeout(()=>loader.classList.add('is-done'),remainingMs+450);});}
kmStartAssetLoading();
