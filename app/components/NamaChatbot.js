"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

export default function NamaChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I’m NAMA Foundation’s assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    const userMessage = input.trim();

    if (!userMessage || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Chatbot request failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.answer ||
            "I don’t have confirmed information about that. Please contact NAMA Foundation through the Contact page.",
        },
      ]);
    } catch (error) {
      console.error("Chatbot frontend error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again later or contact NAMA Foundation through the Contact page.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {isOpen && (
        <div className="nama-chatbot-window">
          <div className="nama-chatbot-header">
            <div>
              <h4>NAMA Assistant</h4>
              <p>Questions? Chat with me!</p>
            </div>

            <button
              type="button"
              className="nama-chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={20} />
            </button>
          </div>

          <div className="nama-chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`nama-chatbot-message ${
                  message.role === "user"
                    ? "nama-chatbot-message-user"
                    : "nama-chatbot-message-assistant"
                }`}
              >
                {message.role === "assistant" ? (
                  <div className="nama-chatbot-markdown">
                    <ReactMarkdown
                      components={{
                        strong: ({ children }) => (
                          <strong className="nama-chatbot-bold">
                            {children}
                          </strong>
                        ),
                        ol: ({ children }) => (
                          <ol className="nama-chatbot-list nama-chatbot-ordered-list">
                            {children}
                          </ol>
                        ),
                        ul: ({ children }) => (
                          <ul className="nama-chatbot-list nama-chatbot-unordered-list">
                            {children}
                          </ul>
                        ),
                        li: ({ children }) => (
                          <li className="nama-chatbot-list-item">
                            {children}
                          </li>
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  message.content
                )}
              </div>
            ))}

            {isLoading && (
              <div className="nama-chatbot-message nama-chatbot-message-assistant nama-chatbot-loading">
                <Loader2 size={16} className="nama-chatbot-spinner" />
                Thinking...
              </div>
            )}
          </div>

          <div className="nama-chatbot-input-area">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me..."
              rows={1}
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="nama-chatbot-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open chatbot"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={28} />}
      </button>
    </>
  );
}