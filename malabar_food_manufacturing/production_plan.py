from frappe.model.document import Document
import frappe
from frappe.utils import flt
from erpnext.stock.stock_balance import get_reserved_qty


class ProductionPlanStockShortageMixin(Document):

    def add_items(self, items):
        # Apply this customization only when fetching Sales Order items.
        if self.get("get_items_from") == "Sales Order" and items:
            self.reduce_items_by_available_stock(items)

        return super().add_items(items)

    def reduce_items_by_available_stock(self, items):

        grouped_items = {}

        # Group all selected Sales Order items by product and warehouse.
        for row in items:
            item_code = row.get("item_code")
            warehouse = row.get("warehouse")
            sales_order = row.get("parent")

            if not item_code or not warehouse or not sales_order:
                continue

            key = (item_code, warehouse)

            if key not in grouped_items:
                grouped_items[key] = {
                    "rows": [],
                    "sales_orders": set()
                }

            grouped_items[key]["rows"].append(row)
            grouped_items[key]["sales_orders"].add(sales_order)

        precision = frappe.get_precision(
            "Production Plan Item", "planned_qty"
        ) or 3

        for (item_code, warehouse), group in grouped_items.items():

            sales_orders = list(group["sales_orders"])

            # Read physical stock and other reservation categories.
            bin_data = frappe.db.get_value(
                "Bin",
                {
                    "item_code": item_code,
                    "warehouse": warehouse
                },
                [
                    "actual_qty",
                    "reserved_stock",
                    "reserved_qty_for_production",
                    "reserved_qty_for_sub_contract",
                    "reserved_qty_for_production_plan"
                ],
                as_dict=True
            )

            if not bin_data:
                continue

            # Total outstanding Sales Order reservation for this item.
            total_so_reserved = flt(
                get_reserved_qty(item_code, warehouse)
            )

            # Determine how much of that reservation belongs to the
            # Sales Orders currently selected in this Production Plan.
            selected_so_reserved = (
                ProductionPlanStockShortageMixin.get_selected_sales_order_reserved_qty(self,
                    item_code,
                    warehouse,
                    sales_orders
                )
            )

            # Do not use stock already committed to other Sales Orders.
            other_so_reserved = max(
                total_so_reserved - selected_so_reserved, 0
            )

            other_reserved = (
                flt(bin_data.reserved_stock)
                + flt(bin_data.reserved_qty_for_production)
                + flt(bin_data.reserved_qty_for_sub_contract)
                + flt(bin_data.reserved_qty_for_production_plan)
            )

            available_for_selected_orders = max(
                flt(bin_data.actual_qty)
                - other_so_reserved
                - other_reserved,
                0
            )

            total_pending = sum(
                flt(row.get("pending_qty"))
                for row in group["rows"]
            )

            # Stock can cover only the pending manufacturing demand.
            stock_to_consume = min(
                available_for_selected_orders,
                total_pending
            )

            # Reduce pending quantities before ERPNext creates
            # Production Plan Item rows.
            for row in group["rows"]:

                if stock_to_consume <= 0:
                    break

                pending_qty = flt(row.get("pending_qty"))

                if pending_qty <= 0:
                    continue

                reduction = min(pending_qty, stock_to_consume)

                row["pending_qty"] = flt(
                    pending_qty - reduction,
                    precision
                )

                stock_to_consume = flt(
                    stock_to_consume - reduction,
                    precision
                )

    def get_selected_sales_order_reserved_qty(
        self, item_code, warehouse, sales_orders
    ):

        active_orders = frappe.get_all(
            "Sales Order",
            filters={
                "name": ["in", sales_orders],
                "docstatus": 1,
                "status": ["not in", ["On Hold", "Closed"]]
            },
            pluck="name"
        )

        if not active_orders:
            return 0

        dont_reserve_on_return = frappe.get_cached_value(
            "Selling Settings",
            "Selling Settings",
            "dont_reserve_sales_order_qty_on_sales_return"
        )

        selected_reserved = 0

        # Direct Sales Order items.
        direct_items = frappe.get_all(
            "Sales Order Item",
            filters={
                "parent": ["in", active_orders],
                "item_code": item_code,
                "warehouse": warehouse
            },
            fields=[
                "qty",
                "stock_qty",
                "delivered_qty",
                "returned_qty",
                "delivered_by_supplier"
            ]
        )

        for row in direct_items:

            if flt(row.delivered_by_supplier):
                continue

            ordered_qty = flt(row.qty)

            if ordered_qty <= 0:
                continue

            remaining_qty = (
                ordered_qty - flt(row.delivered_qty)
            )

            if dont_reserve_on_return:
                remaining_qty -= flt(row.returned_qty)

            remaining_ratio = max(remaining_qty, 0) / ordered_qty

            selected_reserved += (
                flt(row.stock_qty) * remaining_ratio
            )

        # Packed items belonging to the selected Sales Orders.
        packed_items = frappe.get_all(
            "Packed Item",
            filters={
                "parent": ["in", active_orders],
                "parenttype": "Sales Order",
                "item_code": item_code,
                "warehouse": warehouse
            },
            fields=[
                "qty",
                "parent_item",
                "parent_detail_docname"
            ]
        )

        for packed in packed_items:

            if packed.parent_item == item_code:
                continue

            so_item = frappe.db.get_value(
                "Sales Order Item",
                packed.parent_detail_docname,
                [
                    "qty",
                    "delivered_qty",
                    "returned_qty",
                    "delivered_by_supplier"
                ],
                as_dict=True
            )

            if not so_item or flt(so_item.delivered_by_supplier):
                continue

            ordered_qty = flt(so_item.qty)

            if ordered_qty <= 0:
                continue

            remaining_qty = (
                ordered_qty - flt(so_item.delivered_qty)
            )

            if dont_reserve_on_return:
                remaining_qty -= flt(so_item.returned_qty)

            remaining_ratio = max(remaining_qty, 0) / ordered_qty

            selected_reserved += (
                flt(packed.qty) * remaining_ratio
            )

        return flt(selected_reserved)
