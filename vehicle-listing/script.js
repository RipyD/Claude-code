// Vehicle Data
const vehicles = [
    // Cars
    {
        id: 1,
        category: 'car',
        name: '2023 Porsche 911 Turbo S',
        price: '$207,000',
        images: [
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
            'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=800',
            'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
            'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=800'
        ],
        specs: {
            'Year': '2023',
            'Mileage': '5,200 miles',
            'Engine': '3.8L Twin-Turbo Flat-6',
            'Power': '640 HP',
            'Transmission': '8-Speed PDK'
        },
        description: 'Immaculate condition, one owner, full service history. This stunning Porsche 911 Turbo S delivers incredible performance with luxury comfort.'
    },
    {
        id: 2,
        category: 'car',
        name: '2022 Mercedes-AMG GT',
        price: '$135,000',
        images: [
            'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
            'https://images.unsplash.com/photo-1617654112368-307921291f42?w=800',
            'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'
        ],
        specs: {
            'Year': '2022',
            'Mileage': '8,500 miles',
            'Engine': '4.0L V8 Biturbo',
            'Power': '523 HP',
            'Transmission': '7-Speed DCT'
        },
        description: 'Powerful and refined grand tourer with cutting-edge technology. Carbon fiber interior package included.'
    },
    {
        id: 3,
        category: 'car',
        name: '2024 Tesla Model S Plaid',
        price: '$112,000',
        images: [
            'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800',
            'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
            'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800'
        ],
        specs: {
            'Year': '2024',
            'Mileage': '1,200 miles',
            'Motor': 'Tri-Motor AWD',
            'Power': '1,020 HP',
            'Range': '396 miles'
        },
        description: 'The fastest production sedan in the world. Ludicrous acceleration with sophisticated autopilot features.'
    },
    {
        id: 4,
        category: 'car',
        name: '2021 Ferrari F8 Tributo',
        price: '$295,000',
        images: [
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
            'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800',
            'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
        ],
        specs: {
            'Year': '2021',
            'Mileage': '3,800 miles',
            'Engine': '3.9L Twin-Turbo V8',
            'Power': '710 HP',
            'Transmission': '7-Speed F1 DCT'
        },
        description: 'Rosso Corsa with Nero leather interior. Perfect condition with full Ferrari maintenance.'
    },

    // Planes
    {
        id: 5,
        category: 'plane',
        name: 'Cessna Citation X',
        price: '$8,500,000',
        images: [
            'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800',
            'https://images.unsplash.com/photo-1583053114249-92d8f1f0ec42?w=800',
            'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800'
        ],
        specs: {
            'Year': '2018',
            'Total Time': '1,450 hours',
            'Engine': 'Rolls-Royce AE3007C',
            'Cruise Speed': '700 mph',
            'Range': '3,460 nm',
            'Passengers': '8-12'
        },
        description: 'One of the fastest civilian aircraft in the world. Luxurious interior with full entertainment system.'
    },
    {
        id: 6,
        category: 'plane',
        name: 'Gulfstream G650ER',
        price: '$68,000,000',
        images: [
            'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800',
            'https://images.unsplash.com/photo-1583053114249-92d8f1f0ec42?w=800',
            'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800'
        ],
        specs: {
            'Year': '2020',
            'Total Time': '680 hours',
            'Engine': 'Rolls-Royce BR725',
            'Cruise Speed': '610 mph',
            'Range': '7,500 nm',
            'Passengers': '14-19'
        },
        description: 'The pinnacle of private aviation. Ultra-long range capability with unmatched luxury and comfort.'
    },
    {
        id: 7,
        category: 'plane',
        name: 'Cirrus SR22T',
        price: '$875,000',
        images: [
            'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
            'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800',
            'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800'
        ],
        specs: {
            'Year': '2022',
            'Total Time': '320 hours',
            'Engine': 'Continental TSIO-550-K',
            'Cruise Speed': '213 mph',
            'Range': '1,207 nm',
            'Passengers': '4-5'
        },
        description: 'Perfect personal aircraft with Garmin Perspective+ avionics. Includes CAPS parachute system.'
    },
    {
        id: 8,
        category: 'plane',
        name: 'Beechcraft King Air 350i',
        price: '$7,900,000',
        images: [
            'https://images.unsplash.com/photo-1583053114249-92d8f1f0ec42?w=800',
            'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800',
            'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800'
        ],
        specs: {
            'Year': '2021',
            'Total Time': '890 hours',
            'Engine': 'PT6A-60A Turboprop',
            'Cruise Speed': '360 mph',
            'Range': '1,806 nm',
            'Passengers': '9-11'
        },
        description: 'Renowned reliability and versatility. Executive interior configuration with full galley.'
    },

    // Helicopters
    {
        id: 9,
        category: 'helicopter',
        name: 'Bell 429',
        price: '$7,200,000',
        images: [
            'https://images.unsplash.com/photo-1490902931801-d6f80ca94fe4?w=800',
            'https://images.unsplash.com/photo-1503434928857-e8c203d5f2af?w=800',
            'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=800'
        ],
        specs: {
            'Year': '2020',
            'Total Time': '625 hours',
            'Engine': 'Pratt & Whitney PW207D1',
            'Cruise Speed': '150 mph',
            'Range': '369 nm',
            'Passengers': '6-7'
        },
        description: 'Exceptional performance and smooth ride. Ideal for corporate transport and VIP missions.'
    },
    {
        id: 10,
        category: 'helicopter',
        name: 'Airbus H145',
        price: '$10,500,000',
        images: [
            'https://images.unsplash.com/photo-1503434928857-e8c203d5f2af?w=800',
            'https://images.unsplash.com/photo-1490902931801-d6f80ca94fe4?w=800',
            'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=800'
        ],
        specs: {
            'Year': '2021',
            'Total Time': '445 hours',
            'Engine': 'Arriel 2E Turboshaft',
            'Cruise Speed': '165 mph',
            'Range': '385 nm',
            'Passengers': '8-10'
        },
        description: 'State-of-the-art avionics and superior cabin comfort. Fenestron tail rotor for reduced noise.'
    },
    {
        id: 11,
        category: 'helicopter',
        name: 'Sikorsky S-76D',
        price: '$15,000,000',
        images: [
            'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=800',
            'https://images.unsplash.com/photo-1490902931801-d6f80ca94fe4?w=800',
            'https://images.unsplash.com/photo-1503434928857-e8c203d5f2af?w=800'
        ],
        specs: {
            'Year': '2019',
            'Total Time': '780 hours',
            'Engine': 'Pratt & Whitney PW210S',
            'Cruise Speed': '178 mph',
            'Range': '426 nm',
            'Passengers': '12-13'
        },
        description: 'Legendary reliability and performance. Executive interior with premium leather and entertainment.'
    },
    {
        id: 12,
        category: 'helicopter',
        name: 'Robinson R44 Raven II',
        price: '$475,000',
        images: [
            'https://images.unsplash.com/photo-1490902931801-d6f80ca94fe4?w=800',
            'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=800',
            'https://images.unsplash.com/photo-1503434928857-e8c203d5f2af?w=800'
        ],
        specs: {
            'Year': '2023',
            'Total Time': '180 hours',
            'Engine': 'Lycoming IO-540',
            'Cruise Speed': '110 mph',
            'Range': '350 nm',
            'Passengers': '3-4'
        },
        description: 'Perfect personal helicopter with excellent efficiency. Low operating costs and easy maintenance.'
    }
];

// State
let currentCategory = 'all';
let currentGalleryImages = [];
let currentImageIndex = 0;
let currentVehicleForContact = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderVehicles();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            renderVehicles();
        });
    });

    // Gallery modal close
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Gallery navigation
    document.querySelector('.gallery-nav.prev').addEventListener('click', () => {
        navigateGallery(-1);
    });

    document.querySelector('.gallery-nav.next').addEventListener('click', () => {
        navigateGallery(1);
    });

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const galleryModal = document.getElementById('galleryModal');
        if (galleryModal.style.display === 'block') {
            if (e.key === 'ArrowLeft') navigateGallery(-1);
            if (e.key === 'ArrowRight') navigateGallery(1);
            if (e.key === 'Escape') galleryModal.style.display = 'none';
        }
    });
}

// Render Vehicles
function renderVehicles() {
    const grid = document.getElementById('vehicleGrid');
    const filteredVehicles = currentCategory === 'all'
        ? vehicles
        : vehicles.filter(v => v.category === currentCategory);

    grid.innerHTML = filteredVehicles.map(vehicle => `
        <div class="vehicle-card" data-id="${vehicle.id}">
            <img src="${vehicle.images[0]}" alt="${vehicle.name}" class="vehicle-image" onclick="openGallery(${vehicle.id})">
            <div class="vehicle-info">
                <span class="vehicle-category ${vehicle.category}">${vehicle.category}</span>
                <h2>${vehicle.name}</h2>
                <div class="vehicle-price">${vehicle.price}</div>
                <div class="vehicle-specs">
                    ${Object.entries(vehicle.specs).slice(0, 3).map(([key, value]) => `
                        <div class="spec-item">
                            <span class="spec-label">${key}:</span>
                            <span class="spec-value">${value}</span>
                        </div>
                    `).join('')}
                </div>
                <p class="vehicle-description">${vehicle.description}</p>
                <div class="vehicle-actions">
                    <button class="btn btn-primary" onclick="openContact(${vehicle.id})">Contact Seller</button>
                    <button class="btn btn-secondary" onclick="openGallery(${vehicle.id})">View Photos</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Gallery Functions
function openGallery(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    currentGalleryImages = vehicle.images;
    currentImageIndex = 0;

    updateGalleryImage();
    updateGalleryThumbnails();

    document.getElementById('galleryModal').style.display = 'block';
}

function navigateGallery(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = currentGalleryImages.length - 1;
    if (currentImageIndex >= currentGalleryImages.length) currentImageIndex = 0;
    updateGalleryImage();
}

function updateGalleryImage() {
    document.getElementById('galleryImage').src = currentGalleryImages[currentImageIndex];

    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });
}

function updateGalleryThumbnails() {
    const container = document.getElementById('galleryThumbnails');
    container.innerHTML = currentGalleryImages.map((img, index) => `
        <img src="${img}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}"
             onclick="currentImageIndex = ${index}; updateGalleryImage();">
    `).join('');
}

// Contact Form Functions
function openContact(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    currentVehicleForContact = vehicle;
    document.getElementById('vehicleId').value = vehicleId;

    // Pre-fill message
    document.getElementById('message').value = `I'm interested in the ${vehicle.name} listed at ${vehicle.price}. Please contact me with more information.`;

    document.getElementById('formSuccess').style.display = 'none';
    document.getElementById('contactForm').style.display = 'block';
    document.getElementById('contactModal').style.display = 'block';
}

function handleContactSubmit(e) {
    e.preventDefault();

    const formData = {
        vehicleId: document.getElementById('vehicleId').value,
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value,
        vehicle: currentVehicleForContact
    };

    // Simulate form submission
    console.log('Contact form submitted:', formData);

    // Show success message
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';

    // Reset form
    document.getElementById('contactForm').reset();

    // Close modal after 2 seconds
    setTimeout(() => {
        document.getElementById('contactModal').style.display = 'none';
        document.getElementById('contactForm').style.display = 'block';
    }, 2000);
}
