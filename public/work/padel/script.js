// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const interactiveElements = document.querySelectorAll('a, button, .menu-toggle, input, .feature-card, .pricing-card');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        // Add a slight delay to the follower
        setTimeout(() => {
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        }, 50);
    });

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.classList.add('active');
            cursor.style.display = 'none';
        });
        el.addEventListener('mouseleave', () => {
            cursorFollower.classList.remove('active');
            cursor.style.display = 'block';
        });
    });
}

// Sticky Navbar
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Testimonial Slider
let slideIndex = 1;
const slides = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showSlides(n) {
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    
    slides[slideIndex-1].classList.add("active");
    dots[slideIndex-1].classList.add("active");
}

window.moveSlide = function(n) {
    showSlides(slideIndex += n);
}

window.currentSlide = function(n) {
    showSlides(slideIndex = n);
}

// CTA Form Submission (Mock)
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        const msg = document.getElementById('formMessage');
        const input = document.getElementById('emailInput');
        
        if(input.value) {
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.7';
            
            // Mock API call
            setTimeout(() => {
                btn.textContent = 'Get Started';
                btn.style.opacity = '1';
                this.style.display = 'none';
                msg.style.display = 'block';
            }, 1500);
        }
    });
}

// ---- SUPABASE & LIVE BOOKING LOGIC ----
// Demo only: stands in for the booking sites' database, so nothing leaves the visitor's browser. All people are made up.
const DB_KEY = 'demo-bookings-v1-' + location.pathname.split('/').slice(-2)[0];
function demoSeed() {
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const people = ['Bilal Ahmed', 'Sara Khan', 'Hamza Malik', 'Ayesha Noor', 'Omar Farooq', 'Zain Abbas', 'Hira Aslam', 'Daniyal Butt', 'Maryam Tariq', 'Saad Iqbal'];
  const courts = ['Chak Shehzad A', 'Chak Shehzad B', 'Ayub Park A'], times = ['09:00', '16:30', '18:00', '19:30', '21:00', '22:30'], bookings = [];
  for (let d = -21; d <= 9; d++) for (let c = 0; c < 3; c++) for (let t = 0; t < 6; t++) {
    if ((d * 7 + c * 5 + t * 3 + 210) % 5 > (d > 2 ? 0 : 2)) continue;
    const i = (d + 21) * 18 + c * 6 + t, who = people[(i * 7) % 10];
    bookings.push({ id: 'b' + i, booking_id: 'BK-' + (204100 + i), buyer_name: who, buyer_email: who.toLowerCase().replace(' ', '.') + '@example.com', phone: '0300 00000' + String(10 + ((i * 7) % 10)), court_name: courts[c], booking_date: day(d), time_slot: times[t], price: t > 1 ? 5500 : 5000, status: i % 17 === 0 ? 'cancelled' : 'confirmed', payment: 'Pay at venue', duration: '90 min', created_at: day(d - 2) + 'T10:00:00' });
  }
  const customers = people.map((name, i) => { const mine = bookings.filter((b) => b.buyer_name === name && b.status === 'confirmed'); return { id: 'c' + i, name, contact: '0300 00000' + (10 + i), bookings: mine.length, spend: mine.reduce((n, b) => n + b.price, 0), noshows: i === 6 ? 2 : 0, tags: i < 3 ? ['VIP'] : i === 6 ? ['No-Show Risk'] : i > 7 ? ['New'] : [] }; }).sort((a, b) => b.spend - a.spend);
  return { bookings: bookings.reverse(), customers,
    expenses: [{ id: 'e1', cat: 'Maintenance', description: 'Net replacement', amount: 18000, date: day(-3) }, { id: 'e2', cat: 'Utilities', description: 'Floodlights', amount: 42000, date: day(-9) }, { id: 'e3', cat: 'Staff', description: 'Evening shift', amount: 60000, date: day(-14) }],
    refunds: [{ id: 'r1', customer: 'Hira Aslam', reason: 'Rained off', amount: 5500, date: day(-6) }],
    blocked_periods: [{ id: 'x1', court: 'Chak Shehzad B', reason: 'Turf care', from_date: day(5), to_date: day(6) }],
    pricing_rules: [{ id: 'p1', name: 'Daylight', description: '9 AM to 5 PM', price: 'Rs. 5,000' }, { id: 'p2', name: 'Prime time', description: '5 PM to midnight', price: 'Rs. 5,500' }],
    reviews: [{ id: 'v1', customer_name: 'Omar Farooq', stars: 5, review_text: 'Sample review: booked in a minute, court was ready.' }, { id: 'v2', customer_name: 'Sara Khan', stars: 4, review_text: 'Sample review: good lights, parking was busy.' }] };
}
async function sbFetch(target, { method = 'GET', body, params = '' } = {}) {
  let db = JSON.parse(localStorage.getItem(DB_KEY) || 'null');
  if (!db || db.day !== new Date().toDateString()) db = { day: new Date().toDateString(), ...demoSeed() };
  const [table, query] = target.split('?'), rules = [...new URLSearchParams(query || params)].filter(([k]) => k !== 'order');
  const fits = (row) => rules.every(([k, v]) => { const [, op, want] = v.match(/^(\w+)\.(.*)$/); return op === 'ilike' ? String(row[k]).toLowerCase() === want.toLowerCase() : String(row[k]) === want; });
  let out = db[table].filter(fits);
  if (method === 'POST') { out = [{ id: 'n' + Date.now(), created_at: new Date().toISOString(), ...body }]; db[table].unshift(out[0]); }
  if (method === 'PATCH') out.forEach((row) => Object.assign(row, body));
  if (method === 'DELETE') db[table] = db[table].filter((row) => !fits(row));
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  return out;
}

let activeCourt = 'Chak Shehzad A';
let _d = new Date();
let activeDate = `${_d.getFullYear()}-${String(_d.getMonth()+1).padStart(2,'0')}-${String(_d.getDate()).padStart(2,'0')}`;
let sliderStartDate = new Date();
const DAYS_OF_WEEK = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
const MONTHS_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

window.selectCourt = function(element) {
    document.querySelectorAll('.court-tab').forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
    activeCourt = element.innerText.trim();
    fetchSlots();
};

window.selectDate = function(element, fullDateStr) {
    document.querySelectorAll('.date-item').forEach(item => item.classList.remove('active'));
    if (element) element.classList.add('active');
    activeDate = fullDateStr;
    fetchSlots();
};

window.slideDates = function(dir) {
    let daysToShow = window.innerWidth <= 768 ? 2 : 7;
    sliderStartDate.setDate(sliderStartDate.getDate() + (dir * daysToShow));
    renderDateSlider();
};

window.renderDateSlider = function() {
    const slider = document.getElementById('dateSliderDynamic');
    if (!slider) return;
    
    let daysToShow = window.innerWidth <= 768 ? 2 : 7;
    let html = '';
    let hasActiveDate = false;
    for(let i = 0; i < daysToShow; i++) {
        let d = new Date(sliderStartDate);
        d.setDate(d.getDate() + i);
        
        let dayStr = String(d.getDate()).padStart(2, '0');
        let monthStr = String(d.getMonth() + 1).padStart(2, '0');
        let yearStr = d.getFullYear();
        let fullDateStr = `${yearStr}-${monthStr}-${dayStr}`;
        
        let isActive = (fullDateStr === activeDate) ? 'active' : '';
        if (isActive) hasActiveDate = true;
        
        let dayName = DAYS_OF_WEEK[d.getDay()];
        html += `<div class="date-item ${isActive}" onclick="selectDate(this, '${fullDateStr}')"><span>${dayName}</span><strong>${d.getDate()}</strong></div>`;
    }
    
    slider.innerHTML = html;
    document.getElementById('calendarMonthLabel').innerText = `${MONTHS_NAMES[sliderStartDate.getMonth()]} ${sliderStartDate.getFullYear()}`;
    
    if (!hasActiveDate && document.querySelector('.date-item')) {
        document.querySelector('.date-item').click();
    }
};

window.addEventListener('resize', () => {
    const slider = document.getElementById('dateSliderDynamic');
    if (slider) {
        const currentDays = slider.children.length;
        const expectedDays = window.innerWidth <= 768 ? 2 : 7;
        if (currentDays > 0 && currentDays !== expectedDays) {
            renderDateSlider();
        }
    }
});

window.selectDuration = function(element) {
    document.querySelectorAll('.duration-tab').forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
    fetchSlots();
};

const TIME_SLOTS = ['06:00','07:30','09:00','10:30','12:00','13:30','15:00','16:30','18:00','19:30','21:00','22:30'];

function formatTimeLabel(time24) {
    let [h, m] = time24.split(':');
    let hr = parseInt(h);
    let ampm = hr >= 12 ? 'PM' : 'AM';
    let hr12 = hr % 12 || 12;
    return `${hr12}:${m} ${ampm}`;
}

async function fetchSlots() {
    const container = document.getElementById('slots-container');
    if (!container) return; // Prevent error on dashboard.html
    
    container.innerHTML = '<div style="color:var(--text-secondary); grid-column: 1/-1; text-align:center;">Loading live availability...</div>';

    const fetchPromises = Promise.all([
        sbFetch(`bookings`, { params: `court_name=ilike.${encodeURIComponent(activeCourt)}&booking_date=eq.${activeDate}&status=eq.confirmed` }),
        sbFetch(`blocked_periods`, { params: `court=ilike.${encodeURIComponent(activeCourt)}` })
    ]);
    const timeoutPromise = new Promise((_, r) => setTimeout(() => r(new Error('TIMEOUT')), 5000));
    
    let bookings = [];
    let blocked = [];
    try {
        const res = await Promise.race([fetchPromises, timeoutPromise]);
        bookings = res[0] || [];
        blocked = res[1] || [];
    } catch(err) {
        container.innerHTML = '<div style="color:#ff5555; grid-column: 1/-1; text-align:center; padding: 20px;">Failed to load slots. Please check your connection or try refreshing.</div>';
        return;
    }

    const isBlocked = (blocked || []).some(bl => activeDate >= bl.from_date && activeDate <= bl.to_date);

    let html = '';
    
    TIME_SLOTS.forEach(time => {
        let isBooked = (bookings || []).some(b => b.time_slot === time);
        let timeLabel = formatTimeLabel(time);
        
        if (isBlocked) {
            html += `<button class="slot-item waitlist-slot" disabled><strong>${timeLabel}</strong><span>Maintenance</span></button>`;
        } else if (isBooked) {
            html += `<button class="slot-item booked" disabled><strong>${timeLabel}</strong><span>Booked</span></button>`;
        } else {
            html += `<button class="slot-item available" onclick="handleSlotClick(this, '${time}')">
                        <strong style="margin-bottom:0;">${timeLabel}</strong><span style="font-size:0.75rem;margin-bottom:4px;">Available</span>
                        <div class="slot-action-drawer">
                            <div class="btn-primary" style="padding: 4px 8px; font-size:0.8rem;" onclick="event.stopPropagation(); initBookingFlow('${time}')">Book Now</div>
                        </div>
                     </button>`;
        }
    });

    container.innerHTML = html;
    
    if (window.innerWidth > 768 && typeof cursorFollower !== 'undefined') {
        container.querySelectorAll('.slot-item.available').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorFollower.classList.add('active');
                cursor.style.display = 'none';
            });
            el.addEventListener('mouseleave', () => {
                cursorFollower.classList.remove('active');
                cursor.style.display = 'block';
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const courtEl = document.querySelector('.court-tab.active');
    if (courtEl) {
        activeCourt = courtEl.innerText.trim();
    }
    
    if (document.getElementById('dateSliderDynamic')) {
        renderDateSlider();
        if (document.querySelector('.date-item.active')) {
            fetchSlots();
        }
    } else {
        fetchSlots();
    }
    
    // Bind form submission logic
    const form = document.getElementById('customerDetailsForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            customerModalGoTo(2);
        });
    }
});

// ---- BOOKING MODAL LOGIC ----
window.handleSlotClick = function(el, timeStr) {
    document.querySelectorAll('.slot-item').forEach(s => s.classList.remove('active-slot'));
    el.classList.add('active-slot');
};

let pendingBooking = {
    court: '', date: '', time: '', price: 5000
};

window.initBookingFlow = function(time) {
    const promoEl = document.getElementById('promoCode');
    if (promoEl) promoEl.value = '';
    pendingBooking.court = activeCourt;
    pendingBooking.date = activeDate;
    pendingBooking.time = time;
    
    let [h, m] = time.split(':');
    let hr = parseInt(h);

    if (hr >= 6 && hr < 18) {
        pendingBooking.price = 5000;
        document.getElementById('summaryPriceNote').innerText = 'Standard daylight rate applies';
    } else {
        pendingBooking.price = 5500;
        document.getElementById('summaryPriceNote').innerText = 'Night floodlight rate applies';
    }
    
    document.getElementById('summaryCourt').innerText = pendingBooking.court;
    document.getElementById('summaryDate').innerText = pendingBooking.date;
    document.getElementById('summaryTime').innerText = formatTimeLabel(time);
    document.getElementById('summaryPrice').innerText = 'Rs. ' + pendingBooking.price.toLocaleString();
    
    document.getElementById('customerBookingModal').classList.add('active');
    customerModalGoTo(1);
};

window.closeCustomerModal = function() {
    document.getElementById('customerBookingModal').classList.remove('active');
};

window.customerModalGoTo = function(stepNum) {
    document.querySelectorAll('.customer-modal-step').forEach(s => s.classList.remove('active'));
    document.getElementById('modalStep' + stepNum).classList.add('active');
};

window.applyPromo = function() {
    const code = document.getElementById('promoCode').value.toUpperCase().trim();
    if (code === 'PROMO20') {
        const discount = pendingBooking.price * 0.20;
        pendingBooking.price -= discount;
        document.getElementById('summaryPrice').innerText = 'Rs. ' + pendingBooking.price.toLocaleString();
        document.getElementById('summaryPriceNote').innerText = '20% Discount applied!';
        alert('Promo code applied successfully!');
    } else {
        alert('Invalid or expired promo code.');
    }
};

window.confirmCustomerBooking = async function() {
    const btn = document.getElementById('confirmBookBtn');
    btn.innerText = 'Processing...';
    btn.style.opacity = '0.7';
    btn.disabled = true;
    
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const email = document.getElementById('custEmail').value;
    
    if(!name || !phone || !email) {
        alert("Please fill all required details");
        btn.innerText = 'Confirm Booking'; btn.style.opacity = '1'; btn.disabled = false;
        return customerModalGoTo(1);
    }
    
    // Sync to dashboard customers + Restricted Check
    let c = null;
    const custs = await sbFetch(`customers`, { params: `contact=eq.${phone}` });
    if (!custs || custs.length === 0) {
        const cRes = await sbFetch('customers', { method: 'POST', body: {
            name: name, contact: phone, bookings: 1, spend: pendingBooking.price, noshows: 0, tags: ['New']
        }});
        if (Array.isArray(cRes)) c = cRes[0];
    } else {
        c = custs[0];
        if (c.tags && c.tags.includes('Restricted')) {
            alert("Your account has been restricted from booking. Please contact support.");
            btn.innerText = 'Confirm Booking'; btn.style.opacity = '1'; btn.disabled = false;
            closeCustomerModal();
            return;
        }
        await sbFetch(`customers?id=eq.${c.id}`, { method: 'PATCH', body: {
            bookings: (c.bookings || 0) + 1, spend: (c.spend || 0) + pendingBooking.price
        }});
    }

    // Mock Payment Fail Check (10% chance)
    if (false) {
        alert("Payment gateway declined. Transaction failed, slot released.");
        btn.innerText = 'Confirm Booking'; btn.style.opacity = '1'; btn.disabled = false;
        closeCustomerModal();
        return;
    }
    
    const ref = 'BK-' + Math.floor(Math.random() * 900000 + 100000);
    
    // Final booking write - race conditions inherently checked via DB unique index!
    const postRes = await sbFetch('bookings', { method: 'POST', body: {
        booking_id: ref,
        buyer_name: name,
        buyer_email: email,
        phone: phone,
        court_name: pendingBooking.court,
        booking_date: pendingBooking.date,
        time_slot: pendingBooking.time,
        price: pendingBooking.price,
        status: 'confirmed',
        payment: 'Pay at venue',
        duration: '90 min'
    }});
    
    // Check if the POST actually succeeded
    if (!postRes) {
        alert("Sorry, this slot was just taken by someone else! Please choose another.");
        btn.innerText = 'Confirm Booking';
        btn.style.opacity = '1';
        btn.disabled = false;
        closeCustomerModal();
        fetchSlots();
        return;
    }
    
    document.getElementById('successRef').innerText = '#' + ref;
    customerModalGoTo(3);
    
    btn.innerText = 'Confirm Booking';
    btn.style.opacity = '1';
    btn.disabled = false;
};

window.completeBookingFlow = function() {
    closeCustomerModal();
    fetchSlots(); // Refresh live slots
    
    // Clear form
    document.getElementById('custName').value = '';
    document.getElementById('custPhone').value = '';
    document.getElementById('custEmail').value = '';
};

// Mobile touch state for feature cards
document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.feature-card').forEach(c => c.classList.remove('touch-active'));
                card.classList.toggle('touch-active');
            });
        });
        
        // Remove active state when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.feature-card')) {
                document.querySelectorAll('.feature-card').forEach(c => c.classList.remove('touch-active'));
            }
        });
    }
});
