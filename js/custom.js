// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    var el = document.querySelector("#displayYear");
    if (el) el.innerHTML = currentYear;
}

getYear();

// Open / Closed badge (uses DARSHI_CONFIG if available)
function updateOpenClosedBadge() {
    var badge = document.querySelector('.opening-status-badge');
    if (!badge || typeof DARSHI_CONFIG === 'undefined') return;
    var now = new Date();
    var h = Number(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23'
    }).format(now));
    var open = DARSHI_CONFIG.openHour !== undefined ? DARSHI_CONFIG.openHour : 10;
    var close = DARSHI_CONFIG.closeHour !== undefined ? DARSHI_CONFIG.closeHour : 22;
    if (open <= close ? h >= open && h < close : h >= open || h < close) {
        badge.textContent = 'Open now';
        badge.className = 'opening-status-badge open';
    } else {
        badge.textContent = 'Closed';
        badge.className = 'opening-status-badge closed';
    }
}

// Google Map - use DARSHI_CONFIG if available
function myMap() {
    var lat = 28.6139, lng = 77.2090;
    if (typeof DARSHI_CONFIG !== 'undefined') {
        lat = DARSHI_CONFIG.mapLat || lat;
        lng = DARSHI_CONFIG.mapLng || lng;
    }
    var mapProp = {
        center: new google.maps.LatLng(lat, lng),
        zoom: 18,
    };
    var el = document.getElementById("googleMap");
    if (el) {
        new google.maps.Map(el, mapProp);
    }
}

// Request submission - Booking form
function initBookingForm() {
    var form = document.getElementById('bookingForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('bookFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        fetch('/api/orders', {
            method: 'POST',
            body: JSON.stringify({...Object.fromEntries(new FormData(form)),kind:"booking"}),
            headers: {'Content-Type':'application/json'}
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-success">Request received. Your table is pending confirmation.</p>';
                messageEl.style.display = 'block';
            }
            form.reset();
            if (typeof $ !== 'undefined' && $.fn.niceSelect) $('select').niceSelect('update');
        }).catch(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-danger">Something went wrong. Please call us to book.</p>';
                messageEl.style.display = 'block';
            }
        }).finally(function () {
            if (btn) btn.disabled = false;
        });
    });
}

// Request submission - Contact form
function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('contactFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        fetch('/api/orders', {
            method: 'POST',
            body: JSON.stringify({...Object.fromEntries(new FormData(form)),kind:"contact"}),
            headers: {'Content-Type':'application/json'}
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-success">Message saved for review.</p>';
                messageEl.style.display = 'block';
            }
            form.reset();
        }).catch(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-danger">Could not send. Please email us directly.</p>';
                messageEl.style.display = 'block';
            }
        }).finally(function () {
            if (btn) btn.disabled = false;
        });
    });
}

// Request submission - Newsletter
function initNewsletterForm() {
    var form = document.getElementById('newsletterForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('newsletterFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        fetch('/api/orders', {
            method: 'POST',
            body: JSON.stringify({...Object.fromEntries(new FormData(form)),kind:"newsletter"}),
            headers: {'Content-Type':'application/json'}
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<span class="text-success">Subscription request received.</span>';
                messageEl.style.display = 'block';
            }
            form.reset();
            setTimeout(function () { window.location.href = 'contact.html'; }, 1500);
        }).catch(function () {
            if (messageEl) {
                messageEl.innerHTML = '<span class="text-danger">Failed. Try again later.</span>';
                messageEl.style.display = 'block';
            }
        }).finally(function () {
            if (btn) btn.disabled = false;
        });
    });
}

// Add to cart: click adds item to cart (requires cart.js and data-item-name, data-price, optional data-image)
function initAddToCart() {
    if (typeof DarshiCart === 'undefined') return;
    document.querySelectorAll('.add-to-cart-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var name = btn.getAttribute('data-item-name') || 'Item';
            var price = btn.getAttribute('data-price') || '0';
            var image = btn.getAttribute('data-image') || '';
            if (DarshiCart.addItem(name, price, 1, image) === false) {
                showToast('Limit of 999 per item.');
                return;
            }
            showToast(name + ' added to cart');
        });
    });
    DarshiCart.updateCartCount();
}

function showToast(message) {
    var t = document.getElementById('cart-toast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'cart-toast';
        t.setAttribute('aria-live', 'polite');
        document.body.appendChild(t);
    }
    t.textContent = message;
    t.className = 'cart-toast show';
    setTimeout(function () { t.classList.remove('show'); }, 2500);
}

// Search: toggle input, filter by name/description and by category (burger, pizza, pasta, fries)
function initSearch() {
    var searchBtn = document.querySelector('.nav_search-btn');
    var searchWrap = document.querySelector('.nav_search-wrap');
    var searchInput = document.getElementById('navSearchInput');
    if (!searchBtn || !searchWrap || !searchInput) return;

    searchBtn.addEventListener('click', function (e) {
        e.preventDefault();
        searchWrap.classList.toggle('open');
        if (searchWrap.classList.contains('open')) searchInput.focus();
    });

    const filters = Array.from(document.querySelectorAll('.filters_menu li'));
    const items = Array.from(document.querySelectorAll('.filters-content .all'));
    if (!items.length) return;
    const label = document.getElementById('searchResultLabel') || document.createElement('p');
    if (!label.parentNode) document.querySelector('.filters_menu').before(label);
    label.setAttribute('role', 'status');
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.textContent = 'Clear filters';
    clear.className = 'btn btn-outline-dark rounded-pill mb-2';
    label.after(clear);
    let category = '*';

    function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        let count = 0;
        items.forEach(function (item) {
            const matches = item.matches(category) && item.textContent.toLowerCase().includes(query);
            item.style.display = matches ? '' : 'none';
            if (matches) count++;
        });
        filters.forEach(function (filter) {
            const active = filter.dataset.filter === category;
            filter.classList.toggle('active', active);
            filter.setAttribute('aria-pressed', String(active));
        });
        clear.hidden = !query && category === '*';
        label.textContent = count ? count + (count === 1 ? ' dish' : ' dishes') : 'No results. Try a different dish or category.';
    }
    filters.forEach(function (filter) {
        filter.tabIndex = 0;
        filter.setAttribute('role', 'button');
        filter.onclick = () => { category = filter.dataset.filter; applyFilters(); };
        filter.onkeydown = event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                filter.click();
            }
        };
    });
    searchInput.addEventListener('input', applyFilters);
    clear.onclick = () => {
        category = '*';
        searchInput.value = '';
        const url = new URL(location.href);
        url.searchParams.delete('q');
        history.replaceState(null, '', url);
        applyFilters();
        filters[0].focus();
    };
    applyFilters();

    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    if (q && searchInput) {
        searchWrap.classList.add('open');
        searchInput.value = q;
        searchInput.dispatchEvent(new Event('input'));
    }
}

$(document).ready(function () {
    updateOpenClosedBadge();
    initBookingForm();
    initContactForm();
    initNewsletterForm();
    initSearch();
    initAddToCart();
    if (typeof DarshiCart !== 'undefined') DarshiCart.updateCartCount();
});

// nice select
$(document).ready(function() {
    if ($.fn.niceSelect && $('select').length) $('select').niceSelect();
});

// client section owl carousel
$(document).ready(function() {
    if ($.fn.owlCarousel && $(".client_owl-carousel").length) {
        $(".client_owl-carousel").owlCarousel({
            loop: true,
            margin: 0,
            dots: false,
            nav: true,
            navText: [],
            autoplay: true,
            autoplayHoverPause: true,
            navText: [
                '<i class="fa fa-angle-left" aria-hidden="true"></i>',
                '<i class="fa fa-angle-right" aria-hidden="true"></i>'
            ],
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                1000: { items: 2 }
            }
        });
    }
});
