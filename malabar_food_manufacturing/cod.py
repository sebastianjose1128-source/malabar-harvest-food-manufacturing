import frappe
from frappe import _


@frappe.whitelist()
def place_cod_order():
    """Place the logged-in customer's Webshop cart as a COD Sales Order."""

    user = frappe.session.user

    # Require an authenticated customer account
    if not user or user == "Guest":
        frappe.throw(_("Please log in before placing an order."))

    user_type = frappe.db.get_value("User", user, "user_type")

    if user_type != "Website User":
        frappe.throw(
            _("Only customer website accounts can place COD orders."),
            frappe.PermissionError
        )

    # Reuse Webshop's existing cart and order functions
    from webshop.webshop.shopping_cart.cart import (
        get_party,
        _get_cart_quotation,
        place_order
    )

    customer = get_party(user)

    if not customer or customer.doctype != "Customer":
        frappe.throw(_("No Customer account is linked to this login."))

    # Verify that this login is linked to this Customer
    portal_user = frappe.db.exists(
        "Portal User",
        {
            "parent": customer.name,
            "parenttype": "Customer",
            "user": user
        }
    )

    if not portal_user:
        frappe.throw(_("Your login is not linked to a Customer account."))

    # Get this customer's existing Webshop cart
    quotation = _get_cart_quotation(customer)

    if not quotation or not quotation.get("items"):
        frappe.throw(_("Your shopping cart is empty."))

    if (
        quotation.quotation_to != "Customer"
        or quotation.party_name != customer.name
    ):
        frappe.throw(_("The shopping cart does not belong to your account."))

    # Confirm that Webshop is enabled
    cart_settings = frappe.get_cached_doc("Webshop Settings")

    if not cart_settings.enabled:
        frappe.throw(_("The online store is currently disabled."))

    # Use Webshop's native conversion, stock validation and submission
    sales_order_name = place_order()

    if not sales_order_name:
        frappe.throw(_("Sales Order could not be created."))

    sales_order = frappe.get_doc("Sales Order", sales_order_name)

    if sales_order.customer != customer.name or sales_order.docstatus != 1:
        frappe.throw(_("The Sales Order could not be verified."))

    # Record the COD details on the submitted Sales Order
    frappe.db.set_value(
        "Sales Order",
        sales_order_name,
        {
            "custom_payment_method": "Cash on Delivery",
            "custom_cod_collection_status": "Pending Collection"
        }
    )

    return sales_order_name
