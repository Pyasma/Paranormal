// sightings.js
async function initSightings() {
    try {
        const data = await fetch("/api");
        const response = await data.json();
        renderCards(response);
    } catch (err) {
        console.error("Failed to fetch sightings:", err);
    }
}

function renderCards(cardsData) {
    const container = document.querySelector(".cards-container");
    let cardsHTML = "";

    cardsData.forEach((card, i) => {
        cardsHTML += `<article class="sighting-card" aria-labelledby="sighting-title-${i}">
            <p class="card-details">${card.timestamp}, ${card.location}</p>
            <h3 id="sighting-title-${i}">${card.title}</h3>
            <div class="sighting-text-wrapper">
                <p class="sighting-text">${card.text}</p>
            </div>
            <button class="read-more-btn" aria-expanded="false">Read in full</button>
        </article>`;
    });

    container.innerHTML = cardsHTML;
    addExpandCollapseHandlers();
}

function addExpandCollapseHandlers() {
    document.querySelectorAll(".read-more-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".sighting-card");
            const textWrapper = card.querySelector(".sighting-text-wrapper");
            const isExpanded = btn.getAttribute("aria-expanded") === "true";

            btn.setAttribute("aria-expanded", String(!isExpanded));
            btn.textContent = isExpanded ? "Read in Full" : "Collapse";

            textWrapper.style.maxHeight = isExpanded ? "4rem" : `${textWrapper.scrollHeight}px`;
            textWrapper.style.overflow = isExpanded ? "hidden" : "visible";
        });
    });
}

// initialize
initSightings();
