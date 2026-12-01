import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import "./WebsiteXRay.css";

const pageRegions = [
  {
    tag: "<header>",
    title: "Header",
    description: "Look for the site name, logo, and top-level navigation.",
    icon: "↟",
  },
  {
    tag: "<nav>",
    title: "Navigation",
    description: "Notice how menus group pages and help visitors move around.",
    icon: "☷",
  },
  {
    tag: "<main>",
    title: "Main content",
    description: "Find the page's main message, sections, and primary actions.",
    icon: "▤",
  },
  {
    tag: "<footer>",
    title: "Footer",
    description: "Check for secondary links, contact details, and extra resources.",
    icon: "⌄",
  },
];

function normalizeWebsiteUrl(value) {
  const trimmedValue = value.trim();
  const withProtocol = /^https?:\/\//i.test(trimmedValue)
    ? trimmedValue
    : `https://${trimmedValue}`;

  try {
    const url = new URL(withProtocol);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

export default function WebsiteXRay() {
  const [address, setAddress] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [error, setError] = useState("");

  function inspectWebsite(event) {
    event.preventDefault();
    const normalizedUrl = normalizeWebsiteUrl(address);

    if (!normalizedUrl) {
      setError("Enter a valid website address, such as https://example.com.");
      setWebsiteUrl("");
      return;
    }

    setError("");
    setWebsiteUrl(normalizedUrl);
  }

  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">EXPLORE THE WEB</div>
          <h1>Website <span>X-Ray</span></h1>
          <p>Enter a website to explore its visible layout and learn how its parts fit together.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container xray-container">
          <SectionHeading
            eyebrow="YOUR WEBSITE TOUR"
            title="Take a closer look"
            description="Preview a site when it allows embedding, then use the guide below to spot its common building blocks."
          />

          <form className="xray-form" onSubmit={inspectWebsite} noValidate>
            <label htmlFor="xray-address">Website address</label>
            <div className="xray-input-row">
              <span aria-hidden="true">⌕</span>
              <input
                id="xray-address"
                type="text"
                inputMode="url"
                autoComplete="url"
                placeholder="https://example.com"
                value={address}
                onChange={event => {
                  setAddress(event.target.value);
                  if (error) setError("");
                }}
                aria-describedby={error ? "xray-error" : "xray-hint"}
                aria-invalid={Boolean(error)}
              />
              <button type="submit">Explore site <span aria-hidden="true">→</span></button>
            </div>
            {error
              ? <p className="xray-error" id="xray-error" role="alert">{error}</p>
              : <p className="xray-hint" id="xray-hint">Only HTTP and HTTPS website addresses are supported.</p>}
          </form>

          <section className="xray-preview-card" aria-label="Website preview">
            <div className="xray-preview-toolbar">
              <div className="xray-browser-dots" aria-hidden="true"><i /><i /><i /></div>
              <div className="xray-preview-address" title={websiteUrl}>
                {websiteUrl || "Your website preview will appear here"}
              </div>
              {websiteUrl && <a href={websiteUrl} target="_blank" rel="noopener noreferrer">Open site ↗</a>}
            </div>
            {websiteUrl
              ? <iframe
                  className="xray-preview-frame"
                  title={`Preview of ${websiteUrl}`}
                  src={websiteUrl}
                  sandbox="allow-scripts allow-forms"
                  referrerPolicy="no-referrer"
                />
              : <div className="xray-empty-preview">
                  <span aria-hidden="true">⌕</span>
                  <h3>Ready when you are</h3>
                  <p>Enter a website address above to see its preview here.</p>
                </div>}
          </section>

          {websiteUrl && <p className="xray-embed-note">
            Some websites block previews or need features this sandbox does not allow. If the preview is blank, use <strong>Open site</strong> instead.
          </p>}

          <div className="xray-guide">
            <SectionHeading
              eyebrow="WHAT TO LOOK FOR"
              title="A page is built in layers"
              description="Use these common semantic regions as a guide while you explore. Every website is different."
            />
            <div className="xray-region-grid">
              {pageRegions.map(region => (
                <article className="xray-region-card" key={region.tag}>
                  <span className="xray-region-icon" aria-hidden="true">{region.icon}</span>
                  <span className="xray-region-tag">{region.tag}</span>
                  <h3>{region.title}</h3>
                  <p>{region.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="xray-how-it-works">
            <div>
              <div className="eyebrow">HOW TO EXPLORE</div>
              <h2>Go from what you see to how it works</h2>
              <p>Notice the page layout, then try its buttons, links, menus, and forms. To inspect the actual HTML and CSS, open the site in a new tab, right-click an element, and choose <strong>Inspect</strong> in your browser.</p>
            </div>
            <div className="xray-limit-note">
              <strong>About this X-Ray</strong>
              <p>This page does not extract or analyze another site's source code. Browsers block that kind of cross-site access; the preview and guide help you explore it directly instead.</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
