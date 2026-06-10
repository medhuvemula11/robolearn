export default function StatusRail({ hardwareSummary, behavior, error }) {
  return (
    <section className="status-rail" aria-label="Lesson status">
      <div>
        <span>Hardware</span>
        <strong>{hardwareSummary}</strong>
      </div>
      <div>
        <span>Behavior</span>
        <strong>{behavior}</strong>
      </div>
      {error && (
        <div className="warning">
          <span>Fallback</span>
          <strong>{error}</strong>
        </div>
      )}
    </section>
  );
}
