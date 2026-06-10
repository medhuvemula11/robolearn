export default function CodeLesson({ lesson }) {
  return (
    <section className="panel code-panel">
      <div className="panel-heading split-heading">
        <div>
          <p className="eyebrow">Generated sketch</p>
          <h2>{lesson.title}</h2>
        </div>
        <span className="chip">Arduino C++</span>
      </div>

      <div className="code-list">
        {lesson.lines.map((line) => (
          <article className="code-row" key={`${line.number}-${line.text}`}>
            <code>
              <span>{line.number}</span>
              {line.text || " "}
            </code>
            <p>{line.explanation}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
