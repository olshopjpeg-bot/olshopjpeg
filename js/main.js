// ========== MOBILE NAVBAR (HAMBURGER DI KIRI) ==========
function setupMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (!toggle || !navMenu) return;
    
    // Buat overlay untuk menutup menu saat klik di luar
    let overlay = document.querySelector('.nav-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
    }
    
    function closeMenu() {
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = "";
    }
    
    function openMenu() {
        navMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = "hidden";
    }
    
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Tutup menu saat klik link navigasi
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Tutup menu saat klik overlay
    overlay.addEventListener('click', closeMenu);
    
    // Tutup menu saat resize ke desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ========== SMOOTH SCROLL UNTUK ANCHOR LINK ==========
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#" || targetId === "") return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active class on nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// ========== CAROUSEL BANNER DENGAN GAMBAR ==========
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let autoSlideInterval;

function showSlide(index) {
    if (!slides.length) return;
    
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
}

function nextSlide() {
    showSlide(currentSlide + 1);
    resetAutoSlide();
}

function prevSlide() {
    showSlide(currentSlide - 1);
    resetAutoSlide();
}

function resetAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}

// Inisialisasi carousel
if (slides.length > 0 && dotsContainer) {
    // Buat dots
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            showSlide(i);
            resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
    });
    
    // Event listener tombol
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Mulai auto slide
    autoSlideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
    
    // Pause auto slide saat hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            if (autoSlideInterval) clearInterval(autoSlideInterval);
        });
        carouselContainer.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(() => {
                nextSlide();
            }, 5000);
        });
    }
}

// ========== PROFIL TIM (5 ANGGOTA) ==========
const teamMembers = [
    { 
        name: "Safitri Rahma Dani", 
        role: "Ketua Tim (Admin J-PEG) ", 
        desc: "Mengkoordinasi dan Merangkul seluruh kegiatan seluruh Tim", 
        img: "images/safitri.jpeg" 
    },
    { 
        name: "Ahmad Syaiful Efendi", 
        role: "Divisi Produksi dan Pemasaran", 
        desc: "Membantu memproduksi produk dan melakukan pemasaran", 
        img: "images/fendy.jpeg" 
    },
    { 
        name: "Jannet J. D. Huwae", 
        role: "Divisi Desain & Branding (Admin IG)", 
        desc: "Menggerakkan promosi dan penjualan di NTT, khususnya Kota Kupang", 
        img: "images/janet.jpeg" 
    },
    { 
        name: "Kien C. F. Manoe", 
        role: "Divisi Produksi dan Pemasaran", 
        desc: "Membantu memproduksi produk dan melakukan pemasaran", 
        img: "images/kien.jpeg" 
    },
    { 
        name: "Weliams Pablo Nalle", 
        role: "Divisi Produksi dan Pemasaran", 
        desc: "Membantu memproduksi produk dan melakukan pemasaran", 
        img: "images/pablo.jpeg" 
    }
];

function renderTeam() {
    const container = document.getElementById('teamList');
    if (!container) return;
    
    container.innerHTML = teamMembers.map(member => `
        <div class="team-item" data-img="${member.img}">
            <div class="team-avatar">
                <img src="${member.img}" alt="${member.name}" loading="lazy">
            </div>
            <div class="team-details">
                <div class="team-name">${escapeHtml(member.name)}</div>
                <div class="team-role">${escapeHtml(member.role)}</div>
                <div class="team-desc">${escapeHtml(member.desc)}</div>
            </div>
        </div>
    `).join('');
    
    // Event click untuk modal foto profil
    document.querySelectorAll('.team-item').forEach(item => {
        item.addEventListener('click', (e) => {
            // Jangan buka modal jika klik di area detail (agar bisa scroll)
            if (e.target.closest('.team-details')) return;
            const imgSrc = item.getAttribute('data-img');
            openModal('profileModal', 'profileModalImg', imgSrc);
        });
    });
}

// ========== GALERI (2 SEGMEN: PRODUKSI & PENJUALAN) ==========
const produksiItems = [
    { title: "Kelompok Kami", img: "images/produksi3.jpg" },
    { title: "Mengupas Buah Jagung", img: "images/produksi1.jpg" },
    { title: "Tim bekerja sama memproduksi J-PEG", img: "images/produksi6.jpeg" },
    { title: "Pengemasan", img: "images/produksi2.jpg" }
];

const penjualanItems = [
    { title: "Penjualan di Kampus STIKOM Uyelindo Kupang", img: "images/penjualan1.jpg" },
    { title: "Penjualan di Kampus STIKOM Uyelindo Kupang", img: "images/penjualan4.jpg" },
    { title: "Menanyakan review konsumen", img: "images/reviewer1.jpg" },
    { title: "Penjualan di Kampus STIKOM Uyelindo Kupang", img: "images/penjualan5.jpg" }
];

function renderGallery() {
    const produksiGrid = document.getElementById('produksi');
    const penjualanGrid = document.getElementById('penjualan');
    
    if (produksiGrid) {
        produksiGrid.innerHTML = produksiItems.map(item => `
            <div class="gallery-card" data-img="${item.img}">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <p>${escapeHtml(item.title)}</p>
            </div>
        `).join('');
    }
    
    if (penjualanGrid) {
        penjualanGrid.innerHTML = penjualanItems.map(item => `
            <div class="gallery-card" data-img="${item.img}">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <p>${escapeHtml(item.title)}</p>
            </div>
        `).join('');
    }
    
    // Event click untuk modal galeri
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', () => {
            const imgSrc = card.getAttribute('data-img');
            openModal('galleryModal', 'galleryModalImg', imgSrc);
        });
    });
}

function setupGalleryTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    if (!tabs.length) return;
    
    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Sembunyikan semua grid
            document.querySelectorAll('.gallery-grid').forEach(grid => {
                grid.classList.remove('active-tab');
            });
            
            // Tampilkan grid yang dipilih
            const activeGrid = document.getElementById(tabId);
            if (activeGrid) {
                activeGrid.classList.add('active-tab');
            }
            
            // Update active class pada tombol
            tabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// ========== PRODUK & WHATSAPP ==========
function setupProduk() {
    // Modal klik gambar produk
    document.querySelectorAll('.produk-img').forEach(imgContainer => {
        imgContainer.addEventListener('click', () => {
            const imgSrc = imgContainer.getAttribute('data-img');
            openModal('produkModal', 'produkModalImg', imgSrc);
        });
    });
    
    // Tombol WhatsApp
    const adminNumber = "6282144803842"; // Ganti dengan nomor admin J-PEG
    
    document.querySelectorAll('.btn-wa-produk').forEach(btn => {
        btn.addEventListener('click', () => {
            const produk = btn.getAttribute('data-produk');
            const harga = btn.getAttribute('data-harga');
            const message = `Halo Admin J-PEG, saya mau pesan ${produk} (Rp ${parseInt(harga).toLocaleString()})!`;
            const url = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });
}

// ========== CHATBOT SEDERHANA ==========
function setupChatbot() {
    const sendBtn = document.getElementById('chatSendBtn');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.querySelector('.chat-body');
    
    if (!sendBtn || !chatInput) return;
    
    function addBotResponse(userMsg) {
        const respDiv = document.createElement('div');
        respDiv.classList.add('chat-message', 'bot');
        
        let reply = "Terima kasih! Silakan klik tombol pesan produk untuk order via WA. Admin akan membalas. 😊";
        
        if (userMsg.toLowerCase().includes("harga")) {
            reply = "Jasuke Biasa Rp 7.000, J-PEG Premium Rp 10.000 (Gula Lempeng alami)!";
        } else if (userMsg.toLowerCase().includes("antar")) {
            reply = "Ya, tentu kami melayani antar pesanan!";
        } else if (userMsg.toLowerCase().includes("varian")) {
            reply = "Kami punya Jasuke Biasa dan J-PEG Jasuke Pandan Ekstra Gula Lempeng. Yang merupakan Best Seller kami!";
        } else if (userMsg.toLowerCase().includes("qris")) {
            reply = "Ya, kami juga memberlakukan metode pembayaran QRIS atau Trasfer!";
        } else if (userMsg.toLowerCase().includes("alamat")) {
            reply = "Kami berlokasi di Kupang, NTT. Bisa pesan online via WA!";
        }
        
        respDiv.innerText = reply;
        
        if (chatBody) {
            const inputGroup = chatBody.querySelector('.chat-input-group');
            chatBody.insertBefore(respDiv, inputGroup);
        }
    }
    
    sendBtn.addEventListener('click', () => {
        const msg = chatInput.value.trim();
        if (msg === "") return;
        addBotResponse(msg);
        chatInput.value = "";
    });
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });
    
    // Collapse/expand chatbot
    const chatHeader = document.getElementById('chatHeader');
    const chatArea = document.getElementById('chatbotArea');
    if (chatHeader && chatArea) {
        chatHeader.addEventListener('click', () => {
            chatArea.classList.toggle('collapsed');
        });
    }
}

// ========== MODAL FOTO (UKURAN BESAR) ==========
function openModal(modalId, imgId, src) {
    const modal = document.getElementById(modalId);
    const modalImg = document.getElementById(imgId);
    
    if (modal && modalImg) {
        modal.style.display = "flex";
        modalImg.src = src;
        document.body.style.overflow = "hidden";
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = "none";
    });
    document.body.style.overflow = "";
}

// ========== KOMENTAR DENGAN FITUR HAPUS ==========
function loadKomentar() {
    const komentarContainer = document.getElementById('komentarContainer');
    if (!komentarContainer) return;
    
    let komentarList = JSON.parse(localStorage.getItem('jpegKomentar')) || [];
    
    if (komentarList.length === 0) {
        komentarContainer.innerHTML = '<p style="color:#B8A08A; text-align:center;">Belum ada komentar. Jadilah yang pertama!</p>';
    } else {
        komentarContainer.innerHTML = komentarList.map((k, idx) => `
            <div class="komentar-item" data-id="${idx}">
                <div class="komentar-nama"><i class="fas fa-user-circle"></i> ${escapeHtml(k.nama)}</div>
                <div class="komentar-teks">${escapeHtml(k.komentar)}</div>
                <div class="komentar-waktu"><i class="far fa-clock"></i> ${k.waktu}</div>
                <button class="btn-hapus-komentar" data-idx="${idx}"><i class="fas fa-trash-alt"></i> Hapus</button>
            </div>
        `).join('');
    }
    
    // Event hapus komentar
    document.querySelectorAll('.btn-hapus-komentar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.getAttribute('data-idx'));
            hapusKomentar(idx);
        });
    });
}

function hapusKomentar(index) {
    let komentarList = JSON.parse(localStorage.getItem('jpegKomentar')) || [];
    komentarList.splice(index, 1);
    localStorage.setItem('jpegKomentar', JSON.stringify(komentarList));
    loadKomentar();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function tambahKomentar(nama, komentar) {
    let komentarList = JSON.parse(localStorage.getItem('jpegKomentar')) || [];
    komentarList.unshift({
        nama: nama,
        komentar: komentar,
        waktu: new Date().toLocaleString('id-ID')
    });
    
    // Batasi maksimal 30 komentar
    if (komentarList.length > 30) komentarList.pop();
    
    localStorage.setItem('jpegKomentar', JSON.stringify(komentarList));
    loadKomentar();
}

// ========== FORM KOMENTAR ==========
function setupKomentarForm() {
    const komentarForm = document.getElementById('komentarForm');
    if (!komentarForm) return;
    
    komentarForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nama = document.getElementById('namaPengunjung').value.trim();
        const komentar = document.getElementById('isiKomentar').value.trim();
        
        if (!nama || !komentar) {
            alert('Harap isi nama dan komentar!');
            return;
        }
        
        tambahKomentar(nama, komentar);
        komentarForm.reset();
        alert('Terima kasih atas komentarnya!');
    });
}

// ========== ACTIVE NAV LINK ON SCROLL ==========
function setupActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Setup semua fungsi
    setupMobileNav();
    setupSmoothScroll();
    renderTeam();
    renderGallery();
    setupGalleryTabs();
    setupProduk();
    setupChatbot();
    loadKomentar();
    setupKomentarForm();
    setupActiveNavOnScroll();
    
    // Modal close buttons
    const closeBtns = document.querySelectorAll('.modal-close');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    // Tutup modal saat klik di luar
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    // Handle hash URL on load
    if (window.location.hash) {
        setTimeout(() => {
            const target = document.querySelector(window.location.hash);
            if (target) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                window.scrollTo(0, target.offsetTop - navbarHeight);
            }
        }, 100);
    }

    // ========== FLOATING CHATBOT ==========
const chatFloatIcon = document.getElementById('chatFloatIcon');
const chatFloatWindow = document.getElementById('chatFloatWindow');
const chatFloatClose = document.getElementById('chatFloatClose');
const chatFloatInput = document.getElementById('chatFloatInput');
const chatFloatSendBtn = document.getElementById('chatFloatSendBtn');
const chatFloatBody = document.getElementById('chatFloatBody');

// Toggle chat window
if (chatFloatIcon) {
    chatFloatIcon.addEventListener('click', () => {
        chatFloatWindow.classList.toggle('active');
        // Hapus notifikasi
        const notif = document.querySelector('.chat-notification');
        if (notif) notif.style.display = 'none';
    });
}

// Close chat window
if (chatFloatClose) {
    chatFloatClose.addEventListener('click', () => {
        chatFloatWindow.classList.remove('active');
    });
}

// Send message function
function addFloatMessage(text, isUser = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    
    if (isUser) {
        messageDiv.innerHTML = `
            <div class="chat-bubble">${escapeHtml(text)}</div>
            <div class="chat-avatar">👤</div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="chat-avatar">🤖</div>
            <div class="chat-bubble">${escapeHtml(text)}</div>
        `;
    }
    
    chatFloatBody.appendChild(messageDiv);
    chatFloatBody.scrollTop = chatFloatBody.scrollHeight;
}

// Bot response
function getBotResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('harga')) {
        return "💰 Harga J-PEG:\n• Jasuke Biasa: Rp 7.000\n• J-PEG Creamy Pandan: Rp 10.000";
    } else if (msg.includes('varian') || msg.includes('rasa')) {
        return "🍽️ Varian yang tersedia:\n• Jasuke Biasa (Jagung + Keju + SKM)\n• J-PEG Creamy Pandan (Jagung + Susu Pandan Gurih + Keju + Gula Lempeng Cair)";
    } else if (msg.includes('gula lempeng')) {
        return "🍃 Gula Lempeng adalah pemanis alami khas NTT, lebih sehat dan tidak menggunakan bahan kimia!";
    } else if (msg.includes('alamat') || msg.includes('lokasi')) {
        return "📍 Kami berlokasi di Kupang, NTT. Bisa pesan online via WhatsApp ya!";
    } else if (msg.includes('order') || msg.includes('pesan')) {
        return "📱 Untuk order, klik tombol 'Pesan Sekarang' di produk yang tersedia. Admin akan membalas via WhatsApp!";
    } else if (msg.includes('terima kasih') || msg.includes('makasih')) {
        return "Sama-sama! 😊 Senang bisa membantu. Jangan lupa order J-PEG ya!";
    } else {
        return "Terima kasih pertanyaannya! 😊 Untuk info lebih lanjut, silakan klik tombol 'Pesan Sekarang' atau hubungi admin via WhatsApp. Ada yang bisa saya bantu lagi?";
    }
}

// Send message event
if (chatFloatSendBtn && chatFloatInput) {
    chatFloatSendBtn.addEventListener('click', () => {
        const message = chatFloatInput.value.trim();
        if (message === '') return;
        
        // Tampilkan pesan user
        addFloatMessage(message, true);
        chatFloatInput.value = '';
        
        // Tampilkan respon bot setelah delay
        setTimeout(() => {
            const response = getBotResponse(message);
            addFloatMessage(response, false);
        }, 500);
    });
    
    chatFloatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            chatFloatSendBtn.click();
        }
    });
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

});