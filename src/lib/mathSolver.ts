export interface SolverResult {
  answer: string;
  steps: string[];
  error?: string;
}

export type Category = 
  | "arithmetic" 
  | "percentage" 
  | "equation" 
  | "quadratic"
  | "powers"
  | "roots"
  | "factorial"
  | "gcd_lcm"
  | "unit_conversion"
  | "area_perimeter";

export const categories: { id: Category; label: string; icon: string; description: string; placeholder: string }[] = [
  { id: "arithmetic", label: "Aritmética", icon: "➕", description: "Suma, resta, multiplicación, división", placeholder: "Ej: 25 + 37 * 2" },
  { id: "percentage", label: "Porcentajes", icon: "📊", description: "Calcular porcentajes", placeholder: "Ej: 20% de 150" },
  { id: "equation", label: "Ecuación Lineal", icon: "📐", description: "Resolver ax + b = c", placeholder: "Ej: 3x + 5 = 20" },
  { id: "quadratic", label: "Ecuación Cuadrática", icon: "📈", description: "Resolver ax² + bx + c = 0", placeholder: "Ej: 2x^2 + 3x - 5 = 0" },
  { id: "powers", label: "Potencias", icon: "⚡", description: "Calcular potencias", placeholder: "Ej: 5^3" },
  { id: "roots", label: "Raíces", icon: "🌱", description: "Raíz cuadrada y cúbica", placeholder: "Ej: sqrt(144) o cbrt(27)" },
  { id: "factorial", label: "Factorial", icon: "❗", description: "Calcular n!", placeholder: "Ej: 6!" },
  { id: "gcd_lcm", label: "MCD / MCM", icon: "🔢", description: "Máximo común divisor / Mínimo común múltiplo", placeholder: "Ej: mcd(12, 18) o mcm(4, 6)" },
  { id: "unit_conversion", label: "Conversiones", icon: "🔄", description: "Conversiones de unidades", placeholder: "Ej: 5 km a m" },
  { id: "area_perimeter", label: "Áreas y Perímetros", icon: "📏", description: "Figuras geométricas", placeholder: "Ej: area circulo 5" },
];

function solveArithmetic(input: string): SolverResult {
  const steps: string[] = [];
  steps.push(`Expresión: ${input}`);
  try {
    const sanitized = input.replace(/[^0-9+\-*/().  ]/g, '');
    const result = Function(`"use strict"; return (${sanitized})`)();
    steps.push(`Evaluando: ${sanitized}`);
    steps.push(`Resultado: ${result}`);
    return { answer: String(result), steps };
  } catch {
    return { answer: "", steps, error: "Expresión aritmética inválida." };
  }
}

function solvePercentage(input: string): SolverResult {
  const steps: string[] = [];
  const match = input.match(/([\d.]+)\s*%\s*(?:de|of)\s*([\d.]+)/i);
  if (!match) return { answer: "", steps, error: "Formato: N% de M" };
  const pct = parseFloat(match[1]);
  const num = parseFloat(match[2]);
  steps.push(`Calcular ${pct}% de ${num}`);
  steps.push(`Fórmula: (${pct} / 100) × ${num}`);
  const result = (pct / 100) * num;
  steps.push(`= ${pct / 100} × ${num}`);
  steps.push(`= ${result}`);
  return { answer: String(result), steps };
}

function solveLinearEquation(input: string): SolverResult {
  const steps: string[] = [];
  steps.push(`Ecuación: ${input}`);
  const match = input.match(/(-?[\d.]*)\s*x\s*([+-]\s*[\d.]+)?\s*=\s*(-?[\d.]+)/);
  if (!match) return { answer: "", steps, error: "Formato: ax + b = c" };
  const a = parseFloat(match[1] || "1") || 1;
  const b = match[2] ? parseFloat(match[2].replace(/\s/g, '')) : 0;
  const c = parseFloat(match[3]);
  steps.push(`Identificar: a=${a}, b=${b}, c=${c}`);
  steps.push(`${a}x + ${b} = ${c}`);
  steps.push(`${a}x = ${c} - (${b}) = ${c - b}`);
  const x = (c - b) / a;
  steps.push(`x = ${c - b} / ${a} = ${x}`);
  return { answer: `x = ${x}`, steps };
}

function solveQuadratic(input: string): SolverResult {
  const steps: string[] = [];
  steps.push(`Ecuación: ${input}`);
  const clean = input.replace(/\s/g, '').replace('=0', '');
  const matchA = clean.match(/(-?[\d.]*)x\^2/);
  const matchB = clean.match(/([+-][\d.]*)x(?!\^)/);
  const matchC = clean.match(/([+-][\d.]+)$/);
  
  const a = matchA ? parseFloat(matchA[1] || "1") || 1 : 1;
  const b = matchB ? parseFloat(matchB[1]) : 0;
  const c = matchC ? parseFloat(matchC[1]) : 0;
  
  steps.push(`Coeficientes: a=${a}, b=${b}, c=${c}`);
  const discriminant = b * b - 4 * a * c;
  steps.push(`Discriminante: b²-4ac = ${b}²-4(${a})(${c}) = ${discriminant}`);
  
  if (discriminant < 0) {
    steps.push("El discriminante es negativo: no hay soluciones reales.");
    return { answer: "Sin soluciones reales", steps };
  }
  
  const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
  const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
  steps.push(`x = (-b ± √Δ) / 2a`);
  steps.push(`x₁ = ${x1.toFixed(4)}`);
  steps.push(`x₂ = ${x2.toFixed(4)}`);
  return { answer: `x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`, steps };
}

function solvePowers(input: string): SolverResult {
  const steps: string[] = [];
  const match = input.match(/([\d.]+)\s*\^\s*([\d.]+)/);
  if (!match) return { answer: "", steps, error: "Formato: base^exponente" };
  const base = parseFloat(match[1]);
  const exp = parseFloat(match[2]);
  steps.push(`Calcular ${base}^${exp}`);
  const result = Math.pow(base, exp);
  steps.push(`${base} elevado a ${exp} = ${result}`);
  return { answer: String(result), steps };
}

function solveRoots(input: string): SolverResult {
  const steps: string[] = [];
  const sqrtMatch = input.match(/sqrt\s*\(\s*([\d.]+)\s*\)/i);
  const cbrtMatch = input.match(/cbrt\s*\(\s*([\d.]+)\s*\)/i);
  if (sqrtMatch) {
    const n = parseFloat(sqrtMatch[1]);
    steps.push(`Raíz cuadrada de ${n}`);
    steps.push(`√${n} = ${Math.sqrt(n)}`);
    return { answer: String(Math.sqrt(n)), steps };
  }
  if (cbrtMatch) {
    const n = parseFloat(cbrtMatch[1]);
    steps.push(`Raíz cúbica de ${n}`);
    steps.push(`∛${n} = ${Math.cbrt(n)}`);
    return { answer: String(Math.cbrt(n)), steps };
  }
  return { answer: "", steps, error: "Formato: sqrt(N) o cbrt(N)" };
}

function solveFactorial(input: string): SolverResult {
  const steps: string[] = [];
  const match = input.match(/([\d]+)\s*!/);
  if (!match) return { answer: "", steps, error: "Formato: N!" };
  const n = parseInt(match[1]);
  if (n > 170) return { answer: "", steps, error: "Número demasiado grande (máx 170)." };
  steps.push(`Calcular ${n}!`);
  let result = 1;
  const factors: string[] = [];
  for (let i = 1; i <= n; i++) { result *= i; factors.push(String(i)); }
  steps.push(`${n}! = ${factors.join(' × ')}`);
  steps.push(`= ${result}`);
  return { answer: String(result), steps };
}

function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b); }

function solveGcdLcm(input: string): SolverResult {
  const steps: string[] = [];
  const mcdMatch = input.match(/mcd\s*\(\s*([\d]+)\s*,\s*([\d]+)\s*\)/i);
  const mcmMatch = input.match(/mcm\s*\(\s*([\d]+)\s*,\s*([\d]+)\s*\)/i);
  if (mcdMatch) {
    const a = parseInt(mcdMatch[1]), b = parseInt(mcdMatch[2]);
    steps.push(`MCD de ${a} y ${b}`);
    const r = gcd(a, b);
    steps.push(`Usando algoritmo de Euclides`);
    steps.push(`MCD(${a}, ${b}) = ${r}`);
    return { answer: String(r), steps };
  }
  if (mcmMatch) {
    const a = parseInt(mcmMatch[1]), b = parseInt(mcmMatch[2]);
    steps.push(`MCM de ${a} y ${b}`);
    const g = gcd(a, b);
    const r = (a * b) / g;
    steps.push(`MCM = (${a} × ${b}) / MCD(${a},${b})`);
    steps.push(`= ${a * b} / ${g} = ${r}`);
    return { answer: String(r), steps };
  }
  return { answer: "", steps, error: "Formato: mcd(a, b) o mcm(a, b)" };
}

function solveUnitConversion(input: string): SolverResult {
  const steps: string[] = [];
  const match = input.match(/([\d.]+)\s*(\w+)\s+a\s+(\w+)/i);
  if (!match) return { answer: "", steps, error: "Formato: N unidad a unidad" };
  const value = parseFloat(match[1]);
  const from = match[2].toLowerCase();
  const to = match[3].toLowerCase();
  const conversions: Record<string, Record<string, number | ((v: number) => number)>> = {
    km: { m: 1000, cm: 100000, mm: 1000000, mi: 0.621371 },
    m: { km: 0.001, cm: 100, mm: 1000, ft: 3.28084 },
    cm: { m: 0.01, mm: 10, km: 0.00001 },
    kg: { g: 1000, lb: 2.20462, mg: 1000000 },
    g: { kg: 0.001, mg: 1000, lb: 0.00220462 },
    lb: { kg: 0.453592, g: 453.592 },
    c: { f: (v: number) => v * 9/5 + 32, k: (v: number) => v + 273.15 },
    f: { c: (v: number) => (v - 32) * 5/9 },
    l: { ml: 1000, gal: 0.264172 },
    ml: { l: 0.001 },
  };
  steps.push(`Convertir ${value} ${from} a ${to}`);
  const conv = conversions[from]?.[to];
  if (conv === undefined) return { answer: "", steps, error: `Conversión ${from} → ${to} no soportada.` };
  const result = typeof conv === 'function' ? conv(value) : value * (conv as number);
  steps.push(`${value} ${from} = ${result} ${to}`);
  return { answer: `${result} ${to}`, steps };
}

function solveAreaPerimeter(input: string): SolverResult {
  const steps: string[] = [];
  const lower = input.toLowerCase();
  
  if (lower.includes("circulo") || lower.includes("círculo")) {
    const match = lower.match(/(area|perímetro|perimetro)\s+(?:circulo|círculo)\s+([\d.]+)/);
    if (!match) return { answer: "", steps, error: "Formato: area circulo R o perimetro circulo R" };
    const r = parseFloat(match[2]);
    if (match[1].startsWith("area")) {
      steps.push(`Área del círculo con radio ${r}`);
      steps.push(`A = π × r² = π × ${r}² = ${(Math.PI * r * r).toFixed(4)}`);
      return { answer: `${(Math.PI * r * r).toFixed(4)}`, steps };
    } else {
      steps.push(`Perímetro del círculo con radio ${r}`);
      steps.push(`P = 2πr = 2 × π × ${r} = ${(2 * Math.PI * r).toFixed(4)}`);
      return { answer: `${(2 * Math.PI * r).toFixed(4)}`, steps };
    }
  }
  
  if (lower.includes("rectangulo") || lower.includes("rectángulo")) {
    const match = lower.match(/(area|perímetro|perimetro)\s+(?:rectangulo|rectángulo)\s+([\d.]+)\s+([\d.]+)/);
    if (!match) return { answer: "", steps, error: "Formato: area rectangulo base altura" };
    const b = parseFloat(match[2]), h = parseFloat(match[3]);
    if (match[1].startsWith("area")) {
      steps.push(`Área del rectángulo ${b} × ${h}`);
      steps.push(`A = b × h = ${b * h}`);
      return { answer: String(b * h), steps };
    } else {
      steps.push(`Perímetro del rectángulo ${b} × ${h}`);
      steps.push(`P = 2(b + h) = 2(${b}+${h}) = ${2 * (b + h)}`);
      return { answer: String(2 * (b + h)), steps };
    }
  }

  if (lower.includes("triangulo") || lower.includes("triángulo")) {
    const match = lower.match(/area\s+(?:triangulo|triángulo)\s+([\d.]+)\s+([\d.]+)/);
    if (!match) return { answer: "", steps, error: "Formato: area triangulo base altura" };
    const b = parseFloat(match[1]), h = parseFloat(match[2]);
    steps.push(`Área del triángulo base=${b}, altura=${h}`);
    steps.push(`A = (b × h) / 2 = (${b} × ${h}) / 2 = ${(b * h) / 2}`);
    return { answer: String((b * h) / 2), steps };
  }

  return { answer: "", steps, error: "Figuras: circulo, rectangulo, triangulo. Ej: area circulo 5" };
}

export function solve(category: Category, input: string): SolverResult {
  switch (category) {
    case "arithmetic": return solveArithmetic(input);
    case "percentage": return solvePercentage(input);
    case "equation": return solveLinearEquation(input);
    case "quadratic": return solveQuadratic(input);
    case "powers": return solvePowers(input);
    case "roots": return solveRoots(input);
    case "factorial": return solveFactorial(input);
    case "gcd_lcm": return solveGcdLcm(input);
    case "unit_conversion": return solveUnitConversion(input);
    case "area_perimeter": return solveAreaPerimeter(input);
  }
}
