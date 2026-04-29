console.log("JS NYALA");

let cart = [];

const popup = document.getElementById('navPopup');
const searchBtn = document.querySelector('.fa-search').parentElement;
const userBtn = document.querySelector('.fa-user').parentElement;
const cartBtn = document.querySelector('.cart-icon');

// tutup popup
function closePopup() {
    popup.classList.remove('active');
}

// SEARCH
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popup.innerHTML = `<input type="text" placeholder="Cari produk...">`;
    popup.classList.toggle('active');
});

// USER
userBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popup.innerHTML = `
        <p><strong>👤 Guest</strong></p>
        <a href="#">Login</a>
        <a href="#">Register</a>
    `;
    popup.classList.toggle('active');
});

// CART (INI YANG FIX)
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popup.innerHTML = renderCart();
    popup.classList.toggle('active');
});

function renderCart() {
    if (cart.length === 0) {
        return `<p>🛒 Keranjang kosong</p>`;
    }

    return `
        <p><b>🛒 Keranjang Kamu</b></p>
        ${cart.map(item => `
            <div style="margin-bottom:8px">
                <b>${item.name}</b><br>
                <small>${item.price}</small>
            </div>
        `).join("")}
    `;
}
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-destination-card');

        const name = card.querySelector('h4').innerText;
        const price = card.querySelector('.current').innerText;

        cart.push({ name, price });

        console.log(cart); // cek isi cart

        popup.innerHTML = renderCart();
        popup.classList.add('active');
    });
});
// klik luar = tutup
document.addEventListener('click', (e) => {
    if (!popup.contains(e.target) && 
        !e.target.closest('.nav-actions')) {
        closePopup();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productGrids = {
        'all': document.getElementById('product-all'),
        'sofa': document.getElementById('product-sofa'),
        'bed': document.getElementById('product-bed'),
        'table': document.getElementById('product-table'),
        'chair': document.getElementById('product-chair')
    };

    // Helper: Get currently visible grid
    function getActiveGrid() {
        for (let key in productGrids) {
            const grid = productGrids[key];
            if (grid && grid.style.display !== 'none' && grid.offsetParent !== null) {
                return grid;
            }
        }
        return document.getElementById('product-all'); // fallback
    }

    // Helper: Reset toggle button state
    function resetToggleBtn() {
        const toggleBtn = document.getElementById('toggleProducts');
        if (toggleBtn) {
            toggleBtn.setAttribute('data-expanded', 'false');
            toggleBtn.innerHTML = '<i class="fas fa-plus"></i> View More';
            toggleBtn.style.display = 'inline-flex'; // ensure visible
        }
    }

    // Filter button click handler
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active button UI
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Get filter value
            const filter = this.getAttribute('data-filter');

            // Hide all grids
            Object.values(productGrids).forEach(grid => {
                if (grid) grid.style.display = 'none';
            });

            // Show selected grid
            if (productGrids[filter]) {
                productGrids[filter].style.display = 'grid';
            }

            // Reset toggle button
            resetToggleBtn();
            
            // Re-hide hidden cards in the newly shown grid
            const activeGrid = getActiveGrid();
            if (activeGrid) {
                const hiddenCards = activeGrid.querySelectorAll('.product-destination-card.hidden');
                hiddenCards.forEach(card => card.classList.add('hidden'));
            }
        });
    });

    // Toggle functionality for "View More / Show Less" button
    const toggleBtn = document.getElementById('toggleProducts');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isExpanded = this.getAttribute('data-expanded') === 'true';
            const activeGrid = getActiveGrid();

            if (!activeGrid) {
                console.warn('⚠️ Tidak ada grid aktif yang terdeteksi');
                return;
            }

            const hiddenCards = activeGrid.querySelectorAll('.product-destination-card.hidden');
            
            if (isExpanded) {
                // COLLAPSE: Hide the extra cards
                hiddenCards.forEach(card => card.classList.add('hidden'));
                this.innerHTML = '<i class="fas fa-plus"></i> View More';
                this.setAttribute('data-expanded', 'false');
                
                // Optional: Scroll smoothly to top of grid
                activeGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // EXPAND: Show the extra cards
                hiddenCards.forEach(card => card.classList.remove('hidden'));
                this.innerHTML = '<i class="fas fa-minus"></i> Show Less';
                this.setAttribute('data-expanded', 'true');
            }
            
            // Debug info (bisa dihapus setelah testing)
            console.log(`🔄 Toggle: ${isExpanded ? 'Collapse' : 'Expand'} | Cards found: ${hiddenCards.length}`);
        });
    }

    // Optional: Handle window resize to re-check visibility
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Re-evaluate which grid is visible after resize
            resetToggleBtn();
        }, 250);
    });
});

// Scroll progress
        window.addEventListener('scroll', () => {
            document.getElementById('scrollProgress').style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100 + '%';
            document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
        });
        document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Category slider
        function slideCategory(dir) {
            document.getElementById('categorySlider').scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
        }

        // Mobile menu
        const hamburger = document.querySelector('.hamburger'), navLinks = document.querySelector('.nav-links');
        hamburger?.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
            navLinks.classList.remove('active'); hamburger.innerHTML = '<i class="fas fa-bars"></i>'; document.body.style.overflow = '';
        }));

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
        }));

        // Header scroll
        window.addEventListener('scroll', () => document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50));

        // FAQ toggle
        document.querySelectorAll('.faq-question').forEach(btn => btn.addEventListener('click', () => {
            const item = btn.parentElement, active = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!active) item.classList.add('active');
        }));

        // Add to cart
        document.querySelectorAll('.add-to-cart, .destination-action-btn.add-to-cart').forEach(btn => btn.addEventListener('click', function () {
            document.querySelector('.cart-count').textContent = parseInt(document.querySelector('.cart-count').textContent) + 1;
            const orig = this.innerHTML; this.innerHTML = '<i class="fas fa-check"></i>'; this.style.background = 'var(--color-success)'; this.style.color = 'white';
            setTimeout(() => { this.innerHTML = orig; this.style.background = ''; this.style.color = ''; }, 1500);
            notify('✅ Ditambahkan ke keranjang!');
        }));

        // Wishlist
        document.querySelectorAll('.wishlist, .destination-action-btn.wishlist').forEach(btn => btn.addEventListener('click', function (e) {
            e.preventDefault(); const icon = this.querySelector('i');
            if (icon.classList.contains('far')) { icon.classList.replace('far', 'fas'); this.style.color = '#e53e3e'; notify('❤️ Ditambahkan ke Wishlist'); }
            else { icon.classList.replace('fas', 'far'); this.style.color = ''; notify('❌ Dihapus dari Wishlist'); }
        }));

        // Quick view modal
        document.querySelectorAll('.quick-view, .destination-action-btn.quick-view').forEach(btn => btn.addEventListener('click', function (e) {
            e.preventDefault(); const card = this.closest('.product-destination-card'); if (!card) return;
            const img = card.querySelector('img').src, name = card.querySelector('h4').textContent, price = card.querySelector('.current').textContent;
            document.querySelector('.modal')?.remove();
            const modal = document.createElement('div'); modal.className = 'modal';
            modal.innerHTML = `<div class="modal-content"><button class="modal-close">&times;</button><div class="modal-body"><img src="${img}" alt="${name}"><div class="modal-info"><h3>${name}</h3><p class="modal-price">${price}</p><p>Furnitur premium dengan material terbaik & desain modern.</p><div class="modal-actions"><button class="btn btn-primary add-to-cart-modal">Add to Cart</button><button class="btn btn-secondary">Buy Now</button></div></div></div></div>`;
            const close = () => { modal.remove(); document.body.style.overflow = ''; };
            modal.querySelector('.modal-close').onclick = close; modal.onclick = ev => { if (ev.target === modal) close(); };
            modal.querySelector('.add-to-cart-modal').onclick = () => { document.querySelector('.cart-count').textContent = parseInt(document.querySelector('.cart-count').textContent) + 1; notify('✅ Ditambahkan!'); close(); };
            document.body.style.overflow = 'hidden'; document.body.appendChild(modal);
        }));

        // Newsletter
        document.querySelector('.newsletter-form')?.addEventListener('submit', e => { e.preventDefault(); notify(`✨ Berhasil berlangganan!`); e.target.reset(); });

        // Notification
        function notify(msg) {
            document.querySelectorAll('.notification').forEach(n => n.remove());
            const el = document.createElement('div'); el.className = 'notification'; el.innerHTML = `<i class="fas fa-check-circle"></i><span>${msg}</span>`; document.body.appendChild(el);
            setTimeout(() => { el.style.animation = 'slideOut 0.3s ease forwards'; setTimeout(() => el.remove(), 300); }, 3500);
        }

        // Scroll animations
        document.addEventListener('DOMContentLoaded', () => {
            const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; obs.unobserve(e.target); } }), { threshold: 0.1 });
            document.querySelectorAll('.animate-on-scroll').forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; obs.observe(el); });
        });

        // ============================================
        // FILTER + VIEW MORE SYSTEM (SEPARATE GRIDS)
        // ============================================
        document.addEventListener('DOMContentLoaded', () => {
            const toggleBtn = document.getElementById('toggleProducts');
            const grids = {
                all: document.getElementById('product-all'),
                sofa: document.getElementById('product-sofa'),
                bed: document.getElementById('product-bed'),
                table: document.getElementById('product-table'),
                chair: document.getElementById('product-chair')
            };
            let currentFilter = 'all';
            let isExpanded = false;

            // Filter button clicks
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', function () {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    currentFilter = this.getAttribute('data-filter');
                    isExpanded = false; // Reset expand state on filter change

                    // Hide all grids
                    Object.values(grids).forEach(g => g.style.display = 'none');
                    // Show selected grid
                    if (grids[currentFilter]) grids[currentFilter].style.display = 'grid';

                    // Reset toggle button
                    toggleBtn.innerHTML = '<i class="fas fa-plus"></i> View More';
                    toggleBtn.classList.replace('btn-secondary', 'btn-outline');

                    // Show all hidden cards in the active grid
                    grids[currentFilter].querySelectorAll('.hidden').forEach(card => {
                        card.classList.add('hidden');
                        card.style.display = '';
                    });

                    // Re-animate visible cards
                    grids[currentFilter].querySelectorAll('.product-destination-card:not(.hidden)').forEach(card => {
                        card.style.animation = 'fadeInUp 0.4s ease forwards';
                        card.style.opacity = '0';
                        void card.offsetWidth;
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                });
            });

            // Toggle View More / Show Less
            toggleBtn?.addEventListener('click', function () {
                const activeGrid = grids[currentFilter];
                const hiddenCards = activeGrid.querySelectorAll('.product-destination-card.hidden');
                isExpanded = !isExpanded;

                hiddenCards.forEach((card, index) => {
                    setTimeout(() => {
                        if (isExpanded) {
                            card.classList.remove('hidden');
                            card.style.animation = 'fadeInUp 0.4s ease forwards';
                            card.style.opacity = '0';
                            card.style.transform = 'translateY(12px)';
                            void card.offsetWidth;
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        } else {
                            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                            card.style.opacity = '0';
                            card.style.transform = 'translateY(12px)';
                            setTimeout(() => { card.classList.add('hidden'); card.style.display = ''; }, 300);
                        }
                    }, index * 70);
                });

              //Flas Card
const flashSaleDate = new Date("2026-05-01T00:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// fungsi update countdown
function updateCountdown() {
    const now = new Date().getTime();
    const distance = flashSaleDate - now;

    if (distance < 0) {
        document.querySelector(".countdown").innerHTML = "<h3>Flash Sale Selesai</h3>";
        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
}

// jalanin tiap 1 detik
const timer = setInterval(updateCountdown, 1000);
updateCountdown();
            });
        });

        
        // ========== Video Section Functionality ==========
document.addEventListener('DOMContentLoaded', function() {
    const thumbnailBtns = document.querySelectorAll('.thumbnail-btn');
    const mainVideo = document.querySelector('.video-container iframe');
    
    // Video mapping (ganti dengan ID video YouTube Anda)
    const videoMap = {
        main: 'dQw4w9WgXcQ',
        assembly: 'dQw4w9WgXcQ',
        care: 'dQw4w9WgXcQ',
        testimonials: 'dQw4w9WgXcQ'
    };
    
    thumbnailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            thumbnailBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update video source
            const videoKey = this.dataset.video;
            if (videoMap[videoKey] && mainVideo) {
                const currentSrc = mainVideo.src;
                const newSrc = currentSrc.replace(/\/embed\/[^?\/]+\//, `/embed/${videoMap[videoKey]}/`);
                mainVideo.src = newSrc;
            }
        });
    });
});
// ===== VIEW MORE / SHOW LESS TOGGLE =====
function initToggleSystem() {
    const toggleBtn = document.getElementById('toggleProducts');
    const grids = {
        all: document.getElementById('product-all'),
        sofa: document.getElementById('product-sofa'),
        bed: document.getElementById('product-bed'),
        table: document.getElementById('product-table'),
        chair: document.getElementById('product-chair')
    };
    
    const VISIBLE_LIMIT = 6; // Jumlah card yang selalu tampil
    let currentFilter = 'all';
    const expandedState = {}; // Track: { 'product-sofa': true/false }

    // 🎯 Ambil card yang bisa di-toggle (card ke-7 dan seterusnya)
    const getToggleableCards = (grid) => {
        if (!grid) return [];
        const allCards = Array.from(grid.querySelectorAll('.product-destination-card'));
        return allCards.slice(VISIBLE_LIMIT);
    };

    // 🎯 Animasi IN: tampilkan card dengan efek fadeInUp
    const animateShow = (cards) => {
        cards.forEach((card, i) => {
            setTimeout(() => {
                // Reset hidden class & style dulu
                card.classList.remove('hidden');
                card.style.display = '';
                card.style.visibility = '';
                card.style.height = '';
                card.style.margin = '';
                card.style.padding = '';
                
                // Trigger animasi
                card.style.animation = 'none';
                void card.offsetWidth; // 🔥 Force reflow
                card.style.animation = 'fadeInUp 0.4s ease forwards';
            }, i * 50);
        });
    };

    // 🎯 Animasi OUT: sembunyikan card dengan fade + display:none
    const animateHide = (cards) => {
        cards.forEach((card, i) => {
            setTimeout(() => {
                // Fade out dulu
                card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
                card.style.opacity = '0';
                card.style.transform = 'translateY(8px)';
                
                // Setelah animasi, benar-benar hide
                setTimeout(() => {
                    card.classList.add('hidden'); // ✅ display: none !important dari CSS
                    card.style.transition = '';
                    card.style.opacity = '';
                    card.style.transform = '';
                    card.style.animation = '';
                }, 250);
            }, i * 50);
        });
    };

    // 🔄 Reset semua card "extra" ke state hidden
    const resetExtraCards = (grid) => {
        if (!grid) return;
        const toggleable = getToggleableCards(grid);
        toggleable.forEach(card => {
            card.classList.add('hidden');
            card.style.display = ''; // Biarkan CSS yang handle
            card.style.opacity = '';
            card.style.transform = '';
            card.style.animation = '';
        });
        expandedState[grid.id] = false;
    };

    // 🎚️ Handle klik filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Update UI active button
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-filter');
            const activeGrid = grids[currentFilter];

            // Hide all grids, show selected
            Object.values(grids).forEach(g => { if (g) g.style.display = 'none'; });
            if (activeGrid) activeGrid.style.display = 'grid';

            // Reset toggle button UI
            if (toggleBtn) {
                const hasExtra = getToggleableCards(activeGrid).length > 0;
                toggleBtn.innerHTML = '<i class="fas fa-plus"></i> View More';
                toggleBtn.classList.remove('btn-secondary');
                toggleBtn.classList.add('btn-outline');
                toggleBtn.disabled = !hasExtra;
                toggleBtn.style.display = hasExtra ? 'inline-flex' : 'none';
            }

            // Reset state grid yang aktif
            if (activeGrid) {
                resetExtraCards(activeGrid);
                
                // Re-animate visible cards
                activeGrid.querySelectorAll('.product-destination-card:not(.hidden)').forEach(card => {
                    card.style.animation = 'none';
                    void card.offsetWidth;
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                });
            }
        });
    });

    // 🎚️ Handle klik View More / Show Less
    toggleBtn?.addEventListener('click', function() {
        const activeGrid = grids[currentFilter];
        if (!activeGrid) return;

        const toggleableCards = getToggleableCards(activeGrid);
        if (toggleableCards.length === 0) return;

        const isExpanded = expandedState[activeGrid.id] || false;
        expandedState[activeGrid.id] = !isExpanded;

        if (isExpanded) {
            // 👇 COLLAPSE: Show Less → sembunyikan card extra
            animateHide(toggleableCards);
            this.innerHTML = '<i class="fas fa-plus"></i> View More';
            this.classList.remove('btn-secondary');
            this.classList.add('btn-outline');
        } else {
            // 👆 EXPAND: View More → tampilkan card extra
            animateShow(toggleableCards);
            this.innerHTML = '<i class="fas fa-minus"></i> Show Less';
            this.classList.remove('btn-outline');
            this.classList.add('btn-secondary');
        }
    });

    // 🚀 Initial setup: hide extra cards di semua grid
    Object.values(grids).forEach(grid => {
        if (grid) {
            resetExtraCards(grid);
        }
    });
    
    // Set initial state button
    if (toggleBtn && grids[currentFilter]) {
        const hasExtra = getToggleableCards(grids[currentFilter]).length > 0;
        toggleBtn.disabled = !hasExtra;
        toggleBtn.style.display = hasExtra ? 'inline-flex' : 'none';
    }
}

// Jalankan setelah DOM ready
document.addEventListener('DOMContentLoaded', initToggleSystem);

 // Newsletter
        document.querySelector('.newsletter-form')?.addEventListener('submit', e => { e.preventDefault(); notify(`✨ Berhasil berlangganan!`); e.target.reset(); });

        // Notification
        function notify(msg) {
            document.querySelectorAll('.notification').forEach(n => n.remove());
            const el = document.createElement('div'); el.className = 'notification'; el.innerHTML = `<i class="fas fa-check-circle"></i><span>${msg}</span>`; document.body.appendChild(el);
            setTimeout(() => { el.style.animation = 'slideOut 0.3s ease forwards'; setTimeout(() => el.remove(), 300); }, 3500);
        }

        // Scroll animations
        document.addEventListener('DOMContentLoaded', () => {
            const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; obs.unobserve(e.target); } }), { threshold: 0.1 });
            document.querySelectorAll('.animate-on-scroll').forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; obs.observe(el); });
        });