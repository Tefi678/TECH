// Gallery Images Data
const galleryImages = [
    // Ambiente
    {
        id: 1,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepLoNAcrnVoKLA7AyWrTNgPOm7JxuNohWYtAim-Iy6SeEei9kcEahkhw3TtACBKvBu0Jwbm-4RrJg5xSWL62gRfW2VQ5NBD5rYoY8LlMdkc8CGUrVRgjObB246asqB_728tVpw=w243-h304-n-k-no-nu",
        category: "Ambiente",
        alt: "Ambiente acogedor con sillas de madera"
    },
    {
        id: 2,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepxyOzRZ8o-rGCDAUGJ6W9TY4nESosV7apWqhjA3vbAX5ljpNWAUyPxhq3NHoG2mELCpE4IEsBpts36Z9V-S_gzdJAQKBrBp75RwF5kkTSEtQq4MrpP-SH8_XXuZ62VpFk4VKY=w243-h406-n-k-no-nu",
        category: "Ambiente",
        alt: "Menu"
    },
    {
        id: 3,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqW_yKH1MQrsuQ3XbToXX0B69dnm-8GLFe4i9cHzLEYgYGNADhWYLr-ZfL1nWhK_4sWRQq4t16JT7PIbr31f1nUTXAp3bTrLsAf1spdAlDV-Nicim09aLBpXp1n6DmgZgaf-HbG=w289-h312-n-k-no",
        category: "Ambiente",
        alt: "Sillas"
    },
    {
        id: 4,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepDLlhZYCrM7GM0u18z7-zI20klIurqongNYFZWSrEUzyB-fVsuFEaaPCBd1WqLBfjLothJ427MunDqfUtCwtKFJ14UdPsegUFjU_mMUAhjcT5_NctcDSb1JpMPCU5lysCdPR69=w243-h406-n-k-no-nu",
        category: "Ambiente",
        alt: "Mesas"
    },
    {
        id: 5,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoC16B6_0Zp29Gd3UnBzxvnl2muR0WKc0DNMF_7JvvkG21aTYPg7Jymtm9iKzP23D-m0wFjwzxVXaF7GE9JZfBvSwmXph8D35Ft677V-yOJqyIehSYw1aedc1zm9BCbl5rIVg6Qkg=w243-h406-n-k-no-nu",
        category: "Ambiente",
        alt: "Menu"
    },
    {
        id: 6,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepzBnpVqsxmigNL287NAmwRAk0DN8gM1BQa_7xa8DruobiXlCWvsCF_ZjTgGDlCB4688WdCxLNgM1ZQeqyL1QuLpgohh0MDcBoXmFHTG_0KSr5dzKknHuaft-a501Wz5s9-rXQ=w243-h304-n-k-no-nu",
        category: "Ambiente",
        alt: "Clientela"
    },
    {
        id: 21,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoPpwtxQkwz7iwr36u8oLNjhtpZXje3TOnWvrTz4A6rtIocw2n_rwTDnZaIxyrCrSvTS3A5QuQKtCG4DkRdcxsS8ftYTpOmPaYn5lULzUK18xYvVVrybKDzgJGXbbQSBwtOgbNDdQ=w243-h406-n-k-no-nu",
        category: "Ambiente",
        alt: "Comida"
    },
    // Comida
    {
        id: 7,
        url: "https://images.unsplash.com/photo-1775476792778-c86bfd29ba12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Granos de café tostándose"
    },
    {
        id: 8,
        url: "https://images.unsplash.com/photo-1753709165423-512110ca6c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Granos de café siendo revueltos"
    },
    {
        id: 9,
        url: "https://images.unsplash.com/photo-1758417675743-0c97ae21e2ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Taza de café con arte latte"
    },
    {
        id: 10,
        url: "https://images.unsplash.com/photo-1764840210479-35fd1841c5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Arte latte en taza sobre mesa de madera"
    },
    {
        id: 11,
        url: "https://images.unsplash.com/photo-1607618421926-b72c6a99c342?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Máquina de espresso"
    },
    {
        id: 12,
        url: "https://images.unsplash.com/photo-1637029567716-6c6775c341e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Preparando espresso"
    },
    {
        id: 13,
        url: "https://images.unsplash.com/photo-1759356864606-cf371a5ba5f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Tres tazas de té"
    },
    {
        id: 14,
        url: "https://images.unsplash.com/photo-1765188987535-438a34723ae2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Vasos con té herbal"
    },
    {
        id: 15,
        url: "https://images.unsplash.com/photo-1675155337816-5002bb718d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Sirviendo té en taza de vidrio"
    },
    {
        id: 16,
        url: "https://images.unsplash.com/photo-1675155337840-00be35864395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Comida",
        alt: "Té con latas negras"
    },
    // Eventos
    {
        id: 17,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepmqdSa7iDREXQQ8EgOGYXTK8Imm1ykPu7wYplrxktuCvy6G_lsTdVNL3iI95xSzb8bd8AKtlgTZ9qlFaUcpMYztuQRbzftHNeohEJlry218_mio--7oJnbNhCcGZK6vqeqedNp=s680-w680-h510-rw",
        category: "Eventos",
        alt: "Evento en el interior"
    },
    {
        id: 18,
        url: "https://images.unsplash.com/photo-1719581228567-4d928454c793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Eventos",
        alt: "Mostrador con bolsas de café"
    },
    {
        id: 19,
        url: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepR50p0rXlfrEeZKrf5RKuQEKqH7L6BaxFH9d0LcAMZ5GJgIizNYS2d4tkacTUCNsVaO8NtMYl-nHSfuRDEWEsobls-BGCspuN_5I3gDjSCYwC9dqzKH3P6POS-z8eVgV1tEZX1=w172-h224-p-k-no",
        category: "Eventos",
        alt: "Combo Alicia"
    },
    {
        id: 20,
        url: "https://images.unsplash.com/photo-1714415632246-5c3a946cc5cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        category: "Eventos",
        alt: "Preparación de café en evento"
    }
];

// State
let currentCategory = 'Todo';

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Render Gallery Items
function renderGalleryItems(images) {
    galleryGrid.innerHTML = images.map((image, index) => `
        <div class="gallery-item" style="animation-delay: ${index * 0.05}s">
            <div class="gallery-card" data-image-id="${image.id}">
                <div class="gallery-image">
                    <img src="${image.url}" alt="${image.alt}" loading="lazy">
                    <div class="gallery-overlay">
                        <div class="gallery-overlay-text">
                            <div class="gallery-title">${image.alt}</div>
                            <div class="gallery-category">${image.category}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add click event for lightbox (optional)
    addLightboxListeners();
}

// Filter Images
function filterImages() {
    const filtered = currentCategory === 'Todo'
        ? galleryImages
        : galleryImages.filter(img => img.category === currentCategory);
    
    renderGalleryItems(filtered);
}

// Event Listeners for Filters
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Update current category
        currentCategory = this.dataset.category;
        
        // Filter images
        filterImages();
    });
});

// Lightbox Functionality (Optional Enhancement)
function addLightboxListeners() {
    const cards = document.querySelectorAll('.gallery-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const imageId = parseInt(this.dataset.imageId);
            openLightbox(imageId);
        });
    });
}

function openLightbox(imageId) {
    const image = galleryImages.find(img => img.id === imageId);
    if (!image) return;

    // Create lightbox if it doesn't exist
    let lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">×</button>
                <img class="lightbox-image" src="" alt="">
                <div class="lightbox-info">
                    <div class="lightbox-title"></div>
                    <div class="lightbox-category"></div>
                </div>
            </div>
        `;
        document.body.appendChild(lightbox);

        // Close on click outside
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close button
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', closeLightbox);

        // Close on ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    }

    // Update lightbox content
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');

    lightboxImage.src = image.url;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = image.alt;
    lightboxCategory.textContent = image.category;

    // Show lightbox
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initial render
renderGalleryItems(galleryImages);

console.log('🖼️ Gallery page loaded with', galleryImages.length, 'images');
