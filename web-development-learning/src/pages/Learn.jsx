import { useEffect, useMemo, useRef, useState } from "react";
import CodeExample from "../components/CodeExample.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { learningTopics } from "../data/learning.js";
import QuickQuiz from "../components/QuickQuiz.jsx";
import CourseQuiz from "../components/CourseQuiz.jsx";
import { courseChecks, lessonTasks } from "../data/lessonPractice.js";
import { lessonExplanations } from "../data/lessonExplanations.js";
import { Link } from "react-router-dom";
const progressStorageKey = "codestart-learning-progress";
const tracks = ["All topics", ...new Set(learningTopics.map(topic => topic.track))];

export default function Learn() {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState("All topics");
  const [selectedId, setSelectedId] = useState(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [lessonAnswers, setLessonAnswers] = useState({});
  const [storageReady, setStorageReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState("");
  const selectedCourseRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(progressStorageKey) || "[]");
      if (Array.isArray(saved) && saved.every(item => typeof item === "string")) {
        setCompletedLessons(saved);
      }
    } catch {
      setStorageWarning("Progress could not be loaded from this browser. You can still use the courses for this visit.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify(completedLessons));
    } catch {
      setStorageWarning("Progress could not be saved in this browser. Your current checklist remains available until you leave this page.");
    }
  }, [completedLessons, storageReady]);

  useEffect(() => {
    if (selectedId) {
      selectedCourseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  const filteredTopics = useMemo(() => {
    const search = query.trim().toLowerCase();
    return learningTopics.filter(topic => {
      const matchesTrack = track === "All topics" || topic.track === track;
      const searchable = `${topic.title} ${topic.summary} ${topic.category} ${topic.track} ${topic.modules.join(" ")}`.toLowerCase();
      return matchesTrack && (!search || searchable.includes(search));
    });
  }, [query, track]);

  const selected = learningTopics.find(topic => topic.id === selectedId);
  const completedCount = topic => topic.modules.filter((_, index) => completedLessons.includes(`${topic.id}:${index}`)).length;
  const isQuizComplete = topic => completedLessons.includes(`quiz:${topic.id}`);
  const totalLessons = learningTopics.reduce((total, topic) => total + topic.modules.length + 1, 0);
  const totalCompleted = learningTopics.reduce((total, topic) => total + completedCount(topic) + Number(isQuizComplete(topic)), 0);
  const selectedLessonId = selected ? `${selected.id}:${selectedLessonIndex}` : "";
  const selectedLesson = selected?.modules[selectedLessonIndex];
  const selectedTask = selected ? lessonTasks[selected.id]?.[selectedLessonIndex] : "";
  const lessonExplanation = selected
    ? lessonExplanations[selected.id]?.[selectedLessonIndex]
      ?? `${selected.summary} In this lesson, focus on ${selectedLesson.toLowerCase()}. Review the key idea, then try the practical task.`
    : "";
  const lessonKeyIdea = selected?.notes[selectedLessonIndex % selected.notes.length];

  function toggleLesson(topicId, index) {
    const lessonId = `${topicId}:${index}`;
    setCompletedLessons(current => current.includes(lessonId)
      ? current.filter(item => item !== lessonId)
      : [...current, lessonId]);
  }

  function clearProgress() {
    setCompletedLessons([]);
  }

  function openCourse(topicId) {
    setSelectedLessonIndex(0);
    setSelectedId(current => current === topicId ? null : topicId);
  }

  function markQuizComplete(topicId) {
    const quizId = `quiz:${topicId}`;
    setCompletedLessons(current => current.includes(quizId) ? current : [...current, quizId]);
  }

  return <div className="page-wrap">
    <section className="page-hero"><div className="container">
      <div className="eyebrow">LEARN THE BUILDING BLOCKS</div>
      <h1>Web development <span>courses</span></h1>
      <p>Choose a guided topic, follow short lessons at your own pace, and explore trusted learning resources from across the web.</p>
    </div></section>
    <section className="section-pad"><div className="container">
      <SectionHeading eyebrow="LEARNING PATHS" title="Pick a skill to build" description="Browse practical learning paths spanning the foundations, accessibility, performance, design, and modern web development." />

      <div className="course-progress-bar">
        <div><span className="course-progress-icon">✓</span><span><strong>{totalCompleted} of {totalLessons} learning activities complete</strong><small>Lessons and course checks are saved in this browser.</small></span></div>
        <div className="course-progress-actions">
        <div className="progress-track" role="progressbar" aria-label="Overall course progress" aria-valuenow={totalCompleted} aria-valuemin="0" aria-valuemax={totalLessons}><span style={{ width: `${totalLessons ? totalCompleted / totalLessons * 100 : 0}%` }} /></div>
          {totalCompleted > 0 && <button type="button" className="progress-reset" onClick={clearProgress}>Reset progress</button>}
        </div>
      </div>
      {storageWarning && <p className="progress-warning" role="status">{storageWarning}</p>}

      <div className="course-filters">
        <label className="search-field course-search"><span aria-hidden="true">⌕</span><input aria-label="Search courses" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search courses or skills..." /></label>
        <label className="course-filter-label" htmlFor="course-track">Learning path</label>
        <select id="course-track" className="course-track-select" value={track} onChange={event => setTrack(event.target.value)}>
          {tracks.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="course-results-count">{filteredTopics.length} {filteredTopics.length === 1 ? "course" : "courses"}</div>

      {filteredTopics.length > 0 ? <div className="course-grid">
        {filteredTopics.map(topic => {
          const done = completedCount(topic);
          const activitiesDone = done + Number(isQuizComplete(topic));
          const activityTotal = topic.modules.length + 1;
          const percent = Math.round(activitiesDone / activityTotal * 100);
          return <article className={`course-card ${selectedId === topic.id ? "course-card-selected" : ""}`} key={topic.id}>
            <div className="course-card-top"><span className="course-icon" aria-hidden="true">{topic.icon}</span><span className="course-track-pill">{topic.track}</span></div>
            <h2>{topic.title}</h2>
            <p>{topic.summary}</p>
            <div className="course-meta"><span>{topic.level}</span><span>{topic.duration}</span></div>
            <div className="course-card-progress"><span>{activitiesDone}/{activityTotal} activities</span><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div>
            <button type="button" className="course-open-button" aria-expanded={selectedId === topic.id} aria-controls="course-detail" onClick={() => openCourse(topic.id)}>
              {selectedId === topic.id ? "Close course" : activitiesDone > 0 ? "Continue learning" : "Start learning"} <span aria-hidden="true">{selectedId === topic.id ? "↑" : "→"}</span>
            </button>
          </article>;
        })}
      </div> : <div className="empty-state"><h3>No matching courses</h3><p>Try a different search term or learning path.</p><button className="btn-primary-custom" type="button" onClick={() => { setQuery(""); setTrack("All topics"); }}>Show all courses</button></div>}

      {selected && <article className="course-detail" id="course-detail" ref={selectedCourseRef} aria-live="polite">
        <div className="course-detail-heading"><div><div className="category-pill">{selected.track} · {selected.level}</div><h2>{selected.title}</h2><p>{selected.summary}</p></div><button type="button" className="course-close" aria-label="Close course details" onClick={() => setSelectedId(null)}>×</button></div>
        <div className="course-detail-columns">
          <div>
            <h3>Course outline</h3>
            <p className="course-detail-hint">Choose a lesson to study it, try its task, then mark it complete.</p>
            <ol className="course-module-list">{selected.modules.map((module, index) => {
              const isComplete = completedLessons.includes(`${selected.id}:${index}`);
              const isSelected = selectedLessonIndex === index;
              return <li key={module}>
                <button type="button" className={`course-module ${isComplete ? "module-complete" : ""} ${isSelected ? "module-selected" : ""}`} aria-current={isSelected ? "step" : undefined} onClick={() => setSelectedLessonIndex(index)}>
                  <span className="module-check" aria-hidden="true">{isComplete ? "✓" : String(index + 1).padStart(2, "0")}</span>
                  <span>{module}<small>{isComplete ? "Completed" : isSelected ? "Currently studying" : "Open lesson"}</small></span>
                </button>
              </li>;
            })}</ol>
          </div>
          <div className="course-study">
            <section className="course-lesson" aria-live="polite">
              <div className="course-lesson-kicker">LESSON {selectedLessonIndex + 1} OF {selected.modules.length}</div>
              <h3>{selectedLesson}</h3>
              <p>{lessonExplanation}</p>
              <div className="lesson-key-idea"><strong>Remember</strong><span>{lessonKeyIdea}</span></div>
              <div className="lesson-task">
                <div className="eyebrow">YOUR TURN</div>
                <h4>Practical task</h4>
                <p>{selectedTask}</p>
                <label htmlFor="lesson-notes">Your draft solution or notes (not saved)</label>
                <textarea
                  id="lesson-notes"
                  rows="4"
                  value={lessonAnswers[selectedLessonId] || ""}
                  onChange={event => setLessonAnswers(current => ({ ...current, [selectedLessonId]: event.target.value }))}
                  placeholder="Try the task, then jot down what you learned."
                />
                <div className="lesson-task-actions">
                  <Link to="/playground" className="lesson-playground-link">Open the code playground <span aria-hidden="true">↗</span></Link>
                  <button type="button" className="lesson-complete-button" onClick={() => toggleLesson(selected.id, selectedLessonIndex)}>
                    {completedLessons.includes(selectedLessonId) ? "Mark as not complete" : "Mark lesson complete"}
                  </button>
                </div>
              </div>
              <div className="lesson-step-actions">
                <button type="button" onClick={() => setSelectedLessonIndex(index => Math.max(0, index - 1))} disabled={selectedLessonIndex === 0}>Previous lesson</button>
                <span>Lesson {selectedLessonIndex + 1} of {selected.modules.length}</span>
                <button type="button" onClick={() => setSelectedLessonIndex(index => Math.min(selected.modules.length - 1, index + 1))} disabled={selectedLessonIndex === selected.modules.length - 1}>Next lesson</button>
              </div>
            </section>
            <h3>Quick notes</h3>
            <ul className="learning-notes">{selected.notes.map(note => <li key={note}>{note}</li>)}</ul>
            <h3>Try an example</h3>
            <CodeExample code={selected.code} language={selected.title} />
            <h3>More learning resources</h3>
            <div className="resource-links">{selected.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a>)}</div>
            <CourseQuiz
              key={selected.id}
              question={courseChecks[selected.id]}
              completed={isQuizComplete(selected)}
              onComplete={() => markQuizComplete(selected.id)}
            />
          </div>
        </div>
      </article>}

      <section className="quick-quiz-wrap" aria-label="Web development knowledge check">
        <div className="quick-quiz-heading">
          <div className="eyebrow">KNOWLEDGE CHECK</div>
          <p>Try 10 questions covering HTML, CSS, JavaScript, React, accessibility, and web performance.</p>
        </div>
        <QuickQuiz />
      </section>
    </div></section>
  </div>;
}
