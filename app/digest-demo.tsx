"use client";

import { useState } from "react";
import { CheckCheck, Star } from "lucide-react";

const stories = [
  {
    headline: "OpenAI introduces GPT-5",
    summary: "The new model in ChatGPT switches between quick answers and deeper reasoning based on the question.",
    score: 9,
    url: "https://openai.com/index/introducing-gpt-5/",
  },
  {
    headline: "Google DeepMind unveils Genie 3",
    summary: "Genie 3 turns a text prompt into a virtual world that people can explore in real time.",
    score: 8,
    url: "https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/",
  },
];

function Digest() {
  return (
    <>
      <strong>Tech &amp; AI News Digest</strong>
      <time dateTime="2025-08-07">August 7, 2025</time>
      <ol>
        {stories.map((story) => (
          <li key={story.url}>
            <strong>{story.headline}</strong>
            <span className="score">
              <Star aria-hidden="true" size={16} fill="currentColor" />
              {story.score}/10
            </span>
            <p>{story.summary}</p>
            <a href={story.url} aria-label={`Read more about ${story.headline}`}>Read more</a>
          </li>
        ))}
      </ol>
      <small>Example scores for this demo</small>
    </>
  );
}

export function DigestDemo() {
  const [command, setCommand] = useState("/whatsnew");

  return (
    <section id="digest" aria-labelledby="digest-title">
      <div className="container demo">
        <div>
          <h2 id="digest-title">Sample digest</h2>
          <p>Choose a Telegram command to see a sample reply. Send <code>/whatsnew</code> for a fresh search or <code>/start</code> for help.</p>
          <div className="commands" role="group" aria-label="Try a command">
            {["/whatsnew", "/start"].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={command === value}
                onClick={() => setCommand(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <details>
            <summary>How does scoring work?</summary>
            <p>The score estimates how credible a story is. The model weighs the source’s reputation and details like dates and figures. For example, a company announcement with a release date gives it more evidence than an unsourced rumor.</p>
          </details>
        </div>
        <div className="chat" aria-live="polite" aria-atomic="true">
          <div className="sent">
            {command}
            <CheckCheck aria-hidden="true" size={18} />
          </div>
          <div className="reply">
            {command === "/whatsnew" ? (
              <Digest />
            ) : (
              <>
                <strong>Tech &amp; AI News Agent</strong>
                <p>Send /whatsnew to fetch fresh tech news right now. I also check for news every six hours.</p>
                <p>I track model and product launches, funding, IPOs, mergers, leadership changes, layoffs, breakthroughs and industry reports.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
