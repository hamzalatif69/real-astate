// Main JavaScript file for HF Real Estate Solutions

// Sample property data
const sampleProperties = [
    {
        id: 1,
        title: "Modern Luxury Villa",
        type: "villa",
        price: 2500000,
        status: "sale",
        location: "Beverly Hills, CA",
        bedrooms: 5,
        bathrooms: 4,
        area: 4500,
        description: "Stunning modern villa with panoramic city views, infinity pool, and high-end finishes throughout.",
        features: ["Pool", "Garage", "Garden", "Gym", "Smart Home"],
        images: [
            "https://picsum.photos/seed/villa1/800/600.jpg",
            "https://picsum.photos/seed/villa2/800/600.jpg",
            "https://picsum.photos/seed/villa3/800/600.jpg",
            "https://picsum.photos/seed/villa4/800/600.jpg"
        ],
        dateAdded: "2024-01-15",
        coordinates: { lat: 34.0736, lng: -118.4004 }
    },
    {
        id: 2,
        title: "Downtown Penthouse",
        type: "apartment",
        price: 1800000,
        status: "sale",
        location: "Manhattan, NY",
        bedrooms: 3,
        bathrooms: 3,
        area: 2800,
        description: "Luxurious penthouse with breathtaking views of the city skyline, private terrace, and premium amenities.",
        features: ["Terrace", "Concierge", "Gym", "Parking", "Wine Cellar"],
        images: [
            "https://picsum.photos/seed/penthouse1/800/600.jpg",
            "https://picsum.photos/seed/penthouse2/800/600.jpg",
            "https://picsum.photos/seed/penthouse3/800/600.jpg"
        ],
        dateAdded: "2024-01-20",
        coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    {
        id: 3,
        title: "Cozy Family Home",
        type: "house",
        price: 750000,
        status: "sale",
        location: "Austin, TX",
        bedrooms: 4,
        bathrooms: 3,
        area: 2200,
        description: "Perfect family home in quiet neighborhood with excellent schools and nearby amenities.",
        features: ["Garden", "Garage", "Fireplace", "Patio", "Storage"],
        images: [
            "https://picsum.photos/seed/house1/800/600.jpg",
            "https://picsum.photos/seed/house2/800/600.jpg",
            "https://picsum.photos/seed/house3/800/600.jpg"
        ],
        dateAdded: "2024-01-25",
        coordinates: { lat: 30.2672, lng: -97.7431 }
    },
    {
        id: 4,
        title: "Beachfront Condo",
        type: "apartment",
        price: 4500,
        status: "rent",
        location: "Miami Beach, FL",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        description: "Beautiful beachfront condo with ocean views, direct beach access, and resort-style amenities.",
        features: ["Ocean View", "Beach Access", "Pool", "Gym", "Security"],
        images: [
            "https://picsum.photos/seed/beach1/800/600.jpg",
            "https://picsum.photos/seed/beach2/800/600.jpg",
            "https://picsum.photos/seed/beach3/800/600.jpg"
        ],
        dateAdded: "2024-02-01",
        coordinates: { lat: 25.7907, lng: -80.1300 }
    },
    {
        id: 5,
        title: "Commercial Office Space",
        type: "commercial",
        price: 8500,
        status: "rent",
        location: "Chicago, IL",
        bedrooms: 0,
        bathrooms: 4,
        area: 3500,
        description: "Prime commercial office space in downtown business district with modern facilities.",
        features: ["Conference Rooms", "Parking", "Reception", "Kitchen", "Security"],
        images: [
            "https://picsum.photos/seed/office1/800/600.jpg",
            "https://picsum.photos/seed/office2/800/600.jpg",
            "https://picsum.photos/seed/office3/800/600.jpg"
        ],
        dateAdded: "2024-02-05",
        coordinates: { lat: 41.8781, lng: -87.6298 }
    },
    {
        id: 6,
        title: "Suburban Dream House",
        type: "house",
        price: 950000,
        status: "sale",
        location: "Scottsdale, AZ",
        bedrooms: 4,
        bathrooms: 3,
        area: 3200,
        description: "Beautiful suburban home with mountain views, modern kitchen, and spacious backyard.",
        features: ["Mountain View", "Modern Kitchen", "Backyard", "Garage", "Solar Panels"],
        images: [
            "https://picsum.photos/seed/suburban1/800/600.jpg",
            "https://picsum.photos/seed/suburban2/800/600.jpg",
            "https://picsum.photos/seed/suburban3/800/600.jpg"
        ],
        dateAdded: "2024-02-10",
        coordinates: { lat: 33.4942, lng: -111.9261 }
    },
    {
        id: 7,
        title: "Luxury Downtown Loft",
        type: "apartment",
        price: 1200000,
        status: "sale",
        location: "Seattle, WA",
        bedrooms: 2,
        bathrooms: 2,
        area: 1800,
        description: "Stunning loft in the heart of downtown with exposed brick, high ceilings, and city views.",
        features: ["High Ceilings", "Exposed Brick", "City View", "Walk-in Closet", "Modern Kitchen"],
        images: [
            "https://picsum.photos/seed/loft1/800/600.jpg",
            "https://picsum.photos/seed/loft2/800/600.jpg",
            "https://picsum.photos/seed/loft3/800/600.jpg",
            "https://picsum.photos/seed/loft4/800/600.jpg"
        ],
        dateAdded: "2024-02-12",
        coordinates: { lat: 47.6062, lng: -122.3321 }
    },
    {
        id: 8,
        title: "Waterfront Estate",
        type: "villa",
        price: 3200000,
        status: "sale",
        location: "Newport Beach, CA",
        bedrooms: 6,
        bathrooms: 5,
        area: 5200,
        description: "Magnificent waterfront estate with private beach access, infinity pool, and panoramic ocean views.",
        features: ["Private Beach", "Infinity Pool", "Ocean View", "Wine Cellar", "Home Theater", "Guest House"],
        images: [
            "https://picsum.photos/seed/waterfront1/800/600.jpg",
            "https://picsum.photos/seed/waterfront2/800/600.jpg",
            "https://picsum.photos/seed/waterfront3/800/600.jpg",
            "https://picsum.photos/seed/waterfront4/800/600.jpg",
            "https://picsum.photos/seed/waterfront5/800/600.jpg"
        ],
        dateAdded: "2024-02-15",
        coordinates: { lat: 33.6189, lng: -117.9298 }
    },
    {
        id: 9,
        title: "Historic Townhouse",
        type: "house",
        price: 1250000,
        status: "sale",
        location: "Boston, MA",
        bedrooms: 3,
        bathrooms: 3,
        area: 2400,
        description: "Charming historic townhouse in Beacon Hill with original details, modern updates, and rooftop terrace.",
        features: ["Historic Charm", "Rooftop Terrace", "Original Details", "Modern Kitchen", "Fireplace"],
        images: [
            "https://picsum.photos/seed/townhouse1/800/600.jpg",
            "https://picsum.photos/seed/townhouse2/800/600.jpg",
            "https://picsum.photos/seed/townhouse3/800/600.jpg"
        ],
        dateAdded: "2024-02-18",
        coordinates: { lat: 42.3598, lng: -71.0590 }
    },
    {
        id: 10,
        title: "Mountain Retreat",
        type: "house",
        price: 850000,
        status: "sale",
        location: "Aspen, CO",
        bedrooms: 4,
        bathrooms: 3,
        area: 3500,
        description: "Spectacular mountain retreat with ski-in/ski-out access, hot tub, and breathtaking mountain views.",
        features: ["Ski Access", "Hot Tub", "Mountain View", "Fire Pit", "Gourmet Kitchen", "Game Room"],
        images: [
            "https://picsum.photos/seed/mountain1/800/600.jpg",
            "https://picsum.photos/seed/mountain2/800/600.jpg",
            "https://picsum.photos/seed/mountain3/800/600.jpg",
            "https://picsum.photos/seed/mountain4/800/600.jpg"
        ],
        dateAdded: "2024-02-20",
        coordinates: { lat: 39.1911, lng: -106.8175 }
    },
    {
        id: 11,
        title: "Urban Studio Apartment",
        type: "apartment",
        price: 2800,
        status: "rent",
        location: "San Francisco, CA",
        bedrooms: 1,
        bathrooms: 1,
        area: 650,
        description: "Efficient studio apartment in trendy neighborhood with modern amenities and excellent transit access.",
        features: ["Modern Kitchen", "In-unit Laundry", "Gym Access", "Rooftop Deck", "Transit Access"],
        images: [
            "https://picsum.photos/seed/studio1/800/600.jpg",
            "https://picsum.photos/seed/studio2/800/600.jpg",
            "https://picsum.photos/seed/studio3/800/600.jpg"
        ],
        dateAdded: "2024-02-22",
        coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    {
        id: 12,
        title: "Retail Space",
        type: "commercial",
        price: 12000,
        status: "rent",
        location: "Denver, CO",
        bedrooms: 0,
        bathrooms: 2,
        area: 2800,
        description: "Prime retail space in busy shopping district with high foot traffic and excellent visibility.",
        features: ["High Traffic", "Store Front", "Storage", "Parking", "ADA Accessible"],
        images: [
            "https://picsum.photos/seed/retail1/800/600.jpg",
            "https://picsum.photos/seed/retail2/800/600.jpg",
            "https://picsum.photos/seed/retail3/800/600.jpg"
        ],
        dateAdded: "2024-02-25",
        coordinates: { lat: 39.7392, lng: -104.9903 }
    },
    {
        id: 13,
        title: "Manhattan Skyline Apartment",
        type: "apartment",
        price: 2100000,
        status: "sale",
        location: "New York, NY",
        bedrooms: 3,
        bathrooms: 2,
        area: 2200,
        description: "Luxurious apartment in the heart of Manhattan with stunning skyline views, modern amenities, and world-class building facilities.",
        features: ["Skyline View", "Doorman", "Fitness Center", "Rooftop Terrace", "Concierge", "Wine Storage"],
        images: [
            "https://picsum.photos/seed/nyc1/800/600.jpg",
            "https://picsum.photos/seed/nyc2/800/600.jpg",
            "https://picsum.photos/seed/nyc3/800/600.jpg",
            "https://picsum.photos/seed/nyc4/800/600.jpg"
        ],
        dateAdded: "2024-02-26",
        coordinates: { lat: 40.7580, lng: -73.9855 }
    },
    {
        id: 14,
        title: "Brooklyn Brownstone",
        type: "house",
        price: 1850000,
        status: "sale",
        location: "Brooklyn, NY",
        bedrooms: 4,
        bathrooms: 3,
        area: 2800,
        description: "Classic Brooklyn brownstone with original architectural details, modern renovations, and beautiful garden.",
        features: ["Historic Architecture", "Garden", "Original Details", "Modern Kitchen", "Basement", "Fireplace"],
        images: [
            "https://picsum.photos/seed/brooklyn1/800/600.jpg",
            "https://picsum.photos/seed/brooklyn2/800/600.jpg",
            "https://picsum.photos/seed/brooklyn3/800/600.jpg",
            "https://picsum.photos/seed/brooklyn4/800/600.jpg"
        ],
        dateAdded: "2024-02-27",
        coordinates: { lat: 40.6782, lng: -73.9442 }
    },
    {
        id: 15,
        title: "London Luxury Flat",
        type: "apartment",
        price: 1500000,
        status: "sale",
        location: "London, UK",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        description: "Elegant flat in prestigious Knightsbridge area with sophisticated design and proximity to luxury shopping.",
        features: ["Prime Location", "Modern Design", "Underfloor Heating", "Private Balcony", "Secure Parking", "Porter"],
        images: [
            "https://picsum.photos/seed/london1/800/600.jpg",
            "https://picsum.photos/seed/london2/800/600.jpg",
            "https://picsum.photos/seed/london3/800/600.jpg"
        ],
        dateAdded: "2024-02-28",
        coordinates: { lat: 51.4985, lng: -0.1667 }
    },
    {
        id: 16,
        title: "Mayfair Townhouse",
        type: "house",
        price: 4500000,
        status: "sale",
        location: "London, UK",
        bedrooms: 5,
        bathrooms: 4,
        area: 3500,
        description: "Exceptional townhouse in exclusive Mayfair district with luxurious finishes and private garden.",
        features: ["Private Garden", "Home Cinema", "Gym", "Wine Cellar", "Smart Home", "Staff Quarters"],
        images: [
            "https://picsum.photos/seed/mayfair1/800/600.jpg",
            "https://picsum.photos/seed/mayfair2/800/600.jpg",
            "https://picsum.photos/seed/mayfair3/800/600.jpg",
            "https://picsum.photos/seed/mayfair4/800/600.jpg",
            "https://picsum.photos/seed/mayfair5/800/600.jpg"
        ],
        dateAdded: "2024-03-01",
        coordinates: { lat: 51.5141, lng: -0.1486 }
    },
    {
        id: 17,
        title: "Sydney Harbour Villa",
        type: "villa",
        price: 3800000,
        status: "sale",
        location: "Sydney, Australia",
        bedrooms: 4,
        bathrooms: 3,
        area: 4200,
        description: "Breathtaking villa with panoramic Sydney Harbour views, infinity pool, and luxurious outdoor living spaces.",
        features: ["Harbour View", "Infinity Pool", "Outdoor Kitchen", "Wine Cellar", "Home Theater", "Boat Dock"],
        images: [
            "https://picsum.photos/seed/sydney1/800/600.jpg",
            "https://picsum.photos/seed/sydney2/800/600.jpg",
            "https://picsum.photos/seed/sydney3/800/600.jpg",
            "https://picsum.photos/seed/sydney4/800/600.jpg"
        ],
        dateAdded: "2024-03-02",
        coordinates: { lat: -33.8568, lng: 151.2153 }
    },
    {
        id: 18,
        title: "Melbourne Modern Apartment",
        type: "apartment",
        price: 850000,
        status: "sale",
        location: "Melbourne, Australia",
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        description: "Contemporary apartment in Melbourne's CBD with city views, modern amenities, and excellent transport links.",
        features: ["City View", "Balcony", "Secure Building", "Gym Access", "Parking", "Storage Cage"],
        images: [
            "https://picsum.photos/seed/melbourne1/800/600.jpg",
            "https://picsum.photos/seed/melbourne2/800/600.jpg",
            "https://picsum.photos/seed/melbourne3/800/600.jpg"
        ],
        dateAdded: "2024-03-03",
        coordinates: { lat: -37.8136, lng: 144.9631 }
    },
    {
        id: 19,
        title: "Gold Coast Beach House",
        type: "house",
        price: 1200000,
        status: "sale",
        location: "Gold Coast, Australia",
        bedrooms: 4,
        bathrooms: 3,
        area: 3000,
        description: "Stunning beach house just steps from the sand with ocean views, pool, and resort-style living.",
        features: ["Beach Access", "Ocean View", "Pool", "Outdoor Shower", "BBQ Area", "Double Garage"],
        images: [
            "https://picsum.photos/seed/goldcoast1/800/600.jpg",
            "https://picsum.photos/seed/goldcoast2/800/600.jpg",
            "https://picsum.photos/seed/goldcoast3/800/600.jpg",
            "https://picsum.photos/seed/goldcoast4/800/600.jpg"
        ],
        dateAdded: "2024-03-04",
        coordinates: { lat: -28.0167, lng: 153.4000 }
    },
    {
        id: 20,
        title: "London City Apartment",
        type: "apartment",
        price: 3500,
        status: "rent",
        location: "London, UK",
        bedrooms: 1,
        bathrooms: 1,
        area: 750,
        description: "Modern apartment in London's financial district with city views and excellent transport connections.",
        features: ["City View", "Gym", "Concierge", "Secure Parking", "Modern Kitchen", "Floor-to-Ceiling Windows"],
        images: [
            "https://picsum.photos/seed/londoncity1/800/600.jpg",
            "https://picsum.photos/seed/londoncity2/800/600.jpg",
            "https://picsum.photos/seed/londoncity3/800/600.jpg"
        ],
        dateAdded: "2024-03-05",
        coordinates: { lat: 51.5154, lng: -0.0720 }
    },
    {
        id: 21,
        title: "Sydney CBD Office",
        type: "commercial",
        price: 15000,
        status: "rent",
        location: "Sydney, Australia",
        bedrooms: 0,
        bathrooms: 4,
        area: 4000,
        description: "Premium office space in Sydney's central business district with modern facilities and harbor views.",
        features: ["Harbor View", "Meeting Rooms", "Reception", "Kitchen", "Secure Access", "Parking"],
        images: [
            "https://picsum.photos/seed/sydneyoffice1/800/600.jpg",
            "https://picsum.photos/seed/sydneyoffice2/800/600.jpg",
            "https://picsum.photos/seed/sydneyoffice3/800/600.jpg"
        ],
        dateAdded: "2024-03-06",
        coordinates: { lat: -33.8688, lng: 151.2093 }
    }
];

// Initialize localStorage with sample data if empty
function initializeData() {
    if (!localStorage.getItem('properties')) {
        localStorage.setItem('properties', JSON.stringify(sampleProperties));
    }
    if (!localStorage.getItem('inquiries')) {
        localStorage.setItem('inquiries', JSON.stringify([]));
    }
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Dark mode toggle
function toggleDarkMode() {
    const body = document.body;
    const icon = document.getElementById('darkModeIcon');
    
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Check for saved dark mode preference
function checkDarkMode() {
    const darkMode = localStorage.getItem('darkMode');
    const icon = document.getElementById('darkModeIcon');
    
    if (darkMode === 'enabled') {
        document.body.classList.add('dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Format price
function formatPrice(price) {
    if (price >= 1000000) {
        return `$${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
        return `$${(price / 1000).toFixed(0)}K`;
    } else {
        return `$${price}`;
    }
}

// Create property card
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer';
    card.onclick = () => viewProperty(property.id);
    
    const statusBadge = property.status === 'sale' 
        ? '<span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">For Sale</span>'
        : '<span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">For Rent</span>';
    
    card.innerHTML = `
        <div class="relative">
            <img src="${property.images[0]}" alt="${property.title}" class="w-full h-48 object-cover">
            <div class="absolute top-4 right-4">
                ${statusBadge}
            </div>
            <button onclick="event.stopPropagation(); toggleFavorite(${property.id})" class="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                <i class="far fa-heart text-gray-600"></i>
            </button>
        </div>
        <div class="p-4">
            <h3 class="text-lg font-semibold mb-2">${property.title}</h3>
            <p class="text-gray-600 text-sm mb-3">
                <i class="fas fa-map-marker-alt mr-1"></i> ${property.location}
            </p>
            <div class="flex justify-between items-center mb-3">
                <span class="text-2xl font-bold text-blue-600">${formatPrice(property.price)}</span>
                <span class="text-gray-500 text-sm">${property.status === 'sale' ? '' : '/month'}</span>
            </div>
            <div class="flex space-x-4 text-sm text-gray-600">
                <span><i class="fas fa-bed mr-1"></i>${property.bedrooms} beds</span>
                <span><i class="fas fa-bath mr-1"></i>${property.bathrooms} baths</span>
                <span><i class="fas fa-ruler-combined mr-1"></i>${property.area.toLocaleString()} sqft</span>
            </div>
        </div>
    `;
    
    return card;
}

// Load featured properties on home page
function loadFeaturedProperties() {
    const container = document.getElementById('featuredProperties');
    if (!container) return;
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const featured = properties.slice(0, 6);
    
    container.innerHTML = '';
    featured.forEach(property => {
        container.appendChild(createPropertyCard(property));
    });
}

// Load all properties on properties page
function loadAllProperties() {
    const container = document.getElementById('propertiesGrid');
    if (!container) return;
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    
    container.innerHTML = '';
    properties.forEach(property => {
        container.appendChild(createPropertyCard(property));
    });
    
    updateResultsCount(properties.length);
}

// Update results count
function updateResultsCount(count) {
    const countElement = document.getElementById('resultsCount');
    if (countElement) {
        countElement.textContent = `Showing ${count} properties`;
    }
}

// View property details
function viewProperty(propertyId) {
    localStorage.setItem('currentPropertyId', propertyId);
    window.location.href = 'property.html';
}

// Load property details
function loadPropertyDetails() {
    const propertyId = localStorage.getItem('currentPropertyId');
    if (!propertyId) return;
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const property = properties.find(p => p.id == propertyId);
    
    if (!property) return;
    
    // Update page title
    document.title = `${property.title} - HF Real Estate Solutions`;
    
    // Update breadcrumb
    const breadcrumbTitle = document.getElementById('breadcrumbTitle');
    if (breadcrumbTitle) {
        breadcrumbTitle.textContent = property.title;
    }
    
    // Update property information
    updatePropertyInfo(property);
    
    // Load image gallery
    loadImageGallery(property.images);
    
    // Load features
    loadPropertyFeatures(property.features);
    
    // Update map
    updatePropertyMap(property.coordinates, property.location);
}

// Update property information
function updatePropertyInfo(property) {
    const elements = {
        propertyTitle: property.title,
        propertyLocation: property.location,
        propertyPrice: property.status === 'sale' ? formatPrice(property.price) : `$${property.price.toLocaleString()}/month`,
        propertyStatus: property.status === 'sale' ? 'For Sale' : 'For Rent',
        propertyBedrooms: property.bedrooms,
        propertyBathrooms: property.bathrooms,
        propertyArea: property.area.toLocaleString(),
        propertyType: property.type.charAt(0).toUpperCase() + property.type.slice(1),
        propertyDescription: property.description
    };
    
    Object.keys(elements).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = elements[key];
        }
    });
}

// Load image gallery
function loadImageGallery(images) {
    const gallery = document.getElementById('imageGallery');
    if (!gallery || images.length === 0) return;
    
    gallery.innerHTML = `
        <img src="${images[0]}" alt="Main image" class="main-image w-full h-full object-cover rounded-lg cursor-pointer" onclick="openImageModal('${images[0]}')">
        <div class="grid grid-rows-2 gap-2">
            ${images.slice(1, 3).map(img => `
                <img src="${img}" alt="Gallery image" class="w-full h-full object-cover rounded-lg cursor-pointer" onclick="openImageModal('${img}')">
            `).join('')}
        </div>
    `;
}

// Load property features
function loadPropertyFeatures(features) {
    const container = document.getElementById('propertyFeatures');
    if (!container) return;
    
    container.innerHTML = features.map(feature => `
        <div class="flex items-center">
            <i class="fas fa-check text-green-500 mr-2"></i>
            <span class="text-gray-700">${feature}</span>
        </div>
    `).join('');
}

// Update property map
function updatePropertyMap(coordinates, location) {
    const mapElement = document.getElementById('propertyMap');
    if (!mapElement) return;
    
    const query = encodeURIComponent(location);
    mapElement.src = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${query}`;
}

// Toggle favorite
function toggleFavorite(propertyId) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const index = favorites.indexOf(propertyId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(propertyId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Share property
function shareProperty() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            text: 'Check out this amazing property!',
            url: window.location.href
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Property link copied to clipboard!');
    }
}

// Search functionality
function initializeSearch() {
    const searchForm = document.getElementById('heroSearchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const location = document.getElementById('searchLocation').value;
            const type = document.getElementById('searchType').value;
            const price = document.getElementById('searchPrice').value;
            
            // Store search criteria
            localStorage.setItem('searchCriteria', JSON.stringify({
                location,
                type,
                price
            }));
            
            // Redirect to properties page
            window.location.href = 'properties.html';
        });
    }
}

// Apply filters on properties page
function applyFilters() {
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const searchTerm = document.getElementById('propertySearch')?.value.toLowerCase() || '';
    const type = document.getElementById('filterType')?.value || '';
    const price = document.getElementById('filterPrice')?.value || '';
    const status = document.getElementById('filterStatus')?.value || '';
    const bedrooms = document.getElementById('filterBedrooms')?.value || '';
    
    let filtered = properties.filter(property => {
        if (searchTerm && !property.location.toLowerCase().includes(searchTerm) && 
            !property.title.toLowerCase().includes(searchTerm)) {
            return false;
        }
        if (type && property.type !== type) return false;
        if (status && property.status !== status) return false;
        if (bedrooms && property.bedrooms < parseInt(bedrooms)) return false;
        
        if (price) {
            const [min, max] = price.split('-').map(p => p.replace('+', ''));
            if (max) {
                if (property.price < parseInt(min) || property.price > parseInt(max)) return false;
            } else {
                if (property.price < parseInt(min)) return false;
            }
        }
        
        return true;
    });
    
    const container = document.getElementById('propertiesGrid');
    if (container) {
        container.innerHTML = '';
        filtered.forEach(property => {
            container.appendChild(createPropertyCard(property));
        });
        updateResultsCount(filtered.length);
    }
}

// Reset filters
function resetFilters() {
    document.getElementById('propertySearch').value = '';
    document.getElementById('filterType').value = '';
    document.getElementById('filterPrice').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('filterBedrooms').value = '';
    
    loadAllProperties();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    checkDarkMode();
    initializeSearch();
    
    // Load page-specific content
    if (document.getElementById('featuredProperties')) {
        loadFeaturedProperties();
    }
    
    if (document.getElementById('propertiesGrid')) {
        loadAllProperties();
    }
    
    if (window.location.pathname.includes('property.html')) {
        loadPropertyDetails();
    }
    
    // Add event listeners for filters
    const filterElements = ['propertySearch', 'filterType', 'filterPrice', 'filterStatus', 'filterBedrooms'];
    filterElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', applyFilters);
            element.addEventListener('input', applyFilters);
        }
    });
});

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
