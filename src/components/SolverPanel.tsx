import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, solve, type Category, type SolverResult } from "@/lib/mathSolver";
import { addToHistory } from "@/lib/historyStore";
import { Send, RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FunctionGraph from "./FunctionGraph";

interface Props {
  category: Category;
  onSolved?: () => void;
}

const SolverPanel = ({ category, onSolved }: Props) => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SolverResult | null>(null);

  const catInfo = categories.find((c) => c.id === category)!;

  const handleSolve = () => {
    if (!input.trim()) return;
    const res = solve(category, input);
    setResult(res);
    if (!res.error) {
      addToHistory({ category, input, result: res });
      onSolved?.();
    }
  };

  const handleReset = () => {
    setInput("");
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-card rounded-2xl p-6 shadow-solver border border-border"
      >
        <div className="flex items-center gap-2 mb-1">
          <motion.span
            key={catInfo.id}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="text-xl"
          >
            {catInfo.icon}
          </motion.span>
          <h2 className="text-lg font-bold text-foreground">{catInfo.label}</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{catInfo.description}</p>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSolve()}
            placeholder={catInfo.placeholder}
            className="flex-1 text-base"
          />
          <Button onClick={handleSolve} className="gradient-primary text-primary-foreground gap-2 px-5">
            <Send className="w-4 h-4" /> Resolver
          </Button>
          <Button onClick={handleReset} variant="outline" size="icon">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.35 }}
            className="bg-card rounded-2xl p-6 shadow-solver border border-border space-y-4"
          >
            {result.error ? (
              <motion.div
                initial={{ x: -10 }}
                animate={{ x: 0 }}
                className="flex items-center gap-2 text-destructive"
              >
                <AlertCircle className="w-5 h-5" />
                <span className="font-medium">{result.error}</span>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                    className="font-bold text-xl text-foreground"
                  >
                    {result.answer}
                  </motion.span>
                </div>
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-bold text-muted-foreground mb-2 uppercase tracking-wider">Paso a paso</h3>
                  <ol className="space-y-2">
                    {result.steps.map((step, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.08 }}
                        className="flex gap-3 items-start text-sm"
                      >
                        <span className="flex-shrink-0 w-6 h-6 rounded-full gradient-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                          {i + 1}
                        </span>
                        <span className="text-foreground pt-0.5">{step}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {result && !result.error && (
        <FunctionGraph category={category} input={input} answer={result.answer} />
      )}
    </div>
  );
};

export default SolverPanel;
