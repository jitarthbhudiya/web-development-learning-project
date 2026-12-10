import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import "./WebTimePortal.css";

const milestones = [
  {
    year: "1989", era: "The idea takes shape", color: "proposal", symbol: "{ }",
    title: "A proposal for a web of information",
    description: "At CERN, Tim Berners-Lee proposed a way for researchers to link documents across computers. The idea joined hypertext with the internet, so information could be followed by its connections instead of kept in isolated files.",
    highlights: ["A proposal outlined the foundations of the World Wide Web.", "The core ideas included URLs, HTTP, and HTML."],
    impact: "The Web was designed as an open, shared information space—not a single company's product.",
    technologies: ["Hypertext", "Internet", "CERN"],
  },
  {
    year: "1990", era: "The first tools", color: "network", symbol: "WWW",
    title: "The first browser and web server are built",
    description: "Berners-Lee built the first web browser-editor, called WorldWideWeb, on a NeXT computer. He also created the first web server and hosted the first website at CERN, turning the proposal into a working system.",
    highlights: ["The first browser could both read and edit pages.", "The first server used the address info.cern.ch."],
    impact: "A complete, if tiny, web stack now existed: a server, a browser, and linked documents.",
    technologies: ["WorldWideWeb", "HTTP", "NeXT"],
  },
  {
    year: "1991", era: "The Web opens", color: "first-site", symbol: "www",
    title: "The Web is shared beyond CERN",
    description: "The World Wide Web project was announced to the internet community, and its first public website explained how to use the new system. The site described browsers, servers, and how to create pages of linked information.",
    highlights: ["The first website was made available to outside users.", "Researchers could start setting up their own servers."],
    impact: "The Web began growing from a CERN project into a tool other people could explore and extend.",
    technologies: ["HTML", "Web server", "Hyperlinks"],
  },
  {
    year: "1992", era: "Early experiments", color: "first-site", symbol: "IMG",
    title: "The first pages find their form",
    description: "The Web remained mostly text, but its early community began experimenting with richer documents and shared directories of sites. Each new server made the network more useful as a place to publish and discover information.",
    highlights: ["Web pages were still simple, mostly text-based documents.", "More institutions connected servers to the growing network."],
    impact: "A small research tool was becoming a distributed publishing medium, built by many independent contributors.",
    technologies: ["HTML", "Gopher", "CERN"],
  },
  {
    year: "1993", era: "The visual web", color: "browser", symbol: "▣",
    title: "Mosaic makes the Web easier to explore",
    description: "The Mosaic browser made the Web more approachable by displaying images alongside text and offering a friendlier graphical interface. CERN also made the Web software freely available, helping others build on the open technology.",
    highlights: ["Mosaic brought inline images to a popular graphical browser.", "CERN released the Web's core code into the public domain."],
    impact: "The combination of easier browsing and open access helped web use spread rapidly beyond scientists.",
    technologies: ["Mosaic", "HTML", "Open web"],
  },
  {
    year: "1994", era: "Standards and startups", color: "browser", symbol: "W3C",
    title: "The Web gets a standards home",
    description: "The World Wide Web Consortium (W3C) was founded to coordinate open web standards. Netscape was also founded, and commercial interest in browsers and websites accelerated as more people got online.",
    highlights: ["The W3C began coordinating the evolution of web standards.", "Netscape Navigator helped bring browsing to a mass audience."],
    impact: "Shared standards and competing browsers set the stage for a much larger, faster-moving Web.",
    technologies: ["W3C", "Netscape", "HTML"],
  },
  {
    year: "1995", era: "Pages become interactive", color: "javascript", symbol: "JS",
    title: "JavaScript brings behavior into the browser",
    description: "JavaScript arrived in Netscape Navigator, giving web pages a way to react to user actions without a new server request for every detail. PHP and Java applets also emerged as developers explored dynamic sites.",
    highlights: ["JavaScript made client-side interaction possible.", "The first public version of PHP appeared."],
    impact: "The browser started to become a platform for applications, not just a viewer for documents.",
    technologies: ["JavaScript", "PHP", "Java applets"],
  },
  {
    year: "1996", era: "A visual language", color: "javascript", symbol: "CSS",
    title: "CSS separates presentation from content",
    description: "CSS Level 1 became a W3C Recommendation, giving authors a standard way to control typography, color, and layout separately from HTML. JavaScript was standardized as ECMAScript, helping different browsers share a common language.",
    highlights: ["CSS1 established reusable styling for web documents.", "ECMAScript created a standard foundation for JavaScript."],
    impact: "The separation of structure, style, and behavior made larger sites easier to maintain.",
    technologies: ["CSS1", "ECMAScript", "DOM"],
  },
  {
    year: "1997", era: "Richer page structure", color: "javascript", symbol: "<h1>",
    title: "HTML and CSS expand their capabilities",
    description: "HTML 3.2 and CSS2 became W3C Recommendations, adding richer page elements and more control over positioning, media, and typography. ECMAScript 1 also gave browser scripting its first formal specification.",
    highlights: ["HTML tables and scripting support became widely established.", "CSS2 introduced features such as positioning and media types."],
    impact: "Web authors gained a more capable toolkit, though browser differences remained a daily challenge.",
    technologies: ["HTML 3.2", "CSS2", "ECMAScript"],
  },
  {
    year: "1998", era: "The search era", color: "browser", symbol: "⌕",
    title: "The Web grows—and needs organizing",
    description: "HTML 4.0 and XML 1.0 became standards, while CSS2 was finalized. Google was founded, reflecting a new need: as the number of sites grew, people needed better ways to find useful pages.",
    highlights: ["HTML 4.0 strengthened support for scripting and accessibility.", "Search engines became essential guides to a rapidly growing Web."],
    impact: "Standards improved the building blocks as search made the expanding information space navigable.",
    technologies: ["HTML 4.0", "XML", "Search"],
  },
  {
    year: "1999", era: "The dynamic web", color: "javascript", symbol: "XHR",
    title: "Web applications start to feel more immediate",
    description: "HTML 4.01 refined the previous HTML standard, and browsers gained techniques for exchanging data in the background. Developers began building richer interfaces that could update parts of a page instead of reloading everything.",
    highlights: ["HTML 4.01 clarified and corrected the HTML 4.0 specification.", "Background requests laid groundwork for later AJAX applications."],
    impact: "The browser-server conversation was becoming more flexible, paving the way for interactive web apps.",
    technologies: ["HTML 4.01", "XMLHttpRequest", "CSS"],
  },
  {
    year: "2000", era: "A new century online", color: "modern", symbol: "XML",
    title: "The dot-com boom meets the standards web",
    description: "XHTML 1.0 recast HTML 4 using XML rules, while internet companies and online services expanded rapidly. The dot-com market crash exposed the limits of hype, but the Web's underlying usefulness continued to grow.",
    highlights: ["XHTML encouraged stricter, well-formed markup.", "Online commerce and broadband access continued to develop."],
    impact: "The Web moved beyond speculation toward sustainable services, clearer markup, and everyday use.",
    technologies: ["XHTML", "Broadband", "E-commerce"],
  },
  {
    year: "2001", era: "People build together", color: "social", symbol: "WIKI",
    title: "Wikipedia turns the Web into a shared notebook",
    description: "Wikipedia launched as a collaboratively edited encyclopedia. Blogs and publishing tools also lowered the barrier to putting ideas online, shifting more of the Web from read-only pages toward participation.",
    highlights: ["Wikipedia opened a large-scale experiment in collaborative knowledge.", "Publishing tools let people share updates without hand-coding every page."],
    impact: "Ordinary visitors increasingly became contributors, editors, and creators of web content.",
    technologies: ["Wikipedia", "Blogs", "CMS"],
  },
  {
    year: "2002", era: "Faster connections", color: "modern", symbol: "DSL",
    title: "Broadband changes what a page can contain",
    description: "Always-on broadband connections spread, making richer media and more frequent online use practical for more households. Developers continued refining standards-based layouts and tools for delivering dynamic content.",
    highlights: ["Faster connections reduced the wait for media-heavy pages.", "Web services and online communities continued to multiply."],
    impact: "Designers could think beyond text and small images, while users began expecting the Web to be available all day.",
    technologies: ["Broadband", "CSS", "Web services"],
  },
  {
    year: "2003", era: "A more personal web", color: "social", symbol: "WP",
    title: "Publishing platforms make websites accessible",
    description: "WordPress launched as a blogging platform, while Apple's Safari browser brought another major rendering engine to the Web. Easier publishing and growing browser choice gave creators more ways to reach an audience.",
    highlights: ["WordPress helped popularize accessible, extensible publishing.", "Safari added a new browser and rendering engine to the landscape."],
    impact: "The tools to publish and the browsers used to view sites became more diverse.",
    technologies: ["WordPress", "Safari", "Web publishing"],
  },
  {
    year: "2004", era: "The social web", color: "social", symbol: "↗",
    title: "Social networks bring people to the center",
    description: "Firefox 1.0 arrived, Gmail introduced a notably interactive email experience, and Facebook began on college campuses. The phrase “Web 2.0” captured a broader move toward participation, sharing, and user-created content.",
    highlights: ["Firefox offered a prominent alternative to Internet Explorer.", "Social platforms made profiles, feeds, and sharing familiar."],
    impact: "The Web increasingly connected people to one another, not only to documents and businesses.",
    technologies: ["Firefox", "Gmail", "Social networks"],
  },
  {
    year: "2005", era: "The page without a reload", color: "social", symbol: "AJAX",
    title: "AJAX powers a new generation of web apps",
    description: "The term AJAX popularized a pattern for sending data in the background and updating a page in place. Google Maps showed how responsive a browser application could feel, while YouTube made online video a mainstream habit.",
    highlights: ["Background requests enabled partial page updates.", "Video-sharing services changed how people watched and published media."],
    impact: "Web applications began to feel more like interactive software than static pages.",
    technologies: ["AJAX", "XMLHttpRequest", "Online video"],
  },
  {
    year: "2006", era: "Tools for the front end", color: "javascript", symbol: "$",
    title: "JavaScript libraries smooth browser differences",
    description: "The jQuery library made common interactions, animations, and DOM manipulation easier across browsers. Social services such as Twitter showed how short, frequent updates could create a new kind of public conversation.",
    highlights: ["jQuery simplified cross-browser scripting for many developers.", "Real-time social updates became a recognizable web format."],
    impact: "Reusable libraries let developers spend less time on browser quirks and more time on product ideas.",
    technologies: ["jQuery", "JavaScript", "Social media"],
  },
  {
    year: "2007", era: "The pocket-sized web", color: "responsive", symbol: "▯",
    title: "The smartphone changes the design question",
    description: "The iPhone popularized a touch-first smartphone with a capable web browser. Designers and developers had to consider smaller screens, touch gestures, and the fact that a website could be visited while moving.",
    highlights: ["Touch interaction became a mainstream web-design concern.", "Mobile browsing started its rapid rise."],
    impact: "A desktop-only layout was no longer enough; the Web needed to work wherever people were.",
    technologies: ["iPhone", "Mobile web", "Touch"],
  },
  {
    year: "2008", era: "A new browser generation", color: "browser", symbol: "CH",
    title: "Chrome brings a fresh browser competition",
    description: "Google Chrome launched with a focus on speed, simplicity, and isolated tabs. Meanwhile, smartphones and app stores changed expectations for software, and work on HTML5 pointed toward richer native browser capabilities.",
    highlights: ["Chrome intensified competition around browser performance.", "HTML5 work advanced richer media and application features."],
    impact: "Faster release cycles and stronger browser competition would accelerate web-platform improvements.",
    technologies: ["Chrome", "HTML5", "V8"],
  },
  {
    year: "2009", era: "JavaScript goes server-side", color: "javascript", symbol: "NODE",
    title: "Node.js takes JavaScript beyond the browser",
    description: "Node.js made it practical to use JavaScript for server-side programs, built around an event-driven model. Ethan Marcotte introduced the term responsive web design, describing layouts that adapt to different screens.",
    highlights: ["Node.js extended JavaScript into server and tooling work.", "Responsive design gave mobile and desktop a shared design approach."],
    impact: "One language could serve more of the development stack, while fluid layouts addressed a growing range of devices.",
    technologies: ["Node.js", "Responsive design", "HTML5"],
  },
  {
    year: "2010", era: "Design for every screen", color: "responsive", symbol: "↔",
    title: "Responsive design becomes a practical strategy",
    description: "The iPad added another important screen size, and responsive design gained traction as a way to adapt one site to phones, tablets, and desktops. Web fonts and modern CSS also gave designers more expressive tools.",
    highlights: ["Fluid grids and media queries helped layouts adapt.", "Tablet browsing made device diversity impossible to ignore."],
    impact: "Teams increasingly planned for flexible content and layouts instead of designing for one fixed viewport.",
    technologies: ["Media queries", "Web fonts", "iPad"],
  },
  {
    year: "2011", era: "Real-time connections", color: "modern", symbol: "⇄",
    title: "The browser gains richer graphics and live data",
    description: "WebSocket became a standard for persistent two-way connections, and WebGL brought hardware-accelerated 3D graphics to browsers. Responsive techniques continued spreading as mobile devices became everyday browsing tools.",
    highlights: ["WebSocket enabled low-latency, two-way communication.", "WebGL opened the door to interactive 3D in the browser."],
    impact: "The Web could support live dashboards, multiplayer experiences, and more visually ambitious applications.",
    technologies: ["WebSocket", "WebGL", "Mobile web"],
  },
  {
    year: "2012", era: "The app-like web", color: "modern", symbol: "SPA",
    title: "Single-page applications gain momentum",
    description: "JavaScript frameworks made it easier to build complex interfaces that update without full-page navigation. Responsive layouts and browser developer tools also matured, helping teams build and debug increasingly ambitious experiences.",
    highlights: ["Client-side routing and reusable UI patterns became more common.", "HTTP/2 discussions set expectations for more efficient connections."],
    impact: "The browser increasingly hosted complete applications, with the interface managing more of its own state.",
    technologies: ["JavaScript frameworks", "Responsive UI", "HTTP/2"],
  },
  {
    year: "2013", era: "Components and the open mobile web", color: "javascript", symbol: "UI",
    title: "Reusable interface ideas move to the foreground",
    description: "React was released as an open-source library, popularizing a component-based approach to user interfaces. Mobile-first development and web components were also gaining attention as teams looked for reusable ways to build for many devices.",
    highlights: ["React made declarative, component-based UI development popular.", "The web platform explored standards for encapsulated custom elements."],
    impact: "Breaking interfaces into reusable pieces became a defining pattern in modern front-end development.",
    technologies: ["React", "Components", "Mobile-first"],
  },
  {
    year: "2014", era: "A modern HTML standard", color: "modern", symbol: "5",
    title: "HTML5 becomes a W3C Recommendation",
    description: "HTML5 reached W3C Recommendation status, standardizing capabilities for audio, video, graphics, and semantic page structure. Work on the next generation of JavaScript also neared completion, setting up a major language update.",
    highlights: ["Native audio and video reduced reliance on browser plugins.", "Semantic elements and canvas broadened what pages could express."],
    impact: "Core features for media-rich websites became part of the platform rather than add-on software.",
    technologies: ["HTML5", "Canvas", "Web standards"],
  },
  {
    year: "2015", era: "A leap for JavaScript", color: "javascript", symbol: "ES6",
    title: "ES2015 and HTTP/2 reshape everyday development",
    description: "ECMAScript 2015 brought classes, modules, promises, and other major language improvements. HTTP/2 was standardized, and service workers began enabling offline caching and background behavior for web applications.",
    highlights: ["ES2015 modernized JavaScript syntax and programming tools.", "HTTP/2 and service workers improved delivery and offline potential."],
    impact: "Modern build tools and application patterns grew around a stronger language and a more capable network platform.",
    technologies: ["ES2015", "HTTP/2", "Service workers"],
  },
  {
    year: "2016", era: "A web that can work offline", color: "responsive", symbol: "PWA",
    title: "Progressive Web Apps bring app-like capabilities",
    description: "Progressive Web App ideas brought installable experiences, service-worker caching, and resilience to unreliable connections into web design discussions. HTTPS adoption also accelerated as free certificate services made secure delivery easier.",
    highlights: ["Service workers enabled offline-first experiences and caching.", "Let's Encrypt helped make HTTPS certificates freely available."],
    impact: "Websites could feel more reliable and app-like while remaining accessible through a URL.",
    technologies: ["PWA", "Service workers", "HTTPS"],
  },
  {
    year: "2017", era: "Flexible layouts", color: "responsive", symbol: "▦",
    title: "CSS Grid gives complex layouts a native tool",
    description: "CSS Grid shipped in major browsers, giving developers a two-dimensional layout system without relying on float hacks or external frameworks. WebAssembly reached its first browser-supported MVP, bringing a new compilation target to the Web.",
    highlights: ["CSS Grid made rows and columns first-class layout tools.", "WebAssembly MVP enabled compiled languages to run in browsers."],
    impact: "Developers gained more expressive layout control and new options for performance-intensive web software.",
    technologies: ["CSS Grid", "WebAssembly", "ES2017"],
  },
  {
    year: "2018", era: "Privacy and speed", color: "modern", symbol: "TLS",
    title: "Security and performance become everyday priorities",
    description: "TLS 1.3 was finalized, improving the security protocol used to protect web traffic. The GDPR brought privacy obligations into sharper focus, while teams paid greater attention to page weight, loading speed, and inclusive experiences.",
    highlights: ["TLS 1.3 improved secure connection setup.", "Privacy rules and browser changes increased attention to user data."],
    impact: "Trust, privacy, and performance became core product concerns—not details to postpone until launch.",
    technologies: ["TLS 1.3", "GDPR", "Performance"],
  },
  {
    year: "2019", era: "A portable web runtime", color: "modern", symbol: "WASM",
    title: "WebAssembly becomes a web standard",
    description: "WebAssembly 1.0 became a W3C Recommendation, giving browsers a standardized low-level format for running compiled code. JavaScript continued evolving, and developers increasingly treated privacy, accessibility, and performance as design requirements.",
    highlights: ["WebAssembly became an official web-platform standard.", "Modern JavaScript and browser tooling continued to mature."],
    impact: "The browser could host a broader range of software, from creative tools to performance-heavy applications.",
    technologies: ["WebAssembly", "JavaScript", "W3C"],
  },
  {
    year: "2020", era: "The web becomes essential", color: "social", symbol: "LIVE",
    title: "Online services connect a world at home",
    description: "The pandemic pushed education, work, shopping, and social life online at extraordinary speed. Core Web Vitals gave teams a shared way to discuss loading, interactivity, and visual stability as parts of user experience.",
    highlights: ["Video calls and online collaboration became everyday infrastructure.", "Core Web Vitals focused attention on real-world user experience."],
    impact: "The Web's reach became indispensable, and the quality of access mattered more than ever.",
    technologies: ["Core Web Vitals", "Video calls", "Collaboration"],
  },
  {
    year: "2021", era: "Experience becomes measurable", color: "responsive", symbol: "CWV",
    title: "User experience metrics reach search",
    description: "Google began using page experience signals, including Core Web Vitals, in its search ranking systems. Developers also explored container queries and new CSS capabilities that could make components adapt to their own space.",
    highlights: ["Largest Contentful Paint, First Input Delay, and layout shift gained visibility.", "Component-level responsive design moved closer to native CSS."],
    impact: "Performance and stability became measurable parts of building and maintaining a successful site.",
    technologies: ["Core Web Vitals", "CSS", "Accessibility"],
  },
  {
    year: "2022", era: "A more expressive platform", color: "responsive", symbol: "▤",
    title: "Container queries and HTTP/3 arrive",
    description: "CSS container queries reached broad browser availability, letting components respond to their container rather than only the viewport. HTTP/3 was standardized, and React 18 introduced new rendering capabilities for application developers.",
    highlights: ["Container queries unlocked more independent, reusable responsive components.", "HTTP/3 standardized transport over QUIC for the Web."],
    impact: "Both layout and network protocols gained tools for adapting to the needs of modern applications.",
    technologies: ["Container queries", "HTTP/3", "React 18"],
  },
  {
    year: "2023", era: "AI enters the toolbox", color: "today", symbol: "AI",
    title: "Generative AI changes how developers work",
    description: "Generative AI assistants became widely accessible and began influencing coding, search, and content workflows. Browsers also advanced view transitions and other APIs that make navigation and interface changes feel smoother.",
    highlights: ["AI coding assistants became a new part of many developers' workflows.", "View Transitions API began bringing polished transitions to web navigation."],
    impact: "The conversation expanded from what the browser can do to how people and AI can build with it.",
    technologies: ["Generative AI", "View Transitions", "Web APIs"],
  },
  {
    year: "2024", era: "Interoperability and polish", color: "today", symbol: "BASE",
    title: "Browsers coordinate on the details",
    description: "The Baseline initiative made it easier to understand when web features work across major browsers, while Interop 2024 focused browser teams on shared compatibility goals. CSS nesting and view transitions moved into broader real-world use.",
    highlights: ["Baseline helped developers judge cross-browser feature support.", "Interop 2024 coordinated work on compatibility and web-platform gaps."],
    impact: "Better alignment reduced guesswork and helped teams use modern features with greater confidence.",
    technologies: ["Baseline", "Interop 2024", "CSS nesting"],
  },
  {
    year: "2025", era: "The next chapter", color: "today", symbol: "YOU",
    title: "A more capable, more connected Web",
    description: "Web development continues to balance AI-assisted creation with human judgment, accessibility, privacy, and performance. Cross-browser collaboration and modern CSS help teams deliver richer experiences without losing the open, linkable nature of the Web.",
    highlights: ["Interop 2025 targets practical browser-compatibility improvements.", "AI features, richer CSS, and real-time apps keep expanding what sites can do."],
    impact: "The Web remains a platform shaped by shared standards—and by the people who build for everyone.",
    technologies: ["Interop 2025", "AI on the Web", "Accessibility"],
  },
];

export default function WebTimePortal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("forward");
  const railRef = useRef(null);
  const activeMilestone = milestones[activeIndex];

  useEffect(() => {
    const rail = railRef.current;
    const activeStop = rail?.querySelector(".time-rail-stop.active");
    if (!rail || !activeStop) return;

    const railBounds = rail.getBoundingClientRect();
    const stopBounds = activeStop.getBoundingClientRect();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({
      left: rail.scrollLeft + stopBounds.left - railBounds.left - (rail.clientWidth - stopBounds.width) / 2,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeIndex]);

  function selectMilestone(index) {
    setDirection(index >= activeIndex ? "forward" : "backward");
    setActiveIndex(index);
  }

  function moveTimeline(offset) {
    selectMilestone((activeIndex + offset + milestones.length) % milestones.length);
  }

  return <div className="page-wrap time-portal-page">
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow">A CODESTART TIME-TRAVEL EXPERIENCE</div>
        <h1>The Web <span>Time Portal</span></h1>
        <p>Travel year by year through the ideas, tools, and turning points that shaped the Web—from its first proposal to the platform we build on today.</p>
      </div>
    </section>

    <section className="section-pad">
      <div className="container time-portal-container">
        <SectionHeading
          eyebrow="THE WEB, YEAR BY YEAR"
          title="More than three decades of change."
          description="Choose any year to explore what changed, the tools behind it, and why that moment mattered."
        />

        <div className="time-machine">
          <div className="time-machine-top">
            <div className="time-machine-lights" aria-hidden="true"><i /><i /><i /></div>
            <span>CODESTART / TEMPORAL ARCHIVE</span>
            <span className="time-machine-status"><i /> ONLINE</span>
          </div>

          <div
            className={`time-event time-event-${activeMilestone.color}`}
            data-direction={direction}
            aria-live="polite"
          >
            <div className="time-event-art" key={activeMilestone.year} aria-hidden="true">
              <div className="time-event-orbit time-event-orbit-one" />
              <div className="time-event-orbit time-event-orbit-two" />
              <span className="time-event-year">{activeMilestone.year}</span>
              <span className="time-event-symbol">{activeMilestone.symbol}</span>
              <span className="time-event-marker">{activeMilestone.era}</span>
            </div>
            <div className="time-event-copy" key={`${activeMilestone.year}-copy`}>
              <p className="time-event-era">{activeMilestone.year} <span>/</span> {activeMilestone.era}</p>
              <h2>{activeMilestone.title}</h2>
              <p className="time-event-description">{activeMilestone.description}</p>
              <div className="time-event-detail">
                <h3>What happened</h3>
                <ul>
                  {activeMilestone.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
              <div className="time-event-impact">
                <span>WHY IT MATTERED</span>
                <p>{activeMilestone.impact}</p>
              </div>
              <div className="time-event-tags" aria-label="Related technologies">
                {activeMilestone.technologies.map(technology => <span key={technology}>{technology}</span>)}
              </div>
              <div className="time-event-controls">
                <button type="button" onClick={() => moveTimeline(-1)} aria-label="Previous year">← <span>Previous</span></button>
                <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(milestones.length).padStart(2, "0")}</span>
                <button type="button" onClick={() => moveTimeline(1)} aria-label="Next year"><span>Next</span> →</button>
              </div>
            </div>
          </div>

          <div className="time-rail-wrap">
            <div className="time-rail-heading"><span>SELECT A YEAR · {milestones.length} MOMENTS</span><span>{activeMilestone.year}</span></div>
            <div className="time-rail" role="group" aria-label="Web development timeline" ref={railRef}>
              {milestones.map((milestone, index) => (
                <button
                  type="button"
                  className={`time-rail-stop ${activeIndex === index ? "active" : ""}`}
                  key={milestone.year}
                  aria-pressed={activeIndex === index}
                  aria-label={`${milestone.year}: ${milestone.title}`}
                  onClick={() => selectMilestone(index)}
                >
                  <span className="time-rail-dot" />
                  <span className="time-rail-year">{milestone.year}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="time-portal-footer">
          <span>THE WEB IS STILL BEING WRITTEN.</span>
          <Link to="/learn">Learn the skills to shape what comes next <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  </div>;
}
