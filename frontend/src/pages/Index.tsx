import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const stats = [
    { value: "95.36%", label: "Model Accuracy", icon: "🎯" },
    { value: "15+",    label: "Disease Classes", icon: "🦠" },
    { value: "3",      label: "Crop Species",    icon: "🌱" },
    { value: "< 3s",   label: "Analysis Time",   icon: "⚡" },
  ];

  const steps = [
    {
      num: "01",
      title: "Create Your Account",
      desc: "Register as a Farmer or AgriExpert in seconds. No credit card required.",
      icon: "👤",
    },
    {
      num: "02",
      title: "Upload a Leaf Photo",
      desc: "Drag and drop or click to upload any photo of your plant's leaf.",
      icon: "📸",
    },
    {
      num: "03",
      title: "Get Instant Diagnosis",
      desc: "Our EfficientNetB0 AI model identifies the disease with 95% accuracy.",
      icon: "🧠",
    },
    {
      num: "04",
      title: "Receive AI Treatment Tips",
      desc: "A local DeepSeek AI generates personalised treatment recommendations.",
      icon: "💊",
    },
  ];

  const diseases = [
    "Tomato Early Blight", "Potato Late Blight", "Pepper Bacterial Spot",
    "Tomato Leaf Mold", "Potato Early Blight", "Tomato Mosaic Virus",
    "Tomato Yellow Curl", "Tomato Septoria Spot", "Tomato Spider Mites",
    "Tomato Target Spot", "Tomato Bacterial Spot", "Tomato Late Blight",
    "Pepper Healthy", "Potato Healthy", "Tomato Healthy",
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#f7fdf7",
        color: "#1a2e1a",
      }}
    >

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "sticky", top: 0, zIndex: 50,
          background: "rgba(247,253,247,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #d1fae5",
          padding: "0 2rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "1.5rem" }}>🌿</span>
          <span style={{ fontWeight: 700, fontSize: "1.3rem", color: "#15803d", letterSpacing: "0.03em" }}>
            KrishiAI
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "8px 20px", borderRadius: "8px", fontSize: "0.875rem",
              fontWeight: 600, cursor: "pointer", border: "2px solid #16a34a",
              background: "transparent", color: "#16a34a",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { (e.target as HTMLElement).style.background = "#f0fdf4"; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.background = "transparent"; }}
          >
            Log In
          </button>
          <button
            onClick={() => navigate("/register")}
            style={{
              padding: "8px 20px", borderRadius: "8px", fontSize: "0.875rem",
              fontWeight: 600, cursor: "pointer", border: "none",
              background: "linear-gradient(135deg, #16a34a, #059669)",
              color: "white",
              boxShadow: "0 2px 10px rgba(22,163,74,0.3)",
            }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "92vh",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "4rem 2rem",
          position: "relative", overflow: "hidden",
        }}
      >
        {/* Background blobs */}
        <div style={{
          position: "absolute", top: "-100px", left: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(187,247,208,0.4), transparent)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-80px", right: "-80px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,243,208,0.3), transparent)",
          pointerEvents: "none",
        }} />

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "6px 16px", borderRadius: "999px",
          background: "rgba(22,163,74,0.1)", border: "1px solid rgba(22,163,74,0.25)",
          fontSize: "0.8rem", fontWeight: 600, color: "#15803d",
          marginBottom: "2rem", letterSpacing: "0.05em",
        }}>
          ✨ AI-Powered Plant Disease Detection
        </div>

        {/* Main heading */}
        <h1 style={{
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 800, lineHeight: 1.1,
          maxWidth: "800px", marginBottom: "1.5rem",
          color: "#052e16",
        }}>
          KrishiAI 
          <br />
          <span style={{
            background: "linear-gradient(135deg, #16a34a, #059669, #047857)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            An AI powered Plant Disease Prediction
          </span>
        </h1>

        {/* Subheading */}
        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.25rem)",
          color: "#374151", maxWidth: "580px",
          lineHeight: 1.7, marginBottom: "2.5rem",
        }}>
          Upload a photo of your plant leaf and get instant AI-powered disease
          diagnosis with personalised treatment recommendations — completely free.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center", marginBottom: "4rem" }}>
          <button
            onClick={() => navigate("/register")}
            style={{
              padding: "14px 36px", borderRadius: "12px", fontSize: "1rem",
              fontWeight: 700, cursor: "pointer", border: "none",
              background: "linear-gradient(135deg, #16a34a, #059669)",
              color: "white", letterSpacing: "0.02em",
              boxShadow: "0 6px 24px rgba(22,163,74,0.35)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={e => { (e.target as HTMLElement).style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.transform = "scale(1)"; }}
          >
            🌿 Start For Free
          </button>
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "14px 36px", borderRadius: "12px", fontSize: "1rem",
              fontWeight: 600, cursor: "pointer",
              border: "2px solid #16a34a", background: "white",
              color: "#16a34a",
            }}
          >
            I already have an account
          </button>
        </div>

        {/* Stats row */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1.5rem", maxWidth: "700px", width: "100%",
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{
              background: "white", borderRadius: "16px",
              padding: "1.25rem 1rem", textAlign: "center",
              border: "1px solid #d1fae5",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            }}>
              <div style={{ fontSize: "1.6rem", marginBottom: "6px" }}>{s.icon}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#15803d" }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "#6b7280", marginTop: "2px", letterSpacing: "0.05em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%)",
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p style={{ color: "#16a34a", fontWeight: 700, letterSpacing: "0.15em", fontSize: "0.8rem", textTransform: "uppercase", marginBottom: "12px" }}>
              Simple Process
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "#052e16" }}>
              How KrishiAI Works
            </h2>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
          }}>
            {steps.map((step, i) => (
              <div key={i} style={{
                background: "white", borderRadius: "20px",
                padding: "2rem 1.5rem", position: "relative",
                border: "1px solid #bbf7d0",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              }}>
                <div style={{
                  position: "absolute", top: "-14px", left: "20px",
                  background: "linear-gradient(135deg, #16a34a, #059669)",
                  color: "white", fontSize: "0.7rem", fontWeight: 800,
                  padding: "4px 12px", borderRadius: "999px", letterSpacing: "0.1em",
                }}>
                  {step.num}
                </div>
                <div style={{ fontSize: "2rem", marginBottom: "12px", marginTop: "8px" }}>{step.icon}</div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#052e16", marginBottom: "8px" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: 1.6 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISEASE TICKER ── */}
      <section style={{ padding: "4rem 2rem", background: "#fff", overflow: "hidden" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, color: "#052e16" }}>
            Diseases We Detect
          </h2>
          <p style={{ color: "#6b7280", marginTop: "8px" }}>
            Covering 15 disease classes across Tomato, Potato and Pepper crops
          </p>
        </div>

        {/* Scrolling ticker */}
        <div style={{ overflow: "hidden", position: "relative" }}>
          <div style={{
            display: "flex", gap: "12px",
            animation: "ticker 25s linear infinite",
            width: "max-content",
          }}>
            {[...diseases, ...diseases].map((d, i) => (
              <span key={i} style={{
                padding: "8px 18px", borderRadius: "999px", whiteSpace: "nowrap",
                background: i % 3 === 0 ? "#f0fdf4" : i % 3 === 1 ? "#dcfce7" : "#fff",
                border: "1px solid #bbf7d0", fontSize: "0.8rem", fontWeight: 600,
                color: "#15803d",
              }}>
                🌿 {d}
              </span>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes ticker {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ── TECH STACK HIGHLIGHT ── */}
      <section style={{ padding: "5rem 2rem", background: "#f0fdf4" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, color: "#052e16", marginBottom: "1rem" }}>
            Built with Real AI, Not Gimmicks
          </h2>
          <p style={{ color: "#6b7280", lineHeight: 1.8, maxWidth: "580px", margin: "0 auto 3rem" }}>
            Trained on the PlantVillage dataset using EfficientNetB0 with transfer learning.
            Treatment tips powered by DeepSeek-R1 running locally — no API costs, no data leaks.
          </p>

          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "12px" }}>
            {[
              "EfficientNetB0", "TensorFlow / Keras", "Transfer Learning",
              "Flask REST API", "React + Vite", "DeepSeek-R1 (Local)",
              "Ollama", "PlantVillage Dataset", "SQLite Auth",
            ].map((tech) => (
              <span key={tech} style={{
                padding: "8px 16px", borderRadius: "8px", fontSize: "0.8rem",
                fontWeight: 600, background: "white", color: "#15803d",
                border: "1px solid #bbf7d0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{
        padding: "6rem 2rem", textAlign: "center",
        background: "linear-gradient(135deg, #052e16 0%, #064e3b 50%, #065f46 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-60px", left: "50%", transform: "translateX(-50%)",
          width: "600px", height: "300px", borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(110,231,183,0.15), transparent)",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌿</div>
          <h2 style={{
            fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800,
            color: "white", marginBottom: "1rem",
          }}>
            Ready to Protect Your Crops?
          </h2>
          <p style={{ color: "#6ee7b7", fontSize: "1.1rem", marginBottom: "2.5rem" }}>
            Join KrishiAI — free, fast, and built for farmers.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/register")}
              style={{
                padding: "14px 40px", borderRadius: "12px", fontSize: "1rem",
                fontWeight: 700, cursor: "pointer", border: "none",
                background: "linear-gradient(135deg, #4ade80, #22c55e)",
                color: "#052e16",
                boxShadow: "0 6px 24px rgba(74,222,128,0.3)",
              }}
            >
              Create Free Account 🚀
            </button>
            <button
              onClick={() => navigate("/login")}
              style={{
                padding: "14px 40px", borderRadius: "12px", fontSize: "1rem",
                fontWeight: 600, cursor: "pointer",
                border: "2px solid rgba(255,255,255,0.3)",
                background: "transparent", color: "white",
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        background: "#052e16", borderTop: "1px solid #14532d",
        padding: "2rem", textAlign: "center",
        color: "#6ee7b7", fontSize: "0.8rem",
      }}>
        <p>🌿 KrishiAI </p>
        <p style={{ color: "#166534", marginTop: "4px" }}>
          Built with EfficientNetB0 + DeepSeek-R1 · Runs 100% locally
        </p>
      </footer>

    </div>
  );
};

export default Index;