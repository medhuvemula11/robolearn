# RoboLearn

RoboLearn is a futuristic Arduino and robotics teaching app. Students describe what they want their robot or circuit to do in plain English, then the app generates:

- Arduino-style starter code
- line-by-line explanations
- a visual LED/button simulation
- component concept lessons

## Run locally

```bash
npm install
npm run dev
```

## Vercel + Groq API

The app works out of the box with a local educational fallback generator. For real AI generation, deploy it on Vercel and add these environment variables:

```bash
GROQ_API_KEY=your_groq_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

The browser calls `/api/generate`, which runs as a Vercel serverless function. That keeps the Groq key private instead of exposing it in frontend JavaScript.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Add `GROQ_API_KEY` in Project Settings > Environment Variables.
4. Optionally add `GROQ_MODEL` if you want to change the model.
5. Deploy.
