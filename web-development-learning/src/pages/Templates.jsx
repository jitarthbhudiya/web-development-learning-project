import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { websiteTemplates } from "../data/websiteTemplates.js";
import "./Templates.css";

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
            <div className="template-preview-browser"><span /><span /><span /><b>{template.category}</b></div>
            <div className="template-preview-nav"><strong>{template.name}</strong><i /><i /></div>
            <div className="template-preview-content">
              <span className="template-preview-kicker">{template.category}</span>
              <strong>{template.previewTitle}</strong>
              <p>{template.previewText}</p>
              <span className="template-preview-button">Explore</span>
            </div>
            <div className="template-preview-blocks"><i /><i /><i /></div>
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
