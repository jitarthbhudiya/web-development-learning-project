import { useEffect, useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import CodeExample from "../components/CodeExample.jsx";
import { errorTopics, fixGuides } from "../data/errors.js";

const progressStorageKey = "codestart-fix-guide-progress";
const errorTypeGuides = errorTopics.map(topic => ({
  id: `error-${topic.id}`,
  title: topic.title,
  category: topic.category,
  level: topic.level,
  summary: topic.description,
  cause: topic.cause,
  fix: topic.fix,
  code: topic.example,
  steps: [
    `Confirm the symptom: ${topic.description}`,
    `Check the likely cause: ${topic.cause}`,
    `Try this first fix: ${topic.fix}`,
    "Repeat the action that caused the problem and confirm the error is gone without breaking anything else.",
  ],
}));
const learningGuides = [
  ...errorTypeGuides,
  ...fixGuides.map(guide => ({ ...guide, level: "Beginner" })),
];
const categories = ["All topics", ...new Set(learningGuides.map(guide => guide.category))];
const reviewOptions = [
  "Retest the same scenario and confirm the result.",
  "Change several unrelated things at once.",
  "Ignore the error if the page still opens.",
];

export default function FixGuides() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const [selectedId, setSelectedId] = useState(learningGuides[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [progress, setProgress] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResults, setQuizResults] = useState({});
  const [storageReady, setStorageReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState("");

  useEffect(() => {
    setActiveStepIndex(0);
  }, [selectedId, query, category]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(progressStorageKey) || "{}");
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        throw new Error("Saved progress has an unexpected format.");
      }

      const restored = {};
      for (const [guideId, item] of Object.entries(saved)) {
        const guide = learningGuides.find(entry => entry.id === guideId);
        if (!guide || !item || !Array.isArray(item.completedSteps)
          || !item.completedSteps.every(step => Number.isInteger(step) && step >= 0 && step < guide.steps.length)
          || typeof item.quizPassed !== "boolean") {
          throw new Error("Saved progress could not be validated.");
        }
        restored[guideId] = {
          completedSteps: [...new Set(item.completedSteps)],
          quizPassed: item.quizPassed,
        };
      }
      setProgress(restored);
    } catch {
      setStorageWarning("Saved guide progress could not be loaded. You can still use every guide for this visit.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify(progress));
    } catch {
      setStorageWarning("Guide progress could not be saved in this browser. Your checklist remains available until you leave this page.");
    }
  }, [progress, storageReady]);

  const guides = useMemo(() => {
    const search = query.trim().toLowerCase();
    return learningGuides.filter(guide => {
      const matchesCategory = category === "All topics" || guide.category === category;
      const searchable = `${guide.title} ${guide.category} ${guide.summary} ${guide.cause || ""} ${guide.fix || ""} ${guide.code} ${guide.steps.join(" ")}`.toLowerCase();
      return matchesCategory && (!search || searchable.includes(search));
    });
  }, [query, category]);
  const active = guides.find(guide => guide.id === selectedId) || guides[0];
  const activeProgress = active
    ? progress[active.id] || { completedSteps: [], quizPassed: false }
    : { completedSteps: [], quizPassed: false };
  const activeStepComplete = activeProgress.completedSteps.includes(activeStepIndex);
  const allStepsComplete = Boolean(active && active.steps.every((_, index) => activeProgress.completedSteps.includes(index)));
  const completedActivities = learningGuides.reduce((total, guide) => {
    const item = progress[guide.id] || { completedSteps: [], quizPassed: false };
    return total + item.completedSteps.length + Number(item.quizPassed);
  }, 0);
  const totalActivities = learningGuides.reduce((total, guide) => total + guide.steps.length + 1, 0);

  function chooseGuide(guideId) {
    setSelectedId(guideId);
    setActiveStepIndex(0);
  }

  function toggleCurrentStep() {
    if (!active) return;
    setProgress(current => {
      const item = current[active.id] || { completedSteps: [], quizPassed: false };
      const completedSteps = item.completedSteps.includes(activeStepIndex)
        ? item.completedSteps.filter(index => index !== activeStepIndex)
        : [...item.completedSteps, activeStepIndex];
      return { ...current, [active.id]: { ...item, completedSteps } };
    });
  }

  function checkAnswer() {
    if (!active || quizAnswers[active.id] === undefined || !allStepsComplete) return;
    const correct = quizAnswers[active.id] === 0;
    setQuizResults(current => ({ ...current, [active.id]: correct }));
    if (correct) {
      setProgress(current => ({
        ...current,
        [active.id]: { ...activeProgress, quizPassed: true },
      }));
    }
  }

  function resetProgress() {
    setProgress({});
    setQuizAnswers({});
    setQuizResults({});
    setActiveStepIndex(0);
  }

  return <div className="page-wrap">
    <section className="page-hero"><div className="container">
      <div className="eyebrow">FROM CONFUSION TO CLARITY</div>
      <h1>How to fix <span>errors</span></h1>
      <p>Choose an error type, work through practical diagnosis and repair steps, then check what you learned.</p>
    </div></section>
    <section className="section-pad"><div className="container">
      <SectionHeading eyebrow="TROUBLESHOOTING DESK" title="Learn to diagnose, fix, and verify" description="Explore error types from every course topic alongside practical setup and tool guides. Complete each short step and test your understanding." />

      <div className="fix-progress-panel">
        <div><strong>{completedActivities} of {totalActivities} activities complete</strong><span>Step and knowledge-check progress is saved in this browser.</span></div>
        <div className="fix-progress-controls">
          <div className="progress-track" role="progressbar" aria-label="Fix guide learning progress" aria-valuenow={completedActivities} aria-valuemin="0" aria-valuemax={totalActivities}>
            <span style={{ width: `${totalActivities ? completedActivities / totalActivities * 100 : 0}%` }} />
          </div>
          {completedActivities > 0 && <button type="button" className="progress-reset" onClick={resetProgress}>Reset progress</button>}
        </div>
      </div>
      {storageWarning && <p className="progress-warning" role="status">{storageWarning}</p>}

      <div className="filter-bar fix-guide-filters">
        <label className="search-field guide-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search errors, causes, or fixes..." aria-label="Search fix guides" /></label>
        <label className="visually-hidden" htmlFor="fix-guide-category">Filter by topic</label>
        <select id="fix-guide-category" value={category} onChange={event => setCategory(event.target.value)}>
          {categories.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="results-line">{guides.length} {guides.length === 1 ? "guide" : "guides"} · {learningGuides.length} total</div>

      <div className="guide-layout">
        <aside className="guide-sidebar" aria-label="Available error guides">
          <div className="guide-list">{guides.map(guide => {
            const item = progress[guide.id] || { completedSteps: [], quizPassed: false };
            const done = guide.steps.every((_, index) => item.completedSteps.includes(index)) && item.quizPassed;
            return <button type="button" key={guide.id} className={`guide-option ${active?.id === guide.id ? "selected" : ""}`} aria-current={active?.id === guide.id ? "true" : undefined} onClick={() => chooseGuide(guide.id)}>
              <span>{guide.category} · {guide.level}</span>
              <strong>{guide.title}</strong>
              <i aria-hidden="true">{done ? "✓" : "→"}</i>
            </button>;
          })}{guides.length === 0 && <p className="small-muted p-3">No guides match those filters.</p>}</div>
        </aside>

        {active ? <article className="guide-detail" aria-live="polite">
          <div className="category-pill">{active.category} · {active.level}</div>
          <h2>{active.title}</h2>
          <p className="guide-summary">{active.summary}</p>
          {active.cause && <div className="guide-cause"><strong>Common cause</strong><p>{active.cause}</p></div>}
          {active.fix && <div className="guide-fix"><strong>Recommended fix</strong><p>{active.fix}</p></div>}

          <div className="guide-step-heading">
            <div><h3>Work through it</h3><span>Step {activeStepIndex + 1} of {active.steps.length}</span></div>
            <div className="guide-step-progress" role="progressbar" aria-label={`${active.title} step progress`} aria-valuenow={activeProgress.completedSteps.length} aria-valuemin="0" aria-valuemax={active.steps.length}>
              <span style={{ width: `${activeProgress.completedSteps.length / active.steps.length * 100}%` }} />
            </div>
          </div>
          <section className={`guided-step-card ${activeStepComplete ? "complete" : ""}`} aria-live="polite">
            <div className="guided-step-number">{activeStepComplete ? "✓" : String(activeStepIndex + 1).padStart(2, "0")}</div>
            <p>{active.steps[activeStepIndex]}</p>
            <button type="button" className="lesson-complete-button" onClick={toggleCurrentStep}>
              {activeStepComplete ? "Mark step incomplete" : "Mark step complete"}
            </button>
          </section>
          <div className="lesson-step-actions fix-step-actions">
            <button type="button" onClick={() => setActiveStepIndex(index => Math.max(0, index - 1))} disabled={activeStepIndex === 0}>Previous step</button>
            <span>{activeProgress.completedSteps.length} of {active.steps.length} steps complete</span>
            <button type="button" onClick={() => setActiveStepIndex(index => Math.min(active.steps.length - 1, index + 1))} disabled={activeStepIndex === active.steps.length - 1 || !activeStepComplete}>Next step</button>
          </div>

          {active.code && <><h3>Example code or command</h3><CodeExample code={active.code.replaceAll("\\n", "\n")} language={active.category} /></>}

          <section className="guide-knowledge-check">
            <div className="eyebrow">CHECK YOUR UNDERSTANDING</div>
            <h3>After trying a fix, what should you do next?</h3>
            <fieldset disabled={!allStepsComplete || activeProgress.quizPassed}>
              <legend className="visually-hidden">Choose the best next step</legend>
              {reviewOptions.map((option, index) => <label key={option} className="guide-answer">
                <input type="radio" name={`review-${active.id}`} value={index} checked={quizAnswers[active.id] === index} onChange={() => {
                  setQuizAnswers(current => ({ ...current, [active.id]: index }));
                  setQuizResults(current => { const next = { ...current }; delete next[active.id]; return next; });
                }} />
                <span>{option}</span>
              </label>)}
            </fieldset>
            {!allStepsComplete && <p className="guide-check-hint">Complete all guide steps to unlock the knowledge check.</p>}
            <div className="guide-check-actions">
              <button type="button" className="btn-primary-custom" onClick={checkAnswer} disabled={!allStepsComplete || quizAnswers[active.id] === undefined || activeProgress.quizPassed}>Check answer</button>
              {activeProgress.quizPassed && <span className="guide-check-feedback correct" role="status">Correct. This guide is complete!</span>}
              {quizResults[active.id] === false && <span className="guide-check-feedback incorrect" role="status">Not quite. Retest the same scenario and confirm the result.</span>}
            </div>
          </section>
          <div className="tip-box"><b>Debugging habit</b><p>Change one thing at a time. Reproduce the issue, note what changed, and verify the same scenario after each fix.</p></div>
        </article> : <div className="empty-state"><h3>No matching guides</h3><p>Try a different search term or topic.</p><button className="btn-primary-custom" type="button" onClick={() => { setQuery(""); setCategory("All topics"); }}>Show all guides</button></div>}
      </div>
    </div></section>
  </div>;
}
