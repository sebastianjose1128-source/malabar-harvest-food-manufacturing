#!/usr/bin/env python3
'''Safely add the Malabar Harvest POS theme assets to the app's Desk hooks.'''
from pathlib import Path

hooks = Path(__file__).parent / "malabar_food_manufacturing" / "hooks.py"
if not hooks.exists():
    raise SystemExit(f"Could not find hooks.py: {hooks}")
text = hooks.read_text(encoding="utf-8")

js_line = '    "/assets/malabar_food_manufacturing/js/pos_branding.js",'
css_line = '    "/assets/malabar_food_manufacturing/css/pos_branding.css",'

# Append runtime-safe extensions. Existing app_include lists are preserved and
# deduplicated; no existing hooks or transaction handlers are replaced.
marker = "# MALABAR HARVEST POS THEME ASSETS (managed by install_pos_theme.py)"
if marker not in text:
    block = f'''\n\n{marker}\napp_include_js = list(dict.fromkeys(globals().get("app_include_js", []) + [\n{js_line}\n]))\napp_include_css = list(dict.fromkeys(globals().get("app_include_css", []) + [\n{css_line}\n]))\n'''
    hooks.write_text(text.rstrip() + block, encoding="utf-8")
    print("Added POS theme JS/CSS to hooks.py")
else:
    print("POS theme hooks are already installed; no changes made")
