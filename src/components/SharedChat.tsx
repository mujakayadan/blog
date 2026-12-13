import { faComment, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { chat_background, notificationSound } from "../assets";
import { trackActivity } from "../services/activityLogger";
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
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        trackActivity({ event: "chat_open" });
      }
      return next;
    });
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
          className="absolute bottom-28 right-0 bg-white border border-[#E5E3DC] rounded-xl shadow-lg p-4 mb-4 min-w-[280px] max-w-[320px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <div className="relative">
            <button
              type="button"
              aria-label="Close welcome message"
              onClick={() => setShowWelcome(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-[#FAF9F6] border border-[#E5E3DC] rounded-full flex items-center justify-center text-[#5C5C58] hover:bg-[#E5E3DC]"
            >
              ×
            </button>
            <p className="text-sm text-[#141413] pr-4 leading-relaxed">
              Hey there! Muja salutes you. Would you like to talk to Virtual Muja? 👋
            </p>
          </div>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-[#E5E3DC] transform rotate-45" />
        </motion.div>
      )}

      <motion.button
        type="button"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        onClick={toggleChat}
        className="w-16 h-16 md:w-20 md:h-20 rounded-full cursor-pointer hover:scale-105 transition-all duration-300 items-center justify-center relative chat-button-pulse flex border-2 border-[#E5E3DC] shadow-md p-0 bg-white"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src={chat_background}
          alt="Chat"
          className="w-full h-full object-cover rounded-full hover:opacity-90 transition-all duration-300"
        />
        <div className="absolute -bottom-0.5 -right-0.5 w-7 h-7 bg-[#141413] border-2 border-[#FAF9F6] rounded-full flex items-center justify-center">
          <FontAwesomeIcon icon={faComment} className="text-[#FAF9F6] text-xs" />
        </div>
      </motion.button>

      {isOpen && (
        <motion.div
          role="dialog"
          aria-label="Chat with Virtual Muja"
          className="fixed inset-0 md:inset-auto md:bottom-24 md:right-5 w-full md:w-96 h-full md:h-[520px] bg-[#FAF9F6] border border-[#E5E3DC] md:rounded-xl shadow-xl flex flex-col z-50 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <div className="sticky top-0 w-full bg-white px-4 py-3.5 border-b border-[#E5E3DC] flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold text-[#141413] font-serif">
                Chat with Virtual Muja
              </h3>
              <p className="text-xs text-[#5C5C58]">Ask about research, papers, or engineering</p>
            </div>
            <button
              type="button"
              aria-label="Close chat window"
              onClick={toggleChat}
              className="w-8 h-8 rounded-full bg-[#FAF9F6] border border-[#E5E3DC] hover:bg-[#E5E3DC] flex items-center justify-center transition-colors"
            >
              <FontAwesomeIcon icon={faTimes} className="text-[#5C5C58] text-sm" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-[#FAF9F6] space-y-3">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`${message.role === "user" ? "text-right" : "text-left"}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <div
                  className={`inline-block max-w-[85%] p-3 rounded-xl text-sm leading-relaxed text-left ${
                    message.role === "user"
                      ? "bg-[#141413] text-[#FAF9F6]"
                      : "bg-white border border-[#E5E3DC] text-[#141413]"
                  }`}
                >
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="text-left">
                <div className="inline-block p-3 rounded-xl bg-white border border-[#E5E3DC]">
                  <div className="flex space-x-1.5">
                    <div className="w-2 h-2 bg-[#5C5C58] rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-[#5C5C58] rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-[#5C5C58] rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="sticky bottom-0 left-0 right-0 bg-white border-t border-[#E5E3DC] p-3 flex gap-2 items-center"
          >
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="chat-textarea flex-1 resize-none border border-[#E5E3DC] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8] max-h-32"
              rows={1}
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                inputMessage.trim() && !isLoading
                  ? "bg-[#1D4ED8] text-white hover:bg-[#1e40af]"
                  : "bg-[#E5E3DC] text-[#5C5C58] cursor-not-allowed"
              } transition-colors duration-200`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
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
