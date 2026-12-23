(function () {
    "use strict";

    const SECTION_SELECTOR = [
        "section.for-login",
        "section.for-signup",
        "section.for-forgot",
        "section.for-login-with-email-link",
        "section.for-email-login"
    ].join(",");

    function createHero() {
        const hero = document.createElement("div");
        hero.className = "mh-auth-hero";
        hero.setAttribute("aria-label", "Malabar Harvest Foods");
        hero.innerHTML = `
            <div class="mh-brand-lockup">
                <span class="mh-brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 48 48" role="presentation">
                        <path d="M24 39C10 31 10 15 24 7c14 8 14 24 0 32Z" />
                        <path d="M24 39V13M24 27c-5-7-9-8-13-8M24 31c5-7 9-8 13-8" />
                    </svg>
                </span>
                <span class="mh-brand-name">MALABAR HARVEST</span>
                <span class="mh-brand-sub">FOODS</span>
            </div>

            <div class="mh-hero-copy">
                <div class="mh-eyebrow"><span></span> MADE WITH CARE IN MALABAR</div>
                <h1>Good food.<br><em>Good moments.</em></h1>
                <p>Bringing the authentic taste of Malabar to your everyday moments.</p>
                <div class="mh-values">
                    <span><b class="mh-value-icon">✦</b> Made with care</span>
                    <span><b class="mh-value-icon">✦</b> Taste of Malabar</span>
                </div>
            </div>

            <div class="mh-product-stage">
                <span class="mh-spark mh-spark-one" aria-hidden="true">✦</span>
                <span class="mh-spark mh-spark-two" aria-hidden="true">✧</span>
                <img class="mh-food-art"
                    src="/assets/malabar_food_manufacturing/images/mh_food_pack_hero.png"
                    alt="Illustrated Malabar Harvest biscuits and milk bread packages">
                <span class="mh-art-shadow" aria-hidden="true"></span>
            </div>

            <div class="mh-hero-foot">
                <span class="mh-foot-line"></span>
                <span>A little goodness in every bite</span>
            </div>
        `;
        return hero;
    }

    function mountHero() {
        document.querySelectorAll(SECTION_SELECTOR).forEach((section) => {
            if (section.querySelector(":scope > .mh-auth-hero")) return;
            section.prepend(createHero());
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountHero, { once: true });
    } else {
        mountHero();
    }

    // Frappe changes the visible section when the hash changes. The hero is
    // already mounted in each section, so no custom routing is required.
})();
