# js_website_scraper

A browser-console snippet that captures the current web page as a single self-contained HTML string, with every element's computed CSS inlined into its `style` attribute. Useful for grabbing a static copy of a rendered page (layout and styling included) without its external stylesheets.

## Features

- Deep-clones the whole `<html>` document
- Reads `getComputedStyle()` for every original element and writes all properties as inline styles on the matching clone
- Returns the resulting HTML and logs it to the console
- No dependencies, no build step, plain JavaScript

## Usage

1. Open the page you want to capture in a desktop browser.
2. Open DevTools (F12) and go to the **Console** tab.
3. Paste the contents of [`copy_this_in_console.js`](copy_this_in_console.js) and press Enter.
4. The full HTML with inlined styles is printed to the console. Right-click the output and copy it, or save it to a `.html` file.

To keep the result in a variable for further use:

```js
const html = cloneAndInlineAllStyles();
copy(html); // Chrome/Firefox DevTools helper: copies the string to the clipboard
```

## Notes

- Elements are matched by document order, so the page should not change while the script runs.
- Every computed property is inlined, so the output is large. Run it on big pages with that in mind.
- Images, fonts and scripts are still referenced by URL, not embedded.

## License

PolyForm Noncommercial 1.0.0. See [LICENSE](LICENSE).
