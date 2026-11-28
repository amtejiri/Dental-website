document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Small helper: a message that appears briefly at the bottom ---------- */
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(function () { toast.classList.add('visible'); }, 20);
        setTimeout(function () {
            toast.classList.remove('visible');
            setTimeout(function () { toast.remove(); }, 400);
        }, 4500);
    }

    /* ---------- Mobile menu ---------- */
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('nav ul');

    function closeMenu() {
        if (hamburger) hamburger.classList.remove('active');
        if (navList) navList.classList.remove('active');
    }

    if (hamburger && navList) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });
        navList.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ---------- Header shadow once the page is scrolled ---------- */
    const header = document.querySelector('header');
    window.addEventListener('scroll', function () {
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ---------- Smooth scrolling for in-page links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (event) {
            const id = this.getAttribute('href');
            if (id === '#' || id === '#book') return; // "#book" opens the booking pop-up instead
            const target = document.querySelector(id);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ---------- Testimonial slider ---------- */
    const testimonials = Array.from(document.querySelectorAll('.testimonial'));
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentTestimonial = 0;
    let autoSlide = null;

    function showTestimonial(index) {
        if (testimonials.length === 0) return;
        currentTestimonial = (index + testimonials.length) % testimonials.length;
        testimonials.forEach(function (item, i) {
            item.classList.toggle('active', i === currentTestimonial);
        });
    }

    function startAutoSlide() {
        clearInterval(autoSlide);
        autoSlide = setInterval(function () { showTestimonial(currentTestimonial + 1); }, 6000);
    }

    if (testimonials.length > 0) {
        if (prevBtn) prevBtn.addEventListener('click', function () { showTestimonial(currentTestimonial - 1); startAutoSlide(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { showTestimonial(currentTestimonial + 1); startAutoSlide(); });
        showTestimonial(0);
        startAutoSlide();
    }

    /* ---------- Booking pop-up ---------- */
    const modal = document.getElementById('booking-modal');
    const bookingForm = document.getElementById('booking-form');
    const closeBtn = modal ? modal.querySelector('.close-btn') : null;

    function openModal() {
        if (!modal) return;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        const firstField = modal.querySelector('input');
        if (firstField) firstField.focus();
    }

    function closeModal() {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    if (modal && bookingForm) {
        // Every "Book Now" link opens the pop-up
        document.querySelectorAll('a[href="#book"]').forEach(function (link) {
            link.addEventListener('click', function (event) {
                event.preventDefault();
                closeMenu();
                openModal();
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function (event) {
            if (event.target === modal) closeModal(); // click on the dark area
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeModal();
        });

        // Do not allow booking a date in the past
        const dateInput = bookingForm.querySelector('input[type="date"]');
        if (dateInput) {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            dateInput.min = now.toISOString().split('T')[0];
        }

        bookingForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const name = bookingForm.querySelector('input[type="text"]').value.trim();
            const date = bookingForm.querySelector('input[type="date"]').value;
            const time = bookingForm.querySelector('input[type="time"]').value;
            bookingForm.reset();
            closeModal();
            showToast('Thank you, ' + name + '! Your appointment request for ' + date + ' at ' + time + ' has been received. We will confirm shortly.');
        });
    }

    /* ---------- Contact form and newsletter ---------- */
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const name = appointmentForm.querySelector('input[type="text"]').value.trim();
            appointmentForm.reset();
            showToast('Thanks, ' + name + '! We have your message and will get back to you soon.');
        });
    }

    const newsletterForm = document.querySelector('.footer-newsletter form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (event) {
            event.preventDefault();
            newsletterForm.reset();
            showToast('You are subscribed to the Smile Newsletter. Thank you!');
        });
    }

    /* ---------- Cavity Defender game ---------- */
    const tooth = document.getElementById('tooth');
    const brushBtn = document.getElementById('brush-btn');
    const bugCount = document.getElementById('bug-count');
    const rewardMessage = document.getElementById('reward-message');
    const TOTAL_BUGS = 10;

    function startGame() {
        tooth.innerHTML = '';
        rewardMessage.style.display = 'none';
        brushBtn.textContent = 'Brush!';
        for (let i = 0; i < TOTAL_BUGS; i++) {
            const bug = document.createElement('div');
            bug.className = 'bug';
            bug.style.left = Math.floor(Math.random() * 170) + 'px';
            bug.style.top = Math.floor(Math.random() * 170) + 'px';
            bug.style.animationDelay = (Math.random() * 2).toFixed(2) + 's';
            tooth.appendChild(bug);
        }
        bugCount.textContent = TOTAL_BUGS;
    }

    if (tooth && brushBtn && bugCount && rewardMessage) {
        startGame();
        brushBtn.addEventListener('click', function () {
            const bugs = tooth.querySelectorAll('.bug');
            if (bugs.length === 0) { // game is finished: this click starts a new round
                startGame();
                return;
            }
            bugs[bugs.length - 1].remove();
            const left = tooth.querySelectorAll('.bug').length;
            bugCount.textContent = left;
            if (left === 0) {
                rewardMessage.style.display = 'block';
                brushBtn.textContent = 'Play again';
            }
        });
    }

    /* ---------- Professional Education tabs ---------- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');
            tabBtns.forEach(function (b) { b.classList.remove('active'); });
            tabContents.forEach(function (content) { content.classList.remove('active'); });
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    /* ---------- Research filtering ---------- */
    const researchFilters = document.querySelectorAll('.filter-btn');
    const researchCards = document.querySelectorAll('.research-card');

    researchFilters.forEach(function (filter) {
        filter.addEventListener('click', function () {
            const filterValue = this.textContent.trim().toLowerCase().replace(/ /g, '-');
            researchFilters.forEach(function (f) { f.classList.remove('active'); });
            this.classList.add('active');
            researchCards.forEach(function (card) {
                const categories = card.getAttribute('data-category').split(' ');
                card.style.display = (filterValue === 'all' || categories.includes(filterValue)) ? 'block' : 'none';
            });
        });
    });

    /* ---------- Media library tabs ---------- */
    const mediaTabs = document.querySelectorAll('.media-tab');
    const mediaContents = document.querySelectorAll('.media-content');

    mediaTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const tabText = this.textContent.trim().toLowerCase();
            mediaTabs.forEach(function (t) { t.classList.remove('active'); });
            this.classList.add('active');
            mediaContents.forEach(function (content) {
                content.classList.toggle('active', content.id === tabText);
            });
        });
    });

    /* ---------- Product filtering ---------- */
    const productFilters = document.querySelectorAll('.product-filter');
    const productCards = document.querySelectorAll('.product-card');

    productFilters.forEach(function (filter) {
        filter.addEventListener('click', function () {
            const filterValue = this.textContent.trim().toLowerCase().replace(/ /g, '-');
            productFilters.forEach(function (f) { f.classList.remove('active'); });
            this.classList.add('active');
            productCards.forEach(function (card) {
                const category = card.getAttribute('data-category');
                card.style.display = (filterValue === 'all' || category.includes(filterValue)) ? 'block' : 'none';
            });
        });
    });

    /* Start every filter and tab group on its first option */
    if (researchFilters.length > 0) researchFilters[0].click();
    if (productFilters.length > 0) productFilters[0].click();
    if (mediaTabs.length > 0) mediaTabs[0].click();
});
