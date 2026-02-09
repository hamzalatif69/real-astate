// Contact and Inquiry JavaScript for HF Real Estate Solutions

// Handle contact form submission
function submitContactForm(event) {
    event.preventDefault();
    
    if (!validateForm('contactForm')) return;
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create contact submission
    const contact = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        phone,
        subject,
        message,
        type: 'contact',
        date: new Date().toISOString(),
        status: 'new'
    };
    
    // Save to localStorage
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push(contact);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    // Show success message
    showNotification('Your message has been sent successfully! We will get back to you soon.', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // In a real application, this would send an email or API request
    console.log('Contact form submitted:', contact);
}

// Handle property inquiry form submission
function submitInquiry(event) {
    event.preventDefault();
    
    if (!validateForm('inquiryForm')) return;
    
    const propertyId = localStorage.getItem('currentPropertyId');
    const name = document.getElementById('inquiryName').value;
    const email = document.getElementById('inquiryEmail').value;
    const phone = document.getElementById('inquiryPhone').value;
    const message = document.getElementById('inquiryMessage').value;
    
    // Get property details
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const property = properties.find(p => p.id == propertyId);
    
    // Create inquiry
    const inquiry = {
        id: Date.now(),
        userName: name,
        userEmail: email,
        userPhone: phone,
        message,
        propertyId: propertyId,
        propertyTitle: property ? property.title : 'Unknown Property',
        propertyLocation: property ? property.location : 'Unknown Location',
        date: new Date().toISOString(),
        status: 'new'
    };
    
    // Save to localStorage
    const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    inquiries.push(inquiry);
    localStorage.setItem('inquiries', JSON.stringify(inquiries));
    
    // Show success message
    showNotification('Your inquiry has been submitted successfully! We will contact you soon.', 'success');
    
    // Reset form
    document.getElementById('inquiryForm').reset();
    
    // In a real application, this would send an email or API request
    console.log('Property inquiry submitted:', inquiry);
}

// Toggle FAQ
function toggleFAQ(faqId) {
    const content = document.getElementById(`faq-content-${faqId}`);
    const icon = document.getElementById(`faq-icon-${faqId}`);
    
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    } else {
        content.classList.add('hidden');
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    }
}

// Schedule property visit
function scheduleVisit(propertyId) {
    const name = prompt('Please enter your name:');
    if (!name) return;
    
    const email = prompt('Please enter your email:');
    if (!email) return;
    
    const phone = prompt('Please enter your phone number:');
    if (!phone) return;
    
    const date = prompt('Preferred date for visit (MM/DD/YYYY):');
    if (!date) return;
    
    const time = prompt('Preferred time for visit:');
    if (!time) return;
    
    // Get property details
    const properties = JSON.parse(localStorage.getItem('properties') || '[]');
    const property = properties.find(p => p.id === propertyId);
    
    // Create visit request
    const visitRequest = {
        id: Date.now(),
        userName: name,
        userEmail: email,
        userPhone: phone,
        propertyId: propertyId,
        propertyTitle: property ? property.title : 'Unknown Property',
        requestedDate: date,
        requestedTime: time,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Save to localStorage
    const visitRequests = JSON.parse(localStorage.getItem('visitRequests') || '[]');
    visitRequests.push(visitRequest);
    localStorage.setItem('visitRequests', JSON.stringify(visitRequests));
    
    showNotification('Visit request submitted! We will confirm your appointment soon.', 'success');
    
    console.log('Visit request submitted:', visitRequest);
}

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
    
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', submitInquiry);
    }
    
    // Add form validation
    const inputs = document.querySelectorAll('input[required], textarea[required], select[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.classList.add('border-red-500');
            } else {
                this.classList.remove('border-red-500');
            }
        });
    });
});

// Export functions
window.Contact = {
    submitContactForm,
    submitInquiry,
    toggleFAQ,
    scheduleVisit
};
