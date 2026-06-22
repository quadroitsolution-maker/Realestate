// Luxury Property Inspection Database
const propertyData = {
    1: {
        title: "The Obsidian Coastline Villa",
        category: "Residential",
        location: "Big Sur, California",
        price: "$18,500,000",
        img: "assets/prop1.png",
        specs: {
            "Bedrooms / Bathrooms": "5 Bedrooms, 6 Bathrooms",
            "Interior Area": "8,200 SQ FT",
            "Property Reference": "SS-OBS-01",
            "Security Protocol": "Discreet Gated Perimeter"
        }
    },
    2: {
        title: "The Neo-Classical Penthouse",
        category: "Residential • Investment",
        location: "Milan, Italy",
        price: "€12,400,000",
        img: "assets/prop2.png",
        specs: {
            "Bedrooms / Bathrooms": "4 Bedrooms, 4.5 Bathrooms",
            "Interior Area": "6,100 SQ FT",
            "Property Reference": "SS-MIL-04",
            "Exclusivity Factor": "Cathedral & Skyline View"
        }
    },
    3: {
        title: "The Brutalist Forest Sanctuary",
        category: "Commercial • Investment",
        location: "Black Forest, Germany",
        price: "€9,800,000",
        img: "assets/prop3.png",
        specs: {
            "Use Profile": "Executive Workspace / Retreat",
            "Site Surface Area": "12,000 SQ FT Plot",
            "Property Reference": "SS-BLF-09",
            "Sustainable Integration": "Passive Geothermal & Solar"
        }
    }
};

// Global DOM Loaded Event
document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileNav();
    initScrollReveal();
    initPropertyFilters();
    initTrustCarousel();
    initClickOutClose();
});

// Header Scrolled Effects
function initHeaderScroll() {
    const header = document.getElementById("mainHeader");
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", checkScroll);
    checkScroll(); // Initial load check
}

// Mobile Menu Navigation Toggle
function initMobileNav() {
    const toggle = document.getElementById("mobileNavToggle");
    const links = document.getElementById("navLinks");

    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        const isActive = toggle.classList.toggle("active");
        links.classList.toggle("active", isActive);
    });

    // Close menu when navigation link is clicked
    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            links.classList.remove("active");
        });
    });
}

// Smooth Intersection Observer for Scroll Reveals
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                obs.unobserve(entry.target);
            }
        });
    }, options);

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Property Filtering Functionality
function initPropertyFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const properties = document.querySelectorAll(".property-block");

    if (filterButtons.length === 0 || properties.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active from all buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            properties.forEach(prop => {
                const categories = prop.getAttribute("data-category").split(" ");
                
                // Elegant slow fade transitions during filters
                prop.style.opacity = "0";
                prop.style.transform = "translateY(20px)";

                setTimeout(() => {
                    if (filterValue === "all" || categories.includes(filterValue)) {
                        prop.style.display = "grid";
                        // Micro delay before refading in
                        setTimeout(() => {
                            prop.style.opacity = "1";
                            prop.style.transform = "translateY(0)";
                        }, 50);
                    } else {
                        prop.style.display = "none";
                    }
                }, 400); // Wait for transition out
            });
        });
    });
}

// Client Trust Quote Carousel
function initTrustCarousel() {
    const track = document.getElementById("carouselTrack");
    const slides = document.querySelectorAll(".carousel-slide");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const indicatorsContainer = document.getElementById("carouselIndicators");

    if (!track || slides.length === 0) return;

    let currentIndex = 0;

    // Create Dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("carousel-dot");
        if (index === 0) dot.classList.add("active");
        dot.setAttribute("aria-label", `Slide ${index + 1}`);
        dot.addEventListener("click", () => {
            goToSlide(index);
        });
        indicatorsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".carousel-dot");

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    });

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    });

    // Optional: Auto play with long intervals
    let autoPlay = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 10000);

    // Pause autoplay on user interaction
    const resetInterval = () => {
        clearInterval(autoPlay);
        autoPlay = setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        }, 10000);
    };

    prevBtn.addEventListener("click", resetInterval);
    nextBtn.addEventListener("click", resetInterval);
    dots.forEach(dot => dot.addEventListener("click", resetInterval));
}

// Property Details Inspection Modal Opening
window.openPropertyModal = function(id) {
    const data = propertyData[id];
    if (!data) return;

    const modal = document.getElementById("propertyModal");
    const img = document.getElementById("modalImg");
    const cat = document.getElementById("modalCat");
    const title = document.getElementById("modalTitle");
    const loc = document.getElementById("modalLoc");
    const price = document.getElementById("modalPrice");
    const specsList = document.getElementById("modalSpecs");

    if (!modal) return;

    // Inject data
    img.src = data.img;
    img.alt = `High-end architectural view of ${data.title}`;
    cat.textContent = data.category;
    title.textContent = data.title;
    loc.textContent = data.location;
    price.innerHTML = `<span>Valuation</span>${data.price}`;

    // Clear and inject specs
    specsList.innerHTML = "";
    Object.entries(data.specs).forEach(([label, val]) => {
        const li = document.createElement("li");
        li.innerHTML = `<span class="spec-label">${label}</span><span class="spec-val">${val}</span>`;
        specsList.appendChild(li);
    });

    // Open Modal
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
};

// Close Modal
window.closePropertyModal = function() {
    const modal = document.getElementById("propertyModal");
    if (!modal) return;
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable scroll
};

// Close modal when clicking outside the container
function initClickOutClose() {
    const modal = document.getElementById("propertyModal");
    if (!modal) return;

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closePropertyModal();
        }
    });
}

// Request Report Dossier Helper
window.openInsightsRequest = function() {
    // Scroll directly to contact section and set dropdown to Portfolio Management
    const contactSection = document.getElementById("contact");
    const select = document.getElementById("formService");
    const msg = document.getElementById("formMessage");

    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    if (select) {
        select.value = "portfolio";
        // Trigger style update since we use floating labels
        select.dispatchEvent(new Event('change'));
    }

    if (msg) {
        msg.value = "I am requesting the confidential Q3 2026 Global Capital Flow Analysis report.";
        msg.dispatchEvent(new Event('focus'));
    }
};

// Request Property Dossier
window.requestModalDossier = function() {
    const titleText = document.getElementById("modalTitle").textContent;
    closePropertyModal();
    
    const contactSection = document.getElementById("contact");
    const select = document.getElementById("formService");
    const msg = document.getElementById("formMessage");

    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    if (select) {
        select.value = "residential";
        select.dispatchEvent(new Event('change'));
    }

    if (msg) {
        msg.value = `I request the exclusive property dossier and investment information regarding: ${titleText}.`;
        msg.dispatchEvent(new Event('focus'));
    }
};

// Form Submission Handler
window.handleFormSubmit = function(event) {
    event.preventDefault();

    const name = document.getElementById("formName").value;
    const email = document.getElementById("formEmail").value;
    const service = document.getElementById("formService").value;

    // Simulate luxury response dialog
    const alertOverlay = document.createElement("div");
    alertOverlay.style.position = "fixed";
    alertOverlay.style.top = "0";
    alertOverlay.style.left = "0";
    alertOverlay.style.width = "100%";
    alertOverlay.style.height = "100%";
    alertOverlay.style.background = "rgba(18, 18, 18, 0.9)";
    alertOverlay.style.color = "#F8F6F1";
    alertOverlay.style.display = "flex";
    alertOverlay.style.flexDirection = "column";
    alertOverlay.style.justifyContent = "center";
    alertOverlay.style.alignItems = "center";
    alertOverlay.style.zIndex = "3000";
    alertOverlay.style.fontFamily = "'Cormorant Garamond', serif";
    alertOverlay.style.textAlign = "center";
    alertOverlay.style.padding = "2rem";

    alertOverlay.innerHTML = `
        <h4 style="font-size: 2.8rem; font-weight: 300; margin-bottom: 1.5rem; color: #A67C52;">Submission Received</h4>
        <p style="font-size: 1.25rem; font-weight: 300; max-width: 600px; line-height: 1.6; font-family: 'Inter', sans-serif; color: rgba(248, 246, 241, 0.8);">
            Thank you, ${name}. A Senior Advisory Partner has been notified. 
            We will conduct a preliminary portfolio conflict check and contact you directly via ${email} within two hours.
        </p>
        <button class="btn btn-white" style="margin-top: 3.5rem;" onclick="this.parentElement.remove()">Return to Portal</button>
    `;

    document.body.appendChild(alertOverlay);
    document.getElementById("consultationForm").reset();
};
