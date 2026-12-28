import Image from "next/image";
import { Code2, Terminal } from "lucide-react";
import { DigestDemo } from "./digest-demo";
import { CopyCommand } from "./copy-command";
import logo from "./icon.png";

const repository = "https://github.com/Pritamawatade/news-agent";

const steps = [
  {
    title: "Find stories",
    description: "Firecrawl searches eight topics, from AI launches to layoffs, across the past two days. The bot gives trusted sources priority.",
    source: "firecrawl",
  },
  {
    title: "Remove repeats",
    description: "The bot compares links and headline keywords with 30 days of history in news.db. Two outlets covering the same launch can become one story.",
    source: "db",
  },
  {
    title: "Score and summarize",
    description: "The bot reads up to five articles and can use search excerpts from trusted sites. A model on Groq rates credibility and summarizes stories scoring at least 7 out of 10.",
    source: "agent",
  },
  {
    title: "Send to Telegram",
    description: "Telegram delivers one message to your chosen chat with a summary, score and source link for each story. If nothing qualifies, the bot skips the digest.",
    source: "telegram",
  },
];

function Brand() {
  return (
    <a className="brand" href="#top">
      <Image src={logo} width={36} height={36} loading="eager" unoptimized alt="" />
      News Agent
    </a>
  );
}

function GitHubLink() {
  return (
    <a className="button github" href={repository}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05a4.44 4.44 0 0 1 1.18 3.09c0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.06.79 2.14v3.15c0 .31.21.67.79.55A11.5 11.5 0 0 0 12 .7Z" />
      </svg>
      GitHub
    </a>
  );
}

function Hero() {
  return (
    <div className="hero" id="top">
      <div className="landscape" aria-hidden="true" />
      <header className="container">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#digest">Sample digest</a>
          <a href="#setup">Setup</a>
        </nav>
        <GitHubLink />
      </header>
      <div className="container intro">
        <div className="tag"><Code2 size={17} aria-hidden="true" /> Open-source Telegram bot</div>
        <h1>Tech &amp; AI news,<br />straight to you<span>.</span></h1>
        <p>
          Run News Agent on your computer or a server. It checks for fresh tech
          and AI news every six hours and sends one digest to your Telegram chat.
        </p>
        <div className="actions">
          <a className="button primary" href="#digest">
            <svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="currentColor">
              <path d="M21.8 3.5 18.6 20c-.25 1.19-.96 1.49-1.94.93l-5.5-4.05-2.66 2.56c-.3.29-.53.54-1.07.54l.39-5.59 10.17-9.18c.44-.39-.1-.61-.68-.22L4.75 12.9.7 11.6c-.88-.28-.9-.89.19-1.32l19.67-7.58c.82-.29 1.55.19 1.24.8Z" />
            </svg>
            View sample digest
          </a>
          <a className="button secondary" href="#setup">
            <Terminal size={20} aria-hidden="true" /> Set up the bot
          </a>
        </div>
      </div>
    </div>
  );
}

function Workflow() {
  return (
    <section className="container workflow" id="how-it-works" aria-labelledby="workflow-title">
      <h2 id="workflow-title">How it works</h2>
      <p className="workflow-intro">
        Each scheduled check runs the same steps as <code>/whatsnew</code>.
        Send that command to your bot anytime to search for new stories right away.
      </p>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title}>
            <div className="step-icon" aria-hidden="true" style={{ backgroundPositionX: `${index * 100 / 3}%` }} />
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <a className="source-link" href={`${repository}/blob/main/src/${step.source}.ts`}>
              {step.source}.ts
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Setup() {
  return (
    <section className="container setup" id="setup" aria-labelledby="setup-title">
      <div>
        <h2 id="setup-title">Run your own bot</h2>
        <p>
          You’ll need Git, <a href="https://bun.com/docs/installation">Bun</a> and a Telegram account.
          Run the commands in your terminal and keep your keys and bot token private in <code>.env</code>.
        </p>
        <a className="button secondary" href={`${repository}#setup-full-walkthrough`}>
          <Code2 size={20} aria-hidden="true" /> Read the setup guide
        </a>
      </div>
      <ol className="instructions">
        <li>
          <h3>Download News Agent</h3>
          <CopyCommand command={`git clone ${repository}.git\ncd news-agent\nbun install\ncp .env.example .env`} />
          <p>Open <code>.env</code> in the <code>news-agent</code> folder. Replace the sample values as you go.</p>
        </li>
        <li>
          <h3>Add your search and AI keys</h3>
          <p>
            Sign in to <a href="https://www.firecrawl.dev/">Firecrawl</a> and the{" "}
            <a href="https://console.groq.com/">Groq console</a>. Open API Keys in each dashboard
            and create a key. Paste them after <code>FIRECRAWL_API_KEY=</code> and <code>GROQ_API_KEY=</code> respectively.
          </p>
        </li>
        <li>
          <h3>Create a Telegram bot</h3>
          <p>
            Open <a href="https://t.me/BotFather">@BotFather</a> in Telegram and send <code>/newbot</code>.
            Choose a display name, then a unique username ending in <code>bot</code>, such as <code>my_tech_news_bot</code>.
          </p>
          <p>Copy the token BotFather sends you and paste it after <code>TELEGRAM_BOT_TOKEN=</code>.</p>
        </li>
        <li>
          <h3>Connect your private chat</h3>
          <p>
            Follow the link BotFather gives you to <strong>your new bot</strong> and tap <strong>Start</strong>.
            This lets the bot send you messages.
          </p>
          <p>
            Open <a href="https://t.me/userinfobot">@userinfobot</a> with the same Telegram account
            and tap <strong>Start</strong>. Copy the numeric ID it replies with into <code>TELEGRAM_CHAT_ID</code> and
            save <code>.env</code>. This is the only chat that can request news.
          </p>
        </li>
        <li>
          <h3>Test delivery</h3>
          <CopyCommand command="bun run test-telegram" />
          <p>Look for “Tech &amp; AI News agent connected!” in your bot’s chat.</p>
          <details>
            <summary>What if the message doesn’t arrive?</summary>
            <p>For “chat not found”, tap Start in your bot’s chat and check the numeric ID. For “Unauthorized”, copy the token again from BotFather. Save <code>.env</code> and retry the test.</p>
          </details>
        </li>
        <li>
          <h3>Start the bot</h3>
          <CopyCommand command="bun run listen" />
          <p>
            Keep this process running. Once the terminal says “listening”, send <code>/whatsnew</code> to
            your bot for an immediate search. The first scheduled check runs six hours after startup by default.
          </p>
          <details>
            <summary>Why did I get a reply but no digest?</summary>
            <p>The bot acknowledges your request before searching. If it finds no new stories that pass the credibility check, it skips the digest. Check the terminal for the search results.</p>
          </details>
        </li>
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Workflow />
        <DigestDemo />
        <Setup />
      </main>
      <footer>
        <div className="container">
          <Brand />
          <p>Built by <a href="https://github.com/Pritamawatade">Pritam Awatade</a></p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
