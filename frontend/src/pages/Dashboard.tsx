import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { UploadSection } from "@/components/UploadSection";
import { ResultsSection, DiagnosisResult } from "@/components/ResultsSection";
import { Footer } from "@/components/Footer";

const Dashboard = () => {
  const username: string = localStorage.getItem("username") || "User";
  const role: string = localStorage.getItem("role") || "farmer";

  const [isAnalyzing, setIsAnalyzing]       = useState(false);
  const [analysisResult, setAnalysisResult] = useState<DiagnosisResult | null>(null);

  const uploadRef  = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAnalyze = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        alert(errData.message || errData.error || "Analyze failed! Check Flask server.");
        setIsAnalyzing(false);
        return;
      }

      const data = await response.json();
      console.log("API response:", data);

      const result: DiagnosisResult = {
        disease:    data.prediction,
        raw_class:  data.raw_class,        // ← passed to Ollama
        confidence: data.confidence,
        symptoms:   data.symptoms,         // ← from remedies.json
        severity:
          data.confidence >= 90 ? "severe"
          : data.confidence >= 70 ? "moderate"
          : data.confidence >= 40 ? "mild"
          : "healthy",
        description: "AI model prediction for your plant leaf.",
        treatment:  [data.treatment],      // ← from remedies.json
        prevention: [data.prevention],     // ← from remedies.json
      };

      setAnalysisResult(result);

      // Auto scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);

    } catch (err) {
      console.error("Analyze error:", err);
      alert("Error connecting to AI server! Make sure Flask is running on port 5000.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero */}
      <Hero username={username} role={role} onUploadClick={scrollToUpload} />

      {/* 2. Upload */}
      <div ref={uploadRef}>
        <UploadSection
          username={username}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />
      </div>

      {/* 3. Results + AI Tips */}
      <div ref={resultsRef}>
        <ResultsSection username={username} result={analysisResult} />
      </div>

      {/* 4. How It Works */}
      <HowItWorks />

      {/* 5. Why Choose Our Platform */}
      <Features />

      {/* 6. Footer */}
      <Footer />

    </div>
  );
};

export default Dashboard;