import { getHistory, type HistoryEntry } from "./historyStore";
import { categories } from "./mathSolver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function formatTime(ts: number) {
  return new Date(ts).toLocaleString("es-ES", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

function getCatLabel(entry: HistoryEntry) {
  return categories.find((c) => c.id === entry.category)?.label ?? entry.category;
}

export function exportCSV() {
  const history = getHistory();
  if (!history.length) return;

  const header = "Fecha,Categoría,Expresión,Resultado,Pasos";
  const rows = history.map((e) => {
    const steps = e.result.steps.join(" → ");
    return [formatTime(e.timestamp), getCatLabel(e), e.input, e.result.answer, steps]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",");
  });

  const blob = new Blob(["\uFEFF" + header + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  download(blob, "historial-math-solver.csv");
}

export function exportPDF() {
  const history = getHistory();
  if (!history.length) return;

  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Math Problem Solver - Historial", 14, 20);
  doc.setFontSize(10);
  doc.text(`Generado: ${new Date().toLocaleString("es-ES")}`, 14, 28);

  const rows = history.map((e) => [
    formatTime(e.timestamp),
    getCatLabel(e),
    e.input,
    e.result.answer,
    e.result.steps.join("\n"),
  ]);

  autoTable(doc, {
    startY: 34,
    head: [["Fecha", "Categoría", "Expresión", "Resultado", "Pasos"]],
    body: rows,
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [99, 102, 241] },
    columnStyles: {
      4: { cellWidth: 60 },
    },
  });

  doc.save("historial-math-solver.pdf");
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
