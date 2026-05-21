import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Send, RefreshCw } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onClearChat: () => void;
  hasMessages: boolean;
}

export default function ChatInput({
  onSendMessage,
  isLoading,
  onClearChat,
  hasMessages,
}: ChatInputProps) {
  const [inputText, setInputText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea as user types content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`;
    }
  }, [inputText]);

  const handleSend = () => {
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-transparent p-4 pb-6 md:pb-8 flex flex-col gap-3 relative z-10 w-full select-none">
      <div className="max-w-3xl w-full mx-auto flex gap-3 items-end">
        {/* Clear chat indicator if messages exist */}
        {hasMessages && (
          <button
            onClick={onClearChat}
            disabled={isLoading}
            className="flex-shrink-0 p-3.5 w-12 h-12 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 cursor-pointer shadow-xl backdrop-blur-md"
            title="Réinitialiser la conversation"
          >
            <RefreshCw className="w-4.5 h-4.5" />
          </button>
        )}

        {/* Input Textarea Container */}
        <div className="flex-1 relative border border-white/10 hover:border-white/20 focus-within:border-[#ff4e00]/50 rounded-3xl bg-white/[0.04] backdrop-blur-2xl overflow-hidden transition-all duration-300 flex items-center pr-1.5 py-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isLoading
                ? "L'IA réfléchit..."
                : "Écrivez votre message ici..."
            }
            disabled={isLoading}
            className="w-full bg-transparent pl-5 pr-14 pt-3 pb-3 text-white placeholder-white/30 focus:outline-none resize-none text-sm md:text-base font-sans no-scrollbar"
            style={{ maxHeight: "180px", minHeight: "45px" }}
          />

          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isLoading}
            className={`absolute right-2.5 bottom-2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              inputText.trim() && !isLoading
                ? "bg-white text-black cursor-pointer hover:bg-[#ff4e00] hover:text-white shadow-lg"
                : "bg-white/10 text-white/20 cursor-not-allowed"
            }`}
            title="Envoyer le message"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
      <div className="text-center text-[9px] uppercase tracking-widest text-[#e0d8d0]/30 select-none">
        Propulsé par Gemini 3.5 Flash • Lumina IA 4.2
      </div>
    </div>
  );
}
