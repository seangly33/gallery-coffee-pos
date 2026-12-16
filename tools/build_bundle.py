#!/usr/bin/env python3
"""
Bundle script for Purr'Coffee POS.
Concatenates data.js, audio.js, api.js, and app.js into a single standalone bundle.js.
Strips ES module imports/exports so it runs cleanly on file:// and HTTP.
"""
import re
import os

def clean_module_syntax(code):
    # Remove multi-line and single-line import statements
    code = re.sub(r'import\s+[\s\S]*?from\s+[\'"].*?[\'"];?\n?', '', code)
    # Remove 'export ' keywords
    code = re.sub(r'\bexport\s+default\s+', '', code)
    code = re.sub(r'\bexport\s+(const|let|var|function|class)\s+', r'\1 ', code)
    code = re.sub(r'\bexport\s*\{[^}]*\};?\n?', '', code)
    return code

def build():
    js_dir = os.path.join(os.path.dirname(__file__), '..', 'js')
    data_path = os.path.join(js_dir, 'data.js')
    audio_path = os.path.join(js_dir, 'audio.js')
    api_path = os.path.join(js_dir, 'api.js')
    app_path = os.path.join(js_dir, 'app.js')
    bundle_path = os.path.join(js_dir, 'bundle.js')

    with open(data_path, 'r', encoding='utf-8') as f:
        data_code = clean_module_syntax(f.read())

    with open(audio_path, 'r', encoding='utf-8') as f:
        audio_code = clean_module_syntax(f.read())

    with open(api_path, 'r', encoding='utf-8') as f:
        api_code = clean_module_syntax(f.read())

    with open(app_path, 'r', encoding='utf-8') as f:
        app_code = clean_module_syntax(f.read())

    bundled = f"""/**
 * Gallery Reserve Enterprise POS - Standalone Bundle (Works with HTTP & file://)
 * Generated automatically from modular ES source files.
 */
(function() {{
{data_code}

{audio_code}

{api_code}

{app_code}
}})();
"""

    with open(bundle_path, 'w', encoding='utf-8') as f:
        f.write(bundled)

    print(f"Successfully generated {bundle_path} ({len(bundled)} bytes)")

if __name__ == '__main__':
    build()
