import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategorySelector from "@/components/CategorySelector";
import SolverPanel from "@/components/SolverPanel";
import HistoryPanel from "@/components/HistoryPanel";
import type { Category } from "@/lib/mathSolver";

const Index = () => {
  const [category, setCategory] = useState<Category>("arithmetic");
  const [historyKey, setHistoryKey] = useState(0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-lg font-bold text-foreground mb-4">Selecciona una categoría</h2>
          <CategorySelector selected={category} onSelect={setCategory} />
        </motion.section>
        <section>
          <SolverPanel key={category} category={category} onSolved={() => setHistoryKey((k) => k + 1)} />
        </section>
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <HistoryPanel refreshKey={historyKey} />
        </motion.section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
