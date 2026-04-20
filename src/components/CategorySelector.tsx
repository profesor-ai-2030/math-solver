import { categories, type Category } from "@/lib/mathSolver";
import { motion } from "framer-motion";

interface Props {
  selected: Category;
  onSelect: (c: Category) => void;
}

const CategorySelector = ({ selected, onSelect }: Props) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
    {categories.map((cat, i) => (
      <motion.button
        key={cat.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: i * 0.04 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onSelect(cat.id)}
        className={`relative flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-colors duration-200 text-sm font-medium ${
          selected === cat.id
            ? "border-primary bg-primary/10 shadow-solver"
            : "border-border bg-card hover:border-primary/40 hover:shadow-md"
        }`}
      >
        {selected === cat.id && (
          <motion.div
            layoutId="category-highlight"
            className="absolute inset-0 rounded-xl border-2 border-primary"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <span className="text-2xl">{cat.icon}</span>
        <span className="text-foreground">{cat.label}</span>
      </motion.button>
    ))}
  </div>
);

export default CategorySelector;
