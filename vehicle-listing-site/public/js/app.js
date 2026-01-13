// State
let currentFilter = 'all';
let allVehicles = [];

// DOM Elements
const toggleFormBtn = document.getElementById('toggleFormBtn');
const listingForm = document.getElementById('listingForm');
const vehicleForm = document.getElementById('vehicleForm');
const cancelBtn = document.getElementById('cancelBtn');
const listingsGrid = document.getElementById('listingsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Event Listeners
toggleFormBtn.addEventListener('click', () => {
    listingForm.classList.toggle('hidden');
    if (!listingForm.classList.contains('hidden')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

cancelBtn.addEventListener('click', () => {
    listingForm.classList.add('hidden');
    vehicleForm.reset();
});

vehicleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitVehicle();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderVehicles();
    });
});

// Functions
async function loadVehicles() {
    try {
        listingsGrid.innerHTML = '<div class="loading">Loading listings...</div>';
        const response = await fetch('/api/vehicles');
        const data = await response.json();
        allVehicles = data.vehicles || [];
        renderVehicles();
    } catch (error) {
        console.error('Error loading vehicles:', error);
        listingsGrid.innerHTML = '<div class="loading">Error loading listings. Please try again.</div>';
    }
}

function renderVehicles() {
    const filteredVehicles = currentFilter === 'all'
        ? allVehicles
        : allVehicles.filter(v => v.type.toLowerCase() === currentFilter);

    if (filteredVehicles.length === 0) {
        listingsGrid.innerHTML = '<div class="no-listings">No listings found. Be the first to post!</div>';
        return;
    }

    listingsGrid.innerHTML = filteredVehicles.map(vehicle => createVehicleCard(vehicle)).join('');

    // Add delete button listeners
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.target.dataset.id;
            if (confirm('Are you sure you want to delete this listing?')) {
                await deleteVehicle(id);
            }
        });
    });
}

function createVehicleCard(vehicle) {
    const date = new Date(vehicle.created_at).toLocaleDateString();
    const mileageInfo = vehicle.mileage ? `<div class="detail-item"><strong>Mileage:</strong> ${formatNumber(vehicle.mileage)} mi</div>` : '';
    const hoursInfo = vehicle.hours ? `<div class="detail-item"><strong>Hours:</strong> ${formatNumber(vehicle.hours)} hrs</div>` : '';
    const locationInfo = vehicle.location ? `<div class="vehicle-location">📍 ${vehicle.location}</div>` : '';
    const description = vehicle.description ? `<div class="vehicle-description">${vehicle.description}</div>` : '';

    return `
        <div class="vehicle-card">
            <span class="vehicle-type ${vehicle.type.toLowerCase()}">${vehicle.type}</span>
            <h3>${vehicle.make} ${vehicle.model}</h3>
            <div class="vehicle-year">${vehicle.year}</div>
            <div class="vehicle-price">$${formatNumber(vehicle.price)}</div>
            <div class="vehicle-details">
                ${mileageInfo}
                ${hoursInfo}
            </div>
            ${description}
            ${locationInfo}
            <div class="vehicle-contact">📧 ${vehicle.contact}</div>
            <div class="vehicle-date">Posted: ${date}</div>
            <div class="vehicle-actions">
                <button class="btn btn-danger delete-btn" data-id="${vehicle.id}">Delete</button>
            </div>
        </div>
    `;
}

async function submitVehicle() {
    const formData = new FormData(vehicleForm);
    const data = Object.fromEntries(formData.entries());

    // Convert empty strings to null for optional fields
    if (!data.mileage) delete data.mileage;
    if (!data.hours) delete data.hours;
    if (!data.location) delete data.location;
    if (!data.description) delete data.description;

    try {
        const response = await fetch('/api/vehicles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok) {
            alert('Listing created successfully!');
            vehicleForm.reset();
            listingForm.classList.add('hidden');
            await loadVehicles();
        } else {
            alert('Error: ' + result.error);
        }
    } catch (error) {
        console.error('Error submitting vehicle:', error);
        alert('Error creating listing. Please try again.');
    }
}

async function deleteVehicle(id) {
    try {
        const response = await fetch(`/api/vehicles/${id}`, {
            method: 'DELETE',
        });

        const result = await response.json();

        if (response.ok) {
            alert('Listing deleted successfully!');
            await loadVehicles();
        } else {
            alert('Error: ' + result.error);
        }
    } catch (error) {
        console.error('Error deleting vehicle:', error);
        alert('Error deleting listing. Please try again.');
    }
}

function formatNumber(num) {
    return Number(num).toLocaleString();
}

// Initialize
loadVehicles();
