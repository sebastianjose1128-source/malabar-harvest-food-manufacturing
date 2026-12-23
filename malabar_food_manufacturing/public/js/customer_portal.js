/* ================================================================
   MALABAR HARVEST FOODS — CUSTOMER PORTAL
   Single, idempotent portal initializer.
   Keeps Frappe routes/data/forms/actions intact; presentation only.
   ================================================================ */
(function () {
    "use strict";

    const ROUTE_ALIASES = {
        "project": "projects",
        "all-products": "products",
        "product-category": "products",
        "issue": "issues",
        "address": "addresses",
        "material-request": "material-requests",
        "me": "my-account"
    };

    const NAV = [
        { key: "projects", label: "Projects", href: "/project" },
        { key: "quotations", label: "Quotations", href: "/quotations" },
        { key: "orders", label: "Orders", href: "/orders" },
        { key: "invoices", label: "Invoices", href: "/invoices" },
        { key: "shipments", label: "Shipments", href: "/shipments" },
        { key: "issues", label: "Issues", href: "/issues/list" },
        { key: "addresses", label: "Addresses", href: "/addresses" },
        { key: "timesheets", label: "Timesheets", href: "/timesheets" },
        { key: "material-requests", label: "Material Requests", href: "/material-requests" },
        { key: "my-account", label: "My Account", href: "/me" }
    ];

    const COPY = {
        home: "Welcome to your customer space. Discover everyday favourites and follow your orders in one place.",
        orders: "Keep track of every order and the Malabar goodness coming your way.",
        invoices: "Review your purchases, invoice totals and payment status whenever you need.",
        shipments: "Follow your deliveries and see the items prepared for your order.",
        issues: "Get support from the Malabar Harvest team and follow your requests.",
        addresses: "Manage the addresses you use for smooth, reliable deliveries.",
        timesheets: "Review the activity and service records connected with your account.",
        quotations: "Review quotations and the details of the products you are considering.",
        projects: "Keep track of the projects and updates connected with your customer account.",
        products: "Explore everyday goodness, made with care and inspired by Malabar.",
        product: "Discover the details of this Malabar Harvest favourite.",
        cart: "Your selected favourites are gathered here, ready when you are.",
        checkout: "Review your details carefully before placing your order.",
        "my-account": "Manage your profile and the details connected with your customer account.",
        "material-requests": "Review the requests connected with your customer account."
    };

    const ICON = {
        projects: '<path d="M4 7h6l2 2h8v10H4z"/><path d="M4 7V5h7l2 2"/>',
        quotations: '<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
        orders: '<path d="M7 4h10l2 3v13H5V7l2-3Z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
        invoices: '<path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 3v5h5M9 12h7M9 16h7"/>',
        shipments: '<path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7" cy="19" r="1.7"/><circle cx="18" cy="19" r="1.7"/>',
        issues: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',
        addresses: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
        timesheets: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
        "material-requests": '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
        "my-account": '<circle cx="12" cy="8" r="3.3"/><path d="M5 20c.8-3.6 3.1-5.4 7-5.4s6.2 1.8 7 5.4"/>'
    };

    function routeKey() {
        const raw = decodeURIComponent(window.location.pathname || "/")
            .split("/").filter(Boolean)[0]?.toLowerCase() || "home";
        return ROUTE_ALIASES[raw] || raw;
    }

    function isPortalRoute(route) {
        return new Set([
            "home", "projects", "quotations", "orders", "invoices", "shipments",
            "issues", "addresses", "timesheets", "material-requests", "my-account",
            "products", "product", "cart", "checkout", "order"
        ]).has(route);
    }

    function addBrand() {
        const navbar = document.querySelector(".navbar .container, .navbar .container-fluid");
        if (!navbar || navbar.querySelector(".mh-portal-brand")) return;

        const brand = document.createElement("a");
        brand.className = "mh-portal-brand";
        brand.href = "/orders";
        brand.setAttribute("aria-label", "Malabar Harvest Foods customer portal");
        brand.innerHTML = `
            <span class="mh-portal-brand-mark" aria-hidden="true">
                <svg viewBox="0 0 48 48"><path d="M24 39C10 31 10 15 24 7c14 8 14 24 0 32Z"/><path d="M24 39V13M24 27c-5-7-9-8-13-8M24 31c5-7 9-8 13-8"/></svg>
            </span>
            <span class="mh-portal-brand-copy"><strong>MALABAR HARVEST</strong><small>FOODS</small></span>
        `;

        const navbarHeader = navbar.querySelector(".navbar-header");
        if (navbarHeader) navbarHeader.prepend(brand);
        else navbar.prepend(brand);
    }

    function pageRoot() {
        return document.querySelector('[id^="page-"]') || document.querySelector("main .page_content") || document.querySelector(".page_content");
    }

    function addWelcome(route) {
        const root = pageRoot();
        if (!root || document.querySelector(".mh-portal-welcome")) return;

        const welcome = document.createElement("section");
        welcome.className = "mh-portal-welcome mh-portal-welcome-final";
        welcome.setAttribute("aria-label", "Malabar Harvest customer welcome");
        welcome.innerHTML = `
            <div class="mh-portal-welcome-copy">
                <div class="mh-portal-eyebrow">Made with care in Malabar</div>
                <h1>Good food.<br><em>Good moments.</em></h1>
                <p>${COPY[route] || "Good food. Good moments. A little goodness in every bite."}</p>
            </div>
            <div class="mh-portal-welcome-art" aria-hidden="true">
                <img src="/assets/malabar_food_manufacturing/images/mh_food_pack_hero.png" alt="" loading="eager">
            </div>
        `;

        const host = root.closest(".main-section .container, .main-section .container-fluid, .main-section") || root.parentElement;
        if (host && host.contains(root)) {
            let directChild = root;
            while (directChild.parentElement && directChild.parentElement !== host) directChild = directChild.parentElement;
            host.insertBefore(welcome, directChild);
        } else if (root.parentElement) {
            root.parentElement.insertBefore(welcome, root);
        }
    }

    function wheatSvg() {
        return `
        <svg class="mh-portal-botanical-svg" viewBox="0 0 1200 280" preserveAspectRatio="none" aria-hidden="true">
            <g class="mh-portal-flow-lines" fill="none" stroke="#b77a39" stroke-width="1.25" stroke-linecap="round">
                <path class="mh-portal-draw-line" d="M18 245 C145 66 292 26 430 112 S690 266 858 92 S1040 30 1186 122"/>
                <path class="mh-portal-draw-line delay-one" d="M4 178 C155 92 280 130 405 202 S704 232 860 154 S1078 82 1190 196"/>
                <path class="mh-portal-draw-line delay-two" d="M110 38 C248 2 366 45 477 96 S695 126 816 54 S1032 14 1140 58"/>
            </g>
            <g class="mh-portal-wheat-stalk stalk-left" fill="none" stroke="#b77a39" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
                <path class="mh-portal-draw-line" d="M108 274 C122 205 118 119 152 18"/>
                <path d="M146 48 C110 39 99 22 104 8 C130 12 145 29 146 48Z"/><path d="M148 48 C176 30 183 13 175 2 C157 13 147 31 148 48Z"/>
                <path d="M137 83 C102 76 88 58 93 43 C120 47 135 65 137 83Z"/><path d="M139 83 C171 66 180 48 171 37 C151 52 140 69 139 83Z"/>
                <path d="M128 119 C94 112 79 95 84 79 C111 84 126 101 128 119Z"/><path d="M130 119 C161 101 169 84 160 72 C143 88 131 104 130 119Z"/>
                <path d="M119 155 C87 151 71 135 74 119 C101 122 116 139 119 155Z"/><path d="M121 155 C150 139 160 120 151 109 C134 125 122 140 121 155Z"/>
                <path d="M112 191 C83 188 67 173 68 157 C93 159 108 176 112 191Z"/><path d="M113 191 C140 176 149 159 141 147 C126 162 114 177 113 191Z"/>
            </g>
            <g class="mh-portal-wheat-stalk stalk-right" fill="none" stroke="#b77a39" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
                <path class="mh-portal-draw-line delay-two" d="M1050 270 C1035 195 1040 104 1002 12"/>
                <path d="M1007 47 C1042 37 1056 20 1050 6 C1025 12 1010 28 1007 47Z"/><path d="M1005 47 C977 28 970 12 979 1 C997 13 1006 30 1005 47Z"/>
                <path d="M1017 84 C1052 75 1065 57 1060 42 C1034 47 1019 65 1017 84Z"/><path d="M1015 84 C983 65 974 47 984 36 C1003 52 1014 68 1015 84Z"/>
                <path d="M1027 121 C1061 111 1077 94 1071 78 C1044 84 1029 102 1027 121Z"/><path d="M1025 121 C994 102 985 84 994 73 C1012 89 1024 105 1025 121Z"/>
                <path d="M1037 157 C1069 151 1085 134 1082 118 C1055 123 1040 140 1037 157Z"/><path d="M1035 157 C1006 139 997 121 1006 110 C1022 125 1034 141 1035 157Z"/>
                <path d="M1045 193 C1074 187 1090 171 1087 155 C1062 160 1049 177 1045 193Z"/><path d="M1044 193 C1018 177 1009 159 1017 147 C1032 162 1043 178 1044 193Z"/>
            </g>
            <g class="mh-portal-art-stars" fill="#b77a39"><path d="M590 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/><path d="M760 205l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z"/><circle cx="914" cy="62" r="2.5"/><circle cx="352" cy="215" r="2"/></g>
        </svg>`;
    }

    function backdropSvg() {
        return `
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g fill="none" stroke="#b77a39" stroke-width="1.05" stroke-linecap="round" opacity=".72">
                <path class="mh-backdrop-draw" d="M-60 590 C145 280 290 210 455 330 S740 580 910 340 S1210 120 1510 245"/>
                <path class="mh-backdrop-draw delay-one" d="M-80 720 C180 500 370 480 540 585 S860 735 1050 510 S1290 350 1510 465"/>
                <path class="mh-backdrop-draw delay-two" d="M180 -40 C365 100 495 180 655 130 S955 -5 1130 135 S1320 280 1510 180"/>
            </g>
            <g fill="none" stroke="#b77a39" stroke-width="1.2" stroke-linecap="round" opacity=".65">
                <path d="M128 890 C138 760 126 640 174 520"/><path d="M169 555 C128 546 112 524 119 502 C150 508 167 531 169 555Z"/><path d="M170 555 C202 534 208 511 196 496 C176 514 169 535 170 555Z"/>
                <path d="M154 607 C116 596 101 576 107 556 C137 562 152 583 154 607Z"/><path d="M155 607 C188 585 195 564 184 549 C165 567 156 587 155 607Z"/>
                <path d="M1380 0 C1322 112 1324 224 1360 345"/><path d="M1344 88 C1301 84 1282 61 1289 39 C1320 46 1338 65 1344 88Z"/><path d="M1342 89 C1376 63 1386 39 1372 25 C1350 48 1342 68 1342 89Z"/>
                <path d="M1351 153 C1308 151 1290 128 1297 107 C1327 113 1345 132 1351 153Z"/><path d="M1350 153 C1384 130 1394 107 1381 92 C1359 115 1350 134 1350 153Z"/>
            </g>
        </svg>`;
    }

    function addBackdrop() {
        if (document.querySelector(".mh-portal-botanical-backdrop")) return;
        const layer = document.createElement("div");
        layer.className = "mh-portal-botanical-backdrop";
        layer.setAttribute("aria-hidden", "true");
        layer.innerHTML = backdropSvg() + '<span class="mh-backdrop-spark spark-a">✦</span><span class="mh-backdrop-spark spark-b">✧</span><span class="mh-backdrop-spark spark-c">✦</span>';
        document.body.prepend(layer);
    }

    function addWheatOverlay() {
        const welcome = document.querySelector(".mh-portal-welcome");
        if (!welcome || welcome.querySelector(".mh-portal-wheat-overlay")) return;
        const layer = document.createElement("div");
        layer.className = "mh-portal-wheat-overlay";
        layer.setAttribute("aria-hidden", "true");
        layer.innerHTML = wheatSvg();
        welcome.prepend(layer);
    }

    function removeHorizontalNavigation() {
        // Remove the horizontal section strip from the previous experimental layout.
        document.querySelectorAll(".mh-portal-global-nav").forEach((element) => element.remove());
        document.body.classList.remove(
            "mh-portal-global-navigation",
            "mh-portal-single-navigation",
            "mh-portal-hide-incomplete-sidebar"
        );
        const injectedRules = document.getElementById("mh-portal-single-nav-rules");
        if (injectedRules) injectedRules.remove();
    }

    function decorateSidebar(route) {
        const sidebar = document.querySelector(
            ".sidebar-column, .web-sidebar-column, .web-sidebar, .portal-sidebar-column, .portal-sidebar, .standard-sidebar"
        );
        if (!sidebar) return;

        sidebar.querySelectorAll("a[href]").forEach((link) => {
            const href = link.getAttribute("href") || "";
            const linkRouteRaw = href.split("?")[0].replace(/\/+$/, "").split("/").filter(Boolean).pop() || "";
            const linkRoute = ROUTE_ALIASES[linkRouteRaw] || linkRouteRaw;
            const icon = ICON[linkRoute];
            if (icon && !link.querySelector(".mh-portal-nav-icon")) {
                const iconElement = document.createElement("span");
                iconElement.className = "mh-portal-nav-icon";
                iconElement.setAttribute("aria-hidden", "true");
                iconElement.innerHTML = `<svg viewBox="0 0 24 24">${icon}</svg>`;
                link.prepend(iconElement);
            }
            if (linkRoute === route || (route === "order" && ["orders", "invoices", "shipments"].includes(linkRoute))) {
                link.classList.add("mh-portal-active");
                link.setAttribute("aria-current", "page");
            }
        });
    }

    function addFallbackPortalNavigation(route) {
        // Keep the original vertical account rail. On routes where ERPNext only
        // renders a lone account link, complete that same left rail vertically.
        const sidebarColumn = document.querySelector(
            ".sidebar-column, .web-sidebar-column, .portal-sidebar-column"
        );
        const scope = sidebarColumn || pageRoot()?.parentElement;
        if (!scope || scope.querySelector(".mh-portal-route-nav")) return;

        const existingLinks = Array.from(scope.querySelectorAll("a[href]"));
        const hasFullNavigation = existingLinks.some((link) => {
            const href = (link.getAttribute("href") || "").replace(/\/+$/, "");
            return ["/orders", "/invoices", "/shipments", "/issues/list", "/addresses", "/quotations", "/project"].includes(href);
        });
        if (hasFullNavigation) return;

        const nav = document.createElement("nav");
        nav.className = "mh-portal-route-nav";
        nav.setAttribute("aria-label", "Customer portal navigation");
        nav.innerHTML = `
            <div class="mh-portal-route-nav-heading">Your account</div>
            ${NAV.map((item) => {
                const icon = ICON[item.key] || '<path d="M4 12h16M12 4v16"/>';
                const active = item.key === route ? "mh-portal-active" : "";
                return `<a href="${item.href}" class="${active}"${active ? ' aria-current="page"' : ""}>
                    <span class="mh-portal-nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icon}</svg></span>
                    <span>${item.label}</span>
                </a>`;
            }).join("")}
        `;
        if (sidebarColumn) sidebarColumn.appendChild(nav);
        else scope.insertBefore(nav, scope.firstChild);
    }

    function run() {
        if (!document.body) return;
        if (document.querySelector("section.for-login, section.for-signup")) return;

        const route = routeKey();
        if (!isPortalRoute(route)) return;

        removeHorizontalNavigation();
        document.documentElement.classList.add("mh-customer-portal");
        document.body.classList.add(
            "mh-customer-portal",
            `mh-route-${route.replace(/[^a-z0-9-]/g, "-")}`
        );

        addBrand();
        addWelcome(route);
        addWheatOverlay();
        addBackdrop();
        decorateSidebar(route);
        addFallbackPortalNavigation(route);
    }

    function scheduleRun() {
        window.setTimeout(run, 40);
        window.setTimeout(run, 350);
        window.setTimeout(run, 950);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", scheduleRun, { once: true });
    } else {
        scheduleRun();
    }
})();
