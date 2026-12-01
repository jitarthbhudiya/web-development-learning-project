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
  {
    id: "travel",
    name: "Travel journal",
    category: "Travel",
    level: "Beginner",
    summary: "A colorful travel journal with destination notes, trip highlights, and a simple itinerary.",
    previewTitle: "Take the scenic route.",
    previewText: "Field notes and favorite places from the road.",
    challenges: [
      "Add a destination and a short note about it.",
      "Change the destination colors and card layout.",
      "Use the button to reveal a packing reminder.",
    ],
    html: `<header class="travel-nav"><strong>ROAM / NOTES</strong><a href="#journal">The journal ↓</a></header>
<main>
  <section class="travel-hero"><span>FIELD NOTES · ISSUE 08</span><h1>Take the scenic route.</h1><p>Small stories and favorite places from the road.</p><a href="#journal">Read the journal</a></section>
  <section id="journal" class="journal"><p class="label">RECENTLY, IN PORTUGAL</p><div class="journal-grid"><article><span>01 — LISBON</span><h2>Blue tiles, slow mornings</h2><p>We wandered uphill until the city opened into a view of the river.</p></article><article><span>02 — SINTRA</span><h2>A day in the clouds</h2><p>Garden paths, old palaces, and one very good pastry stop.</p></article></div><button id="packing-button">Open my packing note</button><p id="packing-note" aria-live="polite"></p></section>
</main><footer>Keep a little room for the unexpected.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f6f1e8;color:#243b36;font-family:Georgia,serif}.travel-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#fff}.travel-nav a{color:inherit}.travel-hero{padding:90px 10%;background:#dce9df}.travel-hero span,.label,.journal-grid article>span{font:700 10px Arial;letter-spacing:1.5px;color:#527b68}.travel-hero h1{max-width:650px;font-size:clamp(44px,8vw,82px);margin:18px 0}.travel-hero p{color:#526b60;font-size:18px}.travel-hero a,button{display:inline-block;margin-top:18px;padding:12px 17px;border:0;border-radius:4px;background:#315c48;color:white;text-decoration:none;cursor:pointer}.journal{padding:50px 10%}.journal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:15px}.journal-grid article{padding:24px;background:white;border-radius:8px}.journal-grid h2{font-size:23px}.journal-grid p,footer{color:#66776d;line-height:1.6}footer{text-align:center;padding:24px}@media(max-width:600px){.travel-hero{padding:60px 8%}.journal{padding:40px 8%}}`,
    js: `document.getElementById("packing-button").addEventListener("click", () => {
  document.getElementById("packing-note").textContent =
    "Packing note: bring a light layer, a notebook, and comfortable shoes.";
});`,
  },
  {
    id: "photography",
    name: "Photography portfolio",
    category: "Creative portfolio",
    level: "Beginner",
    summary: "A gallery-first portfolio for photographers to introduce their style and organize featured work.",
    previewTitle: "Stories in stillness.",
    previewText: "A collection of quiet moments and natural light.",
    challenges: [
      "Rename the photographer and update the gallery captions.",
      "Change the gallery columns and background tone.",
      "Make the contact button show your preferred contact details.",
    ],
    html: `<header class="photo-nav"><strong>ELI MORGAN <span>PHOTOGRAPHY</span></strong><a href="#work">Selected work</a></header>
<main><section class="photo-intro"><p>PHOTOGRAPHER · PACIFIC NORTHWEST</p><h1>Stories in stillness.</h1><span>Portraits, places, and the light between them.</span></section>
<section id="work" class="photo-grid"><article class="frame f1"><span>01 / COAST</span><b>Salt air</b></article><article class="frame f2"><span>02 / PEOPLE</span><b>Sunday light</b></article><article class="frame f3"><span>03 / WILD</span><b>Quiet fields</b></article></section>
<section class="photo-contact"><p>Have a story in mind?</p><button id="contact-button">Get in touch</button><p id="contact-note" aria-live="polite"></p></section></main>
<footer>© 2025 Eli Morgan · Made with care</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f4f2ee;color:#292b29;font-family:Arial,sans-serif}.photo-nav{display:flex;justify-content:space-between;align-items:center;padding:22px 7%;background:#fff}.photo-nav strong{letter-spacing:1px;font-size:13px}.photo-nav strong span{display:block;margin-top:4px;color:#888;font-size:8px}.photo-nav a{color:inherit;font-size:12px}.photo-intro{padding:62px 7% 38px}.photo-intro p{font-size:9px;letter-spacing:2px;color:#888}.photo-intro h1{margin:10px 0;font:400 clamp(38px,7vw,68px) Georgia}.photo-intro>span{color:#777}.photo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;padding:0 7%}.frame{min-height:280px;display:flex;flex-direction:column;justify-content:space-between;padding:18px;color:white;background:linear-gradient(150deg,#8a9b91,#394c43)}.f2{background:linear-gradient(150deg,#c7a582,#594735)}.f3{background:linear-gradient(150deg,#9aa9ad,#465b5c)}.frame span{font-size:9px;letter-spacing:1px}.frame b{font:400 27px Georgia}.photo-contact{text-align:center;padding:40px}.photo-contact p{color:#777}button{border:0;padding:12px 17px;background:#292b29;color:white;cursor:pointer}footer{text-align:center;padding:20px;color:#888;font-size:10px}@media(max-width:500px){.photo-grid{grid-template-columns:1fr}.frame{min-height:220px}}`,
    js: `document.getElementById("contact-button").addEventListener("click", () => {
  document.getElementById("contact-note").textContent =
    "Thanks for stopping by! Add your email address here.";
});`,
  },
  {
    id: "event",
    name: "Event landing page",
    category: "Events",
    level: "Beginner",
    summary: "A bold event page with a schedule, speaker highlights, and an interactive registration prompt.",
    previewTitle: "Make good things happen.",
    previewText: "One day of ideas, people, and possibilities.",
    challenges: [
      "Change the event title, date, and speaker names.",
      "Restyle the schedule cards with your event colors.",
      "Make the registration button display a confirmation.",
    ],
    html: `<header class="event-nav"><strong>GATHER<span> / 2025</span></strong><a href="#schedule">The schedule</a></header>
<main><section class="event-hero"><span>OCTOBER 18 · PORTLAND, OR</span><h1>Make good<br>things happen.</h1><p>A one-day gathering for curious people building a more thoughtful future.</p><button id="register">Save your seat</button><p id="register-note" aria-live="polite"></p></section>
<section id="schedule" class="schedule"><p class="kicker">THE DAY, AT A GLANCE</p><article><time>09:30</time><div><h2>Doors open</h2><p>Coffee, conversation, and a slow start.</p></div></article><article><time>11:00</time><div><h2>Small ideas, big change</h2><p>A conversation with Maya Chen and friends.</p></div></article><article><time>14:00</time><div><h2>Make something together</h2><p>Hands-on workshops for every experience level.</p></div></article></section></main>
<footer>Bring your questions. Leave with new ones.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f4efe5;color:#211d19;font-family:Arial,sans-serif}.event-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#fff}.event-nav strong{font-size:13px;letter-spacing:2px}.event-nav strong span{color:#e25d3f}.event-nav a{color:#333;font-size:12px}.event-hero{padding:70px 10%;background:#ed6847;color:#fff}.event-hero>span,.kicker{font-size:10px;font-weight:700;letter-spacing:1.5px}.event-hero h1{margin:17px 0;font:800 clamp(48px,9vw,88px)/.95 Arial}.event-hero>p{max-width:480px;line-height:1.7;color:#ffe5db}.event-hero button{margin-top:10px;padding:13px 18px;border:0;background:#211d19;color:#fff;cursor:pointer}.schedule{max-width:800px;margin:auto;padding:45px 24px}.schedule article{display:flex;gap:22px;padding:18px 0;border-bottom:1px solid #ded6ca}.schedule time{color:#e25d3f;font-weight:700}.schedule h2{margin:0;font-size:18px}.schedule article p{margin:5px 0;color:#71695f;font-size:13px}footer{padding:24px;text-align:center;background:#211d19;color:#eee}@media(max-width:600px){.event-hero{padding:55px 8%}}`,
    js: `document.getElementById("register").addEventListener("click", () => {
  document.getElementById("register-note").textContent =
    "You're on the list! Add your registration flow here.";
});`,
  },
  {
    id: "course",
    name: "Online course",
    category: "Education",
    level: "Beginner",
    summary: "A welcoming course page with a lesson outline, learning outcomes, and a start button.",
    previewTitle: "Learn at your own pace.",
    previewText: "A practical, friendly path from curious to confident.",
    challenges: [
      "Write a new course introduction and list your lessons.",
      "Change the lesson list into a two-column layout.",
      "Use JavaScript to mark a lesson as started.",
    ],
    html: `<header class="course-nav"><strong>FIELDNOTES<span> ACADEMY</span></strong><a href="#lessons">Course outline</a></header>
<main><section class="course-hero"><span>SELF-PACED · 6 SHORT LESSONS</span><h1>Learn at your own pace.</h1><p>A practical, friendly path from curious to confident. No experience required.</p><button id="start-course">Start learning</button><p id="course-message" aria-live="polite"></p></section>
<section class="course-body"><div><p class="kicker">WHAT YOU'LL LEARN</p><h2>Build your first webpage</h2><p>Understand the building blocks of the web and put them together in a project of your own.</p></div><ol id="lessons"><li><span>01</span> How the web works</li><li><span>02</span> Your first HTML page</li><li><span>03</span> Style with CSS</li><li><span>04</span> Add a little JavaScript</li></ol></section></main>
<footer>Learn something small. Make something real.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f7f8f2;color:#25332a;font-family:Arial,sans-serif}.course-nav{display:flex;justify-content:space-between;align-items:center;padding:20px 8%;background:#fff}.course-nav strong{font-size:14px;color:#39734e}.course-nav strong span{display:block;margin-top:3px;color:#829187;font-size:8px;letter-spacing:2px}.course-nav a{color:#526557;font-size:12px}.course-hero{padding:60px 10%;background:#e5f0e2}.course-hero>span,.kicker{font-size:10px;letter-spacing:1.4px;color:#39734e;font-weight:700}.course-hero h1{max-width:600px;margin:14px 0;font-size:clamp(40px,7vw,66px)}.course-hero>p{max-width:530px;color:#617265;line-height:1.7}.course-hero button{padding:12px 17px;border:0;border-radius:6px;background:#39734e;color:#fff;cursor:pointer}.course-body{display:grid;grid-template-columns:1fr 1fr;gap:35px;max-width:950px;margin:auto;padding:42px 24px}.course-body h2{font-size:25px}.course-body p{color:#617265;line-height:1.7}.course-body ol{margin:0;padding:0;list-style:none}.course-body li{padding:13px 0;border-bottom:1px solid #dfe7dd;color:#45574a;font-size:13px}.course-body li span{margin-right:12px;color:#39734e;font-weight:700}footer{text-align:center;padding:22px;color:#829187;font-size:11px}@media(max-width:600px){.course-body{grid-template-columns:1fr;gap:10px}}`,
    js: `document.getElementById("start-course").addEventListener("click", () => {
  document.getElementById("course-message").textContent =
    "Lesson one is ready. Customize this page with your course content.";
});`,
  },
  {
    id: "nonprofit",
    name: "Community fundraiser",
    category: "Nonprofit",
    level: "Beginner",
    summary: "A people-first campaign page with a clear mission, progress indicator, and donation action.",
    previewTitle: "A little help goes a long way.",
    previewText: "Help neighbors find a warm meal and a place to gather.",
    challenges: [
      "Replace the mission statement with a local cause.",
      "Adjust the campaign progress and color palette.",
      "Make the support button display a thank-you message.",
    ],
    html: `<header class="cause-nav"><strong>COMMON<span> GROUND</span></strong><a href="#impact">Our impact</a></header>
<main><section class="cause-hero"><span>NEIGHBORS HELPING NEIGHBORS</span><h1>A little help goes a long way.</h1><p>Help us keep the community table open this winter. Every contribution makes room for one more neighbor.</p><button id="give-button">Support the table</button><p id="give-message" aria-live="polite"></p></section>
<section id="impact" class="impact"><div><strong>68%</strong><span>of our winter goal</span></div><div class="progress"><span></span></div><p><b>$3,400</b> raised of $5,000</p><h2>What your support makes possible</h2><div class="impact-cards"><article><b>10</b><span>meals for a neighbor</span></article><article><b>1</b><span>warm place to gather</span></article><article><b>∞</b><span>moments of connection</span></article></div></section></main>
<footer>Care grows when we share it.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#fcf8f1;color:#2d352e;font-family:Arial,sans-serif}.cause-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#fff}.cause-nav strong{color:#315f49;letter-spacing:2px}.cause-nav strong span{font-weight:400}.cause-nav a{color:#58685d;font-size:12px}.cause-hero{padding:65px 10%;background:#e6eee2}.cause-hero>span{color:#48785a;font-size:10px;font-weight:700;letter-spacing:1.4px}.cause-hero h1{max-width:640px;margin:14px 0;font:700 clamp(38px,7vw,66px) Georgia}.cause-hero>p{max-width:570px;color:#5a6c5e;line-height:1.8}.cause-hero button{padding:12px 17px;border:0;border-radius:5px;background:#315f49;color:#fff;cursor:pointer}.impact{max-width:850px;margin:auto;padding:42px 24px;text-align:center}.impact>div:first-child{display:flex;align-items:baseline;justify-content:center;gap:10px}.impact>div:first-child strong{font-size:34px;color:#315f49}.impact>div:first-child span,.impact>p{color:#748075;font-size:12px}.progress{height:9px;margin:12px 0;border-radius:10px;background:#e6e9e1}.progress span{display:block;width:68%;height:100%;border-radius:10px;background:#74a47a}.impact h2{margin-top:35px;font:700 23px Georgia}.impact-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.impact-cards article{display:grid;gap:8px;padding:18px;background:#fff;border:1px solid #e8e8df}.impact-cards b{font-size:22px;color:#48785a}.impact-cards span{color:#68756a;font-size:11px}footer{text-align:center;padding:22px;background:#315f49;color:#fff}@media(max-width:520px){.impact-cards{grid-template-columns:1fr}}`,
    js: `document.getElementById("give-button").addEventListener("click", () => {
  document.getElementById("give-message").textContent =
    "Thank you for showing up for your community.";
});`,
  },
  {
    id: "fitness",
    name: "Fitness studio",
    category: "Health & fitness",
    level: "Beginner",
    summary: "An energetic studio homepage with class times, membership details, and a trial-class prompt.",
    previewTitle: "Find your strong.",
    previewText: "Movement for real life, at every level.",
    challenges: [
      "Edit the class schedule and instructor names.",
      "Change the studio colors and card spacing.",
      "Use the trial button to show a welcome message.",
    ],
    html: `<header class="fit-nav"><strong>FORM / CLUB</strong><a href="#classes">Classes</a></header>
<main><section class="fit-hero"><p>MOVE WELL. FEEL GOOD.</p><h1>Find your strong.</h1><span>Movement for real life, at every level.</span><button id="trial-button">Try a class</button><p id="trial-note" aria-live="polite"></p></section>
<section id="classes" class="class-section"><h2>Find your rhythm</h2><div class="class-grid"><article><span>MON · 7:00 AM</span><h3>Wake & Flow</h3><p>Ease into the day with a guided stretch.</p><b>45 min · All levels</b></article><article><span>WED · 6:00 PM</span><h3>Strength Basics</h3><p>Build confidence with simple movements.</p><b>50 min · Beginner friendly</b></article><article><span>SAT · 9:30 AM</span><h3>Weekend Reset</h3><p>Move, breathe, and make space for the week.</p><b>60 min · All levels</b></article></div></section></main>
<footer>Come as you are. Leave feeling a little more you.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#eff0e9;color:#1f2420;font-family:Arial,sans-serif}.fit-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#1f2420;color:#fff}.fit-nav strong{letter-spacing:2px}.fit-nav a{color:#d8e0d4;font-size:12px}.fit-hero{padding:70px 10%;background:#c9f06b}.fit-hero>p:first-child,.class-grid article>span{font-size:10px;font-weight:800;letter-spacing:1.3px}.fit-hero h1{margin:14px 0;font:900 clamp(48px,9vw,90px)/.95 Arial}.fit-hero>span{color:#46523d}.fit-hero button{display:block;margin-top:22px;padding:13px 18px;border:0;background:#1f2420;color:#fff;font-weight:700;cursor:pointer}.class-section{padding:42px 8%}.class-section h2{font-size:25px}.class-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:13px}.class-grid article{padding:20px;background:#fff;border-radius:6px}.class-grid article>span{color:#697860}.class-grid h3{margin:12px 0 7px}.class-grid p{min-height:38px;color:#667061;font-size:12px;line-height:1.6}.class-grid b{font-size:10px;color:#48523e}footer{padding:23px;text-align:center;background:#1f2420;color:#d8e0d4;font-size:11px}`,
    js: `document.getElementById("trial-button").addEventListener("click", () => {
  document.getElementById("trial-note").textContent =
    "Your first class is waiting. Add your booking link here.";
});`,
  },
  {
    id: "bakery",
    name: "Artisan bakery",
    category: "Food & drink",
    level: "Beginner",
    summary: "A warm bakery storefront with a daily bake list, product highlights, and pickup prompt.",
    previewTitle: "Slow dough. Good bread.",
    previewText: "Naturally leavened, made by hand, shared with neighbors.",
    challenges: [
      "Update the bakery story and today's bakes.",
      "Try a new color for the product cards.",
      "Make the pickup button show your opening hours.",
    ],
    html: `<header class="bread-nav"><strong>CRUMB & CO.</strong><span>BAKED SLOWLY · SHARED DAILY</span><a href="#bakes">Today's bakes</a></header>
<main><section class="bread-hero"><div><p>FLOUR · WATER · TIME</p><h1>Slow dough.<br>Good bread.</h1><span>Naturally leavened, made by hand, shared with neighbors.</span></div><div class="bread-mark">✳<small>FRESH<br>FROM THE<br>OVEN</small></div></section>
<section id="bakes" class="bakes"><h2>On the counter today</h2><div class="bake-grid"><article><span>01</span><h3>Country sourdough</h3><p>Crackly crust, soft center.</p><strong>$8</strong></article><article><span>02</span><h3>Olive & rosemary loaf</h3><p>Briny, fragrant, made for sharing.</p><strong>$10</strong></article><article><span>03</span><h3>Morning buns</h3><p>Cinnamon sugar, lots of layers.</p><strong>$4</strong></article></div><button id="hours-button">Plan a visit</button><p id="hours-note" aria-live="polite"></p></section></main>
<footer>Tuesday–Saturday · while the ovens are warm</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#fff8ed;color:#412d22;font-family:Georgia,serif}.bread-nav{display:flex;align-items:center;gap:20px;padding:18px 7%;background:#fff}.bread-nav strong{font-size:14px;letter-spacing:1px}.bread-nav span{margin-right:auto;color:#9a806d;font:700 8px Arial;letter-spacing:1px}.bread-nav a{color:#784b32;font:12px Arial}.bread-hero{display:flex;align-items:center;justify-content:space-between;gap:25px;padding:60px 10%;background:#e9ceb0}.bread-hero p{font:700 10px Arial;letter-spacing:1.5px;color:#855735}.bread-hero h1{margin:12px 0;font:700 clamp(42px,8vw,78px)/.98 Georgia}.bread-hero>div:first-child>span{color:#715a48;line-height:1.7}.bread-mark{display:grid;place-items:center;min-width:145px;min-height:145px;border:1px solid #9a6b45;border-radius:50%;font-size:42px;color:#9a6b45;text-align:center}.bread-mark small{font:700 8px Arial;letter-spacing:1px}.bakes{padding:42px 8%;text-align:center}.bake-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:13px;margin:23px 0}.bake-grid article{padding:20px;text-align:left;background:#fff;border:1px solid #eadbca}.bake-grid article>span{color:#b27643;font:11px Arial}.bake-grid h3{font-size:17px}.bake-grid p{color:#887463;font:12px Arial}.bake-grid strong{color:#9a5832}button{padding:11px 16px;border:0;background:#784b32;color:#fff;cursor:pointer}footer{text-align:center;padding:20px;background:#412d22;color:#f8eadd;font:11px Arial}@media(max-width:600px){.bread-hero{padding:45px 8%}.bread-mark{min-width:100px;min-height:100px;font-size:30px}}`,
    js: `document.getElementById("hours-button").addEventListener("click", () => {
  document.getElementById("hours-note").textContent =
    "We're open Tuesday through Saturday, 7 am until sold out.";
});`,
  },
  {
    id: "dashboard",
    name: "Analytics dashboard",
    category: "Dashboard",
    level: "Intermediate",
    summary: "A clean dashboard layout with sample metrics, a simple activity chart, and an update control.",
    previewTitle: "A clearer view of your week.",
    previewText: "Useful signals without the noise.",
    challenges: [
      "Replace the sample numbers with your own metrics.",
      "Change the chart bars and dashboard color palette.",
      "Use the update button to refresh the activity status.",
    ],
    html: `<header class="dash-nav"><strong>northstar<span> / overview</span></strong><button id="update-button">Update view</button></header>
<main class="dash-main"><div class="dash-heading"><div><p>MONDAY, OCTOBER 20</p><h1>Your week at a glance</h1></div><span id="update-status" aria-live="polite">Just now</span></div>
<section class="metrics"><article><span>VISITORS</span><strong>2,481</strong><small>↑ 12% this week</small></article><article><span>NEW SIGNUPS</span><strong>184</strong><small>↑ 8% this week</small></article><article><span>RETURN RATE</span><strong>42%</strong><small>↑ 3% this week</small></article></section>
<section class="activity"><h2>Weekly activity</h2><div class="chart" aria-label="Bar chart showing activity over seven days"><i style="--bar:42%"><b>M</b></i><i style="--bar:66%"><b>T</b></i><i style="--bar:54%"><b>W</b></i><i style="--bar:82%"><b>T</b></i><i style="--bar:61%"><b>F</b></i><i style="--bar:94%"><b>S</b></i><i style="--bar:71%"><b>S</b></i></div></section></main>
<footer>Sample data for learning and prototyping.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f4f6fa;color:#23324a;font-family:Arial,sans-serif}.dash-nav{display:flex;justify-content:space-between;align-items:center;padding:17px 6%;background:#fff;border-bottom:1px solid #e7ebf1}.dash-nav strong{color:#3866c7;font-size:16px}.dash-nav strong span{color:#8a96a8;font-size:12px;font-weight:400}.dash-nav button{padding:9px 12px;border:0;border-radius:5px;background:#3866c7;color:white;cursor:pointer}.dash-main{max-width:1000px;margin:auto;padding:35px 22px}.dash-heading{display:flex;align-items:center;justify-content:space-between}.dash-heading p,.metrics article>span{color:#8390a3;font-size:9px;font-weight:700;letter-spacing:1px}.dash-heading h1{margin:5px 0 22px;font-size:clamp(23px,4vw,34px)}.dash-heading>span{color:#8390a3;font-size:11px}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:13px}.metrics article,.activity{padding:19px;border:1px solid #e5e9f0;border-radius:8px;background:#fff}.metrics article>*{display:block}.metrics article strong{margin:11px 0;font-size:28px}.metrics article small{color:#378365;font-size:10px}.activity{margin-top:16px}.activity h2{font-size:15px}.chart{display:flex;align-items:end;justify-content:space-around;gap:12px;height:180px;padding:15px;border-bottom:1px solid #e7ebf1}.chart i{position:relative;width:9%;height:var(--bar);border-radius:5px 5px 0 0;background:linear-gradient(#87a9f3,#3866c7)}.chart b{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);color:#8290a4;font-size:9px;font-style:normal}footer{text-align:center;padding:20px;color:#8a96a8;font-size:10px}@media(max-width:500px){.dash-main{padding:25px 14px}.chart{height:140px}}`,
    js: `document.getElementById("update-button").addEventListener("click", () => {
  document.getElementById("update-status").textContent =
    "Updated just now · sample data";
});`,
  },
  {
    id: "store",
    name: "Online shop",
    category: "E-commerce",
    level: "Intermediate",
    summary: "A small storefront with product cards, prices, and a working sample cart counter.",
    previewTitle: "Objects for everyday rituals.",
    previewText: "Considered pieces, made to be kept.",
    challenges: [
      "Rename the shop and add your own product descriptions.",
      "Change the product card colors and grid spacing.",
      "Add a product and watch the cart count increase.",
    ],
    html: `<header class="shop-nav"><a class="shop-brand" href="#">GOODFORM</a><span>Objects for everyday rituals</span><button id="cart-button">Bag <b id="cart-count">0</b></button></header>
<main><section class="shop-hero"><p>THE EVERYDAY EDIT</p><h1>Keep the good things close.</h1><span>Useful objects, made with care.</span></section>
<section class="shop-products"><article><div class="product-art art-one">FORM<br>01</div><h2>Morning cup</h2><p>Hand-thrown stoneware · oat</p><strong>$28</strong><button class="add-button">Add to bag</button></article><article><div class="product-art art-two">SOFT<br>LIGHT</div><h2>Evening candle</h2><p>Plant wax · cedar & citrus</p><strong>$34</strong><button class="add-button">Add to bag</button></article><article><div class="product-art art-three">FIELD<br>NOTES</div><h2>Daily journal</h2><p>Recycled paper · 160 pages</p><strong>$18</strong><button class="add-button">Add to bag</button></article></section><p id="cart-message" aria-live="polite"></p></main>
<footer>Thoughtful things for ordinary days.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#fbfaf7;color:#292a26;font-family:Arial,sans-serif}.shop-nav{display:flex;align-items:center;gap:15px;padding:18px 7%;background:#fff}.shop-brand{color:#26352d;font-size:14px;font-weight:800;letter-spacing:2px;text-decoration:none}.shop-nav>span{margin-right:auto;color:#888;font-size:10px}.shop-nav button,.add-button{padding:9px 12px;border:1px solid #bfc9be;background:#fff;color:#344a3c;cursor:pointer}.shop-nav button b{margin-left:4px}.shop-hero{padding:45px 8%;background:#e7eee5}.shop-hero p{color:#67836a;font-size:9px;font-weight:700;letter-spacing:1.5px}.shop-hero h1{max-width:600px;margin:10px 0;font:400 clamp(36px,6vw,60px) Georgia}.shop-hero span{color:#738071;font-size:13px}.shop-products{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:17px;padding:35px 7%}.shop-products article h2{margin:11px 0 4px;font:400 17px Georgia}.shop-products article p{color:#84857e;font-size:10px}.shop-products article strong{display:block;margin:10px 0;color:#344a3c;font-size:12px}.product-art{display:grid;min-height:205px;place-content:center;text-align:center;background:#e9ddcc;color:#76583e;font:700 22px/1.5 Georgia;letter-spacing:3px}.art-two{background:#d9e3dd;color:#435b4c}.art-three{background:#eee5be;color:#85743f}.add-button{width:100%;margin-top:4px}#cart-message{text-align:center;color:#55725c;font-size:11px}footer{text-align:center;padding:22px;background:#26352d;color:#e4e9e1;font-size:10px}`,
    js: `let cartCount = 0;
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount += 1;
    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-message").textContent =
      "Added to your sample bag.";
  });
});
document.getElementById("cart-button").addEventListener("click", () => {
  document.getElementById("cart-message").textContent =
    cartCount ? "Your sample bag has " + cartCount + " item(s)." : "Your bag is empty.";
});`,
  },
  {
    id: "real-estate",
    name: "Real estate listing",
    category: "Real estate",
    level: "Beginner",
    summary: "A property listing page with key details, an open-house note, and an inquiry action.",
    previewTitle: "A place to put down roots.",
    previewText: "Light-filled living, tucked into a leafy neighborhood.",
    challenges: [
      "Update the property details, price, and neighborhood.",
      "Try a different layout for the feature list.",
      "Make the viewing button reveal an open-house time.",
    ],
    html: `<header class="home-nav"><strong>KEY / HOME</strong><a href="#details">Property details</a></header>
<main><section class="house-hero"><div class="house-photo"><span>EST. 1948 · PORTLAND, OR</span><b>A HOME<br>WITH ROOM<br>TO GROW</b></div><div class="house-summary"><p>FOR SALE · $685,000</p><h1>A place to put down roots.</h1><span>Light-filled living, tucked into a leafy neighborhood.</span><ul><li>3 bedrooms</li><li>2 bathrooms</li><li>1,840 sq ft</li></ul><button id="viewing-button">Ask about a viewing</button><p id="viewing-note" aria-live="polite"></p></div></section>
<section id="details" class="house-details"><h2>Room for the everyday</h2><p>Original wood floors, a sunny kitchen, and a backyard made for slow Sunday mornings.</p></section></main>
<footer>Listed by Cedar Street Realty · Sample listing</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f7f7f2;color:#28352e;font-family:Arial,sans-serif}.home-nav{display:flex;justify-content:space-between;padding:20px 7%;background:#fff}.home-nav strong{letter-spacing:2px;color:#355640}.home-nav a{color:#627267;font-size:11px}.house-hero{display:grid;grid-template-columns:1fr 1fr;min-height:430px}.house-photo{display:flex;flex-direction:column;justify-content:space-between;padding:24px;background:linear-gradient(145deg,#c3d4c2,#718975);color:#fff}.house-photo span{font-size:9px;letter-spacing:1px}.house-photo b{font:700 clamp(25px,4vw,45px)/1.1 Georgia}.house-summary{padding:45px 9%}.house-summary>p:first-child{color:#66836c;font-size:9px;font-weight:700;letter-spacing:1px}.house-summary h1{font:400 clamp(32px,5vw,50px) Georgia}.house-summary>span,.house-details p{color:#708075;line-height:1.7}.house-summary ul{display:flex;flex-wrap:wrap;gap:17px;padding:16px 0;border-top:1px solid #dce2da;border-bottom:1px solid #dce2da;list-style:none;color:#526357;font-size:11px}.house-summary button{padding:12px 15px;border:0;background:#355640;color:#fff;cursor:pointer}.house-details{padding:35px 9%;background:#fff}.house-details h2{font:400 26px Georgia}.house-details p{max-width:650px}footer{text-align:center;padding:20px;color:#8a968e;font-size:10px}@media(max-width:700px){.house-hero{grid-template-columns:1fr}.house-photo{min-height:260px}.house-summary{padding:32px 8%}}`,
    js: `document.getElementById("viewing-button").addEventListener("click", () => {
  document.getElementById("viewing-note").textContent =
    "Open house: Saturday, 11 am–2 pm. Customize with your inquiry details.";
});`,
  },
  {
    id: "podcast",
    name: "Podcast show",
    category: "Media",
    level: "Beginner",
    summary: "A podcast homepage with a featured episode, episode archive, and a simple play-state interaction.",
    previewTitle: "The curious hour.",
    previewText: "Conversations for people who like to ask one more question.",
    challenges: [
      "Change the show title, host, and episode names.",
      "Restyle the episode list and featured artwork.",
      "Toggle the featured episode between play and pause.",
    ],
    html: `<header class="pod-nav"><strong>GOOD QUESTION<span> / A PODCAST</span></strong><a href="#episodes">All episodes</a></header>
<main><section class="pod-feature"><div class="cover-art"><span>GQ</span><small>GOOD<br>QUESTION</small></div><div><p>THE CURIOUS HOUR · EPISODE 24</p><h1>What if we started small?</h1><span>A conversation about everyday creativity with writer Sam Rivera.</span><button id="play-button">▶ Play episode</button><p id="play-state" aria-live="polite"></p></div></section>
<section id="episodes" class="episodes"><h2>More good questions</h2><article><span>23 · 32 MIN</span><b>How do places become home?</b><a href="#">Listen →</a></article><article><span>22 · 28 MIN</span><b>Can a hobby change your day?</b><a href="#">Listen →</a></article><article><span>21 · 41 MIN</span><b>Why do we collect little things?</b><a href="#">Listen →</a></article></section></main>
<footer>New conversations every other Tuesday.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f8f5ef;color:#302b24;font-family:Arial,sans-serif}.pod-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#fff}.pod-nav strong{font-size:13px;letter-spacing:1px}.pod-nav strong span{color:#9a8774;font-size:9px}.pod-nav a{color:#635b50;font-size:11px}.pod-feature{display:grid;grid-template-columns:230px 1fr;align-items:center;gap:38px;padding:55px 10%;background:#ebe2d5}.cover-art{display:grid;place-content:center;min-height:230px;background:#b4c3b0;color:#344b3b;text-align:center}.cover-art span{font:800 65px Georgia}.cover-art small{font:700 9px Arial;letter-spacing:2px}.pod-feature>div+div>p:first-child,.episodes article>span{color:#8a7259;font-size:9px;font-weight:700;letter-spacing:1px}.pod-feature h1{font:400 clamp(33px,5vw,54px) Georgia}.pod-feature>div+div>span{color:#6e665b;line-height:1.7}.pod-feature button{display:block;margin-top:18px;padding:11px 15px;border:0;border-radius:30px;background:#344b3b;color:white;cursor:pointer}.episodes{max-width:850px;margin:auto;padding:35px 24px}.episodes h2{font:400 24px Georgia}.episodes article{display:flex;align-items:center;gap:18px;padding:14px 0;border-bottom:1px solid #e1ddd5}.episodes article>span{min-width:95px}.episodes article b{margin-right:auto;font-size:12px}.episodes article a{color:#536e59;font-size:10px}footer{text-align:center;padding:21px;color:#948879;font-size:10px}@media(max-width:600px){.pod-feature{grid-template-columns:1fr;padding:35px 8%}.cover-art{min-height:180px}.episodes article{flex-wrap:wrap;gap:8px}.episodes article b{min-width:100%}}`,
    js: `let playing = false;
document.getElementById("play-button").addEventListener("click", event => {
  playing = !playing;
  event.currentTarget.textContent = playing ? "Ⅱ Pause episode" : "▶ Play episode";
  document.getElementById("play-state").textContent =
    playing ? "Playing sample episode controls." : "Episode paused.";
});`,
  },
  {
    id: "newsletter",
    name: "Newsletter signup",
    category: "Newsletter",
    level: "Beginner",
    summary: "A focused newsletter signup page with a local form interaction and sample confirmation state.",
    previewTitle: "A good note for your inbox.",
    previewText: "One thoughtful idea, delivered every Friday.",
    challenges: [
      "Rewrite the newsletter promise and author introduction.",
      "Change the layout and form colors.",
      "Submit an email and customize the confirmation message.",
    ],
    html: `<main class="letter-page"><header><span>THE FRIDAY NOTE</span><b>№ 018</b></header><section><p class="letter-kicker">A SMALL PAUSE IN YOUR INBOX</p><h1>A good note for your inbox.</h1><p class="letter-description">One thoughtful idea, a few useful links, and a question worth carrying into the weekend.</p><form id="signup-form"><label for="email">Your email address</label><div><input id="email" type="email" placeholder="you@example.com" required><button type="submit">Count me in →</button></div><small>No noise. Unsubscribe whenever you like.</small></form><p id="signup-message" aria-live="polite"></p></section><footer>Written with care by Alex Morgan</footer></main>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#ede9df;color:#2e332d;font-family:Georgia,serif}.letter-page{max-width:850px;min-height:100vh;margin:auto;padding:25px 7%;background:#faf9f5}.letter-page header{display:flex;justify-content:space-between;padding-bottom:15px;border-bottom:1px solid #d9d8cf;color:#69736a;font:700 9px Arial;letter-spacing:1px}.letter-page header b{font-weight:400}.letter-page section{max-width:560px;margin:80px auto}.letter-kicker{color:#7a8a74;font:700 9px Arial;letter-spacing:1.5px}.letter-page h1{margin:14px 0;font:400 clamp(40px,7vw,68px)/1.05 Georgia}.letter-description{color:#73766d;font:15px/1.8 Arial}.letter-page form{margin-top:35px}.letter-page label{display:block;margin-bottom:8px;font:700 11px Arial}.letter-page form>div{display:flex;gap:8px}.letter-page input{min-width:0;flex:1;padding:12px;border:1px solid #d5d9d0;border-radius:4px;font:12px Arial}.letter-page button{padding:12px 15px;border:0;border-radius:4px;background:#405947;color:#fff;font-size:11px;cursor:pointer}.letter-page form small{display:block;margin-top:9px;color:#899086;font:10px Arial}#signup-message{color:#405947;font:12px Arial}.letter-page footer{padding-top:17px;border-top:1px solid #d9d8cf;color:#899086;font:10px Arial}@media(max-width:520px){.letter-page section{margin:55px auto}.letter-page form>div{flex-direction:column}}`,
    js: `document.getElementById("signup-form").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("email").value;
  document.getElementById("signup-message").textContent =
    "Thanks for signing up, " + email + "! This is a local demo.";
});`,
  },
  {
    id: "architecture",
    name: "Architecture studio",
    category: "Design studio",
    level: "Intermediate",
    summary: "A minimal architecture studio page with selected projects, service notes, and a contact prompt.",
    previewTitle: "Spaces shaped by light.",
    previewText: "Thoughtful architecture for living, working, and gathering.",
    challenges: [
      "Add a studio location and replace the featured projects.",
      "Adjust the project blocks to create a different composition.",
      "Make the inquiry button show your studio contact details.",
    ],
    html: `<header class="arch-nav"><strong>STUDIO<br>COMMON</strong><span>ARCHITECTURE · INTERIORS</span><a href="#projects">Projects</a></header>
<main><section class="arch-hero"><p>INDEPENDENT DESIGN STUDIO · EST. 2016</p><h1>Spaces shaped<br>by light.</h1><span>Thoughtful architecture for living, working, and gathering.</span><button id="inquiry-button">Start a conversation</button><p id="inquiry-note" aria-live="polite"></p></section>
<section id="projects" class="arch-projects"><article class="building b1"><span>01 / RESIDENTIAL</span><b>Courtyard House</b></article><article class="building b2"><span>02 / COMMUNITY</span><b>Open Table Studio</b></article><article class="building b3"><span>03 / INTERIORS</span><b>North Light Rooms</b></article></section></main>
<footer>Small studio. Considered spaces. Based in Seattle.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f7f6f2;color:#252923;font-family:Arial,sans-serif}.arch-nav{display:flex;align-items:center;gap:30px;padding:20px 7%;background:#fff}.arch-nav strong{font:700 12px/1.1 Arial;letter-spacing:2px}.arch-nav span{margin-right:auto;color:#898c83;font-size:8px;letter-spacing:1px}.arch-nav a{color:#424941;font-size:10px}.arch-hero{padding:60px 10%}.arch-hero>p:first-child,.building span{color:#858a7f;font-size:9px;letter-spacing:1.4px}.arch-hero h1{margin:16px 0;font:400 clamp(48px,8vw,82px)/.98 Georgia}.arch-hero>span{color:#6f766b;font-size:13px}.arch-hero button{display:block;margin-top:22px;padding:11px 14px;border:1px solid #536251;background:transparent;color:#3e503f;cursor:pointer}.arch-projects{display:grid;grid-template-columns:1.2fr .8fr;gap:12px;padding:0 7% 40px}.building{display:flex;flex-direction:column;justify-content:space-between;min-height:220px;padding:17px;color:#fff;background:linear-gradient(145deg,#adb8a7,#596b5a)}.building b{font:400 23px Georgia}.b2{background:linear-gradient(145deg,#c7ad94,#74604e)}.b3{grid-column:1/-1;min-height:170px;background:linear-gradient(145deg,#b8c2c2,#687779)}footer{padding:20px;text-align:center;color:#8a8d85;font-size:10px}@media(max-width:600px){.arch-projects{grid-template-columns:1fr}.b3{grid-column:auto}}`,
    js: `document.getElementById("inquiry-button").addEventListener("click", () => {
  document.getElementById("inquiry-note").textContent =
    "Tell us about your project. Add your studio email or contact link here.";
});`,
  },
  {
    id: "book-launch",
    name: "Book launch",
    category: "Publishing",
    level: "Beginner",
    summary: "A literary book landing page with an author introduction, chapter preview, and sample order action.",
    previewTitle: "A story waiting to be opened.",
    previewText: "Meet the characters and step into the first chapter.",
    challenges: [
      "Replace the title, author, and story description.",
      "Change the cover style using CSS gradients and color.",
      "Make the excerpt button reveal a short sample passage.",
    ],
    html: `<header class="book-nav"><strong>INK & ELSEWHERE</strong><a href="#excerpt">Read an excerpt</a></header>
<main><section class="book-hero"><div class="book-cover"><small>A NOVEL</small><strong>THE<br>LAST<br>GARDEN</strong><span>J. MARLOWE</span></div><div class="book-copy"><p>NEW FROM J. MARLOWE</p><h1>Some stories take root in unexpected places.</h1><span>When a young botanist returns to her island home, she finds a garden full of family secrets.</span><button id="excerpt-button">Read the opening page</button><p id="excerpt" aria-live="polite"></p></div></section><section class="book-author"><h2>About the author</h2><p>J. Marlowe writes about belonging, the natural world, and the things we leave behind.</p></section></main>
<footer>Available wherever you find good stories.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f6f2ea;color:#302a22;font-family:Georgia,serif}.book-nav{display:flex;justify-content:space-between;padding:20px 8%;background:#fff}.book-nav strong{font:700 11px Arial;letter-spacing:2px}.book-nav a{color:#7a6045;font:11px Arial}.book-hero{display:grid;grid-template-columns:230px 1fr;align-items:center;gap:50px;padding:55px 10%;background:#e8e2d4}.book-cover{display:flex;flex-direction:column;align-items:center;justify-content:space-between;min-height:310px;padding:22px 16px;background:linear-gradient(145deg,#546c50,#263e34);color:#f5ebd7;text-align:center;box-shadow:8px 12px 18px #29372a30}.book-cover small,.book-cover span{font:700 8px Arial;letter-spacing:2px}.book-cover strong{font:400 36px/1.1 Georgia;letter-spacing:2px}.book-copy>p:first-child{color:#8b765d;font:700 9px Arial;letter-spacing:1.5px}.book-copy h1{font:400 clamp(34px,5vw,54px)/1.12 Georgia}.book-copy>span,.book-author p{color:#777166;line-height:1.8}.book-copy button{display:block;margin-top:20px;padding:12px 16px;border:0;background:#465d43;color:#fff;cursor:pointer}.book-author{padding:34px 10%;background:#fff}.book-author h2{font-weight:400}footer{text-align:center;padding:20px;color:#918879;font:10px Arial}@media(max-width:650px){.book-hero{grid-template-columns:1fr;padding:35px 8%;gap:30px}.book-cover{max-width:220px;min-height:270px;margin:auto}}`,
    js: `document.getElementById("excerpt-button").addEventListener("click", () => {
  document.getElementById("excerpt").textContent =
    "On the morning the garden disappeared, Mara was looking the other way. Add your own excerpt here.";
});`,
  },
  {
    id: "music",
    name: "Music artist",
    category: "Music",
    level: "Beginner",
    summary: "A high-energy artist page with a tour list, featured release, and interactive play control.",
    previewTitle: "Turn it up. Let it out.",
    previewText: "New sounds, upcoming shows, and notes from the road.",
    challenges: [
      "Change the artist name, release title, and show dates.",
      "Explore a new color palette for the release artwork.",
      "Make the play button switch between play and pause.",
    ],
    html: `<header class="music-nav"><strong>JUNO<br>VALE</strong><span>NEW SINGLE · OUT NOW</span><a href="#shows">Live dates</a></header>
<main><section class="music-hero"><div class="album-art"><span>JV</span><small>AFTER<br>THE RAIN</small></div><div><p>JUNO VALE · LATEST RELEASE</p><h1>Turn it up.<br>Let it out.</h1><span>A little noise for the nights that need it.</span><button id="music-play">▶ Play the single</button><p id="music-state" aria-live="polite"></p></div></section>
<section id="shows" class="shows"><h2>Meet me out there</h2><article><span>OCT 24</span><b>Fox Theater · Oakland, CA</b><a href="#">Tickets →</a></article><article><span>NOV 02</span><b>The Echo · Los Angeles, CA</b><a href="#">Tickets →</a></article><article><span>NOV 15</span><b>Neumos · Seattle, WA</b><a href="#">Tickets →</a></article></section></main>
<footer>Follow the sound. Stay for the story.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#17171b;color:#f4f0e9;font-family:Arial,sans-serif}.music-nav{display:flex;align-items:center;gap:25px;padding:17px 8%;border-bottom:1px solid #39383d}.music-nav strong{font-size:12px;line-height:1.05;letter-spacing:2px;color:#f58d67}.music-nav span{margin-right:auto;color:#9b999e;font-size:8px;letter-spacing:1px}.music-nav a{color:#d1cdd2;font-size:10px}.music-hero{display:grid;grid-template-columns:250px 1fr;align-items:center;gap:45px;padding:50px 10%;background:radial-gradient(ellipse at 20% 20%,#363147,#17171b 65%)}.album-art{display:grid;place-content:center;min-height:250px;background:linear-gradient(145deg,#eb785d,#4f366f);text-align:center}.album-art span{font:800 55px Arial}.album-art small{font:700 9px Arial;letter-spacing:2px}.music-hero>div+div>p:first-child,.shows article>span{color:#f58d67;font-size:9px;font-weight:700;letter-spacing:1px}.music-hero h1{font:800 clamp(39px,6vw,66px)/.98 Arial}.music-hero>div+div>span{color:#bdb9c1}.music-hero button{display:block;margin-top:19px;padding:12px 15px;border:0;border-radius:22px;background:#f58d67;color:#211a1b;font-weight:700;cursor:pointer}.shows{max-width:850px;margin:auto;padding:32px 24px}.shows h2{font-size:20px}.shows article{display:flex;gap:17px;padding:13px 0;border-bottom:1px solid #37363b}.shows article>span{min-width:55px}.shows article b{margin-right:auto;font-size:11px}.shows article a{color:#f58d67;font-size:10px}footer{text-align:center;padding:20px;color:#9b999e;font-size:10px}@media(max-width:600px){.music-hero{grid-template-columns:1fr;padding:35px 8%}.album-art{min-height:190px}.shows article{flex-wrap:wrap}.shows article b{min-width:100%}}`,
    js: `let isPlaying = false;
document.getElementById("music-play").addEventListener("click", event => {
  isPlaying = !isPlaying;
  event.currentTarget.textContent = isPlaying ? "Ⅱ Pause the single" : "▶ Play the single";
  document.getElementById("music-state").textContent =
    isPlaying ? "Playing sample controls." : "Playback paused.";
});`,
  },
  {
    id: "museum",
    name: "Museum exhibition",
    category: "Arts & culture",
    level: "Beginner",
    summary: "An editorial exhibition page with a featured collection, visitor details, and a ticket prompt.",
    previewTitle: "Objects with a story.",
    previewText: "A closer look at the things we carry through time.",
    challenges: [
      "Replace the exhibition title, dates, and featured objects.",
      "Try a different treatment for the artwork panels.",
      "Make the visit button show sample opening hours.",
    ],
    html: `<header class="museum-nav"><strong>THE<br>COMMON MUSEUM</strong><a href="#visit">Plan your visit</a></header>
<main><section class="museum-hero"><p>NEW EXHIBITION · MAY 10 — SEPTEMBER 02</p><h1>Objects with a story.</h1><span>A closer look at the things we carry through time.</span><div class="object-row"><article><b>01</b><span>THE EVERYDAY CUP</span></article><article><b>02</b><span>A LETTER HOME</span></article><article><b>03</b><span>THE FIRST KEY</span></article></div></section>
<section id="visit" class="museum-visit"><div><h2>Come see for yourself.</h2><p>Open Wednesday through Sunday · 10 am–6 pm</p></div><button id="visit-button">Plan a visit</button><p id="visit-note" aria-live="polite"></p></section></main>
<footer>Art and ideas for everyone.</footer>`,
    css: `*{box-sizing:border-box}body{margin:0;background:#f4f0e8;color:#292723;font-family:Arial,sans-serif}.museum-nav{display:flex;justify-content:space-between;align-items:center;padding:18px 8%;background:#fff}.museum-nav strong{font-size:11px;line-height:1.1;letter-spacing:1.5px}.museum-nav a{color:#736d62;font-size:10px}.museum-hero{padding:45px 9%}.museum-hero>p{color:#9b6845;font-size:9px;font-weight:700;letter-spacing:1.4px}.museum-hero h1{margin:12px 0;font:400 clamp(43px,8vw,78px) Georgia}.museum-hero>span{color:#777165}.object-row{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:35px}.object-row article{display:flex;flex-direction:column;justify-content:space-between;min-height:180px;padding:16px;background:#d9c8ac;color:#594b39}.object-row article:nth-child(2){background:#b8c6ba;color:#35473b}.object-row article:nth-child(3){background:#c8b9b8;color:#564546}.object-row b{font:400 36px Georgia}.object-row span{font-size:9px;font-weight:700;letter-spacing:1px}.museum-visit{display:flex;align-items:center;gap:20px;padding:25px 9%;background:#fff}.museum-visit h2{font:400 22px Georgia}.museum-visit p{color:#79756b;font-size:11px}.museum-visit button{margin-left:auto;padding:11px 14px;border:0;background:#30332c;color:white;cursor:pointer}.museum-visit>p:last-child{color:#527153}footer{text-align:center;padding:20px;color:#918a7e;font-size:10px}@media(max-width:600px){.object-row{grid-template-columns:1fr}.object-row article{min-height:125px}.museum-visit{align-items:flex-start;flex-direction:column}.museum-visit button{margin-left:0}}`,
    js: `document.getElementById("visit-button").addEventListener("click", () => {
  document.getElementById("visit-note").textContent =
    "Open Wednesday through Sunday, 10 am–6 pm.";
});`,
  },
  {
    id: "wedding",
    name: "Wedding invitation",
    category: "Celebration",
    level: "Beginner",
    summary: "A romantic event invitation with a day-of schedule, venue details, and a sample RSVP action.",
    previewTitle: "A day worth remembering.",
    previewText: "Join us for a little celebration and a lot of love.",
    challenges: [
      "Update the names, date, location, and schedule.",
      "Restyle the invitation with your own colors and type.",
      "Make the RSVP button display a confirmation.",
    ],
    html: `<main class="invite"><header><span>WITH JOY IN OUR HEARTS</span><b>✳</b></header><section><p>PLEASE JOIN US TO CELEBRATE</p><h1>Jamie <i>&</i> Riley</h1><div class="invite-rule"></div><h2>Saturday, September 12, 2026</h2><p>THE GARDEN HOUSE · HUDSON VALLEY, NEW YORK</p><button id="rsvp-button">Kindly reply</button><p id="rsvp-note" aria-live="polite"></p></section><footer><article><b>4:00 PM</b><span>Gather in the garden</span></article><article><b>5:00 PM</b><span>Vows & celebration</span></article><article><b>6:30 PM</b><span>Good food, good company</span></article></footer></main>`,
    css: `*{box-sizing:border-box}body{margin:0;padding:25px;background:#e8e5dc;color:#39443b;font-family:Georgia,serif}.invite{max-width:780px;margin:auto;padding:25px 7%;background:#fbfaf5;text-align:center}.invite header{display:flex;justify-content:space-between;align-items:center;color:#8c9b83;font:700 8px Arial;letter-spacing:1.5px}.invite header b{font-size:22px}.invite section{padding:55px 0 35px}.invite section>p:first-child{color:#9c806b;font:700 8px Arial;letter-spacing:1.8px}.invite h1{margin:14px 0;font:400 clamp(44px,8vw,78px) Georgia}.invite h1 i{color:#9bb198;font-weight:400}.invite-rule{width:65px;height:1px;margin:20px auto;background:#c4caba}.invite h2{font:400 17px Georgia}.invite section>p:nth-of-type(2){color:#8a8c80;font:700 8px Arial;letter-spacing:1.3px}.invite button{margin-top:14px;padding:11px 17px;border:1px solid #8a9d83;background:transparent;color:#435544;font:12px Georgia;cursor:pointer}.invite footer{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding-top:20px;border-top:1px solid #e2e2d7}.invite footer article{display:grid;gap:6px}.invite footer b{color:#71836c;font-size:12px}.invite footer span{color:#88877e;font:10px Arial}#rsvp-note{color:#527153;font:11px Arial}@media(max-width:520px){body{padding:10px}.invite footer{grid-template-columns:1fr}.invite section{padding:40px 0 25px}}`,
    js: `document.getElementById("rsvp-button").addEventListener("click", () => {
  document.getElementById("rsvp-note").textContent =
    "We can't wait to celebrate with you. Add your RSVP details here.";
});`,
  },
];
