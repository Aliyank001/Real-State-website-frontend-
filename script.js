"use strict";

const neighborhoods = {
    "west-lake-hills": {
        name: "West Lake Hills",
        description: "Winding roads, limestone ridges, and leafy lots give West Lake Hills its Hill Country feel, just across the river from central Austin."
    },
    "east-austin": {
        name: "East Austin",
        description: "Bungalows, newer homes, coffee shops, and restaurants share the streets east of I-35. The South Walnut Creek Trail is a short ride away."
    },
    downtown: {
        name: "Downtown Austin",
        description: "High-rise homes put the city center, the music venues around Red River, and the Lady Bird Lake trail within easy reach."
    }
};

const photos = {
    terrace: { file: "terrace", alt: "White limestone home with a black roof on a landscaped lot" },
    bungalow: { file: "bungalow", alt: "Green craftsman bungalow with a covered front porch" },
    condo: { file: "condo", alt: "High-rise living room with windows overlooking Austin" },
    hero: { file: "hero", alt: "Hill Country home with broad windows and a native garden" },
    interior: { file: "interior", alt: "Illustrative kitchen with an oak finish and a large island" },
    austin: { file: "austin", alt: "Illustrative view of the Austin skyline across Lady Bird Lake" }
};

const listings = [
    {
        id: "oak-terrace", name: "The Oak Terrace", location: "west-lake-hills", type: "house",
        category: "sale", price: 1475000, beds: 4, baths: 3, area: 3120, images: [photos.terrace, photos.interior],
        description: "A limestone home with a covered entry, a generous gathering space, and a shaded outdoor living area. The flexible floor plan includes a room for working from home."
    },
    {
        id: "juniper-bungalow", name: "Juniper Bungalow", location: "east-austin", type: "house",
        category: "sale", price: 685000, beds: 3, baths: 2, area: 1540, images: [photos.bungalow, photos.interior],
        description: "An East Austin Craftsman with a broad front porch, a renovated kitchen, and space for a garden. The single-story layout keeps the living spaces and bedrooms on one level."
    },
    {
        id: "lakeside-loft", name: "The Lakeside Loft", location: "downtown", type: "condo",
        category: "rent", price: 3450, beds: 2, baths: 2, area: 1260, images: [photos.condo, photos.austin],
        description: "A downtown condo with an open living area, high-floor views, and access to the Lady Bird Lake trail. Ask about parking, utilities, and lease terms when planning your tour."
    },
    {
        id: "cedar-ridge", name: "Cedar Ridge House", location: "west-lake-hills", type: "house",
        category: "new", price: 1825000, beds: 4, baths: 4, area: 3450, images: [photos.hero, photos.interior],
        description: "A new Hill Country home concept centered on indoor-outdoor living. Ask about the build schedule, floor plans, and which finishes are available to select."
    },
    {
        id: "garden-court", name: "Garden Court Townhome", location: "east-austin", type: "townhome",
        category: "new", price: 795000, beds: 3, baths: 3, area: 1860, images: [photos.interior, photos.austin],
        description: "A new townhome concept with an open kitchen and flexible guest space. Ask about the included finish package, outdoor space, and any association dues."
    },
    {
        id: "east-porch", name: "East Porch Cottage", location: "east-austin", type: "house",
        category: "rent", price: 2650, beds: 2, baths: 1, area: 1080, images: [photos.bungalow, photos.interior],
        description: "A compact East Austin rental with a front porch and two bedrooms. Ask about pet terms, deposits, and the earliest available move-in date."
    }
];

const categoryLabels = { sale: "For sale", rent: "For rent", new: "New build" };
const priceRanges = {
    "sale-entry": { rental: false, min: 0, max: 750000 },
    "sale-mid": { rental: false, min: 750000, max: 1500000 },
    "sale-premium": { rental: false, min: 1500000, max: Infinity },
    "rent-entry": { rental: true, min: 0, max: 3000 },
    "rent-premium": { rental: true, min: 3000, max: Infinity }
};
const currency = new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0
});
const numbers = new Intl.NumberFormat("en-US");

const searchForm = document.querySelector("#property-search");
const locationFilter = document.querySelector("#location-filter");
const typeFilter = document.querySelector("#type-filter");
const priceFilter = document.querySelector("#price-filter");
const categoryButtons = document.querySelectorAll("[data-category]");
const listingGrid = document.querySelector("#listing-grid");
const resultCount = document.querySelector("#result-count");
const visibleCount = document.querySelector("#visible-count");
const savedFilter = document.querySelector("#saved-filter");
const savedCount = document.querySelector("#saved-count");
const saveStatus = document.querySelector("#save-status");
const sortListings = document.querySelector("#sort-listings");
const showAll = document.querySelector("#show-all");
const clearFilters = document.querySelector("#clear-filters");
const emptyState = document.querySelector("#empty-state");
const propertyDialog = document.querySelector("#property-dialog");
const propertyDetail = document.querySelector("#property-detail");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingForm = document.querySelector("#booking-form");
const bookingProperty = document.querySelector("#booking-property");
const contactForm = document.querySelector("#contact-form");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const mortgageForm = document.querySelector("#mortgage-form");
const savedKey = "good-acre-saved-homes";
const savedHomes = readSavedHomes();

let category = "all";
let expanded = false;
let savedOnly = false;
let selectedNeighborhood = "west-lake-hills";
let returnAfterBooking;

function priceLabel(listing) {
    return currency.format(listing.price) + (listing.category === "rent" ? " / mo" : "");
}

function listingFacts(listing) {
    const bathLabel = listing.baths === 1 ? "bath" : "baths";
    return `<span>${listing.beds} beds</span><span>${listing.baths} ${bathLabel}</span><span>${numbers.format(listing.area)} sq ft</span>`;
}

function readSavedHomes() {
    try {
        const stored = JSON.parse(localStorage.getItem(savedKey));
        return new Set(Array.isArray(stored) ? stored.filter(id => listings.some(listing => listing.id === id)) : []);
    } catch {
        return new Set();
    }
}

function listingCard(listing) {
    const photo = listing.images[0];
    return `
        <article class="listing-card">
            <div class="listing-image">
                <img src="assets/${photo.file}.jpg" alt="${photo.alt}" width="1200" height="800" loading="lazy">
                <span class="badge" data-kind="${listing.category}">${categoryLabels[listing.category]}</span>
                <button type="button" class="save-home" data-save="${listing.id}" aria-label="Save ${listing.name}" aria-pressed="${savedHomes.has(listing.id)}"><span aria-hidden="true">${savedHomes.has(listing.id) ? "♥" : "♡"}</span></button>
            </div>
            <div class="listing-body">
                <p class="listing-price">${priceLabel(listing)}</p>
                <h3>${listing.name}</h3>
                <p class="listing-location">${neighborhoods[listing.location].name}, TX</p>
                <p class="listing-facts">${listingFacts(listing)}</p>
                <button type="button" class="button button-outline" data-listing="${listing.id}" aria-label="View details for ${listing.name}">View details <span aria-hidden="true">↗</span></button>
            </div>
        </article>`;
}

function renderListings() {
    const range = priceRanges[priceFilter.value];
    const location = locationFilter.value;
    const type = typeFilter.value;
    const filtered = savedOnly || category !== "all" || Boolean(location || type || range);
    const matches = listings.filter(listing => {
        const matchesPrice = !range || ((listing.category === "rent") === range.rental &&
            listing.price >= range.min && listing.price < range.max);
        return matchesPrice && (category === "all" || category === listing.category) &&
            (!location || location === listing.location) && (!type || type === listing.type) &&
            (!savedOnly || savedHomes.has(listing.id));
    });
    const sort = sortListings.value;
    if (sort === "area") {
        matches.sort((first, second) => second.area - first.area);
    } else if (sort !== "featured") {
        const direction = sort === "low" ? 1 : -1;
        matches.sort((first, second) => Number(first.category === "rent") - Number(second.category === "rent") ||
            direction * (first.price - second.price));
    }
    const visible = filtered || expanded || sort !== "featured" ? matches : matches.slice(0, 3);

    listingGrid.innerHTML = visible.map(listingCard).join("");
    emptyState.hidden = matches.length !== 0;
    const emptySaved = savedOnly && savedHomes.size === 0;
    document.querySelector("#empty-title").textContent = emptySaved ? "No saved homes yet." : "No homes match these filters.";
    document.querySelector("#empty-description").textContent = emptySaved
        ? "Select the heart on a property to save it here." : "Try another neighborhood, property type, or price range.";
    emptyState.querySelector("button").textContent = emptySaved ? "Browse all homes" : "Clear filters";
    showAll.hidden = filtered || expanded || matches.length <= visible.length;
    clearFilters.hidden = !filtered || matches.length === 0;
    resultCount.textContent = visible.length === matches.length
        ? `${matches.length} ${matches.length === 1 ? "home" : "homes"} found.`
        : `Showing ${visible.length} of ${matches.length} homes.`;
    visibleCount.textContent = resultCount.textContent;
    savedFilter.setAttribute("aria-pressed", String(savedOnly));
    savedCount.textContent = savedHomes.size;
    categoryButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.category === category));
    });
    animateListingCards(listingGrid);
}

function scrollToListings() {
    const title = document.querySelector("#properties-heading");
    title.focus({ preventScroll: true });
    document.querySelector("#properties").scrollIntoView({ block: "start" });
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    category = "all";
    savedOnly = false;
    expanded = true;
    renderListings();
    scrollToListings();
});

savedFilter.addEventListener("click", () => {
    savedOnly = !savedOnly;
    searchForm.reset();
    category = "all";
    expanded = false;
    renderListings();
});
sortListings.addEventListener("change", renderListings);

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        expanded = true;
        const range = priceRanges[priceFilter.value];
        if (range && category !== "all" && range.rental !== (category === "rent")) {
            priceFilter.value = "";
        }
        renderListings();
    });
});

showAll.addEventListener("click", () => {
    expanded = true;
    renderListings();
    listingGrid.querySelectorAll("[data-listing]")[3]?.focus();
});

document.querySelectorAll("[data-clear-filters]").forEach(button => {
    button.addEventListener("click", () => {
        searchForm.reset();
        sortListings.value = "featured";
        category = "all";
        savedOnly = false;
        expanded = false;
        renderListings();
        scrollToListings();
    });
});

document.querySelectorAll("[data-neighborhood]").forEach(button => {
    button.addEventListener("click", () => {
        selectedNeighborhood = button.dataset.neighborhood;
        const neighborhood = neighborhoods[selectedNeighborhood];
        document.querySelector("#neighborhood-description").textContent = neighborhood.description;
        const query = encodeURIComponent(`${neighborhood.name}, TX`);
        document.querySelector("#neighborhood-map").href = `https://www.google.com/maps/search/?api=1&query=${query}`;
        document.querySelectorAll("[data-neighborhood]").forEach(option => {
            option.setAttribute("aria-pressed", String(option === button));
        });
    });
});

function connectListingLink(selector, filterListings) {
    document.querySelector(selector).addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        searchForm.reset();
        category = "all";
        savedOnly = false;
        expanded = true;
        filterListings();
        renderListings();
    });
}
connectListingLink("#neighborhood-homes", () => { locationFilter.value = selectedNeighborhood; });
connectListingLink("#browse-new", () => { category = "new"; });
document.querySelector("#new-grid").innerHTML = listings.filter(listing => listing.category === "new").map(listingCard).join("");

function showProperty(listing, opener) {
    let photoIndex = 0;
    propertyDetail.innerHTML = `
        <div class="detail-gallery">
            <img width="1200" height="800" alt="">
            <div class="gallery-controls" role="group" aria-label="Property images">
                <button type="button" data-step="-1" aria-label="Previous image">←</button>
                <span role="status"></span>
                <button type="button" data-step="1" aria-label="Next image">→</button>
            </div>
        </div>
        <div class="dialog-content detail-body">
            <p class="eyebrow"><span></span> ${categoryLabels[listing.category]} · ${neighborhoods[listing.location].name}, TX</p>
            <h2 id="property-dialog-title">${listing.name}</h2>
            <p class="listing-price">${priceLabel(listing)}</p>
            <p class="listing-facts">${listingFacts(listing)}</p>
            <p>${listing.description}</p>
            <p class="form-note">Sample listing with illustrative photography.</p>
            <div class="detail-actions">
                <button type="button" class="button button-primary" id="property-tour">Request a tour <span aria-hidden="true">↗</span></button>
                ${listing.category === "rent" ? "" : '<button type="button" class="button button-outline" id="property-estimate">Estimate payments <span aria-hidden="true">↗</span></button>'}
            </div>
        </div>`;

    const image = propertyDetail.querySelector("img");
    const counter = propertyDetail.querySelector(".gallery-controls span");
    function renderPhoto() {
        const photo = listing.images[photoIndex];
        image.alt = photo.alt;
        image.src = `assets/${photo.file}.jpg`;
        counter.textContent = `${photoIndex + 1} / ${listing.images.length}`;
    }
    renderPhoto();

    propertyDetail.querySelectorAll("[data-step]").forEach(button => {
        button.addEventListener("click", () => {
            const length = listing.images.length;
            photoIndex = (photoIndex + Number(button.dataset.step) + length) % length;
            renderPhoto();
        });
    });
    propertyDetail.querySelector("#property-tour").addEventListener("click", () => {
        propertyDialog.close();
        openBooking(listing.name, opener);
    });
    propertyDetail.querySelector("#property-estimate")?.addEventListener("click", () => {
        propertyDialog.close();
        mortgageForm.elements.homePrice.value = listing.price;
        updateMortgage(true);
        document.querySelector("#mortgage-heading").focus({ preventScroll: true });
        document.querySelector("#mortgage").scrollIntoView({ block: "start" });
    });
    propertyDialog.scrollTop = 0;
    propertyDialog.showModal();
}

document.querySelectorAll(".listing-grid").forEach(grid => {
    grid.addEventListener("click", event => {
        const save = event.target.closest("[data-save]");
        if (save) {
            toggleSavedHome(save);
            return;
        }
        const button = event.target.closest("[data-listing]");
        if (!button) return;
        const listing = listings.find(item => item.id === button.dataset.listing);
        showProperty(listing, button);
    });
});

function toggleSavedHome(button) {
    const id = button.dataset.save;
    const index = [...listingGrid.querySelectorAll("[data-save]")].indexOf(button);
    if (!savedHomes.delete(id)) savedHomes.add(id);
    let persistent = true;
    try {
        localStorage.setItem(savedKey, JSON.stringify([...savedHomes]));
    } catch {
        persistent = false;
    }
    const saved = savedHomes.has(id);
    const name = listings.find(listing => listing.id === id).name;
    saveStatus.textContent = saved
        ? `${name} saved${persistent ? "." : " for this visit."}`
        : `${name} removed from saved homes.`;
    if (savedOnly && !saved) {
        renderListings();
        if (index >= 0) {
            const remaining = listingGrid.querySelectorAll("[data-save]");
            (remaining[Math.min(index, remaining.length - 1)] ?? savedFilter).focus();
        }
    }
    document.querySelectorAll(`[data-save="${id}"]`).forEach(control => {
        control.setAttribute("aria-pressed", String(saved));
        control.firstElementChild.textContent = saved ? "♥" : "♡";
    });
    savedCount.textContent = savedHomes.size;
}

bookingProperty.replaceChildren(
    new Option("Select a property", ""),
    ...listings.map(listing => new Option(listing.name)),
    new Option("I'm still deciding")
);

function openBooking(property = "", opener) {
    returnAfterBooking = opener;
    bookingProperty.value = property;
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    bookingForm.elements.date.min = localDate;
    bookingForm.querySelector(".form-status").hidden = true;
    bookingDialog.scrollTop = 0;
    bookingDialog.showModal();
}
bookingDialog.addEventListener("close", () => {
    returnAfterBooking?.focus({ preventScroll: true });
    returnAfterBooking = undefined;
});
document.querySelectorAll("[data-booking]").forEach(button => {
    button.addEventListener("click", () => openBooking("", button));
});
document.querySelector("[data-privacy]").addEventListener("click", () => {
    document.querySelector("#privacy-dialog").showModal();
});

document.querySelectorAll("[data-agent]").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector("#contact-agent-label").hidden = false;
        contactForm.elements.agent.value = link.dataset.agent;
        contactForm.elements.interest.value = "Talking to an agent";
    });
});
contactForm.elements.interest.addEventListener("change", () => {
    if (contactForm.elements.interest.value !== "Talking to an agent") {
        contactForm.elements.agent.value = "";
        document.querySelector("#contact-agent-label").hidden = true;
    }
});

const fieldLabels = {
    name: "Full name", email: "Email", phone: "Phone", interest: "Interest",
    agent: "Agent", message: "Message", property: "Property", date: "Preferred date"
};
document.querySelectorAll("[data-draft-form]").forEach(form => {
    form.addEventListener("submit", event => {
        event.preventDefault();
        const status = form.querySelector(".form-status");
        const fields = [...new FormData(form)].map(([key, value]) => [key, value.trim()]);
        const blankRequired = fields.find(([key, value]) => form.elements[key].required && !value);
        if (blankRequired) {
            const input = form.elements[blankRequired[0]];
            input.value = "";
            input.reportValidity();
            return;
        }

        const heading = form.dataset.draftForm;
        const lines = fields.filter(([, value]) => value).map(([key, value]) => `${fieldLabels[key]}: ${value}`);
        const contents = [`Good Acre Realty | ${heading} draft`, "", ...lines, "", "Generated locally by the Good Acre Realty demo."].join("\n");
        const url = URL.createObjectURL(new Blob([contents], { type: "text/plain;charset=utf-8" }));
        const download = document.createElement("a");
        download.href = url;
        download.download = `good-acre-${heading.toLowerCase().replaceAll(" ", "-")}.txt`;
        document.body.append(download);
        download.click();
        download.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);

        status.textContent = "Your draft is ready. Check your browser downloads.";
        status.hidden = false;
    });
});

function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", String(menuToggle.getAttribute("aria-expanded") !== "true"));
});
siteNav.addEventListener("click", event => {
    if (!event.target.closest("a")) return;
    const menuWasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    closeMenu();
    if (menuWasOpen) menuToggle.focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
    }
});
window.matchMedia("(max-width: 760px)").addEventListener("change", closeMenu);

const dollarCents = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function updateMortgage(announce = false) {
    const valid = mortgageForm.checkValidity();
    document.querySelector("#mortgage-invalid").hidden = valid;
    if (!valid) return;
    const values = new FormData(mortgageForm);
    const homePrice = Number(values.get("homePrice"));
    const downPercent = Number(values.get("downPercent"));
    const downPayment = homePrice * downPercent / 100;
    const loanAmount = homePrice - downPayment;
    const monthlyRate = Number(values.get("annualRate")) / 1200;
    const payments = Number(values.get("loanYears")) * 12;
    const principal = monthlyRate === 0 ? loanAmount / payments :
        loanAmount * monthlyRate / -Math.expm1(-payments * Math.log1p(monthlyRate));
    const breakdown = {
        principal,
        tax: Number(values.get("propertyTax")) / 12,
        insurance: Number(values.get("insurance")) / 12,
        hoa: Number(values.get("hoa")),
        mi: loanAmount ? Number(values.get("mortgageInsurance")) : 0
    };
    const cents = Object.fromEntries(Object.entries(breakdown).map(([key, value]) => [key, Math.round(value * 100)]));
    const total = Object.values(cents).reduce((sum, value) => sum + value, 0);
    for (const [key, value] of Object.entries(cents)) {
        document.querySelector(`#mortgage-${key}`).textContent = dollarCents.format(value / 100);
        document.querySelector(`[data-bar="${key}"]`).style.flexBasis = total ? `${100 * value / total}%` : "0%";
    }
    document.querySelector("#mortgage-total").textContent = dollarCents.format(total / 100);
    document.querySelector("#mortgage-loan").textContent = dollarCents.format(loanAmount);
    document.querySelector("#mortgage-down").textContent = dollarCents.format(downPayment);
    document.querySelector("#mortgage-mi-note").hidden = downPercent >= 20 || breakdown.mi > 0;
    if (announce) document.querySelector("#mortgage-status").textContent = `Estimated housing cost: ${dollarCents.format(total / 100)} per month.`;
}

mortgageForm.addEventListener("input", () => updateMortgage());
mortgageForm.addEventListener("submit", event => {
    event.preventDefault();
    updateMortgage(true);
    if (window.matchMedia("(max-width: 760px)").matches) {
        const results = document.querySelector("#mortgage-result-title");
        results.focus({ preventScroll: true });
        document.querySelector(".mortgage-results").scrollIntoView({ block: "start" });
    }
});
mortgageForm.addEventListener("reset", () => queueMicrotask(() => updateMortgage(true)));
updateMortgage();

function animateListingCards(grid) {
    grid.querySelectorAll(".listing-card").forEach((card, index) => {
        card.style.setProperty("--motion-delay", `${Math.min(index, 5) * 55}ms`);
        card.classList.add("listing-enter");
    });
}

if ("IntersectionObserver" in window) {
    const reveals = document.querySelectorAll(".section-heading, .neighborhood-image, .neighborhood-content, .team-layout > *, .approach-grid, .mortgage-layout, .faq > *, .contact-layout > *, .footer-grid");
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("section-enter");
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.12 });
    reveals.forEach(element => observer.observe(element));
}
animateListingCards(document.querySelector("#new-grid"));
renderListings();
