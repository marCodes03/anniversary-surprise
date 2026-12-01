/*
  From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/young-horse-7
  MIT License, Copyright (c) elijahgummer (Elijah W Gummer)

  Adapted to a React component: unique input names/ids per question, controlled
  value, and class names prefixed "star-radio" (styles in StarRating.css).
*/
import "./StarRating.css";

const STAR =
  "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z";

export default function StarRating({ name, value, onChange }) {
  return (
    <div className="star-radio" role="radiogroup">
      {[1, 2, 3, 4, 5].map((n) => {
        const id = `${name}-${n}`;
        return [
          <input
            key={`i${n}`}
            value={n}
            name={name}
            type="radio"
            id={id}
            checked={value === n}
            onChange={() => onChange(n)}
          />,
          <label key={`l${n}`} title={`${n} ${n === 1 ? "star" : "stars"}`} htmlFor={id} className={value >= n ? "lit" : ""}>
            <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 576 512" aria-hidden="true">
              <path d={STAR} />
            </svg>
            <span className="sr-only">{n} stars</span>
          </label>,
        ];
      })}
    </div>
  );
}
