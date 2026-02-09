// Admin Dashboard JavaScript for HF Real Estate Solutions

// Initialize admin dashboard
function initializeAdminDashboard() {
    // Removed authentication protection for direct access
    updateAdminStats();
    loadProperties();
    loadInquiries();
    loadUsers();
    
    // Update admin name
    const user = Auth.getCurrentUser();
    const adminNameElement = document.getElementById('adminName');
    if (adminNameElement && user) {
        adminNameElement.textContent = `${user.firstName} ${user.lastName}`;
    } else if (adminNameElement) {
        adminNameElement.textContent = 'Admin';
    }
}

// Update dashboard statistics
function updateAdminStats() {
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    document.getElementById('totalProperties').textContent = properties.length;
    document.getElementById('totalInquiries').textContent = inquiries.length;
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('activeListings').textContent = properties.filter(p => p.status === 'sale').length;
}

// Switch between tabs
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Remove active state from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('border-blue-600', 'text-blue-600');
        btn.classList.add('border-transparent', 'text-gray-500');
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    // Update active button
    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.remove('border-transparent', 'text-gray-500');
        activeBtn.classList.add('border-blue-600', 'text-blue-600');
    }
}

// Load properties table
function loadProperties() {
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const tbody = document.getElementById('propertiesTableBody');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    properties.forEach(property => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <img src="${property.images[0]}" alt="${property.title}" class="w-10 h-10 rounded-lg mr-3">
                    <div>
                        <div class="text-sm font-medium text-gray-900">${property.title}</div>
                        <div class="text-sm text-gray-500">${property.location}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">${formatPrice(property.price)}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    property.status === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }">
                    ${property.status === 'sale' ? 'For Sale' : 'For Rent'}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${new Date(property.dateAdded).toLocaleDateString()}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button onclick="editProperty(${property.id})" class="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                <button onclick="deleteProperty(${property.id})" class="text-red-600 hover:text-red-900">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load inquiries table
function loadInquiries() {
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    const tbody = document.getElementById('inquiriesTableBody');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    inquiries.forEach(inquiry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">${inquiry.userName}</div>
                <div class="text-sm text-gray-500">${inquiry.userEmail}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${inquiry.userEmail}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${inquiry.propertyTitle || 'N/A'}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${new Date(inquiry.date).toLocaleDateString()}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    inquiry.status === 'new' ? 'bg-yellow-100 text-yellow-800' : 
                    inquiry.status === 'contacted' ? 'bg-blue-100 text-blue-800' : 
                    'bg-green-100 text-green-800'
                }">
                    ${inquiry.status || 'new'}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button onclick="viewInquiry(${inquiry.id})" class="text-blue-600 hover:text-blue-900 mr-3">View</button>
                <button onclick="updateInquiryStatus(${inquiry.id})" class="text-green-600 hover:text-green-900">Update</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load users table
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const tbody = document.getElementById('usersTableBody');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                        <i class="fas fa-user text-gray-600"></i>
                    </div>
                    <div>
                        <div class="text-sm font-medium text-gray-900">${user.firstName} ${user.lastName}</div>
                        <div class="text-sm text-gray-500">${user.phone || 'N/A'}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${user.email}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 
                    user.role === 'agent' ? 'bg-blue-100 text-blue-800' : 
                    'bg-gray-100 text-gray-800'
                }">
                    ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${new Date(user.registeredAt).toLocaleDateString()}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button onclick="editUser(${user.id})" class="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                <button onclick="deleteUser(${user.id})" class="text-red-600 hover:text-red-900">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Add new property
function addNewProperty(event) {
    event.preventDefault();
    
    if (!validateForm('addPropertyForm')) return;
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    
    const newProperty = {
        id: Date.now(),
        title: document.getElementById('propertyTitle').value,
        type: document.getElementById('propertyType').value,
        price: parseFloat(document.getElementById('propertyPrice').value),
        status: document.getElementById('propertyStatus').value,
        bedrooms: parseInt(document.getElementById('propertyBedrooms').value),
        bathrooms: parseInt(document.getElementById('propertyBathrooms').value),
        area: parseInt(document.getElementById('propertyArea').value),
        location: document.getElementById('propertyLocation').value,
        description: document.getElementById('propertyDescription').value,
        features: document.getElementById('propertyFeatures').value.split(',').map(f => f.trim()).filter(f => f),
        images: document.getElementById('propertyImages').value.split(',').map(img => img.trim()).filter(img => img) || [
            `https://picsum.photos/seed/property${Date.now()}/800/600.jpg`
        ],
        dateAdded: new Date().toISOString(),
        coordinates: { lat: 40.7128, lng: -74.0060 } // Default coordinates
    };
    
    properties.push(newProperty);
    localStorage.setItem('properties', JSON.stringify(properties));
    
    showNotification('Property added successfully!', 'success');
    resetPropertyForm();
    
    // Refresh properties table
    loadProperties();
    updateAdminStats();
    
    // Switch to properties tab
    switchTab('properties');
}

// Edit property
function editProperty(propertyId) {
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const property = properties.find(p => p.id === propertyId);
    
    if (!property) return;
    
    // Populate edit form
    const form = document.getElementById('editPropertyForm');
    form.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label class="block text-sm font-medium mb-2">Property Title</label>
                <input type="text" id="editTitle" value="${property.title}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Property Type</label>
                <select id="editType" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="house" ${property.type === 'house' ? 'selected' : ''}>House</option>
                    <option value="apartment" ${property.type === 'apartment' ? 'selected' : ''}>Apartment</option>
                    <option value="villa" ${property.type === 'villa' ? 'selected' : ''}>Villa</option>
                    <option value="commercial" ${property.type === 'commercial' ? 'selected' : ''}>Commercial</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Price</label>
                <input type="number" id="editPrice" value="${property.price}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Status</label>
                <select id="editStatus" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="sale" ${property.status === 'sale' ? 'selected' : ''}>For Sale</option>
                    <option value="rent" ${property.status === 'rent' ? 'selected' : ''}>For Rent</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Bedrooms</label>
                <input type="number" id="editBedrooms" value="${property.bedrooms}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Bathrooms</label>
                <input type="number" id="editBathrooms" value="${property.bathrooms}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Area (sqft)</label>
                <input type="number" id="editArea" value="${property.area}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium mb-2">Location</label>
                <input type="text" id="editLocation" value="${property.location}" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </div>
        
        <div class="mt-4">
            <label class="block text-sm font-medium mb-2">Description</label>
            <textarea id="editDescription" rows="3" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">${property.description}</textarea>
        </div>
        
        <div class="mt-4">
            <label class="block text-sm font-medium mb-2">Features (comma separated)</label>
            <input type="text" id="editFeatures" value="${property.features.join(', ')}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        
        <input type="hidden" id="editPropertyId" value="${propertyId}">
        
        <div class="flex space-x-4 mt-6">
            <button type="submit" class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                <i class="fas fa-save mr-2"></i>Update Property
            </button>
            <button type="button" onclick="closeEditModal()" class="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                Cancel
            </button>
        </div>
    `;
    
    // Show modal
    document.getElementById('editPropertyModal').classList.remove('hidden');
}

// Update property
function updateProperty(event) {
    event.preventDefault();
    
    const propertyId = parseInt(document.getElementById('editPropertyId').value);
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const propertyIndex = properties.findIndex(p => p.id === propertyId);
    
    if (propertyIndex === -1) return;
    
    // Update property
    properties[propertyIndex] = {
        ...properties[propertyIndex],
        title: document.getElementById('editTitle').value,
        type: document.getElementById('editType').value,
        price: parseFloat(document.getElementById('editPrice').value),
        status: document.getElementById('editStatus').value,
        bedrooms: parseInt(document.getElementById('editBedrooms').value),
        bathrooms: parseInt(document.getElementById('editBathrooms').value),
        area: parseInt(document.getElementById('editArea').value),
        location: document.getElementById('editLocation').value,
        description: document.getElementById('editDescription').value,
        features: document.getElementById('editFeatures').value.split(',').map(f => f.trim()).filter(f => f)
    };
    
    localStorage.setItem('properties', JSON.stringify(properties));
    
    showNotification('Property updated successfully!', 'success');
    closeEditModal();
    
    // Refresh properties table
    loadProperties();
    updateAdminStats();
}

// Delete property
function deleteProperty(propertyId) {
    if (!confirm('Are you sure you want to delete this property?')) return;
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const filteredProperties = properties.filter(p => p.id !== propertyId);
    
    localStorage.setItem('properties', JSON.stringify(filteredProperties));
    
    showNotification('Property deleted successfully!', 'success');
    
    // Refresh properties table
    loadProperties();
    updateAdminStats();
}

// View inquiry
function viewInquiry(inquiryId) {
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    const inquiry = inquiries.find(i => i.id === inquiryId);
    
    if (!inquiry) return;
    
    alert(`Inquiry Details:\n\nName: ${inquiry.userName}\nEmail: ${inquiry.userEmail}\nPhone: ${inquiry.userPhone || 'N/A'}\nProperty: ${inquiry.propertyTitle || 'N/A'}\nMessage: ${inquiry.message}\nDate: ${new Date(inquiry.date).toLocaleDateString()}`);
}

// Update inquiry status
function updateInquiryStatus(inquiryId) {
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    const inquiryIndex = inquiries.findIndex(i => i.id === inquiryId);
    
    if (inquiryIndex === -1) return;
    
    const currentStatus = inquiries[inquiryIndex].status || 'new';
    let newStatus;
    
    if (currentStatus === 'new') {
        newStatus = 'contacted';
    } else if (currentStatus === 'contacted') {
        newStatus = 'resolved';
    } else {
        newStatus = 'new';
    }
    
    inquiries[inquiryIndex].status = newStatus;
    localStorage.setItem('inquiries', JSON.stringify(inquiries));
    
    showNotification(`Inquiry status updated to ${newStatus}`, 'success');
    loadInquiries();
}

// Export inquiries
function exportInquiries() {
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    
    if (inquiries.length === 0) {
        showNotification('No inquiries to export', 'error');
        return;
    }
    
    // Create CSV content
    const headers = ['Name', 'Email', 'Phone', 'Property', 'Message', 'Date', 'Status'];
    const csvContent = [
        headers.join(','),
        ...inquiries.map(i => [
            i.userName,
            i.userEmail,
            i.userPhone || '',
            i.propertyTitle || '',
            `"${i.message.replace(/"/g, '""')}"`,
            new Date(i.date).toLocaleDateString(),
            i.status || 'new'
        ].join(','))
    ].join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inquiries_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    showNotification('Inquiries exported successfully!', 'success');
}

// Add user (placeholder)
function addUser() {
    showNotification('Add user feature coming soon!', 'info');
}

// Edit user (placeholder)
function editUser(userId) {
    showNotification('Edit user feature coming soon!', 'info');
}

// Delete user
function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filteredUsers = users.filter(u => u.id !== userId);
    
    localStorage.setItem('users', JSON.stringify(filteredUsers));
    
    showNotification('User deleted successfully!', 'success');
    
    // Refresh users table
    loadUsers();
    updateAdminStats();
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editPropertyModal').classList.add('hidden');
}

// Reset property form
function resetPropertyForm() {
    document.getElementById('addPropertyForm').reset();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('admin.html')) {
        initializeAdminDashboard();
        
        // Add event listeners
        document.getElementById('addPropertyForm')?.addEventListener('submit', addNewProperty);
        document.getElementById('editPropertyForm')?.addEventListener('submit', updateProperty);
        
        // Search and filter functionality
        document.getElementById('propertySearch')?.addEventListener('input', filterProperties);
        document.getElementById('propertyFilter')?.addEventListener('change', filterProperties);
    }
});

// Filter properties in admin
function filterProperties() {
    const searchTerm = document.getElementById('propertySearch')?.value.toLowerCase() || '';
    const filterType = document.getElementById('propertyFilter')?.value || '';
    
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const filtered = properties.filter(property => {
        const matchesSearch = !searchTerm || 
            property.title.toLowerCase().includes(searchTerm) || 
            property.location.toLowerCase().includes(searchTerm);
        
        const matchesType = !filterType || property.status === filterType;
        
        return matchesSearch && matchesType;
    });
    
    // Update table
    const tbody = document.getElementById('propertiesTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        filtered.forEach(property => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <img src="${property.images[0]}" alt="${property.title}" class="w-10 h-10 rounded-lg mr-3">
                        <div>
                            <div class="text-sm font-medium text-gray-900">${property.title}</div>
                            <div class="text-sm text-gray-500">${property.location}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${formatPrice(property.price)}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        property.status === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }">
                        ${property.status === 'sale' ? 'For Sale' : 'For Rent'}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${new Date(property.dateAdded).toLocaleDateString()}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onclick="editProperty(${property.id})" class="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                    <button onclick="deleteProperty(${property.id})" class="text-red-600 hover:text-red-900">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }
}
