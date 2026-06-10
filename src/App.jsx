import { useMemo, useState } from "react";
import { examples } from "./data/examples.js";
import { buildLocalLesson } from "./services/localLesson.js";
import { generateLesson } from "./services/aiProvider.js";
import PromptPanel from "./components/PromptPanel.jsx";
import CodeLesson from "./components/CodeLesson.jsx";
import Simulator from "./components/Simulator.jsx";
import ConceptDeck from "./components/ConceptDeck.jsx";
import StatusRail from "./components/StatusRail.jsx";

const defaultPrompt =
  "Make an LED blink every 2 seconds while a button is pressed. Explain every line like I am new to Arduino.";

export default function App() {
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [lesson, setLesson] = useState(() => buildLocalLesson(defaultPrompt));
  const [isGenerating, setIsGenerating] = useState(false);
  const [source, setSource] = useState("Local tutor engine");
  const [error, setError] = useState("");

  const hardwareSummary = useMemo(
    () => lesson.components.map((component) => component.name).join(" + "),
    [lesson.components]
  );

  async function handleGenerate(nextPrompt = prompt) {
    const cleanPrompt = nextPrompt.trim();
    if (!cleanPrompt) {
      setError("Describe a robot or Arduino behavior first.");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      const generated = await generateLesson(cleanPrompt);
      setLesson(generated.lesson);
      setSource(generated.source);
    } catch (generationError) {
      setLesson(buildLocalLesson(cleanPrompt));
      setSource("Local tutor engine");
      setError(
        generationError?.message ||
          "The AI service was unavailable, so RoboLearn used the built-in tutor."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function handleExample(example) {
    setPrompt(example.prompt);
    handleGenerate(example.prompt);
  }

  return (
    <main className="app-shell">
      <section className="hero-grid">
        <div className="brand-zone">
          <div className="brand-mark" aria-hidden="true">
            RL
          </div>
          <div>
            <p className="eyebrow">Natural language robotics lab</p>
            <h1>RoboLearn</h1>
          </div>
        </div>

        <div className="signal-panel">
          <span>AI tutor</span>
          <strong>{source}</strong>
        </div>
      </section>

      <section className="workspace-grid" aria-label="RoboLearn workspace">
        <PromptPanel
          prompt={prompt}
          examples={examples}
          isGenerating={isGenerating}
          onPromptChange={setPrompt}
          onGenerate={() => handleGenerate()}
          onExample={handleExample}
        />

        <div className="output-stack">
          <StatusRail
            hardwareSummary={hardwareSummary}
            behavior={lesson.behavior}
            error={error}
          />
          <CodeLesson lesson={lesson} />
        </div>

        <div className="lab-stack">
          <Simulator simulation={lesson.simulation} title={lesson.title} />
          <ConceptDeck components={lesson.components} />
        </div>
      </section>
    </main>
  );
}
