// Menu Items Data
const menuItems = [
    {
        id: 1,
        name: "Matcha con frutilla",
        description: "Café negro clásico, intenso y aromático",
        price: "Bs. 12",
        category: "Bebidas",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweopC6Jo_Bwx8STPw8_QHl-SycIb24wprw4NgEucGodIELWzGduN3REiW1JgEuLUU2yS1y1ZLVtdKvM0wH0rHO2O8p5Vf36m1QV6rxKI9_sn7Z2DpI33qcanngMS3T1SW-mI5yWA=w243-h304-n-k-no-nu"
    },
    {
        id: 2,
        name: "Cappuccino Tradicional",
        description: "Espresso con espuma de leche cremosa",
        price: "Bs. 18",
        category: "Bebidas",
        image: "https://images.unsplash.com/photo-1758417675743-0c97ae21e2ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 3,
        name: "Latte Vainilla",
        description: "Espresso suave con leche vaporizada y vainilla natural",
        price: "Bs. 20",
        category: "Bebidas",
        image: "https://images.unsplash.com/photo-1764840210479-35fd1841c5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 4,
        name: "Espresso Doble",
        description: "Doble shot de nuestro mejor café de altura",
        price: "Bs. 15",
        category: "Bebidas",
        image: "https://images.unsplash.com/photo-1607618421926-b72c6a99c342?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 5,
        name: "Mocha Chocolate",
        description: "Espresso con chocolate belga y crema batida",
        price: "Bs. 22",
        category: "Bebidas",
        image: "https://images.unsplash.com/photo-1775476792778-c86bfd29ba12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 6,
        name: "Té Verde Huayllani",
        description: "Mezcla exclusiva de té verde con hierbas andinas",
        price: "Bs. 14",
        category: "Té",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerBh01WCmYWSKcDiqj9CEXW00DwtR6n_6ZQxL0438YL4UXBziqHilO2i72H92gXB-oUGC0lBMVDRMtgzqP-ZUWCw3aEFWWkXcBGjgZXrH9jsgT4GS7J4lif47MWlilINdbjeIc=w243-h244-n-k-no-nu"
    },
    {
        id: 7,
        name: "Té de Manzanilla",
        description: "Infusión relajante de manzanilla premium",
        price: "Bs. 12",
        category: "Té",
        image: "https://images.unsplash.com/photo-1675155337792-2668cf4a08cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 8,
        name: "Té Herbal de la Montaña",
        description: "Combinación de hierbas medicinales de altura",
        price: "Bs. 16",
        category: "Té",
        image: "https://images.unsplash.com/photo-1675155337816-5002bb718d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 9,
        name: "Té Negro Especiado",
        description: "Té negro con especias tradicionales",
        price: "Bs. 15",
        category: "Té",
        image: "https://images.unsplash.com/photo-1675155337840-00be35864395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    },
    {
        id: 10,
        name: "Torta Huayllani",
        description: "Recién horneado, mantequilla francesa",
        price: "Bs. 10",
        category: "Comida",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweo6COKOMT7TAGzYRUPgmzT3QcRuHqH_Awb3y6WJfaWm3HRiJHtE2pB-L9l37V0o85-aMy7zjRkKFz5kiuF2Iv6dmWxePexTJ1E7V9WWZ9j3Uplm_BwCQLYYD2jlvOZF6aj4xEB4n4RnlAw=w243-h304-n-k-no-nu"
    },
    {
        id: 11,
        name: "Sandwich vegetariano",
        description: "Delicioso sandwich saludable",
        price: "Bs. 18",
        category: "Comida",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer-MQIXRegnAxGYkgjaENnLnlcnLZoqTueahHu3DgdVNRs5v5r3Hig5A-aas312Wnx7VnCyJLHkuyS_vMmryVAZIE0NdVKGhxpkim9iT2lXdtNd2Hr3-xdlg8wQTTYTqaDBCxmd=w172-h224-p-k-no"
    },
    {
        id: 12,
        name: "Media luna de almendra",
        description: "Empanada tradicional recién horneada",
        price: "Bs. 8",
        category: "Comida",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerYJIOHkXD6MHW7FzlQ0hnMlc0-_Zudb9uB-HNC6Q6oIOY2HMoWyKgx-X75lDz_cVkgHBfTPFivuoGEmZZrfqfNKCwzy095VTJLdKmcJ1ki1gf1MPTObD7sPrKwc56vXF3raaHo=w172-h224-p-k-no"
    }
];

// State
let currentCategory = 'Todos';
let searchQuery = '';

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

// Render Menu Items
function renderMenuItems(items) {
    if (items.length === 0) {
        menuGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    menuGrid.style.display = 'grid';
    noResults.style.display = 'none';

    menuGrid.innerHTML = items.map((item, index) => `
        <div class="menu-card" style="animation-delay: ${index * 0.1}s">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}">
                <div class="image-gradient"></div>
                <div class="menu-card-price">${item.price}</div>
            </div>
            <div class="menu-card-content">
                <div class="menu-card-category">${item.category}</div>
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-description">${item.description}</p>
            </div>
        </div>
    `).join('');
}

// Filter Items
function filterItems() {
    let filtered = menuItems;

    // Filter by category
    if (currentCategory !== 'Todos') {
        filtered = filtered.filter(item => item.category === currentCategory);
    }

    // Filter by search query
    if (searchQuery) {
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    renderMenuItems(filtered);
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    filterItems();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Update current category
        currentCategory = this.dataset.category;
        
        // Filter items
        filterItems();
    });
});

// Initial render
renderMenuItems(menuItems);

console.log('📖 Menu page loaded with', menuItems.length, 'items');
