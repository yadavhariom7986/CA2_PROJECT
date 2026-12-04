/* ==========================================================================
   EDU VAULT - INTERACTIVE JAVASCRIPT (script.js)
   Created for: 1st Semester Web Development Project
   Core Concepts:
     1. DOM Selection (getElementById, querySelectorAll)
     2. Event Listeners ('click', 'input', 'scroll')
     3. Functions and Conditions (if/else)
     4. Dynamic DOM Updates (style.display, textContent, classList)
   ========================================================================== */

// Wait until the HTML document is fully loaded before running code
document.addEventListener('DOMContentLoaded', function () {

    /* -------------------------------------------------------------
       FEATURE 1: DYNAMIC GREETING BASED ON TIME OF DAY
       Explains: Date object, getHours(), simple if/else logic
       ------------------------------------------------------------- */
    const greetingElement = document.getElementById('greetingText');
    if (greetingElement) {
        const currentHour = new Date().getHours();
        let greetingMessage = 'Welcome';

        if (currentHour < 12) {
            greetingMessage = 'Good Morning';
        } else if (currentHour < 18) {
            greetingMessage = 'Good Afternoon';
        } else {
            greetingMessage = 'Good Evening';
        }

        greetingElement.textContent = `👋 ${greetingMessage}! Welcome to Edu Vault`;
    }

    /* -------------------------------------------------------------
       FEATURE 2: DARK MODE TOGGLE
       Explains: classList.toggle(), modifying CSS themes via JS
       ------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            // Toggle 'dark-mode' class on the body tag
            document.body.classList.toggle('dark-mode');

            // Change button icon and text based on active theme
            if (document.body.classList.contains('dark-mode')) {
                themeToggleBtn.textContent = '☀️ Light Mode';
            } else {
                themeToggleBtn.textContent = '🌙 Dark Mode';
            }
        });
    }

    /* -------------------------------------------------------------
       FEATURE 3: LIVE SEARCH & BRANCH FILTERING
       Explains: input event, string toLowerCase(), includes(), looping
       ------------------------------------------------------------- */
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const resourceCards = document.querySelectorAll('ul li');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const resourceCounter = document.getElementById('resourceCounter');
    const noResultsMessage = document.getElementById('noResultsMessage');

    const totalCards = resourceCards.length;

    // Function to filter cards according to search query
    function filterCards() {
        const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let visibleCount = 0;

        // Show or hide clear button
        if (clearSearchBtn) {
            clearSearchBtn.style.display = searchText.length > 0 ? 'block' : 'none';
        }

        // Loop through each resource card
        resourceCards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();

            // Check if card contains the search text
            if (cardText.includes(searchText)) {
                card.style.display = ''; // Show card
                visibleCount++;
            } else {
                card.style.display = 'none'; // Hide card
            }
        });

        // Update counter text
        if (resourceCounter) {
            if (searchText === '') {
                resourceCounter.textContent = `Showing all ${totalCards} resources`;
            } else {
                resourceCounter.textContent = `Showing ${visibleCount} of ${totalCards} resources`;
            }
        }

        // Show 'No results' message if no card matches
        if (noResultsMessage) {
            if (visibleCount === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
            }
        }
    }

    // Run filterCards every time the user types in the search input
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            // Reset active state of filter buttons when typing manually
            filterButtons.forEach(btn => btn.classList.remove('active'));
            const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
            if (allBtn && searchInput.value === '') {
                allBtn.classList.add('active');
            }
            filterCards();
        });
    }

    // Clear search button functionality
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function () {
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            filterButtons.forEach(btn => btn.classList.remove('active'));
            const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
            if (allBtn) allBtn.classList.add('active');
            filterCards();
        });
    }

    // Quick filter buttons (CSE, ECE, Civil, etc.)
    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            // Update active styling on buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            if (filterValue === 'all') {
                if (searchInput) searchInput.value = '';
            } else {
                if (searchInput) searchInput.value = filterValue;
            }

            filterCards();
        });
    });

    /* -------------------------------------------------------------
       FEATURE 4: SCROLL TO TOP BUTTON
       Explains: window scroll event, window.scrollY, smooth scrolling
       ------------------------------------------------------------- */
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        // Show button when user scrolls down 200px
        window.addEventListener('scroll', function () {
            if (window.scrollY > 200) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        // Smooth scroll back to top when clicked
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
