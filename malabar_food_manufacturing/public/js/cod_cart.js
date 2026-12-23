(function () {
    "use strict";

    function setupCODButton() {
        const button = document.querySelector(".btn-request-for-quotation");

        if (!button) return;

        button.textContent = "Place Order — Cash on Delivery";

        if (!document.querySelector("[data-cod-hint]")) {
            const hint = document.createElement("p");
            hint.dataset.codHint = "1";
            hint.className = "text-muted small mt-2";
            hint.textContent = "Pay in cash when your order is delivered.";
            button.parentElement.appendChild(hint);
        }
    }

    document.addEventListener("click", function (event) {
        const button = event.target.closest(".btn-request-for-quotation");

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        if (button.disabled) return;

        button.disabled = true;
        button.textContent = "Placing order...";

        frappe.call({
            method: "malabar_food_manufacturing.cod.place_cod_order",
            type: "POST",
            freeze: true,

            callback: function (response) {
                if (response.exc || !response.message) {
                    button.disabled = false;
                    button.textContent = "Place Order — Cash on Delivery";

                    frappe.msgprint({
                        title: "Order not placed",
                        message: "Please check your cart and try again.",
                        indicator: "red"
                    });
                    return;
                }

                window.location.href =
                    "/orders/" + encodeURIComponent(response.message);
            },

            error: function () {
                button.disabled = false;
                button.textContent = "Place Order — Cash on Delivery";

                frappe.msgprint({
                    title: "Order failed",
                    message: "Something went wrong. Please try again.",
                    indicator: "red"
                });
            }
        });
    }, true);

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupCODButton);
    } else {
        setupCODButton();
    }
})();
