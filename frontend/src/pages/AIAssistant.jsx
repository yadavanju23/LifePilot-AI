import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

const prompts = ['Summarize my day', 'Create a study plan', 'Draft a team update'];

export default function AIAssistant() {
  return (
    <MainLayout>
      <section className="page-shell ai-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">AI</p>
            <h2>AI Assistant</h2>
          </div>
        </div>

        <div className="ai-layout">
          <div className="ai-chat">
            <div className="message message--assistant">
              <strong>LifePilot AI</strong>
              <p>How can I help you shape the next step in your day?</p>
            </div>
            <div className="message message--user">
              <p>Help me plan a focused afternoon.</p>
            </div>
          </div>

          <aside className="ai-sidebar">
            <h3>Suggested prompts</h3>
            <div className="prompt-list">
              {prompts.map((prompt) => (
                <button key={prompt} className="prompt-chip">{prompt}</button>
              ))}
            </div>
            <div className="ai-input-box">
              <input type="text" placeholder="Type your prompt" />
              <button>Send</button>
            </div>
          </aside>
        </div>
      </section>
    </MainLayout>
  );
}
