import { useState } from "react";
import { Copy, Check, Sparkles, User } from "lucide-react";
import { motion } from "motion/react";
import Markdown from "react-markdown";
import { Message } from "../types";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Impossible de copier le texte:", err);
    }
  };

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full relative"
    >
      {/* Background ambient glow behind AI responses */}
      {!isUser && (
        <div className="absolute -inset-1.5 bg-gradient-to-r from-[#ff4e00]/15 to-transparent blur-2xl opacity-40 rounded-3xl pointer-events-none select-none"></div>
      )}

      <div
        className={`relative flex w-full gap-4 py-6 px-5 md:px-8 rounded-3xl transition-all duration-300 ${
          isUser
            ? "bg-white/5 hover:bg-white/8 border border-white/10 shadow-2xl"
            : "bg-white/[0.03] backdrop-blur-3xl border border-white/5 shadow-inner"
        }`}
      >
        {/* Avatar Container */}
        <div className="flex-shrink-0 mt-0.5">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md ${
              isUser
                ? "bg-white/10 text-white/90 border border-white/10"
                : "bg-gradient-to-tr from-[#ff4e00] to-[#3a1510] text-white shadow-[#ff4e00]/25"
            }`}
          >
            {isUser ? (
              <User className="w-4 h-4" />
            ) : (
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            )}
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className={`text-[10px] uppercase tracking-widest font-bold ${
              isUser
                ? "text-white/40"
                : "text-[#ff4e00]"
            }`}>
              {isUser ? "Utilisateur" : "Lumina IA"}
            </span>
            <div className="flex items-center gap-2.5">
              <span className="text-[9px] text-white/30 uppercase tracking-widest font-medium">
                {formattedTime}
              </span>
              <button
                onClick={handleCopy}
                className="text-white/40 hover:text-white p-1 rounded-md hover:bg-white/5 transition-all duration-150 cursor-pointer"
                title="Copier le message"
              >
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-400 shadow-sm" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>

          {/* Message body */}
          <div className={`text-white/90 font-sans leading-relaxed text-sm md:text-base prose prose-invert max-w-none`}>
            {isUser ? (
              <p className="whitespace-pre-wrap font-sans break-words text-white/90 select-text">
                {message.content}
              </p>
            ) : (
              <div className="markdown-body select-text break-words">
                <Markdown
                  components={{
                    p: ({ children }) => (
                      <p className="mb-4 last:mb-0 leading-relaxed font-serif text-white/95 italic text-base md:text-lg">
                        {children}
                      </p>
                    ),
                    h1: ({ children }) => (
                      <h1 className="text-lg md:text-xl font-sans font-semibold tracking-wide text-white mt-5 mb-2.5">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-base md:text-lg font-sans font-semibold tracking-wide text-white mt-5 mb-2">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-sm md:text-base font-sans font-semibold tracking-wide text-white mt-4 mb-1.5">
                        {children}
                      </h3>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc pl-5 mb-4 space-y-1 text-white/80 font-sans text-sm md:text-base">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal pl-5 mb-4 space-y-1 text-white/80 font-sans text-sm md:text-base">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="font-sans leading-relaxed text-white/80 py-0.5">{children}</li>
                    ),
                    code: ({ children }) => (
                      <code className="bg-white/5 border border-white/10 text-[#ff4e00] px-1.5 inline-block text-[11px] font-semibold py-0.5 rounded font-mono">
                        {children}
                      </code>
                    ),
                    pre: ({ children }) => (
                      <pre className="bg-black/60 text-emerald-400 p-4 rounded-xl text-xs overflow-x-auto my-4 font-mono shadow-inner border border-white/5 max-w-full">
                        {children}
                      </pre>
                    ),
                  }}
                >
                  {message.content}
                </Markdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
