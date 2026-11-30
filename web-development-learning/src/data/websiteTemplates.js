export const websiteTemplates = [
  {
    id: "portfolio",
    name: "Personal portfolio",
    category: "Personal site",
    level: "Beginner",
    summary: "A welcoming one-page portfolio for introducing yourself and sharing projects.",
    previewTitle: "Hi, I'm Avery.",
    previewText: "Designer, developer, and curious creator.",
    challenges: [
      "Replace the sample name and introduction with your own.",
      "Change the accent color and adjust the spacing in CSS.",
      "Update a project card and test the layout on a narrow screen.",
    ],
    html: `<header class="site-nav">
  <a class="brand" href="#">Avery Lane</a>
  <a href="#projects">Projects</a>
</header>
<main>
  <section class="hero">
    <p class="eyebrow">DESIGNER · DEVELOPER · CREATOR</p>
    <h1>Hi, I'm Avery.</h1>
    <p class="intro">I make useful, thoughtful things for the web.</p>
    <a class="button" href="#projects">Explore my work</a>
    <button class="hello-button" id="hello-button" type="button">Say hello</button>
    <p id="message" aria-live="polite"></p>
  </section>
  <section id="projects" class="projects">
    <h2>Selected projects</h2>
    <div class="project-grid">
      <article><span>01</span><h3>Garden Notes</h3><p>A little guide to growing herbs at home.</p></article>
      <article><span>02</span><h3>Weekend Maps</h3><p>Find a new place to explore nearby.</p></article>
    </div>
  </section>
</main>
<footer>Made with curiosity and code.</footer>`,
    css: `:root {
  font-family: Arial, sans-serif;
  color: #172554;
  background: #f8fafc;
  --accent: #6d5ce8;
}
* { box-sizing: border-box; }
body { margin: 0; }
.site-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px max(24px, calc((100% - 900px) / 2));
  background: white;
}
.site-nav a { color: inherit; text-decoration: none; }
.brand { font-weight: 700; }
.hero { max-width: 900px; margin: auto; padding: 90px 24px; }
.eyebrow { color: var(--accent); font-size: 12px; font-weight: 700; letter-spacing: 1.5px; }
h1 { margin: 12px 0; font-size: clamp(42px, 8vw, 72px); }
.intro { color: #52627a; font-size: 20px; }
.button, .hello-button {
  display: inline-block;
  margin: 14px 8px 0 0;
  padding: 12px 16px;
  border: 0;
  border-radius: 8px;
  background: var(--accent);
  color: white;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}
.hello-button { background: #e9e7ff; color: #352b87; }
.projects { padding: 55px 24px; background: white; }
.projects h2, .project-grid { max-width: 900px; margin: 0 auto 22px; }
.project-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.project-grid article { padding: 22px; border: 1px solid #e2e8f0; border-radius: 12px; }
.project-grid article span { color: var(--accent); font-size: 12px; }
.project-grid p, footer { color: #64748b; }
footer { padding: 25px; text-align: center; }
@media (max-width: 600px) { .hero { padding: 60px 24px; } }`,
    js: `document.getElementById("hello-button").addEventListener("click", () => {
  document.getElementById("message").textContent =
    "Thanks for visiting my portfolio!";
});`,
  },
  {
    id: "cafe",
    name: "Neighborhood café",
    category: "Small business",
    level: "Beginner",
    summary: "A friendly café landing page with a menu, opening hours, and a clear call to action.",
    previewTitle: "Good mornings start here.",
    previewText: "Fresh coffee, warm bread, and a seat by the window.",
    challenges: [
      "Rename the café and edit the menu items in HTML.",
      "Use CSS grid to change how menu cards are arranged.",
      "Make the menu button show a message with JavaScript.",
    ],
    html: `<header class="topbar">
  <a class="brand" href="#">Little Morning</a>
  <a href="#menu">Our menu</a>
</header>
<main>
  <section class="welcome">
    <p class="eyebrow">YOUR NEIGHBORHOOD COFFEE STOP</p>
    <h1>Good mornings start here.</h1>
    <p>Fresh coffee, warm bread, and a seat by the window.</p>
    <a class="button" href="#menu">See the menu</a>
  </section>
  <section id="menu" class="menu">
    <h2>Made fresh today</h2>
    <div class="menu-grid">
      <article><span>☕</span><h3>House latte</h3><p>Espresso with silky steamed milk.</p><strong>$4.50</strong></article>
      <article><span>🥐</span><h3>Butter croissant</h3><p>Flaky, golden, and baked this morning.</p><strong>$3.25</strong></article>
      <article><span>🍵</span><h3>Garden tea</h3><p>A calming blend of mint and green tea.</p><strong>$3.75</strong></article>
    </div>
    <button id="menu-button" type="button">Ask about today's special</button>
    <p id="special-message" aria-live="polite"></p>
  </section>
</main>
<footer>Open daily · 7:00 am – 4:00 pm</footer>`,
    css: `:root { font-family: Georgia, serif; color: #30251d; background: #fffaf3; --coffee: #a44f2a; }
* { box-sizing: border-box; }
body { margin: 0; }
.topbar { display: flex; justify-content: space-between; padding: 20px 7%; background: #fff; }
.topbar a { color: inherit; text-decoration: none; }
.brand { font-weight: 700; }
.welcome { padding: 75px 7%; background: #f4e4d1; }
.welcome, .menu { text-align: center; }
.eyebrow { color: var(--coffee); font: 700 11px Arial, sans-serif; letter-spacing: 1.4px; }
h1 { max-width: 650px; margin: 14px auto; font-size: clamp(38px, 7vw, 66px); }
.welcome>p:not(.eyebrow) { color: #725d4d; font: 17px Arial, sans-serif; }
.button, button { display: inline-block; margin-top: 15px; padding: 12px 17px; border: 0; border-radius: 7px; background: var(--coffee); color: #fff; font: 14px Arial, sans-serif; text-decoration: none; cursor: pointer; }
.menu { padding: 55px 7%; }
.menu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; max-width: 950px; margin: 25px auto; text-align: left; }
.menu-grid article { padding: 20px; border: 1px solid #eadbca; border-radius: 12px; background: #fff; }
.menu-grid article>span { font-size: 24px; }
.menu-grid h3 { margin-bottom: 5px; }
.menu-grid p { min-height: 40px; color: #725d4d; font: 13px/1.5 Arial, sans-serif; }
.menu-grid strong { color: var(--coffee); font: 700 13px Arial, sans-serif; }
footer { padding: 24px; background: #30251d; color: #fff5e8; text-align: center; font: 13px Arial, sans-serif; }
@media (max-width: 600px) { .welcome { padding: 55px 7%; } }`,
    js: `document.getElementById("menu-button").addEventListener("click", () => {
  document.getElementById("special-message").textContent =
    "Today's special: cinnamon cardamom rolls!";
});`,
  },
  {
    id: "product",
    name: "Product launch",
    category: "Product landing page",
    level: "Intermediate",
    summary: "A focused landing page for introducing an app or product and highlighting its benefits.",
    previewTitle: "Make room for good ideas.",
    previewText: "A simple space to collect your thoughts and keep moving.",
    challenges: [
      "Rewrite the headline and product description for your own idea.",
      "Change the theme color using the CSS custom property.",
      "Use JavaScript to reveal the feature details when clicked.",
    ],
    html: `<header class="nav">
  <a class="brand" href="#">Daylight</a>
  <a href="#features">Features</a>
</header>
<main>
  <section class="hero">
    <span class="badge">INTRODUCING DAYLIGHT</span>
    <h1>Make room for good ideas.</h1>
    <p>A simple space to collect your thoughts and keep moving.</p>
    <button id="feature-button" type="button">Discover the features</button>
    <p id="feature-message" aria-live="polite"></p>
  </section>
  <section id="features" class="features">
    <article><span>01</span><h2>Capture quickly</h2><p>Save a thought before it slips away.</p></article>
    <article><span>02</span><h2>Find your focus</h2><p>Keep today's priorities in one calm place.</p></article>
    <article><span>03</span><h2>See your progress</h2><p>Small steps add up to meaningful work.</p></article>
  </section>
</main>
<footer>Thoughtfully made for your next big idea.</footer>`,
    css: `:root { font-family: Arial, sans-serif; color: #172554; background: #f5f7ff; --accent: #4f46e5; }
* { box-sizing: border-box; }
body { margin: 0; }
.nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 7%; }
.nav a { color: inherit; text-decoration: none; }
.brand { font-size: 18px; font-weight: 800; }
.hero { max-width: 850px; margin: 35px auto; padding: 55px 24px; text-align: center; }
.badge { display: inline-block; padding: 7px 10px; border-radius: 20px; background: #e6e5ff; color: var(--accent); font-size: 10px; font-weight: 800; letter-spacing: 1px; }
h1 { margin: 17px auto 10px; font-size: clamp(38px, 7vw, 68px); }
.hero>p { color: #5b6684; line-height: 1.7; }
button { margin-top: 14px; padding: 13px 18px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font-weight: 700; cursor: pointer; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; max-width: 1000px; margin: 15px auto 60px; padding: 0 24px; }
.features article { padding: 22px; border: 1px solid #e0e5f3; border-radius: 12px; background: #fff; }
.features article>span { color: var(--accent); font-size: 11px; font-weight: 800; }
.features h2 { font-size: 17px; }
.features p { color: #5b6684; font-size: 13px; line-height: 1.6; }
footer { padding: 24px; color: #5b6684; text-align: center; font-size: 12px; }
@media (max-width: 600px) { .hero { margin: 10px auto; padding: 45px 24px; } }`,
    js: `document.getElementById("feature-button").addEventListener("click", () => {
  document.getElementById("feature-message").textContent =
    "Daylight helps you capture, focus, and make progress.";
});`,
  },
];
