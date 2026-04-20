import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_MESSAGES, CANNED_RESPONSES, QUICK_CHIPS } from '../data/doubts';

function Doubt() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (rawText) => {
    const textToSend = (rawText ?? inputText).trim();

    if (!textToSend) {
      return;
    }

    setMessages((prev) => [...prev, { role: 'user', text: textToSend }]);
    setInputText('');
    setIsTyping(true);

    window.setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * CANNED_RESPONSES.length);
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: 'ai', text: CANNED_RESPONSES[randomIndex] }]);
    }, 1200);
  };

  return (
    <section className="page flex min-h-screen flex-col bg-white pb-24">
      <header className="bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-5 py-4">
        <div className="flex items-center justify-between text-white">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-xl leading-none transition-all active:scale-95"
            aria-label="Go back"
          >
            ←
          </button>
          <h1 className="text-base font-bold">🤖 AI Doubt Solver</h1>
          <button type="button" className="text-base leading-none" aria-label="Info">
            ℹ
          </button>
        </div>
        <span className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
          Powered by AI · Responds instantly
        </span>
      </header>

      <div className="flex-1 overflow-y-auto bg-white px-4 py-4 pb-32">
        {messages.length === 0 ? (
          <p className="mt-10 text-center text-sm text-gray-500">Ask me anything about your lessons 💬</p>
        ) : (
          <div className="space-y-3">
            {messages.map((message, index) => {
              const isUser = message.role === 'user';

              return (
                <div
                  key={`${message.role}-${index}-${message.text.slice(0, 20)}`}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {isUser ? (
                    <div className="max-w-[80%] rounded-[20px] rounded-tr-sm bg-[#3B82F6] px-4 py-3 text-sm text-white">
                      {message.text}
                    </div>
                  ) : (
                    <div className="flex max-w-[85%] items-start gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-sm">
                        🤖
                      </div>
                      <div className="rounded-[20px] rounded-tl-sm border-l-4 border-[#8B5CF6] bg-white px-4 py-3 text-sm text-gray-800 shadow-sm">
                        {message.text}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping ? (
              <div className="flex justify-start">
                <div className="flex max-w-[85%] items-start gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-sm">
                    🤖
                  </div>
                  <div className="rounded-[20px] rounded-tl-sm border-l-4 border-[#8B5CF6] bg-white px-4 py-3 text-sm text-gray-800 shadow-sm">
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400 [animation-delay:240ms]" />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">AI is thinking...</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="fixed inset-x-0 bottom-16 z-30 border-t bg-white px-4 py-3 shadow-[0_-4px_12px_rgba(15,23,42,0.08)]">
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setInputText(chip);
                  sendMessage(chip);
                }}
                className="whitespace-nowrap rounded-full border border-gray-300 px-3 py-1.5 text-sm text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask any doubt..."
              className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-purple-400"
            />
            <button
              type="button"
              onClick={() => sendMessage()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B5CF6] text-white transition-all hover:bg-purple-600 active:scale-95"
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Doubt;
