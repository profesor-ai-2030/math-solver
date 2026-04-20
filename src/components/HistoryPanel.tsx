import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { categories } from "@/lib/mathSolver";
import { getHistory, clearHistory, type HistoryEntry } from "@/lib/historyStore";
import { exportCSV, exportPDF } from "@/lib/exportHistory";
import { History, Trash2, ChevronDown, ChevronUp, FileDown, FileText } from "lucide-react";

interface Props {
  refreshKey: number;
}

const HistoryPanel = ({ refreshKey }: Props) => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [clearKey, setClearKey] = useState(0);
  const history = getHistory();

  // refreshKey + clearKey are used to force re-render
  void refreshKey;
  void clearKey;
  void refreshKey;

  if (history.length === 0) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-solver border border-border text-center">
        <History className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
        <p className="text-muted-foreground text-sm">No hay cálculos en el historial todavía.</p>
      </div>
    );
  }

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const handleClear = () => {
    clearHistory();
    setClearKey((k) => k + 1);
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-solver border border-border space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-foreground">Historial</h3>
          <span className="text-xs text-muted-foreground">({history.length})</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={exportPDF} className="text-primary gap-1">
            <FileText className="w-4 h-4" /> PDF
          </Button>
          <Button variant="ghost" size="sm" onClick={exportCSV} className="text-primary gap-1">
            <FileDown className="w-4 h-4" /> CSV
          </Button>
          <Button variant="ghost" size="sm" onClick={handleClear} className="text-destructive hover:text-destructive gap-1">
            <Trash2 className="w-4 h-4" /> Limpiar
          </Button>
        </div>
      </div>

      <ScrollArea className="max-h-80">
        <ul className="space-y-2">
          {history.map((entry: HistoryEntry) => {
            const cat = categories.find((c) => c.id === entry.category);
            const isOpen = expanded === entry.id;
            return (
              <li key={entry.id} className="rounded-xl border border-border bg-background p-3">
                <button
                  onClick={() => setExpanded(isOpen ? null : entry.id)}
                  className="w-full flex items-center justify-between text-left gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm">{cat?.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{entry.input}</p>
                      <p className="text-xs text-muted-foreground">{formatTime(entry.timestamp)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-sm font-bold text-primary">{entry.result.answer}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>
                {isOpen && !entry.result.error && (
                  <ol className="mt-3 pt-3 border-t border-border space-y-1">
                    {entry.result.steps.map((step, i) => (
                      <li key={i} className="flex gap-2 items-start text-xs text-muted-foreground">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full gradient-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">{i + 1}</span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default HistoryPanel;
