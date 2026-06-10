export default function PromptPanel({
  prompt,
  examples,
  isGenerating,
  onPromptChange,
  onGenerate,
  onExample
}) {
  return (
    <section className="panel prompt-panel">
      <div className="panel-heading">
        <p className="eyebrow">Mission input</p>
        <h2>Describe the build</h2>
      </div>

      <textarea
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        aria-label="Describe what your robot or Arduino should do"
      />

      <button className="primary-action" onClick={onGenerate} disabled={isGenerating}>
        <span aria-hidden="true">{isGenerating ? "..." : ">>"}</span>
        {isGenerating ? "Generating lesson" : "Generate code lesson"}
      </button>

      <div className="example-grid" aria-label="Example prompts">
        {examples.map((example) => (
          <button key={example.label} onClick={() => onExample(example)}>
            {example.label}
          </button>
        ))}
      </div>
    </section>
  );
}
