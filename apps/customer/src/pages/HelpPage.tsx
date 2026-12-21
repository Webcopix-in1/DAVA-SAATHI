import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { faqItems, matchFaqAnswer } from '../data/faq';
import type { TranslationKey } from '../i18n';

interface ChatMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
}

export function HelpPage() {
  const { t } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [messageId, setMessageId] = useState(1);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  const addExchange = (question: string, answerKey: TranslationKey) => {
    const answer = t(answerKey);
    setMessages((current) => [
      ...current,
      { id: messageId, role: 'user', text: question },
      { id: messageId + 1, role: 'bot', text: answer },
    ]);
    setMessageId((current) => current + 2);
  };

  const handleQuickQuestion = (questionKey: TranslationKey, answerKey: TranslationKey) => {
    addExchange(t(questionKey), answerKey);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    const answerKey = matchFaqAnswer(question);
    addExchange(question, answerKey);
    setInput('');
  };

  return (
    <div className="page with-nav">
      <Header variant="main" />

      <main className="page-content help-content">
        <div className="page-heading">
          <span className="eyebrow">
            <Icon name="help" size={15} />
            {t('demoShort')}
          </span>
          <h1>{t('helpTitle')}</h1>
          <p>{t('helpSubtitle')}</p>
        </div>

        <section aria-labelledby="quick-questions-title">
          <h2 id="quick-questions-title" className="small-section-title">
            {t('quickTitle')}
          </h2>
          <div className="quick-faq-grid">
            {faqItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quick-faq-chip"
                onClick={() => handleQuickQuestion(item.questionKey, item.answerKey)}
              >
                <span>{t(item.questionKey)}</span>
                <Icon name="chevronRight" size={15} />
              </button>
            ))}
          </div>
        </section>

        <section className="card chat-card" aria-labelledby="helper-title">
          <div className="chat-head">
            <div className="chat-avatar" aria-hidden="true">
              <Icon name="chat" size={20} />
            </div>
            <div className="chat-head-text">
              <h2 id="helper-title">{t('botName')}</h2>
              <span className="chat-badge">{t('botBadge')}</span>
            </div>
          </div>

          <div className="chat-log" ref={logRef} role="log" aria-live="polite">
            <div className="chat-bubble-row bot">
              <div className="chat-bubble bot">{t('botGreeting')}</div>
            </div>
            {messages.map((message) => (
              <div key={message.id} className={`chat-bubble-row ${message.role}`}>
                <div className={`chat-bubble ${message.role}`}>{message.text}</div>
              </div>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="helper-message">
              {t('botInputLabel')}
            </label>
            <input
              id="helper-message"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t('botInputPlaceholder')}
              autoComplete="off"
              inputMode="text"
              enterKeyHint="send"
            />
            <button
              type="submit"
              className="chat-send-btn"
              aria-label={t('botSend')}
              disabled={!input.trim()}
            >
              <Icon name="send" size={19} />
            </button>
          </form>
        </section>

        <p className="keyboard-hint">
          <Icon name="info" size={15} />
          {t('keyboardHint')}
        </p>

        <p className="page-footnote">{t('fictionalData')}</p>
      </main>
    </div>
  );
}
