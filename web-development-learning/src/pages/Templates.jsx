import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { websiteTemplates } from "../data/websiteTemplates.js";
import "./Templates.css";

function createTemplatePreview(template) {
  const safeCSS = template.css.replace(/<\/style/gi, "<\\/style");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; font-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none';">
  <style>${safeCSS}\nhtml, body { overflow: hidden !important; }</style>
</head>
<body>${template.html}</body>
</html>`;
}

export default function Templates() {
  return <div className="page-wrap">
    <section className="page-hero"><div className="container">
      <div className="eyebrow">START WITH A WORKING EXAMPLE</div>
      <h1>Website <span>templates</span></h1>
      <p>Pick a starter website, change its HTML, CSS, and JavaScript, and learn by making it your own.</p>
    </div></section>
    <section className="section-pad"><div className="container template-gallery-container">
      <SectionHeading eyebrow="PICK A STARTER" title="Choose something you want to build" description={`Explore ${websiteTemplates.length} different starters. Every template opens in the code playground with editable source and a sandboxed preview. Try the suggested changes, then experiment with your own ideas.`} />
      <div className="template-gallery">
        {websiteTemplates.map(template => <article className="template-card" key={template.id}>
          <div className={`template-preview template-preview-${template.id}`} aria-hidden="true">
            <iframe
              className="template-preview-frame"
              title={`${template.name} design preview`}
              tabIndex={-1}
              sandbox=""
              srcDoc={createTemplatePreview(template)}
            />
          </div>
          <div className="template-card-content">
            <div className="template-card-meta"><span className="category-pill">{template.category}</span><span>{template.level}</span></div>
            <h2>{template.name}</h2>
            <p>{template.summary}</p>
            <h3>Try customizing</h3>
            <ol>{template.challenges.map(challenge => <li key={challenge}>{challenge}</li>)}</ol>
            <Link className="template-open-button" to={`/playground?template=${template.id}`}>Customize this template <span aria-hidden="true">→</span></Link>
          </div>
        </article>)}
      </div>
      <div className="template-learning-note">
        <div><div className="eyebrow">LEARN AS YOU BUILD</div><h2>Make a change. See what it does.</h2><p>Edit the HTML for structure, CSS for appearance, or JavaScript for behavior. The preview runs in a restricted iframe, and you can reset the starter code any time.</p></div>
        <Link to="/learn" className="btn-primary-custom">Explore guided lessons <span>→</span></Link>
      </div>
    </div></section>
  </div>;
}
