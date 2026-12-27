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

// Formspree submit - Booking form
function initBookingForm() {
    var form = document.getElementById('bookingForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('bookFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        var formId = DARSHI_CONFIG.formspreeBooking;
        if (!formId || formId.startsWith('YOUR_')) {
            if (btn) btn.disabled = false;
            if (messageEl) {
                messageEl.textContent = 'Demo only. No information was sent.';
                messageEl.style.display = 'block';
            }
            return;
        }
        var action = 'https://formspree.io/f/' + formId;
        fetch(action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-success">Thanks! We\'ll confirm your booking shortly.</p>';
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

// Formspree submit - Contact form
function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('contactFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        var formId = DARSHI_CONFIG.formspreeContact;
        if (!formId || formId.startsWith('YOUR_')) {
            if (btn) btn.disabled = false;
            if (messageEl) {
                messageEl.textContent = 'Demo only. No information was sent.';
                messageEl.style.display = 'block';
            }
            return;
        }
        var action = 'https://formspree.io/f/' + formId;
        fetch(action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<p class="text-success">Message sent! We\'ll get back to you soon.</p>';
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

// Formspree submit - Newsletter
function initNewsletterForm() {
    var form = document.getElementById('newsletterForm');
    if (!form || typeof DARSHI_CONFIG === 'undefined') return;
    var messageEl = document.getElementById('newsletterFormMessage');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        var formId = DARSHI_CONFIG.formspreeNewsletter;
        if (!formId || formId.startsWith('YOUR_')) {
            if (btn) btn.disabled = false;
            if (messageEl) {
                messageEl.textContent = 'Demo only. No information was sent.';
                messageEl.style.display = 'block';
            }
            return;
        }
        var action = 'https://formspree.io/f/' + formId;
        fetch(action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }).then(function () {
            if (messageEl) {
                messageEl.innerHTML = '<span class="text-success">Subscribed! Thank you. Taking you to Contact…</span>';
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
            DarshiCart.addItem(name, price, 1, image);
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

    var categories = ['burger', 'pizza', 'pasta', 'fries'];
    var searchResultLabel = document.getElementById('searchResultLabel');
    if (!searchResultLabel && document.querySelector('.filters-content, .food_section')) {
        var heading = document.querySelector('.heading_container.heading_center h2, .food_section .heading_container h2');
        if (heading && heading.parentNode) {
            var label = document.createElement('p');
            label.id = 'searchResultLabel';
            label.className = 'search-result-label';
            label.style.marginTop = '10px';
            label.style.minHeight = '24px';
            heading.parentNode.appendChild(label);
        }
    }

    searchInput.addEventListener('input', function () {
        var q = this.value.trim().toLowerCase();
        var items = document.querySelectorAll('.filters-content .box, .food_section .box');
        var labelEl = document.getElementById('searchResultLabel');
        if (!q) {
            items.forEach(function (box) { box.style.display = ''; });
            if (labelEl) labelEl.textContent = '';
            return;
        }
        var categoryMatch = categories.indexOf(q) >= 0;
        var visible = 0;
        items.forEach(function (box) {
            var name = (box.querySelector('h5') || {}).textContent || '';
            var desc = (box.querySelector('.detail-box p') || {}).textContent || '';
            var boxClasses = (box.className || '').toLowerCase();
            var nameMatch = name.toLowerCase().indexOf(q) >= 0;
            var descMatch = desc.toLowerCase().indexOf(q) >= 0;
            var categoryMatchBox = categoryMatch && (boxClasses.indexOf(q) >= 0);
            var show = nameMatch || descMatch || categoryMatchBox;
            box.style.display = show ? '' : 'none';
            if (show) visible++;
        });
        if (labelEl) {
            if (visible > 0) {
                var catText = categoryMatch ? ' (category: ' + q + ')' : '';
                labelEl.textContent = 'Showing ' + visible + ' result(s) for "' + q + '"' + catText;
            } else {
                labelEl.textContent = 'No results for "' + q + '"';
            }
        }
    });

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

// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        if (window.$grid) {
            window.$grid.isotope({
                filter: data
            });
        }
    });

    var gridEl = document.querySelector(".grid");
    if (gridEl && typeof $ !== 'undefined' && $.fn.isotope) {
        window.$grid = $(".grid").isotope({
            itemSelector: ".all",
            percentPosition: false,
            masonry: {
                columnWidth: ".all"
            }
        });
    }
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
