export default function ConceptDeck({ components }) {
  return (
    <section className="panel concept-panel">
      <div className="panel-heading">
        <p className="eyebrow">Component theory</p>
        <h2>What each part teaches</h2>
      </div>

      <div className="concept-grid">
        {components.map((component) => (
          <article
            className="concept-card"
            key={component.name}
            style={{ "--accent": component.accent }}
          >
            <div className="component-orbit" aria-hidden="true" />
            <h3>{component.name}</h3>
            <p>{component.concept}</p>
            <small>{component.beginnerTip}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
