export const lessonExplanations = {
  html: [
    "A browser reads a document from top to bottom. Start with a doctype, set the document language, place page information in head, and put visible content in body. Semantic landmarks describe the purpose of each region.",
    "Headings describe the outline of a page, while links connect people to another page or section. Use descriptive link text and a logical heading order so the page remains understandable out of context.",
    "Images need a text alternative when they convey information. Decorative images can use an empty alt value. Set dimensions to reserve space, and give embedded frames a useful title.",
    "A label gives a form control its accessible name. Choose the input type that matches the data, use native validation where appropriate, and explain errors in a way that helps someone correct them.",
  ],
  css: [
    "A selector targets elements and declarations set their styles. The cascade resolves competing rules using origin, importance, specificity, and source order. Inheritance passes some values, such as text color, to descendants.",
    "Readable typography and consistent spacing create visual hierarchy. Use a small, reusable scale for font sizes and spacing, and check line length and contrast on real screens.",
    "Flexbox is useful for arranging items along one axis; Grid handles rows and columns. Both let content size naturally and avoid brittle positioning.",
    "Responsive layouts adapt to the available space. Use flexible widths and intrinsic sizing first, then add a breakpoint when the content needs a different arrangement.",
    "Transitions can make a change easier to follow, but motion should not be required to use the page. Respect the prefers-reduced-motion setting and keep animation short and purposeful.",
  ],
  javascript: [
    "Values have types such as strings, numbers, booleans, and objects. Prefer const for bindings that do not change and let for bindings that need reassignment. Strict equality avoids implicit type conversion.",
    "Functions package reusable behavior. Conditions choose a path, and loops repeat work. Give functions clear inputs and outputs so they are easier to test.",
    "The DOM represents the page as objects. Select an element, listen for a user event, and update text or attributes; avoid inserting untrusted strings as HTML.",
    "Network requests take time and may fail. async and await make asynchronous code easier to follow, while checking the response and handling errors keeps the interface honest.",
    "Use the first useful console error and its file and line reference to locate a problem. Reproduce the issue, inspect relevant values, and change one thing at a time.",
  ],
  react: [
    "A component is a reusable function that returns UI. JSX looks like HTML but is JavaScript syntax: use className for CSS classes and wrap expressions in braces.",
    "Props pass information from a parent into a component. When rendering an array, give each sibling a stable key based on its identity.",
    "State stores values that change as people use a page. Update it with the setter and create new arrays or objects instead of mutating the existing value.",
    "Effects synchronize a component with an external system, such as a network request. Include the values an effect uses and handle loading, errors, and cleanup where needed.",
  ],
};
