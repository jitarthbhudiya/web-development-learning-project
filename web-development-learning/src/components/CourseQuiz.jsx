import { useState } from "react";

export default function CourseQuiz({ question, completed, onComplete }) {
  const [selected, setSelected] = useState("");
  const [checked, setChecked] = useState(false);
  const isCorrect = selected === question.answer;

  function checkAnswer() {
    if (!selected) return;
    setChecked(true);
    if (selected === question.answer) onComplete();
  }

  function tryAgain() {
    setSelected("");
    setChecked(false);
  }

  return <section className="course-check" aria-labelledby="course-check-title">
    <div className="course-check-heading">
      <div>
        <div className="eyebrow">COURSE KNOWLEDGE CHECK</div>
        <h3 id="course-check-title">Check what you learned</h3>
      </div>
      {completed && <span className="course-check-complete">Passed</span>}
    </div>
    <fieldset className="course-check-options">
      <legend>{question.question}</legend>
      {question.options.map(option => <label className={`course-check-option ${checked && option === question.answer ? "correct" : ""} ${checked && selected === option && !isCorrect ? "incorrect" : ""}`} key={option}>
        <input
          type="radio"
          name="course-check-answer"
          value={option}
          checked={selected === option}
          disabled={checked}
          onChange={() => setSelected(option)}
        />
        <span>{option}</span>
      </label>)}
    </fieldset>
    {checked && <p className={`course-check-feedback ${isCorrect ? "correct" : "incorrect"}`} role="status">
      {isCorrect ? "Correct!" : `Not quite. The answer is ${question.answer}.`} {question.explanation}
    </p>}
    {checked
      ? <button type="button" className="course-check-button" onClick={tryAgain}>Try another answer</button>
      : <button type="button" className="course-check-button" onClick={checkAnswer} disabled={!selected}>Check answer</button>}
  </section>;
}
