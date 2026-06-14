import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, Info, TrendingUp, Sparkles, Loader2, Bot } from "lucide-react";

export interface DiagnosisResult {
  disease: string;
  confidence: number;
  severity: "healthy" | "mild" | "moderate" | "severe";
  description: string;
  treatment: string[];
  prevention: string[];
  raw_class?: string;   // ← comes from backend /predict
  symptoms?: string;    // ← comes from backend /predict
}

interface ResultsSectionProps {
  username: string;
  result: DiagnosisResult | null;
}

export const ResultsSection = ({ username, result }: ResultsSectionProps) => {
  const [llmTips, setLlmTips]       = useState<string | null>(null);
  const [llmLoading, setLlmLoading] = useState(false);
  const [llmError, setLlmError]     = useState<string | null>(null);

  if (!result) return null;

  // ── Fetch AI tips from Ollama via Flask ──
  const fetchTips = async () => {
    setLlmLoading(true);
    setLlmTips(null);
    setLlmError(null);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/get-tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          disease_name: result.disease,
          raw_class:    result.raw_class || "",
          confidence:   result.confidence,
        }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setLlmTips(data.tips);
    } catch (err) {
      setLlmError("Could not connect to AI. Make sure Ollama is running.");
    } finally {
      setLlmLoading(false);
    }
  };

  // ── Parse numbered tips into array for nice rendering ──
  const parseTips = (text: string): string[] => {
    return text
      .split(/\n/)
      .map((line) => line.trim())
      .filter((line) => /^\d+\./.test(line))   // keep lines starting with 1. 2. etc
      .map((line) => line.replace(/^\d+\.\s*/, "").trim());
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "healthy":  return "bg-primary text-primary-foreground";
      case "mild":     return "bg-accent text-accent-foreground";
      case "moderate": return "bg-yellow-500 text-white";
      case "severe":   return "bg-destructive text-destructive-foreground";
      default:         return "bg-secondary text-secondary-foreground";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "healthy":  return <CheckCircle2 className="w-5 h-5" />;
      case "mild":     return <Info className="w-5 h-5" />;
      case "moderate": return <AlertCircle className="w-5 h-5" />;
      case "severe":   return <AlertCircle className="w-5 h-5" />;
      default:         return <Info className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto max-w-4xl space-y-6">

        {/* ── Main Result Card ── */}
        <Card className="p-8 bg-card border-border shadow-[var(--shadow-soft)]">
          <div className="space-y-6">

            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {username}, Here are your Diagnosis Results.
                </h3>
                <p className="text-muted-foreground">AI-powered analysis completed</p>
              </div>
              <Badge
                className={`${getSeverityColor(result.severity)} flex items-center gap-2 px-4 py-2`}
              >
                {getSeverityIcon(result.severity)}
                {result.severity.charAt(0).toUpperCase() + result.severity.slice(1)}
              </Badge>
            </div>

            {/* Disease Info */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {result.disease}
                </h4>
                <p className="text-muted-foreground">{result.description}</p>
              </div>

              {/* Confidence Bar */}
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Confidence: {result.confidence}%
                </span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden ml-2">
                  <div
                    className="h-full bg-primary transition-all duration-1000"
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
              </div>

              {/* Symptoms from JSON */}
              {result.symptoms && (
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Symptoms: </span>
                    {result.symptoms}
                  </p>
                </div>
              )}

              {/* Treatment from JSON */}
              {result.treatment.length > 0 && (
                <div className="space-y-3">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    Recommended Treatment
                  </h5>
                  <ul className="space-y-2">
                    {result.treatment.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Prevention from JSON */}
              {result.prevention.length > 0 && (
                <div className="space-y-3">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <Info className="w-5 h-5 text-accent" />
                    Prevention Tips
                  </h5>
                  <ul className="space-y-2">
                    {result.prevention.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* ── AI Tips Card ── */}
        <Card className="p-8 bg-card border-border shadow-[var(--shadow-soft)]">
          <div className="space-y-4">

            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-lg">
                    AI Treatment Advisor
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    Powered by DeepSeek-R1 via Ollama · Runs locally
                  </p>
                </div>
              </div>

              {/* Get Tips Button */}
              {!llmTips && !llmLoading && (
                <button
                  onClick={fetchTips}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95 shadow-md"
                  style={{
                    background: "linear-gradient(135deg, #16a34a, #059669)",
                    boxShadow: "0 4px 15px rgba(16,185,129,0.3)",
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  Get AI Tips
                </button>
              )}

              {/* Regenerate button after tips loaded */}
              {llmTips && !llmLoading && (
                <button
                  onClick={fetchTips}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Regenerate
                </button>
              )}
            </div>

            {/* Loading State */}
            {llmLoading && (
              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <p className="text-sm text-muted-foreground animate-pulse">
                  DeepSeek is analyzing your plant disease...
                </p>
              </div>
            )}

            {/* Error State */}
            {llmError && !llmLoading && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-destructive">{llmError}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Run <code className="bg-muted px-1 rounded">ollama serve</code> in your terminal and try again.
                  </p>
                </div>
              </div>
            )}

            {/* Tips Output */}
            {llmTips && !llmLoading && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-border">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    5 Expert Tips for {result.disease}
                  </span>
                </div>
                <ul className="space-y-3">
                  {parseTips(llmTips).length > 0
                    ? parseTips(llmTips).map((tip, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-muted-foreground text-sm leading-relaxed">
                            {tip}
                          </span>
                        </li>
                      ))
                    : // Fallback: show raw text if parsing finds nothing
                      <li className="text-muted-foreground text-sm whitespace-pre-wrap leading-relaxed">
                        {llmTips}
                      </li>
                  }
                </ul>
                <p className="text-xs text-muted-foreground pt-2 border-t border-border">
                  ⚠️ AI-generated advice. Always consult a certified agronomist for critical decisions.
                </p>
              </div>
            )}

            {/* Default state — before button clicked */}
            {!llmTips && !llmLoading && !llmError && (
              <p className="text-sm text-muted-foreground">
                Click <span className="font-semibold text-primary">Get AI Tips</span> to receive personalized treatment advice generated by a local AI model based on your diagnosis.
              </p>
            )}

          </div>
        </Card>

      </div>
    </section>
  );
};