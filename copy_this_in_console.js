function cloneAndInlineAllStyles() {
  // Deep clone the entire document's <html> element
  const clonedDoc = document.documentElement.cloneNode(true);

  // Get all elements in the cloned DOM
  const elements = clonedDoc.querySelectorAll('*');

  // For each element, find the corresponding original element and inline its computed styles
  elements.forEach((clonedEl, index) => {
    // Find the corresponding original element by position in document order
    // Assumes the cloned and original DOM have the same structure/order
    const originalEl = document.documentElement.querySelectorAll('*')[index];
    if (!originalEl) return;

    // Get computed styles of original element
    const computedStyles = window.getComputedStyle(originalEl);

    // Build inline style string
    let inlineStyle = "";
    for (let i = 0; i < computedStyles.length; i++) {
      const propName = computedStyles[i];
      const propValue = computedStyles.getPropertyValue(propName);
      inlineStyle += `${propName}: ${propValue}; `;
    }

    // Set inline styles on the cloned element
    clonedEl.setAttribute('style', inlineStyle.trim());
  });

  return clonedDoc.outerHTML;
}

// Usage example:
const htmlWithInlineStyles = cloneAndInlineAllStyles();
console.log(htmlWithInlineStyles);
