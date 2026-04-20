import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { motion } from "framer-motion";
import type { Category } from "@/lib/mathSolver";

interface Props {
  category: Category;
  input: string;
  answer: string;
}

function generatePoints(category: Category, input: string): { x: number; y: number }[] | null {
  if (category === "arithmetic" || category === "powers" || category === "roots" || category === "factorial" || category === "gcd_lcm" || category === "unit_conversion" || category === "area_perimeter") {
    return null;
  }

  const points: { x: number; y: number }[] = [];

  if (category === "equation") {
    const match = input.match(/(-?[\d.]*)\s*x\s*([+-]\s*[\d.]+)?\s*=\s*(-?[\d.]+)/);
    if (!match) return null;
    const a = parseFloat(match[1] || "1") || 1;
    const b = match[2] ? parseFloat(match[2].replace(/\s/g, '')) : 0;
    for (let x = -10; x <= 10; x += 0.5) {
      points.push({ x: parseFloat(x.toFixed(1)), y: parseFloat((a * x + b).toFixed(4)) });
    }
    return points;
  }

  if (category === "quadratic") {
    const clean = input.replace(/\s/g, '').replace('=0', '');
    const matchA = clean.match(/(-?[\d.]*)x\^2/);
    const matchB = clean.match(/([+-][\d.]*)x(?!\^)/);
    const matchC = clean.match(/([+-][\d.]+)$/);
    const a = matchA ? parseFloat(matchA[1] || "1") || 1 : 1;
    const b = matchB ? parseFloat(matchB[1]) : 0;
    const c = matchC ? parseFloat(matchC[1]) : 0;
    for (let x = -10; x <= 10; x += 0.25) {
      points.push({ x: parseFloat(x.toFixed(2)), y: parseFloat((a * x * x + b * x + c).toFixed(4)) });
    }
    return points;
  }

  if (category === "percentage") {
    const match = input.match(/([\d.]+)\s*%\s*(?:de|of)\s*([\d.]+)/i);
    if (!match) return null;
    const num = parseFloat(match[2]);
    for (let p = 0; p <= 100; p += 5) {
      points.push({ x: p, y: parseFloat(((p / 100) * num).toFixed(2)) });
    }
    return points;
  }

  return null;
}

const FunctionGraph = ({ category, input, answer }: Props) => {
  const data = useMemo(() => generatePoints(category, input), [category, input]);

  if (!data) return null;

  const xLabel = category === "percentage" ? "%" : "x";
  const yLabel = category === "percentage" ? "Valor" : "y";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-card rounded-2xl p-6 shadow-solver border border-border"
    >
      <h3 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-wider">
        📈 Gráfica
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis
            dataKey="x"
            label={{ value: xLabel, position: "insideBottom", offset: -10 }}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            label={{ value: yLabel, angle: -90, position: "insideLeft", offset: 5 }}
            tick={{ fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid hsl(var(--border))",
              background: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              fontSize: 12,
            }}
          />
          {category !== "percentage" && <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />}
          <Line
            type="monotone"
            dataKey="y"
            stroke="hsl(var(--primary))"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: "hsl(var(--primary))" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default FunctionGraph;
