import { buildLocalLesson } from "./localLesson.js";

export async function generateLesson(prompt) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt
    })
  });

  if (!response.ok) {
    return {
      lesson: buildLocalLesson(prompt),
      source: "Local tutor engine"
    };
  }

  return response.json();
}
