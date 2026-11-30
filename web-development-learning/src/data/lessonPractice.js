export const lessonTasks = {
  html: [
    "Create a page with a header, navigation, main section, and footer. Use the elements that describe each region.",
    "Add a page title, two sections with ordered headings, and a link that takes the reader to one section.",
    "Add an image with useful alternative text and set its width and height.",
    "Build a labeled email form with a required email field and a submit button.",
  ],
  css: [
    "Create a class for a card and compare its styling with a second selector that targets the same element.",
    "Give a heading a readable font size and line height, then add spacing around it without using repeated spaces.",
    "Build a two-column card layout with CSS Grid and a consistent gap.",
    "Make the card layout switch to one column when the viewport is narrow.",
    "Add a short hover transition and disable non-essential motion when reduced motion is preferred.",
  ],
  javascript: [
    "Declare a page title with const and a counter with let. Change the counter and display both values.",
    "Write a function that accepts a number and returns whether it is positive, zero, or negative.",
    "Add a button click handler that updates a message in the page.",
    "Use async/await to request JSON, check the response status, and show a useful error if the request fails.",
    "Create a deliberate console error, use the browser console to find it, and write down the file and line that caused it.",
  ],
  react: [
    "Create a small Greeting component that accepts a name prop and renders a heading.",
    "Render an array of three topics as list items, each with a stable key.",
    "Add a button that updates a piece of state and displays the new value.",
    "Add a loading state and an error message to a data-fetching example.",
  ],
  tools: [
    "Inspect a heading in DevTools and find the CSS rule that sets its color.",
    "Create a JavaScript error and use the console link to locate the source line.",
    "Open the Network panel, reload a page, and note the status of its document and image requests.",
    "Run npm.cmd install and npm.cmd run dev from the folder that contains package.json.",
  ],
  accessibility: [
    "Replace generic page wrappers with semantic landmarks and check the heading order.",
    "Navigate a form using only Tab and Shift+Tab. Make sure every control has a visible focus indicator.",
    "Check text and background contrast, then add a non-color cue for one status.",
    "Turn on a screen reader or accessibility tree and verify that a button has a useful accessible name.",
  ],
  performance: [
    "Record a page load before making changes and write down one measurable performance result.",
    "Identify a script or stylesheet that blocks rendering and decide whether it can be deferred or reduced.",
    "Resize a large image for its display size and compare the file sizes.",
    "Test a page interaction on a throttled connection or slower device and identify one improvement.",
  ],
  privacy: [
    "Review a form and remove any field that is not needed to provide its stated purpose.",
    "Display a user-entered string as text; do not treat it as HTML.",
    "Search the browser bundle for a placeholder secret and explain why real private keys belong on a server.",
  ],
  images: [
    "Add alternative text that explains what an informative image contributes to the page.",
    "Choose an image format and dimensions that fit its display area without sending an oversized file.",
    "Use a responsive image source for small and large screens and check that the correct one loads.",
  ],
  design: [
    "Sketch a narrow-screen layout before arranging the same content for a wide screen.",
    "Replace fixed widths with a flexible grid that keeps cards readable as the viewport changes.",
    "Resize the viewport and add a breakpoint only when the content layout needs one.",
    "Test keyboard, touch-sized controls, and a reduced-motion preference.",
  ],
  forms: [
    "Add a visible label and an input type that matches the information being collected.",
    "Submit an invalid value and show a clear message explaining how to fix it.",
    "Describe how a form submission would be validated on the server as well as in the browser.",
    "Test the form at a narrow viewport and make its controls comfortable to use.",
  ],
  pwa: [
    "Add a web app manifest with a name, start URL, and suitable display mode.",
    "Observe a service worker install and activate in DevTools, then explain each lifecycle step.",
    "Choose a caching strategy for a static logo and for frequently changing account data.",
    "Disable the network and make the app explain which content is available offline.",
  ],
  testing: [
    "Write a small test for a function's normal result and one boundary value.",
    "Test a user journey through the interface rather than checking internal implementation details.",
    "Check a page at mobile width and with keyboard navigation, then record one issue.",
    "Run the project's available checks after a change and investigate any failure.",
  ],
  ai: [
    "Choose one user problem that an AI feature could help with and one that a predictable rule handles better.",
    "Write a short notice explaining what information an AI feature sends and why.",
    "Design a helpful fallback for an unavailable AI service and identify how you would verify its answer.",
  ],
};

export const courseChecks = {
  html: {
    question: "Which element best represents the primary content of a page?",
    options: ["<div>", "<main>", "<span>", "<br>"],
    answer: "<main>",
    explanation: "The main element identifies the page's primary content for browsers and assistive technology.",
  },
  css: {
    question: "Which layout method is designed for arranging items in rows and columns?",
    options: ["CSS Grid", "text-transform", "outline", "font-style"],
    answer: "CSS Grid",
    explanation: "CSS Grid creates two-dimensional layouts with rows and columns.",
  },
  javascript: {
    question: "Which operator checks equality without converting the compared types?",
    options: ["=", "==", "===", "=>"],
    answer: "===",
    explanation: "Strict equality (===) compares values without type coercion.",
  },
  react: {
    question: "What should a React component use to remember a value that changes after interaction?",
    options: ["State", "A CSS selector", "An HTML comment", "A list key"],
    answer: "State",
    explanation: "React state stores changing data and causes the component to render again when it changes.",
  },
  tools: {
    question: "Where should you run npm commands for this project?",
    options: ["Any folder", "The folder containing package.json", "The browser console", "Inside a CSS file"],
    answer: "The folder containing package.json",
    explanation: "npm reads the project manifest from the current folder.",
  },
  accessibility: {
    question: "What makes a form field's label accessible to assistive technology?",
    options: ["Matching label for and input id", "A placeholder only", "A nearby icon", "A larger border"],
    answer: "Matching label for and input id",
    explanation: "An associated label gives the input a programmatic name and a larger clickable target.",
  },
  performance: {
    question: "What is the best first step before trying to speed up a page?",
    options: ["Measure its current performance", "Rewrite every component", "Remove all images", "Add more animations"],
    answer: "Measure its current performance",
    explanation: "Measurement helps identify the real bottleneck and confirm whether a change helped.",
  },
  privacy: {
    question: "Where should a private API key be kept for a web application?",
    options: ["In a server-side environment variable", "In a public React bundle", "In a page comment", "In a visible input"],
    answer: "In a server-side environment variable",
    explanation: "Browser code is visible to visitors; private credentials must remain on a trusted server.",
  },
  images: {
    question: "What should useful alt text describe?",
    options: ["The image's purpose in context", "Every pixel in the image", "The image file size", "The CSS class name"],
    answer: "The image's purpose in context",
    explanation: "Alternative text should communicate the relevant information or purpose of an informative image.",
  },
  design: {
    question: "When is a good time to add a responsive breakpoint?",
    options: ["When the content layout needs to change", "At every device model width", "Only at 1024px", "Never"],
    answer: "When the content layout needs to change",
    explanation: "Content-driven breakpoints keep layouts usable without relying on specific device sizes.",
  },
  forms: {
    question: "Where should important submitted data be validated?",
    options: ["On the server, even if the browser also validates it", "Only in a placeholder", "Only by changing the button color", "Nowhere"],
    answer: "On the server, even if the browser also validates it",
    explanation: "Browser validation improves usability, but server validation is necessary because client checks can be bypassed.",
  },
  pwa: {
    question: "What lets a web app control caching and respond to requests while offline?",
    options: ["A service worker", "A heading element", "A CSS variable", "A form label"],
    answer: "A service worker",
    explanation: "A service worker can intercept requests and implement intentional caching and offline behavior.",
  },
  testing: {
    question: "What should a useful test primarily check?",
    options: ["Behavior users rely on", "Private variable names", "The number of source files", "A screenshot of the editor"],
    answer: "Behavior users rely on",
    explanation: "Behavior-focused tests are more resilient and verify outcomes that matter to users.",
  },
  ai: {
    question: "What should you do before sending a user's code to an AI service?",
    options: ["Explain the data use and avoid sending secrets", "Send every browser cookie", "Hide the feature from the user", "Assume every answer is correct"],
    answer: "Explain the data use and avoid sending secrets",
    explanation: "Be transparent about AI processing, protect sensitive information, and verify generated suggestions.",
  },
};

export const extraQuizQuestions = [
  {
    question: "Which HTML element gives a page its main heading?",
    options: ["<p>", "<h1>", "<footer>", "<img>"],
    answer: "<h1>",
    explanation: "An h1 is the top-level heading for the page's main subject.",
  },
  {
    question: "Which CSS property adds space inside an element's border?",
    options: ["margin", "padding", "gap", "outline"],
    answer: "padding",
    explanation: "Padding is the space between an element's content and its border.",
  },
  {
    question: "Which declaration is the best default when a variable will not be reassigned?",
    options: ["const", "var", "fixed", "static"],
    answer: "const",
    explanation: "Use const by default; choose let when the binding needs reassignment.",
  },
  {
    question: "What should each rendered React list item have?",
    options: ["A stable key", "A random color", "A new component file", "An alert"],
    answer: "A stable key",
    explanation: "Stable keys help React match items when a list changes.",
  },
  {
    question: "Which tool panel helps diagnose a failed network request?",
    options: ["Network", "Elements only", "Sources only", "Animations"],
    answer: "Network",
    explanation: "The Network panel shows request URLs, status codes, and response details.",
  },
  {
    question: "What should a visible keyboard focus style do?",
    options: ["Make the focused control easy to identify", "Hide the pointer", "Disable Tab", "Change every page heading"],
    answer: "Make the focused control easy to identify",
    explanation: "Visible focus helps keyboard users understand where interaction will happen.",
  },
  {
    question: "Why should images include width and height attributes?",
    options: ["To reserve layout space while they load", "To change their file format", "To hide alt text", "To stop all resizing"],
    answer: "To reserve layout space while they load",
    explanation: "Dimensions help browsers avoid unexpected layout shifts.",
  },
];
