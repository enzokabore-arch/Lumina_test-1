import { Sparkles, BookOpen, Brain, Terminal, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface WelcomeStateProps {
  onSelectSuggestion: (prompt: string) => void;
}

export default function WelcomeState({ onSelectSuggestion }: WelcomeStateProps) {
  const suggestions = [
    {
      title: "Science & Espace",
      prompt: "Explique-moi le fonctionnement des trous noirs comme si j'avais 10 ans.",
      icon: Brain,
      color: "bg-white/[0.02] hover:bg-[#ff4e00]/5 border-white/5 hover:border-[#ff4e00]/30 text-[#ff4e00]",
    },
    {
      title: "Créativité & Écriture",
      prompt: "Écris une courte fable originale sur un robot qui apprend à peindre.",
      icon: BookOpen,
      color: "bg-white/[0.02] hover:bg-[#ff4e00]/5 border-white/5 hover:border-[#ff4e00]/30 text-[#ff4e00]",
    },
    {
      title: "Codage & TypeScript",
      prompt: "Montre-moi comment faire un appel fetch asynchrone sécurisé avec typage en TypeScript.",
      icon: Terminal,
      color: "bg-white/[0.02] hover:bg-[#ff4e00]/5 border-white/5 hover:border-[#ff4e00]/30 text-[#ff4e00]",
    },
    {
      title: "Idées de Projet",
      prompt: "Donne-moi 5 idées créatives d'applications web modernes à intégrer dans mon portfolio.",
      icon: Sparkles,
      color: "bg-white/[0.02] hover:bg-[#ff4e00]/5 border-white/5 hover:border-[#ff4e00]/30 text-[#ff4e00]",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 max-w-2xl mx-auto text-center h-full select-none">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#ff4e00] to-[#3a1510] flex items-center justify-center shadow-[0_0_30px_rgba(255,78,0,0.35)] mb-6"
      >
        <Sparkles className="w-7 h-7 text-white animate-pulse" />
      </motion.div>

      <motion.h1
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl font-serif tracking-tight text-white mb-3"
      >
        Chat avec votre <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent font-light italic">Intelligence</span>
      </motion.h1>

      <motion.p
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-[#e0d8d0]/60 font-sans max-w-md mx-auto mb-12 text-sm md:text-base leading-relaxed"
      >
        Posez n'importe quelle question en français ! Je suis là pour explorer, rédiger, coder et réfléchir avec vous.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {suggestions.map((item, idx) => (
          <motion.button
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
            onClick={() => onSelectSuggestion(item.prompt)}
            className={`flex flex-col text-left p-6 rounded-2xl border transition-all duration-300 shadow-2xl cursor-pointer group ${item.color} h-full justify-between backdrop-blur-xl`}
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <item.icon className="w-4 h-4 text-white/70" />
                <span className="text-[10px] uppercase tracking-[0.15em] text-white/50 group-hover:text-white/80 transition-colors font-medium">{item.title}</span>
              </div>
              <p className="text-[#e0d8d0]/80 text-sm font-sans line-clamp-3 leading-relaxed group-hover:text-white transition-colors">
                "{item.prompt}"
              </p>
            </div>
            <div className="flex items-center gap-1 mt-4 text-[10px] uppercase tracking-wider text-[#ff4e00] font-semibold opacity-60 group-hover:opacity-100 transition-opacity duration-300">
              Essayer ce sujet <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
