import { useState } from "react";
import { content } from "../content.js";
import Screen from "../components/Screen.jsx";
import StarRating from "../components/StarRating.jsx";
import Confetti from "../components/Confetti.jsx";

export default function RateMe({ onBack, onDone }) {
  const { title, subtitle, questions, results } = content.rate;
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(0));
  const [i, setI] = useState(0);
  const finished = i >= questions.length;

  const rate = (n) => {
    const next = [...answers];
    next[i] = n;
    setAnswers(next);
    // small pause so the star animation is visible before moving on
    setTimeout(() => {
      setI((x) => {
        const to = x + 1;
        if (to >= questions.length) onDone();
        return to;
      });
    }, 650);
  };

  const total = answers.reduce((a, b) => a + b, 0);
  const avg = total / questions.length;
  const verdict = results.find((r) => avg >= r.min) || results[results.length - 1];

  return (
    <Screen title={title} subtitle={finished ? "" : subtitle} onBack={onBack}>
      {!finished ? (
        <div className="card glass rate-card" key={i}>
          <p className="eyebrow">
            Question {i + 1} of {questions.length}
          </p>
          <div className="rate-progress">
            <div style={{ width: `${(i / questions.length) * 100}%` }} />
          </div>
          <h2 className="rate-q">{questions[i]}</h2>
          <StarRating name={`rate-q${i}`} value={answers[i]} onChange={rate} />
          {i > 0 && (
            <button className="link-btn" onClick={() => setI(i - 1)}>
              ← previous question
            </button>
          )}
        </div>
      ) : (
        <div className="card glass rate-card pop">
          {avg >= 4.5 && <Confetti />}
          <p className="eyebrow">Your rating</p>
          <div className="rate-score">
            <strong>{total}</strong>
            <span>/ {questions.length * 5} ⭐</span>
          </div>
          <p className="lead">{verdict.text}</p>
          <ul className="rate-list">
            {questions.map((q, k) => (
              <li key={k}>
                <span>{q}</span>
                <b aria-label={`${answers[k]} stars`}>{"★".repeat(answers[k])}{"☆".repeat(5 - answers[k])}</b>
              </li>
            ))}
          </ul>
          <div className="row">
            <button className="btn ghost" onClick={() => { setAnswers(Array(questions.length).fill(0)); setI(0); }}>
              Rate again
            </button>
            <button className="btn primary" onClick={onBack}>
              Next gift →
            </button>
          </div>
        </div>
      )}
    </Screen>
  );
}
