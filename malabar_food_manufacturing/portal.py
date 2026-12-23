import frappe
from frappe import _


@frappe.whitelist()
def add_customer_address(doc):
    """Save an address belonging to the logged-in website customer."""

    user = frappe.session.user

    if not user or user == "Guest":
        frappe.throw(_("Please log in first."))

    if frappe.db.get_value("User", user, "user_type") != "Website User":
        frappe.throw(_("A customer website account is required."))

    from webshop.webshop.shopping_cart.cart import (
        get_party,
        system_permissions,
    )

    customer = get_party()

    if not customer or customer.doctype != "Customer":
        frappe.throw(_("No Customer is linked to this login."))

    data = frappe.parse_json(doc)

    if not isinstance(data, dict):
        frappe.throw(_("Invalid address details."))

    address_title = (data.get("address_title") or "").strip()
    address_line1 = (data.get("address_line1") or "").strip()
    city = (data.get("city") or "").strip()
    country = (data.get("country") or "").strip()
    address_type = (data.get("address_type") or "").strip()
    phone = (data.get("phone") or "").strip()

    if not all([
        address_title, address_line1, city,
        country, address_type, phone
    ]):
        frappe.throw(_("Please complete all required address fields."))

    if address_type not in ("Shipping", "Billing"):
        frappe.throw(_("Invalid address type."))

    if not frappe.db.exists("Country", country):
        frappe.throw(_("Please choose a valid country."))

    address = frappe.get_doc({
        "doctype": "Address",
        "address_title": address_title,
        "address_type": address_type,
        "address_line1": address_line1,
        "address_line2": (data.get("address_line2") or "").strip(),
        "city": city,
        "state": (data.get("state") or "").strip(),
        "pincode": (data.get("pincode") or "").strip(),
        "phone": phone,
        "email_id": user,
        "country": country,
    })

    # Link only to the Customer resolved from the authenticated session.
    address.append("links", {
        "link_doctype": "Customer",
        "link_name": customer.name,
    })

    with system_permissions():
        address.insert(ignore_permissions=True)

    return address.as_dict()
