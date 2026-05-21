import { useState, useEffect, useRef } from "react";
import { Sparkles, MessageCircle, AlertCircle, RefreshCw, CircleHelp } from "lucide-react";
import { Message } from "./types";
import WelcomeState from "./components/WelcomeState";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";

const LOCAL_STORAGE_KEY = "chat_ia_messages";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history from localStorage on mount
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      }
    } catch (e) {
      console.error("Erreur de chargement de l'historique:", e);
    }
  }, []);

  // Save chat history on change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error("Erreur lors de la sauvegarde de l'historique:", e);
    }
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Triggers scroll on state change OR view updates
  useEffect(() => {
    setTimeout(scrollToBottom, 50);
  }, [isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorStatus(null);
    const userMessageId = Math.random().toString(36).substring(7);
    const userMessage: Message = {
      id: userMessageId,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };

    // Update frontend state immediately with user message
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages, // Send full dialogue history for conversational context
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Une erreur inconnue s'est produite lors de la requête.");
      }

      const data = await response.json();
      
      const aiMessageId = Math.random().toString(36).substring(7);
      const aiMessage: Message = {
        id: aiMessageId,
        role: "model",
        content: data.reply,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error: any) {
      console.error("Erreur backend:", error);
      setErrorStatus(
        error.message ||
        "Impossible de joindre le serveur. Vérifiez que la clé d'API GEMINI_API_KEY est bien configurée."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Voulez-vous vraiment effacer l'historique complète de cette conversation ?")) {
      setMessages([]);
      setErrorStatus(null);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <div
      className="flex flex-col h-screen w-full text-[#e0d8d0] font-sans relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 50% -20%, #3a1510 0%, transparent 70%), radial-gradient(circle at 10% 100%, #ff4e00 0%, transparent 40%), #0a0502",
      }}
    >
      {/* Ambient background glow layers */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#ff4e00] rounded-full mix-blend-screen filter blur-[120px] opacity-10 pointer-events-none select-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#3a1510] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none select-none"></div>

      {/* Premium Header */}
      <header className="sticky top-0 z-50 flex-shrink-0 bg-black/10 backdrop-blur-xl border-b border-white/10 px-6 md:px-12 py-5 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff4e00] to-[#3a1510] flex items-center justify-center shadow-[0_0_20px_rgba(255,78,0,0.3)]">
            <div className="w-4 h-4 bg-white rounded-xs rotate-45 animate-[pulse_3s_infinite]"></div>
          </div>
          <div>
            <h1 className="text-base md:text-lg font-light tracking-[0.2em] text-white uppercase font-sans">
              Lumina
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] text-[#e0d8d0]/65">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            Système Actif
          </span>
          <span className="hidden sm:inline px-3 py-1 border border-white/20 rounded-full font-medium">
            Modèle v4.2
          </span>
          {messages.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="text-[10px] text-white/50 hover:text-red-400 font-bold uppercase tracking-[0.15em] px-3.5 py-1 border border-white/10 hover:border-red-500/20 rounded-full transition duration-150 cursor-pointer flex items-center gap-1.5 bg-white/5"
            >
              <RefreshCw className="w-3 h-3" />
              Effacer
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative z-10">
        <div className="w-full max-w-3xl mx-auto h-full flex flex-col justify-between">
          
          {messages.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <WelcomeState onSelectSuggestion={handleSendMessage} />
            </div>
          ) : (
            <div className="flex-1 py-8 px-5 md:px-8 space-y-8">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {/* Dynamic Bouncing Typing Indicator */}
              {isLoading && (
                <div className="flex w-full gap-4 py-6 px-5 md:px-8 rounded-3xl bg-white/[0.03] backdrop-blur-3xl border border-white/5 shadow-inner">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#ff4e00] to-[#3a1510] text-white shadow-md">
                      <Sparkles className="w-4 h-4 animate-[spin_4s_linear_infinite]" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2 mt-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#ff4e00] font-bold">
                      Lumina IA rédige...
                    </span>
                    <div className="flex gap-1.5 items-center h-4 pt-1">
                      <div className="w-2 h-2 rounded-full bg-[#ff4e00] animate-[bounce_1.4s_infinite_0s] shadow-[0_0_8px_#ff4e00]" />
                      <div className="w-2 h-2 rounded-full bg-[#ff4e00] animate-[bounce_1.4s_infinite_0.2s] shadow-[0_0_8px_#ff4e00]" />
                      <div className="w-2 h-2 rounded-full bg-[#ff4e00] animate-[bounce_1.4s_infinite_0.4s] shadow-[0_0_8px_#ff4e00]" />
                    </div>
                  </div>
                </div>
              )}

              {/* Server/API Configuration Error Notice */}
              {errorStatus && (
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-red-950/40 border border-red-500/20 text-red-100 text-sm backdrop-blur-md shadow-2xl">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-[10px] uppercase tracking-widest text-red-400">
                      Erreur de connexion
                    </p>
                    <p className="leading-relaxed text-xs text-red-200">
                      {errorStatus}
                    </p>
                    <p className="text-[9px] text-red-400/75 mt-1">
                      Assurez-vous d'avoir saisi votre clé de secrets : <strong>GEMINI_API_KEY</strong> dans le panneau AI Studio.
                    </p>
                  </div>
                </div>
              )}

              {/* Invisible scroll target anchor */}
              <div ref={messagesEndRef} className="h-6" />
            </div>
          )}
        </div>
      </main>

      {/* Message Input Bottom Area */}
      <footer className="flex-shrink-0 bg-transparent relative z-10">
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onClearChat={handleClearHistory}
          hasMessages={messages.length > 0}
        />
      </footer>

    </div>
  );
}
