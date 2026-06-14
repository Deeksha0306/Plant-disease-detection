import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ── Remedies data (paste your remedies.json here or import it) ──────────────
const REMEDIES: Record<string, { symptoms: string; prevention: string; treatment: string }> = {
  Pepper__bell___Bacterial_spot: {
    symptoms: "Small dark water-soaked spots on leaves and fruits",
    prevention: "Use certified disease-free seeds, avoid overhead watering",
    treatment: "Apply copper-based bactericides; remove infected plants",
  },
  Pepper__bell___healthy: {
    symptoms: "No visible disease",
    prevention: "Maintain proper irrigation and balanced nutrients",
    treatment: "No treatment required",
  },
  Potato___Early_blight: {
    symptoms: "Brown spots with concentric rings on leaves",
    prevention: "Crop rotation and proper spacing",
    treatment: "Apply fungicides like chlorothalonil or mancozeb",
  },
  Potato___Late_blight: {
    symptoms: "Dark, water-soaked lesions spreading rapidly",
    prevention: "Avoid excess moisture, ensure airflow",
    treatment: "Use fungicides like metalaxyl; remove infected plants",
  },
  Potato___healthy: {
    symptoms: "Healthy green leaves",
    prevention: "Proper irrigation and soil care",
    treatment: "No treatment required",
  },
  Tomato_Bacterial_spot: {
    symptoms: "Small dark spots on leaves and fruits",
    prevention: "Use disease-free seeds, avoid wet leaves",
    treatment: "Apply copper-based sprays",
  },
  Tomato_Early_blight: {
    symptoms: "Target-like brown spots on leaves",
    prevention: "Crop rotation and pruning",
    treatment: "Use fungicides like mancozeb or chlorothalonil",
  },
  Tomato_Late_blight: {
    symptoms: "Large dark lesions with white fungal growth",
    prevention: "Avoid high humidity and overcrowding",
    treatment: "Apply fungicides like chlorothalonil",
  },
  Tomato_Leaf_Mold: {
    symptoms: "Yellow spots on top, mold underneath leaves",
    prevention: "Improve ventilation in crops",
    treatment: "Use appropriate fungicides",
  },
  Tomato_Septoria_leaf_spot: {
    symptoms: "Small circular spots with gray centers",
    prevention: "Remove infected leaves, avoid splashing water",
    treatment: "Apply fungicides regularly",
  },
  Tomato_Spider_mites_Two_spotted_spider_mite: {
    symptoms: "Yellow speckles, fine webbing on leaves",
    prevention: "Maintain humidity, spray water regularly",
    treatment: "Use neem oil or insecticidal soap",
  },
  Tomato__Target_Spot: {
    symptoms: "Dark brown spots with concentric rings",
    prevention: "Crop rotation and sanitation",
    treatment: "Apply fungicides",
  },
  Tomato__Tomato_YellowLeaf__Curl_Virus: {
    symptoms: "Yellowing and curling of leaves",
    prevention: "Control whiteflies, use resistant varieties",
    treatment: "Remove infected plants immediately",
  },
  Tomato__Tomato_mosaic_virus: {
    symptoms: "Mottled green and yellow leaves",
    prevention: "Use resistant seeds, disinfect tools",
    treatment: "Remove infected plants",
  },
  Tomato_healthy: {
    symptoms: "No disease symptoms",
    prevention: "Balanced nutrients and watering",
    treatment: "No treatment required",
  },
};

// ── Helpers ──────────────────────────────────────────────────────────────────
function labelToKey(label: string): string {
  // API returns spaces; convert back to underscores for JSON lookup
  return label.replace(/ /g, "_");
}

function formatLabel(raw: string): string {
  return raw
    .replace(/__/g, " — ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

type Severity = "healthy" | "mild" | "moderate" | "severe";

function getSeverity(confidence: number, label: string): Severity {
  if (label.toLowerCase().includes("healthy")) return "healthy";
  if (confidence >= 90) return "severe";
  if (confidence >= 70) return "moderate";
  return "mild";
}

const SEVERITY_META: Record<Severity, { color: string; bg: string; ring: string; label: string }> =
  {
    healthy: {
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      ring: "ring-emerald-300",
      label: "Healthy",
    },
    mild: {
      color: "text-amber-700",
      bg: "bg-amber-50",
      ring: "ring-amber-300",
      label: "Mild",
    },
    moderate: {
      color: "text-orange-700",
      bg: "bg-orange-50",
      ring: "ring-orange-300",
      label: "Moderate",
    },
    severe: {
      color: "text-red-700",
      bg: "bg-red-50",
      ring: "ring-red-300",
      label: "Severe",
    },
  };

// ── Sub-components ────────────────────────────────────────────────────────────

function ConfidenceBar({ value }: { value: number }) {
  const color =
    value >= 90
      ? "from-red-400 to-red-600"
      : value >= 70
      ? "from-orange-400 to-orange-500"
      : value >= 40
      ? "from-amber-400 to-amber-500"
      : "from-emerald-400 to-emerald-600";

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-medium text-stone-500">
        <span>Confidence</span>
        <span className="tabular-nums">{value.toFixed(1)}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-stone-200 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  text,
  accent,
}: {
  icon: string;
  title: string;
  text: string;
  accent: string;
}) {
  return (
    <div
      className={`rounded-2xl border ${accent} p-5 flex flex-col gap-2 shadow-sm`}
    >
      <div className="flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        <h3 className="text-sm font-semibold tracking-wide uppercase text-stone-600">
          {title}
        </h3>
      </div>
      <p className="text-stone-700 text-sm leading-relaxed">{text}</p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const Predict = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";

  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    prediction: string;
    confidence: number;
    severity: Severity;
    remedy: (typeof REMEDIES)[string] | null;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }
    setFile(f);
    setError(null);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || errData.message || "Prediction failed.");
      }

      const data = await res.json();
      const key = labelToKey(data.prediction);
      const severity = getSeverity(data.confidence, data.prediction);
      const remedy = REMEDIES[key] ?? null;

      setResult({ prediction: data.prediction, confidence: data.confidence, severity, remedy });

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error.";
      setError(msg.includes("fetch") ? "Cannot reach AI server. Is Flask running on port 5000?" : msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const severityMeta = result ? SEVERITY_META[result.severity] : null;

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 20% 20%, #d4edda 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, #fef9c3 0%, transparent 50%), #f5f2eb",
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-stone-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-stone-600 hover:text-emerald-700 transition-colors text-sm font-medium"
          >
            <span className="text-lg">←</span>
            <span>Dashboard</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <span
              className="text-lg font-semibold text-stone-800"
              style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.01em" }}
            >
              PlantDoc AI
            </span>
          </div>
          <div className="text-sm text-stone-500">
            Hello, <span className="font-semibold text-stone-700">{username}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-10">
        {/* ── Header ── */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-widest uppercase border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            AI Diagnosis
          </div>
          <h1
            className="text-4xl font-bold text-stone-900 leading-tight"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.02em" }}
          >
            Plant Disease Detector
          </h1>
          <p className="text-stone-500 text-base max-w-md mx-auto leading-relaxed">
            Upload a clear photo of your plant leaf and our AI will identify any disease
            with treatment recommendations.
          </p>
        </div>

        {/* ── Upload Zone ── */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => !preview && inputRef.current?.click()}
          className={`
            relative rounded-3xl border-2 border-dashed transition-all duration-300 overflow-hidden
            ${preview ? "cursor-default border-emerald-300 bg-white" : "cursor-pointer"}
            ${dragOver ? "border-emerald-500 bg-emerald-50 scale-[1.01]" : !preview ? "border-stone-300 hover:border-emerald-400 hover:bg-white/60 bg-white/40" : ""}
          `}
          style={{ minHeight: 260 }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onInputChange}
          />

          {preview ? (
            /* ── Preview state ── */
            <div className="flex flex-col items-center gap-5 p-6">
              <div className="relative">
                <img
                  src={preview}
                  alt="Leaf preview"
                  className="w-56 h-56 object-cover rounded-2xl shadow-lg ring-4 ring-emerald-100"
                />
                <button
                  onClick={(e) => { e.stopPropagation(); handleReset(); }}
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 text-white text-sm flex items-center justify-center shadow-md hover:bg-red-600 transition-colors"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
              <p className="text-stone-500 text-sm">
                <span className="font-medium text-stone-700">{file?.name}</span>
                {" · "}
                {((file?.size ?? 0) / 1024).toFixed(1)} KB
              </p>
              <div className="flex gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
                  className="px-5 py-2 rounded-xl border border-stone-300 text-stone-600 text-sm font-medium hover:bg-stone-100 transition-colors"
                >
                  Change Image
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleAnalyze(); }}
                  disabled={loading}
                  className={`
                    px-6 py-2 rounded-xl text-white text-sm font-semibold shadow-md transition-all
                    ${loading
                      ? "bg-emerald-300 cursor-not-allowed"
                      : "bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg active:scale-95"
                    }
                  `}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Analyzing…
                    </span>
                  ) : (
                    "🔍 Analyze Leaf"
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* ── Empty state ── */
            <div className="flex flex-col items-center justify-center gap-4 p-12">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl shadow-inner">
                🌱
              </div>
              <div className="text-center">
                <p className="text-stone-700 font-semibold text-base">
                  {dragOver ? "Drop your leaf photo here" : "Drag & drop your leaf photo"}
                </p>
                <p className="text-stone-400 text-sm mt-1">or click to browse — JPG, PNG, WEBP</p>
              </div>
            </div>
          )}
        </div>

        {/* ── Error ── */}
        {error && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm">
            <span className="text-lg mt-0.5">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {/* ── Loading skeleton ── */}
        {loading && (
          <div className="rounded-3xl bg-white/80 border border-stone-200 shadow-md p-8 space-y-4 animate-pulse">
            <div className="h-5 bg-stone-200 rounded-full w-2/5" />
            <div className="h-3 bg-stone-100 rounded-full w-full" />
            <div className="h-3 bg-stone-100 rounded-full w-4/5" />
            <div className="grid grid-cols-3 gap-4 pt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-stone-100 rounded-2xl" />
              ))}
            </div>
          </div>
        )}

        {/* ── Results ── */}
        {result && !loading && (
          <div
            ref={resultRef}
            className="rounded-3xl bg-white/90 backdrop-blur-sm border border-stone-200 shadow-xl overflow-hidden"
            style={{ animation: "fadeUp 0.5s ease both" }}
          >
            {/* Header strip */}
            <div
              className={`px-8 py-5 flex items-center justify-between ${severityMeta?.bg} border-b border-stone-100`}
            >
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                  Diagnosis Result
                </p>
                <h2
                  className="text-xl font-bold text-stone-900"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {formatLabel(result.prediction)}
                </h2>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ring-1 ${severityMeta?.color} ${severityMeta?.bg} ${severityMeta?.ring}`}
              >
                {severityMeta?.label}
              </span>
            </div>

            {/* Confidence bar */}
            <div className="px-8 pt-5 pb-2">
              <ConfidenceBar value={result.confidence} />
            </div>

            {/* Remedy cards */}
            {result.remedy ? (
              <div className="px-8 pb-8 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <InfoCard
                  icon="🔬"
                  title="Symptoms"
                  text={result.remedy.symptoms}
                  accent="border-stone-200 bg-stone-50/70"
                />
                <InfoCard
                  icon="💊"
                  title="Treatment"
                  text={result.remedy.treatment}
                  accent="border-emerald-200 bg-emerald-50/60"
                />
                <InfoCard
                  icon="🛡️"
                  title="Prevention"
                  text={result.remedy.prevention}
                  accent="border-sky-200 bg-sky-50/60"
                />
              </div>
            ) : (
              <p className="px-8 pb-8 pt-4 text-stone-500 text-sm">
                No specific remedy data available for this prediction.
              </p>
            )}

            {/* Footer actions */}
            <div className="px-8 pb-6 flex flex-wrap gap-3 border-t border-stone-100 pt-4">
              <button
                onClick={handleReset}
                className="px-5 py-2 rounded-xl border border-stone-300 text-stone-600 text-sm font-medium hover:bg-stone-50 transition-colors"
              >
                Analyze Another Leaf
              </button>
              <button
                onClick={() => {
                  const text = [
                    `Disease: ${formatLabel(result.prediction)}`,
                    `Confidence: ${result.confidence.toFixed(1)}%`,
                    `Severity: ${severityMeta?.label}`,
                    `Symptoms: ${result.remedy?.symptoms ?? "—"}`,
                    `Treatment: ${result.remedy?.treatment ?? "—"}`,
                    `Prevention: ${result.remedy?.prevention ?? "—"}`,
                  ].join("\n");
                  navigator.clipboard.writeText(text);
                  alert("Diagnosis copied to clipboard!");
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm"
              >
                📋 Copy Diagnosis
              </button>
            </div>
          </div>
        )}

        {/* ── Tips footer ── */}
        <div className="rounded-2xl border border-stone-200 bg-white/50 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { icon: "☀️", text: "Take photos in natural daylight" },
            { icon: "🔍", text: "Focus clearly on the affected leaf" },
            { icon: "📐", text: "Include the full leaf in the frame" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex flex-col items-center gap-1.5">
              <span className="text-2xl">{icon}</span>
              <p className="text-stone-500 text-xs leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </main>

      {/* ── Fade-up keyframe ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Predict;