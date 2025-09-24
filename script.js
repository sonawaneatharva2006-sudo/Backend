// Sample data for crops and tools
const cropsData = [
    {
        id: 1,
        name: "Wheat",
        category: "cereals",
        icon: "fas fa-wheat-awn",
        currentPrice: 2250,
        previousPrice: 2180,
        unit: "quintal",
        minPrice: 2200,
        maxPrice: 2300,
        location: "Punjab",
        marketTrend: "up",
        quality: "FAQ",
        moisture: "12%"
    },
    {
        id: 2,
        name: "Rice (Basmati)",
        category: "cereals",
        icon: "fas fa-seedling",
        currentPrice: 4500,
        previousPrice: 4600,
        unit: "quintal",
        minPrice: 4400,
        maxPrice: 4650,
        location: "Haryana",
        marketTrend: "down",
        quality: "Grade A",
        moisture: "14%"
    },
    {
        id: 3,
        name: "Cotton",
        category: "cash-crops",
        icon: "fas fa-cotton-bureau",
        currentPrice: 6800,
        previousPrice: 6500,
        unit: "quintal",
        minPrice: 6600,
        maxPrice: 6900,
        location: "Gujarat",
        marketTrend: "up",
        quality: "MCU-5",
        moisture: "8%"
    },
    {
        id: 4,
        name: "Sugarcane",
        category: "cash-crops",
        icon: "fas fa-leaf",
        currentPrice: 350,
        previousPrice: 340,
        unit: "quintal",
        minPrice: 340,
        maxPrice: 360,
        location: "Uttar Pradesh",
        marketTrend: "up",
        quality: "Co-86032",
        moisture: "70%"
    },
    {
        id: 5,
        name: "Soybean",
        category: "oilseeds",
        icon: "fas fa-circle",
        currentPrice: 4200,
        previousPrice: 4100,
        unit: "quintal",
        minPrice: 4150,
        maxPrice: 4250,
        location: "Madhya Pradesh",
        marketTrend: "up",
        quality: "Yellow",
        moisture: "12%"
    },
    {
        id: 6,
        name: "Mustard",
        category: "oilseeds",
        icon: "fas fa-circle-dot",
        currentPrice: 5500,
        previousPrice: 5400,
        unit: "quintal",
        minPrice: 5450,
        maxPrice: 5600,
        location: "Rajasthan",
        marketTrend: "up",
        quality: "FAQ",
        moisture: "7%"
    },
    {
        id: 7,
        name: "Chickpea (Chana)",
        category: "pulses",
        icon: "fas fa-circle",
        currentPrice: 5800,
        previousPrice: 5900,
        unit: "quintal",
        minPrice: 5750,
        maxPrice: 5850,
        location: "Maharashtra",
        marketTrend: "down",
        quality: "Desi",
        moisture: "12%"
    },
    {
        id: 8,
        name: "Lentil (Masoor)",
        category: "pulses",
        icon: "fas fa-circle",
        currentPrice: 6200,
        previousPrice: 6150,
        unit: "quintal",
        minPrice: 6100,
        maxPrice: 6300,
        location: "Uttar Pradesh",
        marketTrend: "up",
        quality: "Bold",
        moisture: "12%"
    },
    {
        id: 9,
        name: "Onion",
        category: "vegetables",
        icon: "fas fa-circle-notch",
        currentPrice: 2500,
        previousPrice: 2800,
        unit: "quintal",
        minPrice: 2400,
        maxPrice: 2600,
        location: "Maharashtra",
        marketTrend: "down",
        quality: "Medium",
        moisture: "86%"
    },
    {
        id: 10,
        name: "Potato",
        category: "vegetables",
        icon: "fas fa-circle",
        currentPrice: 1800,
        previousPrice: 1750,
        unit: "quintal",
        minPrice: 1750,
        maxPrice: 1900,
        location: "West Bengal",
        marketTrend: "up",
        quality: "Grade A",
        moisture: "80%"
    },
    {
        id: 11,
        name: "Tomato",
        category: "vegetables",
        icon: "fas fa-circle",
        currentPrice: 3200,
        previousPrice: 3500,
        unit: "quintal",
        minPrice: 3000,
        maxPrice: 3400,
        location: "Karnataka",
        marketTrend: "down",
        quality: "Fresh",
        moisture: "94%"
    },
    {
        id: 12,
        name: "Apple",
        category: "fruits",
        icon: "fas fa-apple-alt",
        currentPrice: 8500,
        previousPrice: 8200,
        unit: "quintal",
        minPrice: 8000,
        maxPrice: 9000,
        location: "Himachal Pradesh",
        marketTrend: "up",
        quality: "Grade A",
        moisture: "85%"
    }
];

const toolsData = [
    {
        id: 1,
        name: "Tractor (50 HP)",
        category: "machinery",
        icon: "fas fa-tractor",
        priceRange: { min: 650000, max: 850000 },
        avgPrice: 750000,
        brand: "Mahindra",
        specifications: [
            "50 HP Engine Power",
            "4WD Available",
            "Oil Immersed Brakes",
            "Power Steering"
        ],
        location: "Pan India",
        warranty: "5 Years"
    },
    {
        id: 2,
        name: "Harvester Combine",
        category: "machinery",
        icon: "fas fa-industry",
        priceRange: { min: 1500000, max: 2500000 },
        avgPrice: 2000000,
        brand: "CLAAS",
        specifications: [
            "20 feet Cutting Width",
            "130 HP Engine",
            "Grain Tank 4500L",
            "Hydrostatic Drive"
        ],
        location: "Punjab, Haryana",
        warranty: "3 Years"
    },
    {
        id: 3,
        name: "Rotavator",
        category: "machinery",
        icon: "fas fa-cog",
        priceRange: { min: 85000, max: 150000 },
        avgPrice: 115000,
        brand: "Lemken",
        specifications: [
            "7 feet Working Width",
            "Side Drive Gearbox",
            "Adjustable Skids",
            "Heavy Duty Blades"
        ],
        location: "Pan India",
        warranty: "2 Years"
    },
    {
        id: 4,
        name: "Seed Drill",
        category: "machinery",
        icon: "fas fa-seedling",
        priceRange: { min: 45000, max: 85000 },
        avgPrice: 65000,
        brand: "John Deere",
        specifications: [
            "9 Tyne Configuration",
            "Fertilizer Box 540L",
            "Seed Box 180L",
            "Adjustable Row Spacing"
        ],
        location: "Pan India",
        warranty: "2 Years"
    },
    {
        id: 5,
        name: "Sprayer (Boom)",
        category: "machinery",
        icon: "fas fa-spray-can",
        priceRange: { min: 25000, max: 45000 },
        avgPrice: 35000,
        brand: "Neptune",
        specifications: [
            "12 feet Boom Width",
            "200L Tank Capacity",
            "Hydraulic Pump",
            "Adjustable Nozzles"
        ],
        location: "Pan India",
        warranty: "1 Year"
    },
    {
        id: 6,
        name: "Plough (Disc)",
        category: "hand-tools",
        icon: "fas fa-tools",
        priceRange: { min: 15000, max: 35000 },
        avgPrice: 25000,
        brand: "Baldan",
        specifications: [
            "3 Disc Configuration",
            "26 inch Disc Diameter",
            "Heavy Duty Frame",
            "Adjustable Depth"
        ],
        location: "Pan India",
        warranty: "1 Year"
    },
    {
        id: 7,
        name: "Irrigation Pump (5 HP)",
        category: "irrigation",
        icon: "fas fa-water",
        priceRange: { min: 12000, max: 25000 },
        avgPrice: 18500,
        brand: "Kirloskar",
        specifications: [
            "5 HP Motor",
            "Centrifugal Pump",
            "Cast Iron Body",
            "Single Phase"
        ],
        location: "Pan India",
        warranty: "2 Years"
    },
    {
        id: 8,
        name: "Drip Irrigation Kit",
        category: "irrigation",
        icon: "fas fa-tint",
        priceRange: { min: 8000, max: 15000 },
        avgPrice: 11500,
        brand: "Netafim",
        specifications: [
            "1 Acre Coverage",
            "16mm Lateral Pipes",
            "Pressure Compensating",
            "Filter & Fittings"
        ],
        location: "Pan India",
        warranty: "5 Years"
    },
    {
        id: 9,
        name: "Thresher",
        category: "harvesting",
        icon: "fas fa-cogs",
        priceRange: { min: 85000, max: 150000 },
        avgPrice: 117500,
        brand: "Shaktiman",
        specifications: [
            "8 HP Engine",
            "Multi Crop Threshing",
            "Blower Cleaning",
            "Mobile Design"
        ],
        location: "Pan India",
        warranty: "1 Year"
    },
    {
        id: 10,
        name: "Chaff Cutter",
        category: "processing",
        icon: "fas fa-cut",
        priceRange: { min: 15000, max: 35000 },
        avgPrice: 25000,
        brand: "Kirloskar",
        specifications: [
            "1 HP Motor",
            "Steel Blades",
            "Safety Guard",
            "Portable Design"
        ],
        location: "Pan India",
        warranty: "1 Year"
    }
];

// State management
let currentState = '';
let filteredCrops = [...cropsData];
let filteredTools = [...toolsData];

// DOM Elements
const stateSelector = document.getElementById('stateSelector');
const cropSearch = document.getElementById('cropSearch');
const cropCategory = document.getElementById('cropCategory');
const toolSearch = document.getElementById('toolSearch');
const toolCategory = document.getElementById('toolCategory');
const cropsGrid = document.getElementById('cropsGrid');
const toolsGrid = document.getElementById('toolsGrid');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    renderCrops();
    renderTools();
    updateLastUpdated();
    createPriceChart();
});

function initializeApp() {
    // Set current date
    const today = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('lastUpdated').textContent = today;
}

function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // State selector
    stateSelector.addEventListener('change', (e) => {
        currentState = e.target.value;
        filterCrops();
        filterTools();
    });

    // Search and filter events
    cropSearch.addEventListener('input', filterCrops);
    cropCategory.addEventListener('change', filterCrops);
    toolSearch.addEventListener('input', filterTools);
    toolCategory.addEventListener('change', filterTools);

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            navMenu.classList.remove('active');
        });
    });

    // Contact form submission
    const contactForm = document.querySelector('.contact-form form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

function filterCrops() {
    const searchTerm = cropSearch.value.toLowerCase();
    const category = cropCategory.value;

    filteredCrops = cropsData.filter(crop => {
        const matchesSearch = crop.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || crop.category === category;
        const matchesState = !currentState || crop.location.toLowerCase().includes(currentState.replace('-', ' '));
        
        return matchesSearch && matchesCategory && matchesState;
    });

    renderCrops();
}

function filterTools() {
    const searchTerm = toolSearch.value.toLowerCase();
    const category = toolCategory.value;

    filteredTools = toolsData.filter(tool => {
        const matchesSearch = tool.name.toLowerCase().includes(searchTerm) || 
                            tool.brand.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || tool.category === category;
        
        return matchesSearch && matchesCategory;
    });

    renderTools();
}

function renderCrops() {
    if (filteredCrops.length === 0) {
        cropsGrid.innerHTML = '<div class="no-results"><p>No crops found matching your criteria.</p></div>';
        return;
    }

    cropsGrid.innerHTML = filteredCrops.map(crop => {
        const priceChange = crop.currentPrice - crop.previousPrice;
        const priceChangePercent = ((priceChange / crop.previousPrice) * 100).toFixed(1);
        const priceChangeClass = priceChange >= 0 ? 'price-up' : 'price-down';
        const priceChangeIcon = priceChange >= 0 ? '↗' : '↘';

        return `
            <div class="crop-card">
                <div class="card-header">
                    <i class="${crop.icon}"></i>
                    <h3>${crop.name}</h3>
                    <span class="category">${crop.category.replace('-', ' ').toUpperCase()}</span>
                </div>
                <div class="card-body">
                    <div class="price-info">
                        <div class="current-price">₹${crop.currentPrice.toLocaleString()}</div>
                        <div class="price-change ${priceChangeClass}">
                            ${priceChangePercent}% ${priceChangeIcon}
                        </div>
                    </div>
                    <div class="price-details">
                        <div class="detail-item">
                            <span>Min Price</span>
                            <strong>₹${crop.minPrice.toLocaleString()}</strong>
                        </div>
                        <div class="detail-item">
                            <span>Max Price</span>
                            <strong>₹${crop.maxPrice.toLocaleString()}</strong>
                        </div>
                        <div class="detail-item">
                            <span>Quality</span>
                            <strong>${crop.quality}</strong>
                        </div>
                        <div class="detail-item">
                            <span>Moisture</span>
                            <strong>${crop.moisture}</strong>
                        </div>
                    </div>
                    <div class="location-info">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Primary Market: ${crop.location}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderTools() {
    if (filteredTools.length === 0) {
        toolsGrid.innerHTML = '<div class="no-results"><p>No tools found matching your criteria.</p></div>';
        return;
    }

    toolsGrid.innerHTML = filteredTools.map(tool => {
        return `
            <div class="tool-card">
                <div class="card-header">
                    <i class="${tool.icon}"></i>
                    <h3>${tool.name}</h3>
                    <span class="category">${tool.category.replace('-', ' ').toUpperCase()}</span>
                </div>
                <div class="card-body">
                    <div class="price-info">
                        <div class="current-price">₹${tool.avgPrice.toLocaleString()}</div>
                        <div class="price-range">
                            <small>₹${tool.priceRange.min.toLocaleString()} - ₹${tool.priceRange.max.toLocaleString()}</small>
                        </div>
                    </div>
                    <div class="price-details">
                        <div class="detail-item">
                            <span>Brand</span>
                            <strong>${tool.brand}</strong>
                        </div>
                        <div class="detail-item">
                            <span>Warranty</span>
                            <strong>${tool.warranty}</strong>
                        </div>
                    </div>
                    <div class="specifications">
                        <h4>Key Features:</h4>
                        <ul>
                            ${tool.specifications.map(spec => `<li><i class="fas fa-check"></i>${spec}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="location-info">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Available: ${tool.location}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateLastUpdated() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    document.getElementById('lastUpdated').textContent = `Today ${timeString}`;
}

function createPriceChart() {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Wheat (₹/quintal)',
                    data: [2100, 2150, 2200, 2180, 2220, 2250],
                    borderColor: '#4a7c59',
                    backgroundColor: 'rgba(74, 124, 89, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Rice (₹/quintal)',
                    data: [4200, 4300, 4450, 4500, 4550, 4500],
                    borderColor: '#81c784',
                    backgroundColor: 'rgba(129, 199, 132, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Cotton (₹/quintal)',
                    data: [6200, 6300, 6400, 6500, 6600, 6800],
                    borderColor: '#2c5530',
                    backgroundColor: 'rgba(44, 85, 48, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Price Trends - Last 6 Months'
                },
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Price (₹/quintal)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Month'
                    }
                }
            }
        }
    });
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.header');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 85, 48, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #2c5530, #4a7c59)';
        navbar.style.backdropFilter = 'none';
    }
});

// Auto-update prices (simulation)
setInterval(() => {
    // Simulate price updates
    cropsData.forEach(crop => {
        const randomChange = (Math.random() - 0.5) * 50;
        crop.previousPrice = crop.currentPrice;
        crop.currentPrice = Math.max(crop.currentPrice + randomChange, crop.minPrice);
        crop.currentPrice = Math.min(crop.currentPrice, crop.maxPrice);
    });
    
    if (document.visibilityState === 'visible') {
        renderCrops();
        updateLastUpdated();
    }
}, 300000); // Update every 5 minutes

// Add loading states
function showLoading(element) {
    element.innerHTML = '<div class="loading-container"><div class="loading"></div><p>Loading data...</p></div>';
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Service worker registration (for offline functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    });
}