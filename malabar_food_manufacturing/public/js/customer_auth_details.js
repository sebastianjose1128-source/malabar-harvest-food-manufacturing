(function () {
    "use strict";

    function addMalabarShowcase() {
        const selectors = [
            ".for-login",
            ".for-signup",
            ".for-forgot",
            ".for-login-with-email-link",
            ".for-email-login"
        ];

        document.querySelectorAll(selectors.join(",")).forEach(section => {
            if (section.querySelector(".mh-center-showcase")) return;

            const panel = document.createElement("aside");
            panel.className = "mh-center-showcase";
            panel.setAttribute("aria-label", "The Malabar Touch");

            panel.innerHTML = `
                <div class="mh-center-orbit">
                    <span class="mh-star mh-star-one">✦</span>
                    <span class="mh-star mh-star-two">✧</span>
                    <span class="mh-star mh-star-three">✦</span>
                    <div class="mh-orbit-ring">
                        <span>MH</span>
                    </div>
                </div>

                <div class="mh-center-heading">
                    <div class="mh-center-eyebrow">
                        <span></span> THE MALABAR TOUCH
                    </div>

                    <h2>Rooted in <em>goodness.</em></h2>

                    <p>
                        Familiar flavours.<br>
                        Beautiful everyday moments.
                    </p>
                </div>

                <div class="mh-center-features">

                    <div class="mh-feature-row">
                        <div class="mh-feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.6"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 21V8"/>
                                <path d="M12 14C5 14 4 8 4 8s6-2 8 6"/>
                                <path d="M12 11c0-6 7-8 7-8s2 7-7 8"/>
                                <path d="M12 18c-3-4-7-3-7-3s1 5 7 5"/>
                            </svg>
                        </div>
                        <div>
                            <strong>Made with care</strong>
                            <span>Thoughtful in every detail</span>
                        </div>
                    </div>

                    <div class="mh-feature-row">
                        <div class="mh-feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.6"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Z"/>
                                <path d="m9 12 2 2 4-4"/>
                            </svg>
                        </div>
                        <div>
                            <strong>Inspired by Malabar</strong>
                            <span>A familiar taste of home</span>
                        </div>
                    </div>

                    <div class="mh-feature-row">
                        <div class="mh-feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.6"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M4 8.5 12 4l8 4.5v9L12 22l-8-4.5v-9Z"/>
                                <path d="M4 8.5 12 13l8-4.5"/>
                                <path d="M12 13v9"/>
                                <path d="m8 6 8 4.5"/>
                            </svg>
                        </div>
                        <div>
                            <strong>Everyday favourites</strong>
                            <span>A little joy to share</span>
                        </div>
                    </div>

                </div>

                <div class="mh-center-footer">
                    <span></span>
                    GOODNESS FROM OUR HOME TO YOURS
                    <span></span>
                </div>
            `;

            section.appendChild(panel);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addMalabarShowcase);
    } else {
        addMalabarShowcase();
    }
})();

/* Upper decorative animation layer */
(function () {
    "use strict";

    function addUpperDecor() {
        const selectors = [
            ".for-login",
            ".for-signup",
            ".for-forgot",
            ".for-login-with-email-link",
            ".for-email-login"
        ];

        document.querySelectorAll(selectors.join(",")).forEach(section => {
            if (section.querySelector(".mh-upper-decor")) return;

            const decor = document.createElement("div");
            decor.className = "mh-upper-decor";
            decor.setAttribute("aria-hidden", "true");

            decor.innerHTML = `
                <div class="mh-upper-vine">
                    <svg viewBox="0 0 420 260" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path class="mh-vine-stem"
                            d="M420 5 C350 40 340 110 270 135 S160 190 110 250"
                            stroke="#B77A39" stroke-width="2"
                            stroke-linecap="round"/>
                        <path class="mh-vine-leaf leaf-a"
                            d="M365 39 C320 5 315 0 306 0 C305 38 324 53 365 39Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                        <path class="mh-vine-leaf leaf-b"
                            d="M348 60 C390 20 408 25 414 27 C402 62 378 73 348 60Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                        <path class="mh-vine-leaf leaf-c"
                            d="M306 91 C264 58 253 60 247 62 C255 99 279 110 306 91Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                        <path class="mh-vine-leaf leaf-d"
                            d="M287 112 C326 77 348 80 353 83 C342 119 313 130 287 112Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                        <path class="mh-vine-leaf leaf-e"
                            d="M238 153 C202 120 184 126 179 130 C190 165 212 173 238 153Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                        <path class="mh-vine-leaf leaf-f"
                            d="M215 169 C252 139 267 141 272 145 C258 178 239 188 215 169Z"
                            stroke="#B77A39" stroke-width="1.7"/>
                    </svg>
                </div>

                <div class="mh-upper-medallion">
                    <div class="mh-medallion-orbit"></div>
                    <div class="mh-medallion-core">MH</div>
                    <small>HARVEST · GOODNESS</small>
                </div>

                <div class="mh-upper-swoosh"></div>

                <span class="mh-upper-particle particle-a">✦</span>
                <span class="mh-upper-particle particle-b">✧</span>
                <span class="mh-upper-particle particle-c">✦</span>
                <span class="mh-upper-particle particle-d">✧</span>
                <span class="mh-upper-particle particle-e">·</span>

                <span class="mh-floating-leaf floating-leaf-a"></span>
                <span class="mh-floating-leaf floating-leaf-b"></span>
                <span class="mh-floating-leaf floating-leaf-c"></span>
            `;

            section.prepend(decor);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addUpperDecor);
    } else {
        addUpperDecor();
    }
})();

/* MALABAR HARVEST - ANIMATED WHEAT AND BOTANICAL ART */

(function () {
    "use strict";

    function addWheatArtwork() {
        document.querySelectorAll(
            ".for-login, .for-signup, .for-forgot, " +
            ".for-login-with-email-link, .for-email-login"
        ).forEach(section => {

            const decor = section.querySelector(".mh-upper-decor");

            if (!decor || decor.querySelector(".mh-wheat-layer")) return;

            const layer = document.createElement("div");
            layer.className = "mh-wheat-layer";
            layer.setAttribute("aria-hidden", "true");

            const wheat = `
                <svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg">
                    <g fill="rgba(183,122,57,.07)"
                       stroke="#b77a39"
                       stroke-width="1.5"
                       stroke-linecap="round"
                       stroke-linejoin="round">

                        <path class="mh-wheat-stem"
                            d="M45 270 C65 205 75 120 88 16"/>

                        <path d="M85 57 C54 47 42 29 48 14 C70 17 84 37 85 57Z"/>
                        <path d="M86 57 C108 39 112 21 105 9 C87 22 82 39 86 57Z"/>

                        <path d="M79 91 C46 82 34 64 39 48 C63 52 77 71 79 91Z"/>
                        <path d="M80 91 C110 73 115 54 106 42 C88 57 80 74 80 91Z"/>

                        <path d="M73 124 C41 116 29 99 33 83 C57 86 71 105 73 124Z"/>
                        <path d="M74 124 C106 107 112 87 103 76 C85 91 75 108 74 124Z"/>

                        <path d="M67 158 C37 151 24 135 28 119 C51 122 65 140 67 158Z"/>
                        <path d="M68 158 C98 142 105 123 96 111 C79 127 68 144 68 158Z"/>

                        <path d="M59 192 C32 188 19 174 21 158 C43 159 57 176 59 192Z"/>
                        <path d="M60 192 C88 178 96 160 88 148 C72 162 61 179 60 192Z"/>

                    </g>
                </svg>
            `;

            layer.innerHTML = `
                <div class="mh-orbit-lines">
                    <svg viewBox="0 0 620 330" preserveAspectRatio="none">
                        <path class="mh-flow-line"
                            d="M5 285 C110 70 230 25 330 125 S500 280 615 55"/>
                        <path class="mh-flow-line"
                            d="M0 220 C130 120 225 145 315 215 S485 165 610 115"/>
                        <path class="mh-flow-line"
                            d="M35 80 C170 5 320 35 430 100 S540 190 615 185"/>
                    </svg>
                </div>

                <div class="mh-wheat-sprig mh-wheat-one">${wheat}</div>
                <div class="mh-wheat-sprig mh-wheat-two">${wheat}</div>
                <div class="mh-wheat-sprig mh-wheat-three">${wheat}</div>

                <div class="mh-wheat-sparkles">
                    <span>✦</span>
                    <span>✧</span>
                    <span>✦</span>
                    <span>·</span>
                    <span>✧</span>
                    <span>✦</span>
                </div>
            `;

            decor.appendChild(layer);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addWheatArtwork);
    } else {
        addWheatArtwork();
    }
})();
