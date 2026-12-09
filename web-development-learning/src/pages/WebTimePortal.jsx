import { useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import "./WebTimePortal.css";

const milestones = [
  {
    year: "1969",
    era: "The first connection",
    title: "A message that changed everything",
    description: "On October 29, engineers sent the first message between two computers on ARPANET. They intended to type “LOGIN”; the system crashed after the first two letters: “LO.” A tiny beginning for a very big network.",
    marker: "THE NETWORK",
    symbol: "LO",
    color: "network",
  },
  {
    year: "1989",
    era: "A web of information",
    title: "The World Wide Web is proposed",
    description: "At CERN, Tim Berners-Lee proposed a system for linking information across computers. The idea combined hypertext with the internet to make documents easier to find and connect.",
    marker: "THE PROPOSAL",
    symbol: "{ }",
    color: "proposal",
  },
  {
    year: "1991",
    era: "The first website",
    title: "The Web opens to the public",
    description: "The first website explained the World Wide Web project itself. Hosted at CERN, it introduced a new way to publish and navigate connected documents.",
    marker: "INFO.CERN.CH",
    symbol: "www",
    color: "first-site",
  },
  {
    year: "1993",
    era: "The web gets visual",
    title: "Browsers bring the Web to more people",
    description: "The Mosaic browser helped make the Web more approachable with an interface that could display text and images together. More people could explore the internet without needing specialist tools.",
    marker: "A NEW WINDOW",
    symbol: "▣",
    color: "browser",
  },
  {
    year: "1995",
    era: "A more dynamic web",
    title: "JavaScript brings pages to life",
    description: "JavaScript arrived in web browsers, giving pages a way to respond to visitors. Menus, form checks, and interactive details could now happen right in the browser.",
    marker: "INTERACTION",
    symbol: "JS",
    color: "javascript",
  },
  {
    year: "2004",
    era: "The social web",
    title: "People become publishers",
    description: "Blogs, wikis, and social platforms made it easier for people to publish, share, and collaborate online. The phrase “Web 2.0” captured this shift toward participation.",
    marker: "EVERYONE ONLINE",
    symbol: "↗",
    color: "social",
  },
  {
    year: "2010",
    era: "A web for every screen",
    title: "Responsive design takes shape",
    description: "As phones and tablets became everyday ways to browse, responsive design helped websites adapt to different screen sizes instead of assuming everyone used a desktop.",
    marker: "FLEXIBLE BY DESIGN",
    symbol: "▯",
    color: "responsive",
  },
  {
    year: "2015",
    era: "Modern foundations",
    title: "The browser platform grows up",
    description: "ES2015 brought major updates to JavaScript, while HTTP/2 standardized a faster way for browsers and servers to communicate. The modern web platform kept expanding.",
    marker: "A BIG UPDATE",
    symbol: "↻",
    color: "modern",
  },
  {
    year: "TODAY",
    era: "An ever-changing web",
    title: "The next chapter is being built",
    description: "Web apps now bring together real-time collaboration, rich media, accessible design, and tools powered by AI. The Web keeps changing because people keep imagining what it could do.",
    marker: "YOUR TURN",
    symbol: "YOU",
    color: "today",
  },
];

export default function WebTimePortal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = milestones[activeIndex];

  function moveTimeline(direction) {
    setActiveIndex(index =>
      (index + direction + milestones.length) % milestones.length
    );
  }

  return <div className="page-wrap time-portal-page">
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow">A CODESTART TIME-TRAVEL EXPERIENCE</div>
        <h1>The Web <span>Time Portal</span></h1>
        <p>Step through the milestones that turned a network of computers into a place to learn, create, and connect.</p>
      </div>
    </section>

    <section className="section-pad">
      <div className="container time-portal-container">
        <SectionHeading
          eyebrow="SELECT A MOMENT"
          title="A few clicks. A few decades."
          description="Choose a year on the timeline and watch the story of the Web unfold."
        />

        <div className="time-machine">
          <div className="time-machine-top">
            <div className="time-machine-lights" aria-hidden="true"><i /><i /><i /></div>
            <span>CODESTART / TEMPORAL ARCHIVE</span>
            <span className="time-machine-status"><i /> ONLINE</span>
          </div>

          <div className={`time-event time-event-${activeMilestone.color}`} aria-live="polite">
            <div className="time-event-art" key={activeMilestone.year} aria-hidden="true">
              <div className="time-event-orbit time-event-orbit-one" />
              <div className="time-event-orbit time-event-orbit-two" />
              <span className="time-event-year">{activeMilestone.year}</span>
              <span className="time-event-symbol">{activeMilestone.symbol}</span>
              <span className="time-event-marker">{activeMilestone.marker}</span>
            </div>
            <div className="time-event-copy" key={`${activeMilestone.year}-copy`}>
              <p className="time-event-era">{activeMilestone.era}</p>
              <h2>{activeMilestone.title}</h2>
              <p className="time-event-description">{activeMilestone.description}</p>
              <div className="time-event-controls">
                <button type="button" onClick={() => moveTimeline(-1)} aria-label="Previous milestone">← <span>Previous</span></button>
                <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(milestones.length).padStart(2, "0")}</span>
                <button type="button" onClick={() => moveTimeline(1)} aria-label="Next milestone"><span>Next</span> →</button>
              </div>
            </div>
          </div>

          <div className="time-rail-wrap">
            <div className="time-rail-heading"><span>JUMP TO A YEAR</span><span>{activeMilestone.year}</span></div>
            <div className="time-rail" role="group" aria-label="Web development timeline">
              <div className="time-rail-track" aria-hidden="true"><span style={{ "--timeline-progress": `${(activeIndex / (milestones.length - 1)) * 100}%` }} /></div>
              {milestones.map((milestone, index) => (
                <button
                  type="button"
                  className={`time-rail-stop ${activeIndex === index ? "active" : ""}`}
                  key={milestone.year}
                  aria-pressed={activeIndex === index}
                  aria-label={`${milestone.year}: ${milestone.era}`}
                  onClick={() => setActiveIndex(index)}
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
