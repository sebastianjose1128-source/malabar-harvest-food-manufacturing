app_name = "malabar_food_manufacturing"
app_title = "Malabar Food Manufacturing"
app_publisher = "Malabar Harvest Foods Pvt. Ltd."
app_description = "Food Manufacturing Management System for Malabar Harvest Foods Pvt. Ltd."
app_email = "sebastianjose1128@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "malabar_food_manufacturing",
# 		"logo": "/assets/malabar_food_manufacturing/logo.png",
# 		"title": "Malabar Food Manufacturing",
# 		"route": "/malabar_food_manufacturing",
# 		"has_permission": "malabar_food_manufacturing.api.permission.has_app_permission",
# 	}
# ]

# The dock, the rail down the left of the desk, is a document rather than a hook. Author it in
# Manage Dock on a developer-mode site and press Export to App, and it is written to
# `malabar_food_manufacturing/dock/malabar_food_manufacturing/malabar_food_manufacturing.json` for git to carry. An app that ships none has no
# rail: its sidebar gets a switcher in the header instead.
#
# A companion app, one that extends a host app rather than standing on its own, says so with
# `mount_on` on that same record, and its entries are appended to the host's rail. Mounting keeps
# the companion off the apps screen, so it takes precedence over any add_to_apps_screen above.

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/malabar_food_manufacturing/css/malabar_food_manufacturing.css"
# app_include_js = "/assets/malabar_food_manufacturing/js/malabar_food_manufacturing.js"

# include js, css files in header of web template
# web_include_css = "/assets/malabar_food_manufacturing/css/malabar_food_manufacturing.css"
# web_include_js = "/assets/malabar_food_manufacturing/js/malabar_food_manufacturing.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "malabar_food_manufacturing/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_kanban_js = {"doctype" : "public/js/doctype_kanban.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "malabar_food_manufacturing/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "malabar_food_manufacturing.utils.jinja_methods",
# 	"filters": "malabar_food_manufacturing.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "malabar_food_manufacturing.install.before_install"
# after_install = "malabar_food_manufacturing.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "malabar_food_manufacturing.uninstall.before_uninstall"
# after_uninstall = "malabar_food_manufacturing.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "malabar_food_manufacturing.utils.before_app_install"
# after_app_install = "malabar_food_manufacturing.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "malabar_food_manufacturing.utils.before_app_uninstall"
# after_app_uninstall = "malabar_food_manufacturing.utils.after_app_uninstall"

# Build
# ------------------
# To hook into the build process

# after_build = "malabar_food_manufacturing.build.after_build"

# To hook into the build process of other apps
# The list of apps being built is passed as an argument

# after_app_build = "malabar_food_manufacturing.build.after_app_build"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "malabar_food_manufacturing.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["malabar_food_manufacturing.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"malabar_food_manufacturing.tasks.all"
# 	],
# 	"daily": [
# 		"malabar_food_manufacturing.tasks.daily"
# 	],
# 	"hourly": [
# 		"malabar_food_manufacturing.tasks.hourly"
# 	],
# 	"weekly": [
# 		"malabar_food_manufacturing.tasks.weekly"
# 	],
# 	"monthly": [
# 		"malabar_food_manufacturing.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "malabar_food_manufacturing.install.before_tests"

# Extend DocType Class
# ------------------------------
#
# Specify custom mixins to extend the standard doctype controller.
# extend_doctype_class = {
# 	"Task": "malabar_food_manufacturing.custom.task.CustomTaskMixin"
# }

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "malabar_food_manufacturing.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "malabar_food_manufacturing.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["malabar_food_manufacturing.utils.before_request"]
# after_request = ["malabar_food_manufacturing.utils.after_request"]

# Job Events
# ----------
# before_job = ["malabar_food_manufacturing.utils.before_job"]
# after_job = ["malabar_food_manufacturing.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"malabar_food_manufacturing.auth.validate"
# ]

# on_social_login = "malabar_food_manufacturing.auth.on_social_login"

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []


# Customer portal: Cash on Delivery shopping cart integration
web_include_js = [
    "/assets/malabar_food_manufacturing/js/cod_cart.js",
    "/assets/malabar_food_manufacturing/js/customer_auth.js",
    "/assets/malabar_food_manufacturing/js/customer_auth_details.js",
    "/assets/malabar_food_manufacturing/js/customer_portal.js"
]

# Malabar Harvest customer login and signup styling
web_include_css = [
    "/assets/malabar_food_manufacturing/css/customer_auth.css",
    "/assets/malabar_food_manufacturing/css/customer_auth_reference.css",
    "/assets/malabar_food_manufacturing/css/customer_portal.css"
]

# Customer portal address creation
override_whitelisted_methods = {
    "webshop.webshop.shopping_cart.cart.add_new_address":
        "malabar_food_manufacturing.portal.add_customer_address"
}

# Finished Goods stock shortage calculation for Production Plan
extend_doctype_class = {
    "Production Plan": [
        "malabar_food_manufacturing.production_plan.ProductionPlanStockShortageMixin"
    ]
}

# MALABAR HARVEST POS THEME ASSETS (managed by install_pos_theme.py)
app_include_js = list(dict.fromkeys(globals().get("app_include_js", []) + [
    "/assets/malabar_food_manufacturing/js/pos_branding.js",
]))
app_include_css = list(dict.fromkeys(globals().get("app_include_css", []) + [
    "/assets/malabar_food_manufacturing/css/pos_branding.css",
]))
