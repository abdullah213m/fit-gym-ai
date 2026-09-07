import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getSavedPlans, deleteSavedPlan, type SavedPlan } from "@/lib/api";
import { Bookmark, Trash2, Copy, Printer, Dumbbell, Salad, Search, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "@/hooks/use-toast";

interface SavedPlansModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectPlan?: (plan: SavedPlan) => void;
}

export const SavedPlansModal = ({ open, onOpenChange, onSelectPlan }: SavedPlansModalProps) => {
  const [plans, setPlans] = useState<SavedPlan[]>([]);
  const [search, setSearch] = useState("");
  const [activePlan, setActivePlan] = useState<SavedPlan | null>(null);

  useEffect(() => {
    if (open) {
      const loaded = getSavedPlans();
      setPlans(loaded);
      setActivePlan(loaded[0] || null);
    }
  }, [open]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteSavedPlan(id);
    setPlans(updated);
    if (activePlan?.id === id) {
      setActivePlan(updated[0] || null);
    }
    toast({ title: "Plan removed", description: "The plan has been deleted from your saved library." });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Plan markdown copied to clipboard." });
  };

  const handlePrint = () => {
    window.print();
  };

  const filtered = plans.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-card border-border p-6 rounded-3xl shadow-2xl h-[80vh] flex flex-col">
        <DialogHeader className="space-y-1 shrink-0 pb-3 border-b border-border">
          <div className="flex items-center justify-between pr-6">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary">
                <Bookmark className="h-4 w-4" />
              </span>
              <DialogTitle className="font-display text-2xl font-bold">Saved Routines & Nutrition</DialogTitle>
            </div>
            <span className="font-mono text-xs text-ink-soft bg-secondary px-3 py-1 rounded-full">
              {plans.length} {plans.length === 1 ? "plan" : "plans"} saved
            </span>
          </div>
          <DialogDescription className="text-sm text-ink-soft">
            Access, export, and review your customized training splits and meal guides.
          </DialogDescription>
        </DialogHeader>

        {plans.length === 0 ? (
          <div className="flex-1 grid place-items-center text-center p-8 text-ink-soft">
            <div className="max-w-xs space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-secondary mx-auto grid place-items-center text-ink-soft">
                <FileText className="h-6 w-6" />
              </div>
              <div className="font-display text-lg font-bold text-foreground">No saved routines yet</div>
              <p className="text-xs">
                Generate a workout or meal plan in the Generator section and tap "Save Plan" to store it here for offline access!
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 grid md:grid-cols-12 gap-4 overflow-hidden pt-3">
            {/* Left sidebar list */}
            <div className="md:col-span-4 flex flex-col space-y-2 overflow-hidden border-r border-border pr-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-soft" />
                <input
                  type="text"
                  placeholder="Search routines..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input pl-8 py-2 text-xs"
                />
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setActivePlan(p)}
                    className={`group relative p-3 rounded-2xl border text-left cursor-pointer transition ${
                      activePlan?.id === p.id
                        ? "border-primary bg-primary/10 shadow-sm"
                        : "border-border bg-card hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {p.type === "workout" ? (
                          <Dumbbell className="h-4 w-4 text-primary shrink-0" />
                        ) : (
                          <Salad className="h-4 w-4 text-accent shrink-0" />
                        )}
                        <h4 className="font-semibold text-xs text-foreground line-clamp-1">{p.title}</h4>
                      </div>
                      <button
                        onClick={(e) => handleDelete(p.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-destructive/10 text-destructive transition"
                        title="Delete Plan"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="font-mono text-[10px] text-ink-soft mt-1">
                      {new Date(p.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="text-center text-xs text-ink-soft py-6">No matching plans found</div>
                )}
              </div>
            </div>

            {/* Right preview panel */}
            <div className="md:col-span-8 flex flex-col overflow-hidden bg-foreground text-background rounded-2xl p-4">
              {activePlan ? (
                <>
                  <div className="flex items-center justify-between pb-3 border-b border-background/20 gap-2">
                    <div>
                      <h3 className="font-display font-bold text-lg text-primary-foreground line-clamp-1">
                        {activePlan.title}
                      </h3>
                      <div className="font-mono text-[10px] text-background/60">
                        Type: {activePlan.type.toUpperCase()} · Saved:{" "}
                        {new Date(activePlan.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(activePlan.content)}
                        className="p-2 rounded-xl bg-background/10 hover:bg-background/20 text-background transition text-xs flex items-center gap-1.5"
                        title="Copy Markdown"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </button>
                      <button
                        onClick={handlePrint}
                        className="p-2 rounded-xl bg-background/10 hover:bg-background/20 text-background transition text-xs flex items-center gap-1.5"
                        title="Print Plan"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Print</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto pt-3 pr-2 space-y-2">
                    <article className="prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:text-primary-foreground prose-strong:text-primary">
                      <ReactMarkdown>{activePlan.content}</ReactMarkdown>
                    </article>
                  </div>
                </>
              ) : (
                <div className="flex-1 grid place-items-center text-background/60 text-xs">
                  Select a routine from the list to view full details
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
