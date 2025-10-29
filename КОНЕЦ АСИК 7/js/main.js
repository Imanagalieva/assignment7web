// User Object with methods
const user = {
    name: 'Guest',
    theme: 'light',
    lastLogin: new Date().toLocaleDateString(),
    notifications: [],
    rating: 0,
    
    updateName: function(newName) {
        this.name = newName;
        this.updateLastLogin();
        this.displayInfo();
        this.updatePersonalGreeting();
    },
    
    updateTheme: function(newTheme) {
        this.theme = newTheme;
        localStorage.setItem('airsales-theme', newTheme);
        this.applyTheme();
    },
    
    updateLastLogin: function() {
        this.lastLogin = new Date().toLocaleString();
    },
    
    setRating: function(rating) {
        this.rating = rating;
        this.displayRating();
    },
    
    addNotification: function(message) {
        this.notifications.unshift({
            id: Date.now(),
            message: message,
            timestamp: new Date().toLocaleTimeString()
        });
        
        if (this.notifications.length > 5) {
            this.notifications.pop();
        }
        
        this.displayNotifications();
        this.updateNotificationBadge();
    },
    
    clearNotifications: function() {
        this.notifications = [];
        this.displayNotifications();
        this.updateNotificationBadge();
    },
    
    displayInfo: function() {
        console.log(`User: ${this.name}, Theme: ${this.theme}, Last Login: ${this.lastLogin}, Rating: ${this.rating}`);
    },
    
    displayNotifications: function() {
        console.log('Notifications:', this.notifications);
    },
    
    displayRating: function() {
        const ratingValue = document.getElementById('ratingValue');
        if (ratingValue && this.rating > 0) {
            ratingValue.textContent = `You rated us ${this.rating} star${this.rating > 1 ? 's' : ''}. Thank you!`;
            ratingValue.classList.add('text-success');
        }
    },
    
    updateNotificationBadge: function() {
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.textContent = this.notifications.length;
        }
    },
    
    updatePersonalGreeting: function() {
        const greetingElement = document.getElementById('personalGreeting');
        if (greetingElement && this.name && this.name !== 'Guest') {
            greetingElement.textContent = `Hello, ${this.name}! Welcome to Airsales.`;
            greetingElement.classList.add('fade-in');
        }
    },
    
    applyTheme: function() {
        if (this.theme === 'dark') {
            document.body.classList.add('night-mode');
            document.body.style.backgroundColor = ''; // Reset custom background
        } else {
            document.body.classList.remove('night-mode');
            document.body.style.backgroundColor = ''; // Reset custom background
        }
    }
};

// Sound effects
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        let frequency = 440;
        let duration = 0.1;
        
        switch(type) {
            case 'click':
                frequency = 523.25;
                duration = 0.1;
                break;
            case 'success':
                frequency = 659.25;
                duration = 0.3;
                break;
            case 'notification':
                frequency = 784.00;
                duration = 0.2;
                break;
            case 'error':
                frequency = 349.23;
                duration = 0.2;
                break;
        }
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Theme management
function initializeTheme() {
    const savedTheme = localStorage.getItem('airsales-theme') || 'light';
    user.updateTheme(savedTheme);
    updateThemeButton(savedTheme);
}

function toggleTheme() {
    const currentTheme = user.theme;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    user.updateTheme(newTheme);
    updateThemeButton(newTheme);
    
    playSound('click');
    showNotification(`Switched to ${newTheme} mode`, 'info');
}

function updateThemeButton(theme) {
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    if (themeIcon && themeText) {
        if (theme === 'dark') {
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Day Mode';
        } else {
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Night Mode';
        }
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.alert.position-fixed');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    toast.style.top = '20px';
    toast.style.right = '20px';
    toast.style.zIndex = '9999';
    toast.style.minWidth = '300px';
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 5000);
}

// Date and time functions
function updateDateTime() {
    const datetimeElement = document.getElementById('datetime');
    if (datetimeElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        datetimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    let greeting;
    
    switch(true) {
        case (hour < 12):
            greeting = "Good Morning! Ready to explore new destinations?";
            break;
        case (hour < 18):
            greeting = "Good Afternoon! Find your perfect flight deal.";
            break;
        default:
            greeting = "Good Evening! Plan your next adventure with us.";
    }
    
    return greeting;
}

// Image Modal functionality
function setupImageModal() {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <button class="image-modal-close">&times;</button>
        <img src="" alt="Enlarged view">
    `;
    document.body.appendChild(modal);
    
    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.image-modal-close');
    
    // Add click event to all clickable images
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('clickable-image')) {
            modal.style.display = 'flex';
            modalImg.src = e.target.src;
            modalImg.alt = e.target.alt;
            playSound('click');
        }
    });
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        playSound('click');
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            playSound('click');
        }
    });
    
    // Close with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            playSound('click');
        }
    });
}

// Read More functionality for multiple sections
function setupReadMoreSections() {
    document.querySelectorAll('.read-more-btn').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const content = document.getElementById(targetId);
            const isExpanded = content.classList.contains('expanded');
            
            content.classList.toggle('expanded');
            this.textContent = isExpanded ? 'Read More' : 'Read Less';
            
            playSound('click');
            user.addNotification(`${isExpanded ? 'Closed' : 'Opened'} read more section`);
        });
    });
}

// Initialize common functionality
function initializeCommon() {
    initializeTheme();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    setupImageModal();
    setupReadMoreSections();
    
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        greetingElement.textContent = getTimeBasedGreeting();
    }
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Add sound to all buttons
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            if (!e.target.classList.contains('close-btn') && 
                !e.target.classList.contains('image-modal-close') &&
                !e.target.classList.contains('btn-close')) {
                playSound('click');
            }
        }
    });
    
    setTimeout(() => {
        user.addNotification('Welcome to Airsales! Find your perfect flight.');
    }, 1000);

    // ==================== TASK 9: LAZY LOADING ====================
// Добавить в конец main.js перед последней закрывающей скобкой

function initializeLazyLoading() {
    $('img').each(function(index) {
        const $img = $(this);
        const src = $img.attr('src');
        
        // Пропускаем первые 4 изображения и уже обработанные
        if (index > 3 && src && !$img.hasClass('lazy-done')) {
            $img.attr('data-src', src);
            $img.attr('src', '');
            $img.addClass('lazy-done lazy-waiting');
        }
    });

    function checkImages() {
        $('.lazy-waiting').each(function() {
            const $img = $(this);
            const windowBottom = $(window).scrollTop() + $(window).height();
            const imgTop = $img.offset().top;
            
            if (imgTop < windowBottom + 300) {
                loadImage($img);
            }
        });
    }

    function loadImage($img) {
        const src = $img.attr('data-src');
        $img.attr('src', src);
        $img.removeClass('lazy-waiting');
        $img.removeAttr('data-src');
    }

    // Запускаем проверку
    checkImages();
    $(window).on('scroll', checkImages);
}

// Инициализируем после загрузки страницы
$(document).ready(function() {
    initializeLazyLoading();
});
}
$(function(){
    // Cache selectors
    var $search = $('#search');
    var $suggestions = $('#suggestions');
    var $items = $('.item');
    var $searchables = $('.searchable');
  
    // Save original HTML for highlight restore
    $searchables.each(function(){
      var $t = $(this);
      if (!$t.data('original')) $t.data('original', $t.html());
    });
  
    // Build suggestions source from text content across searchable elements
    var suggestionsSource = [];
    $searchables.each(function(){
      var text = $(this).text().trim();
      if (text && suggestionsSource.indexOf(text) === -1) suggestionsSource.push(text);
    });
  
    // Utility: escape regex
    function escapeRegExp(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
  
    // Highlight function: wrap matches in span.highlight
    function applyHighlights(term){
      if(!term){
        // restore originals
        $searchables.each(function(){ $(this).html($(this).data('original')); });
        return;
      }
  
      var pattern = new RegExp('('+ escapeRegExp(term) +')','ig');
  
      $searchables.each(function(){
        var $el = $(this);
        var original = $el.data('original') || $el.html();
        // Avoid double-wrapping: work on original copy
        var replaced = original.replace(pattern, '<span class="highlight">$1</span>');
        $el.html(replaced);
      });
    }
  
    // Filter function: show/hide items/searchables
    function doFilter(val){
      var v = (val||'').trim();
      if(!v){
        $items.show();
        $searchables.show();
        applyHighlights('');
        return;
      }
  
      var re = new RegExp(escapeRegExp(v),'i');
  
      // filter list items
      $items.each(function(){
        var $it = $(this);
        if(re.test($it.text())) $it.show(); else $it.hide();
      });
  
      // filter other searchable blocks (FAQ etc.)
      $searchables.each(function(){
        var $el = $(this);
        if(re.test($el.text())) $el.show(); else $el.hide();
      });
  
      applyHighlights(v);
    }
  
    // Autocomplete: render suggestions under input
    function renderSuggestions(val){
      var v = (val||'').trim();
      $suggestions.empty();
      if(!v){ $suggestions.hide(); return; }
  
      var regex = new RegExp(escapeRegExp(v),'i');
      var matches = suggestionsSource.filter(function(s){ return regex.test(s); }).slice(0,8);
      if(matches.length === 0){ $suggestions.hide(); return; }
  
      matches.forEach(function(m){
        var $li = $('<li>').text(m).appendTo($suggestions);
        $li.on('click', function(){
          $search.val(m).trigger('input').trigger('keyup');
          $suggestions.hide();
          $search.focus();
        });
      });
      $suggestions.show();
    }
  
    // events
    $search.on('input keyup', function(e){
      var val = $(this).val();
      renderSuggestions(val);
      doFilter(val);
    });
  
    // hide suggestions when clicking outside
    $(document).on('click', function(e){
      if(!$(e.target).closest('.search-wrap').length) $suggestions.hide();
    });
  
    // keyboard navigation: Enter hides suggestions
    $search.on('keydown', function(e){
      if(e.key === 'Enter'){ $suggestions.hide(); }
      if(e.key === 'Escape'){ $search.val(''); $suggestions.hide(); doFilter(''); }
    });
  
    // Scroll progress bar
    var $fill = $('#progressBar .progress-fill');
    function updateProgress(){
      var doc = $(document), win = $(window);
      var scrollTop = win.scrollTop();
      var docH = doc.height();
      var winH = win.height();
      var pct = 0;
      if(docH - winH > 0) pct = Math.min(100, Math.max(0, (scrollTop / (docH - winH)) * 100));
      $fill.css('width', pct + '%');
    }
    $(window).on('scroll resize', updateProgress);
    updateProgress();
  
    // Initial: show all and make sure originals stored
    doFilter('');
  });

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCommon();
});