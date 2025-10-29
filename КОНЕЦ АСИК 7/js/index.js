// Arrays and forEach for flight deals
const flightDeals = [
    { destination: "Bali", price: "$450", airline: "Garuda Indonesia", duration: "15h 30m" },
    { destination: "London", price: "$380", airline: "British Airways", duration: "7h 15m" },
    { destination: "Dubai", price: "$520", airline: "Emirates", duration: "6h 45m" },
    { destination: "Singapore", price: "$480", airline: "Singapore Airlines", duration: "13h 20m" },
    { destination: "Bangkok", price: "$420", airline: "Thai Airways", duration: "11h 45m" },
    { destination: "Sydney", price: "$680", airline: "Qantas", duration: "18h 20m" }
];

// Random travel facts
const travelFacts = [
    "The world's busiest airport is Hartsfield-Jackson Atlanta International Airport.",
    "The shortest commercial flight in the world is in Scotland - it lasts just 57 seconds!",
    "Singapore Airlines spends about $700 million on food annually and $16 million on wine.",
    "The world's largest airline by fleet size is American Airlines.",
    "The first commercial airline flight lasted 23 minutes and had one passenger.",
    "There are over 100,000 flights per day worldwide.",
    "The Boeing 747 has six million parts, half of which are fasteners.",
    "Pilots and co-pilots are required to eat different meals to avoid food poisoning."
];

// Initialize flight deals using forEach
function initializeFlightDeals() {
    const flightDealsContainer = document.getElementById('flightDealsContainer');
    if (flightDealsContainer) {
        flightDealsContainer.innerHTML = '';
        flightDeals.forEach(deal => {
            const dealElement = document.createElement('div');
            dealElement.className = 'col-lg-4 col-md-6';
            dealElement.innerHTML = `
                <div class="card p-3 h-100">
                <h4>${deal.destination}</h4>
                <p class="text-primary fw-bold">${deal.price}</p>
                <p>${deal.airline}</p>
                <p><small>Duration: ${deal.duration}</small></p>
                <button class="btn btn-sm btn-primary book-flight mt-auto" data-destination="${deal.destination}">Book Now</button>
                </div>
            `;
            flightDealsContainer.appendChild(dealElement);
        });

        document.querySelectorAll('.book-flight').forEach(button => {
            button.addEventListener('click', function() {
                const destination = this.getAttribute('data-destination');
                user.addNotification(`Flight to ${destination} booked successfully!`);
                showNotification(`Booking confirmed for ${destination}!`, 'success');
            });
        });
    }
}

// Show current time
function showCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    const timeDisplay = document.getElementById('currentTimeDisplay');
    if (timeDisplay) {
        timeDisplay.textContent = `Current time: ${timeString}`;
        timeDisplay.style.display = 'block';
        timeDisplay.classList.add('fade-in');
        
        setTimeout(() => timeDisplay.classList.remove('fade-in'), 500);
        
        user.addNotification('Checked current time');
    }
}

// Dynamic text change
function changeWelcomeText() {
    const welcomeTexts = [
        "Discover amazing flight deals to your dream destinations!",
        "Book with confidence - best price guarantee!",
        "Travel the world with our exclusive offers!",
        "Your next adventure is just a click away!",
        "Fly smarter, not harder with Airsales!",
        "Unbeatable prices to destinations worldwide!"
    ];
    
    const header = document.querySelector('header h1');
    if (header) {
        const originalText = header.textContent;
        
        const randomText = welcomeTexts[Math.floor(Math.random() * welcomeTexts.length)];
        header.textContent = randomText;
        header.classList.add('pulse');
        
        setTimeout(() => {
            header.classList.remove('pulse');
        }, 1500);
        
        user.addNotification('Changed welcome text');
        
        setTimeout(() => {
            header.textContent = originalText;
        }, 5000);
    }
}

// Background color change (works with theme toggle)
const colors = ['#ffffff', '#f8f9fa', '#e9ecef', '#d1ecf1', '#f4f1de', '#e7f5e8'];
let colorIndex = 0;

function changeBackgroundColor() {
    // Store current theme state
    const isNightMode = document.body.classList.contains('night-mode');
    
    // Apply background color
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
    
    // Re-apply night mode if it was active
    if (isNightMode) {
        document.body.classList.add('night-mode');
    }
    
    user.addNotification('Changed background color');
}

// Rating system
function setupRatingSystem() {
    const ratingStars = document.getElementById('ratingStars');
    if (ratingStars) {
        const stars = ratingStars.querySelectorAll('.star');
        
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = parseInt(this.getAttribute('data-rating'));
                
                stars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
                
                user.setRating(rating);
                user.addNotification(`Rated our service ${rating} stars`);
                showNotification(`Thank you for your ${rating}-star rating!`, 'success');
            });
        });
    }
}

// Random fact functionality
function setupRandomFact() {
    const randomFactBtn = document.getElementById('randomFactBtn');
    if (randomFactBtn) {
        randomFactBtn.addEventListener('click', function() {
            const randomFact = document.getElementById('randomFact');
            if (randomFact) {
                const fact = travelFacts[Math.floor(Math.random() * travelFacts.length)];
                randomFact.textContent = fact;
                randomFact.classList.add('fade-in');
                
                setTimeout(() => randomFact.classList.remove('fade-in'), 500);
                
                user.addNotification('Viewed random travel fact');
            }
        });
    }
}

// Subscription popup functionality
function setupSubscriptionPopup() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    const popupOverlay = document.getElementById('popupOverlay');
    const closePopup = document.getElementById('closePopup');
    const subscriptionForm = document.getElementById('subscriptionForm');
    
    if (subscribeBtn && popupOverlay) {
        subscribeBtn.addEventListener('click', () => {
            popupOverlay.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
        
        closePopup.addEventListener('click', () => {
            popupOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) {
                popupOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('subName').value;
            const email = document.getElementById('subEmail').value;
            const newsletter = document.getElementById('newsletter').checked;
            
            if (name && email && newsletter) {
                user.updateName(name);
                user.addNotification(`Subscribed to newsletter with ${email}`);
                
                const successMessage = document.getElementById('subscriptionSuccess');
                if (successMessage) {
                    successMessage.style.display = 'block';
                }
                
                showNotification(`Welcome ${name}! You've subscribed successfully.`, 'success');
                
                setTimeout(() => {
                    popupOverlay.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    subscriptionForm.reset();
                    successMessage.style.display = 'none';
                }, 3000);
            }
        });
    }
}

// Notification system
function setupNotificationSystem() {
    const addNotificationBtn = document.getElementById('addNotificationBtn');
    if (addNotificationBtn) {
        addNotificationBtn.addEventListener('click', () => {
            const sampleNotifications = [
                "New flight deals to Europe just added!",
                "Special weekend offer: 20% off all flights",
                "Check out our new loyalty program benefits",
                "Limited time: Free baggage on international flights",
                "Mobile app update available with new features"
            ];
            
            const randomNotification = sampleNotifications[Math.floor(Math.random() * sampleNotifications.length)];
            user.addNotification(randomNotification);
            showNotification(randomNotification, 'info');
        });
    }
}

// Make carousel images clickable
function setupCarouselImages() {
    const carouselImages = document.querySelectorAll('.carousel-item img');
    carouselImages.forEach(img => {
        img.classList.add('clickable-image');
    });
}

// Initialize all functionality for index page
function initializeIndexPage() {
    initializeFlightDeals();
    setupRatingSystem();
    setupRandomFact();
    setupSubscriptionPopup();
    setupNotificationSystem();
    setupCarouselImages();
    
    // Event listeners for buttons
    const showTimeBtn = document.getElementById('showTimeBtn');
    if (showTimeBtn) {
        showTimeBtn.addEventListener('click', showCurrentTime);
    }
    
    const dynamicTextBtn = document.getElementById('dynamicTextBtn');
    if (dynamicTextBtn) {
        dynamicTextBtn.addEventListener('click', changeWelcomeText);
    }
    
    const colorBtn = document.getElementById('colorBtn');
    if (colorBtn) {
        colorBtn.addEventListener('click', changeBackgroundColor);
    }
    
    // Add sample notification on load
    setTimeout(() => {
        user.addNotification('Welcome! Check out our latest flight deals.');
    }, 2000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeIndexPage);