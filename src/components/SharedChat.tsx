import { faComment, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { chat_background, notificationSound } from "../assets";
import {
  PortfolioChatApiError,
  type PortfolioChatHistoryMessage,
  sendPortfolioChatMessage,
} from "../services/portfolioChatApi";
import "./SharedChat.css";

interface ChatMessage extends PortfolioChatHistoryMessage {
  id: string;
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: "initial-greeting",
  role: "assistant",
  content:
    "Hi! I'm Muja's AI assistant. Feel free to ask me anything about my experience, skills, or projects!",
};

export const SharedChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (audioRef.current === null && typeof Audio !== "undefined") {
    audioRef.current = new Audio(notificationSound);
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (messages.length > 1) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!isOpen && hasInteracted) {
        setShowWelcome(true);
        audioRef.current?.play().catch(() => {});
      }
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [isOpen, hasInteracted]);

  useEffect(() => {
    const handleInteraction = () => {
      setHasInteracted(true);
    };

    document.addEventListener("click", handleInteraction);
    return () => document.removeEventListener("click", handleInteraction);
  }, []);

  const submitMessage = async () => {
    const trimmed = inputMessage.trim();
    if (!trimmed || isLoading) return;

    const history: PortfolioChatHistoryMessage[] = messages
      .filter((msg) => msg.id !== INITIAL_ASSISTANT_MESSAGE.id)
      .map(({ role, content }) => ({ role, content }));

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setInputMessage("");
    setMessages((prev) => [...prev, userMsg]);

    try {
      setIsLoading(true);
      const data = await sendPortfolioChatMessage({
        message: trimmed,
        conversation_id: conversationId,
        history,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.response,
        },
      ]);
      setConversationId(data.conversation_id);
    } catch (error) {
      const errorMessage =
        error instanceof PortfolioChatApiError
          ? error.message
          : "Sorry, something went wrong. Please try again later.";
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitMessage();
  };

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    setShowWelcome(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void submitMessage();
    }
  };

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {showWelcome && !isOpen && (
        <motion.div
          className="absolute bottom-28 right-0 bg-white rounded-lg shadow-lg p-4 mb-4 min-w-[280px] max-w-[320px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <div className="relative">
            <button
              type="button"
              aria-label="Close welcome message"
              onClick={() => setShowWelcome(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200"
            >
              ×
            </button>
            <p className="text-base text-gray-800 pr-4">
              Hey there! Muja salutes you. Would you like to talk to Virtual Muja? 👋
            </p>
          </div>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white transform rotate-45 shadow-lg" />
        </motion.div>
      )}

      <motion.button
        type="button"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        onClick={toggleChat}
        className="w-20 h-20 md:w-24 md:h-24 rounded-full cursor-pointer hover:scale-110 transition-all duration-300 items-center justify-center relative chat-button-pulse flex border-0 p-0 bg-transparent"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src={chat_background}
          alt="Chat"
          className="w-full h-full object-cover rounded-full hover:opacity-90 transition-all duration-300"
        />
        <div className="absolute bottom-0 right-0 w-6 h-6 bg-tertiary rounded-full flex items-center justify-center">
          <FontAwesomeIcon icon={faComment} className="text-white text-sm" />
        </div>
      </motion.button>

      {isOpen && (
        <motion.div
          role="dialog"
          aria-label="Chat with Virtual Muja"
          className="fixed inset-0 md:inset-auto md:bottom-24 md:right-5 w-full md:w-96 h-full md:h-[500px] bg-white md:rounded-lg shadow-xl flex flex-col z-50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <div className="sticky top-0 w-full bg-white p-4 border-b flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Chat with Virtual Muja</h3>
            <button
              type="button"
              aria-label="Close chat window"
              onClick={toggleChat}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <FontAwesomeIcon icon={faTimes} className="text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`mb-4 ${message.role === "user" ? "text-right" : "text-left"}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className={`inline-block p-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-[#915EFF] text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="text-left mb-4">
                <div className="inline-block p-3 rounded-lg bg-gray-200">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="sticky bottom-0 left-0 right-0 bg-white border-t p-3 flex gap-2 items-center"
          >
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="chat-textarea flex-1 resize-none border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-32"
              rows={1}
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className={`px-4 py-2 rounded-lg ${
                inputMessage.trim() && !isLoading
                  ? "bg-tertiary text-white hover:bg-secondary"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              } transition-colors duration-300`}
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Send"
              )}
            </button>
          </form>
        </motion.div>
      )}
    </motion.div>
  );
};
