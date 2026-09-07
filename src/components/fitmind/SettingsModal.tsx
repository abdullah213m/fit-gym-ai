import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getStoredSettings, saveStoredSettings, testGeminiApiKey, type CoachSettings } from "@/lib/api";
import { Key, Sparkles, CheckCircle2, AlertCircle, Loader2, Volume2, VolumeX, ShieldCheck } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SettingsModal = ({ open, onOpenChange }: SettingsModalProps) => {
  const [settings, setSettings] = useState<CoachSettings>(getStoredSettings());
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (open) {
      setSettings(getStoredSettings());
      setTestResult(null);
    }
  }, [open]);

  const handleSave = () => {
    saveStoredSettings(settings);
    toast({
      title: "Settings Saved",
      description: "Your AI coach preferences have been updated successfully.",
    });
    onOpenChange(false);
  };

  const handleTestKey = async () => {
    if (!settings.apiKey?.trim()) {
      setTestResult({ success: false, message: "Please enter a Gemini API key to test." });
      return;
    }
    setTesting(true);
    setTestResult(null);
    const result = await testGeminiApiKey(settings.apiKey, settings.model);
    setTestResult(result);
    setTesting(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border p-6 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            <DialogTitle className="font-display text-2xl font-bold">FitMind AI & Engine Settings</DialogTitle>
          </div>
          <DialogDescription className="text-sm text-ink-soft">
            Configure your AI connection, choose coach personalities, or use the built-in offline sports science engine.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-3">
          {/* Gemini API Key */}
          <div className="space-y-2">
            <label className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-ink-soft">
              <span className="flex items-center gap-1.5">
                <Key className="h-3.5 w-3.5 text-primary" /> Google Gemini API Key
              </span>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-primary hover:underline lowercase font-sans font-medium"
              >
                Get free key →
              </a>
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                placeholder="AIzaSy... (Optional - Built-in engine works without key)"
                value={settings.apiKey || ""}
                onChange={(e) => {
                  setSettings({ ...settings, apiKey: e.target.value });
                  setTestResult(null);
                }}
                className="input flex-1 font-mono text-xs"
              />
              <button
                type="button"
                onClick={handleTestKey}
                disabled={testing || !settings.apiKey}
                className="px-3 py-2 rounded-xl text-xs font-medium border border-border bg-secondary hover:bg-secondary/80 disabled:opacity-50 transition flex items-center gap-1.5"
              >
                {testing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Test"}
              </button>
            </div>
            {testResult && (
              <div
                className={`flex items-center gap-2 p-2.5 rounded-xl text-xs ${
                  testResult.success
                    ? "bg-accent/15 text-accent-foreground border border-accent/30"
                    : "bg-destructive/10 text-destructive border border-destructive/20"
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-[11px] text-ink-soft bg-secondary/50 p-2.5 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>
                <strong>Zero-Config Guarantee:</strong> If no API key is set, FitGym seamlessly runs on our built-in sports science AI engine.
              </span>
            </div>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-ink-soft">
              AI Intelligence Model
            </label>
            <select
              value={settings.model || "gemini-2.0-flash"}
              onChange={(e) => setSettings({ ...settings, model: e.target.value })}
              className="input"
            >
              <option value="gemini-2.0-flash">Gemini 2.0 Flash (Fastest & Most Precise)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Balanced Performance)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Sports Reasoning)</option>
            </select>
          </div>

          {/* Coach Persona */}
          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-ink-soft">
              Coach Persona & Tone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "scientist", name: "Sports Scientist", desc: "Data, biomechanics & research" },
                { id: "drill", name: "Drill Sergeant", desc: "High intensity & no excuses" },
                { id: "mentor", name: "Wellness Mentor", desc: "Supportive, holistic & mindset" },
                { id: "bodybuilder", name: "Old-School Lifter", desc: "Mind-muscle, pump & mass" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSettings({ ...settings, persona: p.id as any })}
                  className={`p-3 rounded-2xl border text-left transition ${
                    settings.persona === p.id
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  <div className="font-semibold text-xs text-foreground">{p.name}</div>
                  <div className="text-[10px] text-ink-soft mt-0.5">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Voice Cues Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-secondary/60 border border-border">
            <div className="flex items-center gap-2.5">
              {settings.voiceEnabled ? (
                <Volume2 className="h-4 w-4 text-primary" />
              ) : (
                <VolumeX className="h-4 w-4 text-ink-soft" />
              )}
              <div>
                <div className="text-xs font-semibold">Audio Coach Voice Output</div>
                <div className="text-[11px] text-ink-soft">Read coach replies aloud using Web Speech API</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSettings({ ...settings, voiceEnabled: !settings.voiceEnabled })}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                settings.voiceEnabled ? "bg-primary" : "bg-muted"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                  settings.voiceEnabled ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-5 py-2.5 rounded-full text-sm font-medium border border-border hover:bg-secondary transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-full text-sm font-semibold bg-ember text-primary-foreground hover:scale-[1.02] shadow-sm transition"
          >
            Save Preferences
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
