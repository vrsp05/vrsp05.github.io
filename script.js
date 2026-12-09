document.addEventListener('DOMContentLoaded', () => {
    // --- CONSTANTS ---
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const allNavLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section');
    const fileCards = document.querySelectorAll('.file-card');
    const accordionButtons = document.querySelectorAll('.accordion-button');

    // --- BACKGROUND IMAGE ROTATION ---
    const backgroundImages = [
        'images/bg1.jpg',
        'images/bg2.jpg',
        'images/bg3.jpg',
        'images/bg4.jpg',
        'images/bg5.jpg',
        'images/bg6.jpg',
        'images/bg7.jpg',
        'images/bg8.jpg'
    ];

    console.log('Background images array:', backgroundImages);

    // Preload images for smooth transitions
    backgroundImages.forEach((imageSrc, index) => {
        const img = new Image();
        img.onload = () => console.log(`Image ${index + 1} loaded successfully: ${imageSrc}`);
        img.onerror = () => console.error(`Failed to load image ${index + 1}: ${imageSrc}`);
        img.src = imageSrc;
    });

    let currentImageIndex = Math.floor(Math.random() * backgroundImages.length);

    const rotateBackground = () => {
        console.log('Setting background to:', backgroundImages[currentImageIndex]);
        document.body.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
        currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
    };

    // Set initial background
    rotateBackground();

    setInterval(rotateBackground, 30000);

    // --- HAMBURGER MENU LOGIC ---
    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            const isOpening = !navLinksContainer.classList.contains('active');
            navLinksContainer.classList.toggle('active');

            // If the menu is being CLOSED, find any open dropdowns and close them too
            if (!isOpening) {
                const openDropdowns = navLinksContainer.querySelectorAll('.dropdown-content.open');
                openDropdowns.forEach(dropdown => {
                    dropdown.classList.remove('open');
                });
            }
        });
    }

    // --- DROPDOWN LOGIC ---
    const dropdownButtons = document.querySelectorAll('.dropbtn');
    dropdownButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const isMobile = window.getComputedStyle(hamburger).display !== 'none';
            
            // On mobile, toggle the dropdown
            if (isMobile) {
                e.preventDefault();
                e.stopPropagation();
                const dropdownContent = button.nextElementSibling;
                if (dropdownContent) {
                    dropdownContent.classList.toggle('open');
                }
            }
        });
    });

    // --- SECTION TOGGLING LOGIC ---
    const showSection = (sectionId) => {
        console.log('showSection called with:', sectionId);
        
        sections.forEach(section => section.style.display = 'none');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }
        
        // Clear all active links first
        allNavLinks.forEach(nav => nav.classList.remove('active-link'));
        
        // Handle About Me sub-sections specially
        if (sectionId === 'about' || sectionId.includes('-sub')) {
            console.log('This is an About Me section, looking for About Me link...');
            const aboutMeLink = document.querySelector('a[href="#about"]');
            console.log('About Me link found:', aboutMeLink);
            if (aboutMeLink) {
                aboutMeLink.classList.add('active-link');
                console.log('Added active-link to About Me');
            }
        }
        // Handle Files sections (resume, cover-letter, transcript, cv)
        else if (['resume', 'cover-letter', 'transcript', 'cv'].includes(sectionId)) {
            console.log('This is a Files section, looking for Files dropdown...');
            // CORRECTED: Find the button by its text content reliably
            const filesDropdown = Array.from(document.querySelectorAll('.dropbtn')).find(btn => 
                                     btn.textContent.trim().includes('Files'));
            console.log('Files dropdown found:', filesDropdown);
            if (filesDropdown) {
                filesDropdown.classList.add('active-link');
                console.log('Added active-link to Files dropdown');
            }
        }
        // Handle other sections (projects, books)
        else {
            console.log('Regular section, looking for exact match...');
            const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
            console.log('Found link for section:', activeLink);
            if (activeLink) activeLink.classList.add('active-link');
        }
    };

    // --- NAVIGATION LINK CLICK LOGIC ---
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href.startsWith('#')) return;

            e.preventDefault();
            const isDropdownButton = link.classList.contains('dropbtn');

            // Skip dropdown buttons - they're handled by the dropdown logic above
            if (isDropdownButton) return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const parentSection = targetElement.closest('main section');
                showSection(parentSection ? parentSection.id : targetId);
                if (parentSection) targetElement.scrollIntoView({ behavior: 'smooth' });
                else window.scrollTo(0, 0);
            }

            // Close hamburger menu if it's open AND close any open dropdowns
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                
                // Also close any open dropdowns when a link is clicked
                const openDropdowns = navLinksContainer.querySelectorAll('.dropdown-content.open');
                openDropdowns.forEach(dropdown => {
                    dropdown.classList.remove('open');
                });
            }
        });
    });

    // --- HANDLE INTERNAL LINKS (like the projects link in bio) ---
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            // Check if this link is NOT part of the main navigation
            const isNavLink = link.closest('.nav-links') !== null;
            
            if (!isNavLink) {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                console.log('Internal link clicked, target:', targetId);
                showSection(targetId);
                window.scrollTo(0, 0);
            }
        }
    });

    // --- FILE CARD CLICK LOGIC ---
    fileCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(card.getAttribute('href').substring(1));
            window.scrollTo(0, 0);
        });
    });

    // --- BIOGRAPHY ACCORDION LOGIC ---
    accordionButtons.forEach(button => {
        // Set initial state: mark all buttons as active (open)
        button.classList.add('active');
        
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            
            if (this.classList.contains('active')) {
                // Opening the panel
                panel.style.maxHeight = panel.scrollHeight + "px";
            } else {
                // Closing the panel
                panel.style.maxHeight = "0px";
            }
        });
    });

    // --- INITIAL PAGE LOAD LOGIC ---
    const handleInitialLoad = () => {
        const hash = window.location.hash;
        if (hash) {
            const targetElement = document.querySelector(hash);
            if (targetElement) {
                const parentSection = targetElement.closest('main section');
                if (parentSection) {
                    showSection(parentSection.id);
                    setTimeout(() => targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
                    return;
                }
            }
        }
        showSection('about');
    };

    handleInitialLoad();

    // --- AUTOMATED PDF VIEWER ---
    if (window.pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        document.querySelectorAll('.pdf-viewer').forEach((viewer) => {
            const url = viewer.dataset.pdf;
            viewer.innerHTML = `
                <canvas class="document-image"></canvas>
                <div class="pdf-controls" style="display: none;">
                    <button type="button" class="pdf-nav-btn pdf-prev"><i class="fas fa-chevron-left"></i> Prev</button>
                    <span class="pdf-page-info"></span>
                    <button type="button" class="pdf-nav-btn pdf-next">Next <i class="fas fa-chevron-right"></i></button>
                </div>
            `;

            const canvas = viewer.querySelector('canvas');
            const ctx = canvas.getContext('2d');
            const controls = viewer.querySelector('.pdf-controls');
            const prevBtn = viewer.querySelector('.pdf-prev');
            const nextBtn = viewer.querySelector('.pdf-next');
            const pageInfo = viewer.querySelector('.pdf-page-info');

            let pdfDoc = null;
            let pageNum = 1;
            let rendering = false;

            const renderPage = (num) => {
                rendering = true;
                pdfDoc.getPage(num).then((page) => {
                    const viewport = page.getViewport({ scale: 2 });
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;
                    return page.render({ canvasContext: ctx, viewport }).promise;
                }).then(() => {
                    rendering = false;
                    pageInfo.textContent = `Page ${pageNum} of ${pdfDoc.numPages}`;
                    prevBtn.disabled = pageNum <= 1;
                    nextBtn.disabled = pageNum >= pdfDoc.numPages;
                });
            };

            pdfjsLib.getDocument(url).promise.then((pdf) => {
                pdfDoc = pdf;
                if (pdf.numPages > 1) controls.style.display = 'flex';
                renderPage(pageNum);
            }).catch(() => {
                viewer.innerHTML = '<p>Preview unavailable. Use the buttons below to view or download.</p>';
            });

            prevBtn.addEventListener('click', () => {
                if (!rendering && pageNum > 1) renderPage(--pageNum);
            });

            nextBtn.addEventListener('click', () => {
                if (!rendering && pageNum < pdfDoc.numPages) renderPage(++pageNum);
            });
        });
    }

// --- AUTO-SORT PROJECTS (ACTIVE FIRST, THEN MOST RECENT) ---
    const projectGrid = document.querySelector('.project-grid');
    if (projectGrid) {
        const months = {
            jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
            jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
        };

        const parseDateValue = (str) => {
            const clean = str.trim().toLowerCase();
            if (clean.includes('present')) return 999999;
            const yearMatch = clean.match(/\d{4}/);
            if (!yearMatch) return 0;
            const monthMatch = clean.match(/[a-z]{3}/);
            const month = monthMatch ? (months[monthMatch[0]] || 0) : 0;
            return parseInt(yearMatch[0], 10) * 100 + month;
        };

        const getDateRange = (card) => {
            const text = card.querySelector('.project-date')?.textContent || '';
            const parts = text.split(/[–-]/);
            const start = parseDateValue(parts[0]);
            const end = parts.length > 1 ? parseDateValue(parts[1]) : start;
            return { start, end };
        };

        Array.from(projectGrid.querySelectorAll('.project-card'))
            .sort((a, b) => {
                const dateA = getDateRange(a);
                const dateB = getDateRange(b);
                return dateB.end !== dateA.end
                    ? dateB.end - dateA.end
                    : dateB.start - dateA.start;
            })
            .forEach((card) => projectGrid.appendChild(card));
}

// --- PROJECT CATEGORY FILTERS ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const selected = btn.dataset.filter;
            projectCards.forEach((card) => {
                const match = selected === 'all' || card.dataset.category === selected;
                card.classList.toggle('hidden', !match);
            });
        });
    });

// --- SESSION ANALYTICS TRACKER ---
    const TRACKER_URL = '__TRACKER_URL__'; // Replaced automatically with your GitHub Secret during deploy
    if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') { // Skip tracking during local Live Server tests
        const startTime = Date.now(); // Record exact timestamp when the visitor opened the page
        const sections = new Set([location.hash || '#about']); // Track unique sections visited, starting with initial hash or #about
        const docs = new Set(); // Track unique documents downloaded or opened
        const projects = new Set(); // Track unique project links clicked
        let sent = false; // Prevent sending duplicate rows if multiple exit events fire

        // Track section changes when the URL hash updates
        window.addEventListener('hashchange', () => { // Fires whenever the URL hash changes
            if (location.hash) sections.add(location.hash); // Add the new section to the Set
        });

        // Track clicks on nav links, PDF downloads, and project buttons
        document.addEventListener('click', (e) => { // Listen for clicks anywhere on the page
            const link = e.target.closest('a'); // Find the nearest anchor tag if an icon/span inside it was clicked
            if (!link) return; // Ignore clicks that are not on links

            const href = link.getAttribute('href') || ''; // Grab the link's href attribute
            if (href.startsWith('#') && href.length > 1) { // Check if it is an in-page section link
                sections.add(href); // Record the section visited
            }

            if (href.toLowerCase().includes('.pdf') || link.hasAttribute('download')) { // Check if it is a PDF or download link
                const lower = href.toLowerCase(); // Normalize to lowercase for reliable matching
                if (lower.includes('resume')) docs.add('Resume'); // Label Resume downloads
                else if (lower.includes('cover')) docs.add('Cover Letter'); // Label Cover Letter downloads
                else if (lower.includes('transcript')) docs.add('Transcript'); // Label Transcript downloads
                else if (lower.includes('cv')) docs.add('CV'); // Label CV downloads
                else docs.add(href.split('/').pop() || 'Document'); // Fallback to filename
            }

            const card = link.closest('.project-card'); // Check if the clicked link is inside a project card
            if (card) { // If it is a project link
                const title = card.querySelector('h3')?.textContent.trim(); // Read the project's heading text
                if (title) projects.add(title); // Record the project name
            }
        });

        // Send one clean summary row when the visitor leaves or switches away from the tab
        const sendSummary = () => { // Helper function to package and transmit the session data
            if (sent || sessionStorage.getItem('visitLogged')) return; // Skip if already sent this session
            sent = true; // Mark as sent in memory
            sessionStorage.setItem('visitLogged', 'true'); // Mark as sent for this browser tab

            const duration = Math.max(1, Math.round((Date.now() - startTime) / 1000)); // Calculate total seconds spent on site
            const params = new URLSearchParams({ // Build URL-encoded query parameters matching Code.gs
                sections: Array.from(sections).join(', '), // Comma-separated list of visited sections
                ref: document.referrer || 'direct', // Traffic source or 'direct'
                duration: String(duration), // Time on site in seconds
                docs: docs.size ? Array.from(docs).join(', ') : 'none', // Comma-separated documents or 'none'
                projects: projects.size ? Array.from(projects).join(', ') : 'none' // Comma-separated projects or 'none'
            });

            const url = `${TRACKER_URL}?${params.toString()}`; // Append parameters to the Apps Script Web App URL
            if (navigator.sendBeacon) { // Use sendBeacon when supported (most reliable on tab close)
                navigator.sendBeacon(url); // Fire silent background POST request
            } else { // Fallback for older browsers
                fetch(url, { mode: 'no-cors', keepalive: true }).catch(() => {}); // Fire silent background GET request
            }
        };

        document.addEventListener('visibilitychange', () => { // Fires when user switches tabs or minimizes browser
            if (document.visibilityState === 'hidden') sendSummary(); // Send summary as soon as the page is hidden
        });
        window.addEventListener('pagehide', sendSummary); // Backup trigger for mobile Safari and tab closures
    }

});