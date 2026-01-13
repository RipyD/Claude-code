// Vehicle Listing App - JavaScript

// State Management
let listings = [];
let currentListingId = null;
let currentFilter = 'all';
let currentSearch = '';

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    loadListings();
    initEventListeners();
    renderListings();
});

// Load listings from localStorage
function loadListings() {
    const stored = localStorage.getItem('vehicleListings');
    if (stored) {
        listings = JSON.parse(stored);
    }
}

// Save listings to localStorage
function saveListings() {
    localStorage.setItem('vehicleListings', JSON.stringify(listings));
}

// Initialize event listeners
function initEventListeners() {
    // Add listing button
    document.getElementById('addListingBtn').addEventListener('click', openAddModal);

    // Filter
    document.getElementById('vehicleTypeFilter').addEventListener('change', (e) => {
        currentFilter = e.target.value;
        renderListings();
    });

    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderListings();
    });

    // Modal controls
    document.querySelector('#listingModal .close').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('viewModalClose').addEventListener('click', closeViewModal);

    // Form submission
    document.getElementById('listingForm').addEventListener('submit', handleFormSubmit);

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('listingModal');
        const viewModal = document.getElementById('viewModal');
        if (e.target === modal) {
            closeModal();
        }
        if (e.target === viewModal) {
            closeViewModal();
        }
    });
}

// Open modal for adding new listing
function openAddModal() {
    currentListingId = null;
    document.getElementById('modalTitle').textContent = 'Add New Listing';
    document.getElementById('listingForm').reset();
    document.getElementById('listingModal').style.display = 'block';
}

// Open modal for editing existing listing
function openEditModal(id) {
    const listing = listings.find(l => l.id === id);
    if (!listing) return;

    currentListingId = id;
    document.getElementById('modalTitle').textContent = 'Edit Listing';

    // Populate form with existing data
    document.getElementById('vehicleType').value = listing.vehicleType;
    document.getElementById('title').value = listing.title;
    document.getElementById('price').value = listing.price;
    document.getElementById('year').value = listing.year;
    document.getElementById('condition').value = listing.condition;
    document.getElementById('description').value = listing.description;
    document.getElementById('imageUrl').value = listing.imageUrl || '';
    document.getElementById('contactInfo').value = listing.contactInfo;

    document.getElementById('listingModal').style.display = 'block';
}

// Close add/edit modal
function closeModal() {
    document.getElementById('listingModal').style.display = 'none';
    document.getElementById('listingForm').reset();
    currentListingId = null;
}

// Close view modal
function closeViewModal() {
    document.getElementById('viewModal').style.display = 'none';
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        vehicleType: document.getElementById('vehicleType').value,
        title: document.getElementById('title').value,
        price: parseFloat(document.getElementById('price').value),
        year: parseInt(document.getElementById('year').value),
        condition: document.getElementById('condition').value,
        description: document.getElementById('description').value,
        imageUrl: document.getElementById('imageUrl').value,
        contactInfo: document.getElementById('contactInfo').value,
    };

    if (currentListingId) {
        // Edit existing listing
        const index = listings.findIndex(l => l.id === currentListingId);
        if (index !== -1) {
            listings[index] = { ...listings[index], ...formData };
        }
    } else {
        // Add new listing
        const newListing = {
            id: Date.now().toString(),
            ...formData,
            createdAt: new Date().toISOString()
        };
        listings.push(newListing);
    }

    saveListings();
    renderListings();
    closeModal();
}

// Delete listing
function deleteListing(id) {
    if (confirm('Are you sure you want to delete this listing?')) {
        listings = listings.filter(l => l.id !== id);
        saveListings();
        renderListings();
        closeViewModal();
    }
}

// View listing details
function viewListing(id) {
    const listing = listings.find(l => l.id === id);
    if (!listing) return;

    const imageHtml = listing.imageUrl
        ? `<img src="${listing.imageUrl}" alt="${listing.title}" class="view-image" onerror="this.style.display='none'">`
        : `<div class="listing-image placeholder" style="margin-bottom: 2rem;">${getVehicleIcon(listing.vehicleType)}</div>`;

    const content = `
        <div class="view-header">
            ${imageHtml}
            <span class="vehicle-type-badge ${listing.vehicleType}">${listing.vehicleType}</span>
            <h2 class="view-title">${listing.title}</h2>
            <div class="view-price">$${listing.price.toLocaleString()}</div>
        </div>

        <div class="view-details">
            <div class="detail-item">
                <div class="detail-label">Year</div>
                <div class="detail-value">${listing.year}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Condition</div>
                <div class="detail-value">${capitalizeFirst(listing.condition)}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Type</div>
                <div class="detail-value">${capitalizeFirst(listing.vehicleType)}</div>
            </div>
        </div>

        <div class="view-description">
            <h3>Description</h3>
            <p>${listing.description}</p>
        </div>

        <div class="view-contact">
            <h3>Contact Seller</h3>
            <p>${listing.contactInfo}</p>
        </div>

        <div class="view-actions">
            <button class="btn btn-primary" onclick="openEditModal('${listing.id}')">Edit</button>
            <button class="btn btn-danger" onclick="deleteListing('${listing.id}')">Delete</button>
        </div>
    `;

    document.getElementById('viewContent').innerHTML = content;
    document.getElementById('viewModal').style.display = 'block';
}

// Render all listings
function renderListings() {
    const container = document.getElementById('listingsContainer');
    const emptyState = document.getElementById('emptyState');

    // Filter and search
    let filteredListings = listings;

    // Apply vehicle type filter
    if (currentFilter !== 'all') {
        filteredListings = filteredListings.filter(l => l.vehicleType === currentFilter);
    }

    // Apply search
    if (currentSearch) {
        filteredListings = filteredListings.filter(l =>
            l.title.toLowerCase().includes(currentSearch) ||
            l.description.toLowerCase().includes(currentSearch) ||
            l.vehicleType.toLowerCase().includes(currentSearch)
        );
    }

    // Show empty state if no listings
    if (filteredListings.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    // Sort by newest first
    filteredListings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Render listing cards
    container.innerHTML = filteredListings.map(listing => createListingCard(listing)).join('');
}

// Create listing card HTML
function createListingCard(listing) {
    const imageHtml = listing.imageUrl
        ? `<img src="${listing.imageUrl}" alt="${listing.title}" class="listing-image" onerror="this.classList.add('placeholder'); this.src=''; this.innerHTML='${getVehicleIcon(listing.vehicleType)}'">`
        : `<div class="listing-image placeholder">${getVehicleIcon(listing.vehicleType)}</div>`;

    return `
        <div class="listing-card" onclick="viewListing('${listing.id}')">
            ${imageHtml}
            <div class="listing-content">
                <span class="vehicle-type-badge ${listing.vehicleType}">${listing.vehicleType}</span>
                <h3 class="listing-title">${listing.title}</h3>
                <div class="listing-price">$${listing.price.toLocaleString()}</div>
                <div class="listing-details">
                    <span>📅 ${listing.year}</span>
                    <span>⭐ ${capitalizeFirst(listing.condition)}</span>
                </div>
                <p class="listing-description">${listing.description}</p>
            </div>
        </div>
    `;
}

// Get vehicle icon based on type
function getVehicleIcon(type) {
    const icons = {
        car: '🚗',
        plane: '✈️',
        helicopter: '🚁'
    };
    return icons[type] || '🚗';
}

// Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Add some sample data if no listings exist (for demo purposes)
if (listings.length === 0) {
    const sampleListings = [
        {
            id: '1',
            vehicleType: 'car',
            title: '2023 Tesla Model S',
            price: 89990,
            year: 2023,
            condition: 'excellent',
            description: 'Fully loaded Tesla Model S with Autopilot, premium interior, and extended range battery. Like new condition with only 5,000 miles.',
            imageUrl: '',
            contactInfo: 'tesla.seller@email.com',
            createdAt: new Date().toISOString()
        },
        {
            id: '2',
            vehicleType: 'plane',
            title: 'Cessna 172 Skyhawk',
            price: 325000,
            year: 2018,
            condition: 'excellent',
            description: 'Well-maintained Cessna 172 with upgraded avionics, fresh annual inspection, and complete maintenance records. Perfect for training or personal use.',
            imageUrl: '',
            contactInfo: '(555) 123-4567',
            createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: '3',
            vehicleType: 'helicopter',
            title: 'Robinson R44 Raven II',
            price: 485000,
            year: 2020,
            condition: 'excellent',
            description: 'Low-time Robinson R44 with air conditioning, leather interior, and extended fuel tanks. Meticulously maintained with full logbooks.',
            imageUrl: '',
            contactInfo: 'rotorcraft@email.com',
            createdAt: new Date(Date.now() - 172800000).toISOString()
        },
        {
            id: '4',
            vehicleType: 'car',
            title: '2022 Porsche 911 Turbo S',
            price: 215000,
            year: 2022,
            condition: 'new',
            description: 'Brand new Porsche 911 Turbo S with Sport Chrono package, carbon ceramic brakes, and premium leather interior. Factory warranty included.',
            imageUrl: '',
            contactInfo: '(555) 987-6543',
            createdAt: new Date(Date.now() - 259200000).toISOString()
        }
    ];

    listings = sampleListings;
    saveListings();
}
