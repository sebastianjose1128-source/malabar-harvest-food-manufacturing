(() => {
    "use strict";

    const HERO_IMAGE = "/assets/malabar_food_manufacturing/images/mh_food_pack_hero.png";
    const PRODUCT_IMAGES = {
        "FG-BUTTER-BISCUIT": "/assets/malabar_food_manufacturing/images/pos_butter_biscuits.webp",
        "FG-MILK-BREAD": "/assets/malabar_food_manufacturing/images/pos_milk_bread.webp",
    };

    let observer = null;
    let scheduled = false;
    let currentApp = null;

    function isPOSRoute() {
        if (!window.frappe) return false;
        const route = typeof frappe.get_route_str === "function" ? frappe.get_route_str() : "";
        const parts = typeof frappe.get_route === "function" ? frappe.get_route() : [];
        return route === "point-of-sale" || route.endsWith("/point-of-sale") || parts.includes("point-of-sale") || window.location.pathname.endsWith("/point-of-sale");
    }

    function addHero(app) {
        const host = app.parentElement;
        if (!host || host.querySelector(":scope > .mh-pos-hero")) return;

        const hero = document.createElement("section");
        hero.className = "mh-pos-hero";
        hero.setAttribute("aria-label", "Malabar Harvest Point of Sale");
        hero.innerHTML = `
            <div class="mh-pos-hero-copy">
                <div class="mh-pos-eyebrow"><span></span> MADE WITH CARE IN MALABAR</div>
                <h2>Good food.<br><em>Good moments.</em></h2>
                <p>Freshly made favourites, ready for every customer.</p>
                <div class="mh-pos-hero-tags"><span>✦ Made with care</span><span>✦ Taste of Malabar</span></div>
            </div>
            <div class="mh-pos-hero-art" aria-hidden="true">
                <span class="mh-pos-star mh-pos-star-one">✦</span>
                <span class="mh-pos-star mh-pos-star-two">✧</span>
                <img src="${HERO_IMAGE}" alt="" loading="eager" decoding="async">
            </div>`;
        host.insertBefore(hero, app);
    }

    function applyProductImages(app) {
        const items = app.querySelectorAll(".items-container .item-wrapper[data-item-code]");
        items.forEach((tile) => {
            const code = tile.getAttribute("data-item-code");
            const fallback = PRODUCT_IMAGES[code];
            const currentImage = tile.querySelector("img.item-img");
            if (currentImage) {
                currentImage.classList.add("mh-pos-product-photo");
                tile.classList.add("mh-pos-item-card");
                return;
            }
            if (!fallback || tile.querySelector(".mh-pos-product-photo")) return;

            const display = tile.querySelector(".item-display");
            const image = document.createElement("img");
            image.className = "item-img mh-pos-product-photo";
            image.src = fallback;
            image.alt = tile.getAttribute("title") || code;
            image.loading = "lazy";
            image.decoding = "async";
            image.addEventListener("error", () => {
                image.remove();
                if (display && !display.textContent.trim()) {
                    display.classList.add("abbr");
                    display.textContent = code.slice(0, 2);
                }
            }, { once: true });

            if (display) {
                display.classList.remove("abbr");
                display.classList.add("mh-pos-item-display");
                display.replaceChildren(image);
            } else {
                tile.classList.add("mh-pos-force-image");
                const wrap = document.createElement("div");
                wrap.className = "item-display mh-pos-item-display";
                wrap.appendChild(image);
                const detail = tile.querySelector(".item-detail");
                tile.insertBefore(wrap, detail || tile.firstChild);
            }
            tile.classList.add("mh-pos-item-card");
        });
    }

    function decorate(app) {
        if (!app || !isPOSRoute()) {
            document.body.classList.remove("mh-pos-active");
            currentApp = null;
            return;
        }
        document.body.classList.add("mh-pos-active");
        currentApp = app;
        addHero(app);
        applyProductImages(app);
        app.querySelectorAll(".item-wrapper:not(.mh-pos-entered)").forEach((tile, index) => {
            tile.classList.add("mh-pos-entered");
            tile.style.setProperty("--mh-pos-delay", `${Math.min(index, 10) * 45}ms`);
        });
    }

    function schedule() {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(() => {
            scheduled = false;
            const app = document.querySelector(".layout-main-section .point-of-sale-app, .point-of-sale-app");
            decorate(app);
        });
    }

    function start() {
        schedule();
        if (!observer) {
            observer = new MutationObserver(() => {
                if (isPOSRoute()) schedule();
            });
            observer.observe(document.body, { childList: true, subtree: true });
        }
        if (window.frappe?.router?.on) {
            frappe.router.on("change", () => window.setTimeout(schedule, 100));
        }
        window.addEventListener("hashchange", () => window.setTimeout(schedule, 100));
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
