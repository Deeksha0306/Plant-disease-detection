import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"farmer" | "expert">("farmer");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await registerUser(name, email, password, role);
      alert(res.data.message || "Registered successfully!");
      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Georgia', serif" }}>

      {/* ── LEFT PANEL: Branding ── */}
      <div
        className="hidden lg:flex w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #052e16 0%, #064e3b 40%, #065f46 70%, #047857 100%)",
        }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #6ee7b7, transparent)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #34d399, transparent)" }} />
        <div className="absolute top-1/2 -right-16 w-64 h-64 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #a7f3d0, transparent)" }} />

        {/* Leaf pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q45 15 45 30 Q45 45 30 55 Q15 45 15 30 Q15 15 30 5Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }} />

        {/* Top: Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
              🌿
            </div>
            <span className="text-white text-2xl font-bold tracking-wide"
              style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.05em" }}>
              KrishiAI
            </span>
          </div>
          <p className="text-emerald-300 text-sm tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
            An AI-Powered Plant Disease Prediction System
          </p>
        </div>

        {/* Middle: Hero text */}
        <div className="relative z-10 space-y-6">
          <h1 className="text-white leading-tight"
            style={{ fontSize: "2.8rem", fontFamily: "'Georgia', serif", fontWeight: 700 }}>
            Protect Your
            <br />
            <span style={{ color: "#6ee7b7" }}>Crops</span> with
            <br />
            Advanced AI
          </h1>
          <p className="text-emerald-200 text-lg leading-relaxed max-w-sm">
            Upload a leaf photo, get instant disease diagnosis, and receive expert treatment guidance — all powered by AI.
          </p>

          {/* Stats row */}
          <div className="flex gap-8 pt-4">
            {[
              { value: "15+", label: "Diseases" },
              { value: "87%", label: "Accuracy" },
              { value: "< 3s", label: "Analysis" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-white text-2xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
                  {stat.value}
                </div>
                <div className="text-emerald-400 text-xs uppercase tracking-widest mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Testimonial / tagline */}
        <div className="relative z-10 border-t border-emerald-700 pt-6">
          <p className="text-emerald-300 text-sm italic leading-relaxed">
            "Early detection saves crops. Our AI identifies plant diseases before they spread."
          </p>
          <p className="text-emerald-500 text-xs mt-2 tracking-wide">— KrishiAI Research Team</p>
        </div>
      </div>

      {/* ── RIGHT PANEL: Register Form ── */}
      <div
        className="flex flex-1 flex-col items-center justify-center px-6 py-12 relative"
        style={{ background: "#f0fdf4" }}
      >
        {/* Mobile logo (visible only on small screens) */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <span className="text-2xl">🌿</span>
          <span className="text-green-800 text-2xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
            KrishiAI
          </span>
        </div>

        <div className="w-full max-w-md">

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-green-900 mb-1"
              style={{ fontFamily: "'Georgia', serif" }}>
              Create your account
            </h2>
            <p className="text-gray-500 text-sm">
              Join thousands of farmers protecting their crops with AI
            </p>
          </div>

          {/* Role Toggle */}
          <div className="flex rounded-xl overflow-hidden border border-green-200 mb-8 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setRole("farmer")}
              className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                role === "farmer"
                  ? "bg-green-600 text-white shadow-inner"
                  : "text-gray-500 hover:text-green-700 hover:bg-green-50"
              }`}
            >
              🌾 Farmer
            </button>
            <button
              type="button"
              onClick={() => setRole("expert")}
              className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                role === "expert"
                  ? "bg-emerald-700 text-white shadow-inner"
                  : "text-gray-500 hover:text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              🧑‍🌾 AgriExpert
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition text-sm shadow-sm"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition text-sm shadow-sm"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition text-sm shadow-sm"
              />
            </div>

            {/* Role badge */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
              style={{ background: role === "farmer" ? "#f0fdf4" : "#ecfdf5", border: "1px solid", borderColor: role === "farmer" ? "#bbf7d0" : "#a7f3d0" }}>
              <span>{role === "farmer" ? "🌾" : "🧑‍🌾"}</span>
              <span className="text-green-700 font-medium">
                Registering as{" "}
                <span className="font-bold">{role === "farmer" ? "Farmer" : "AgriExpert"}</span>
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              style={{
                background: loading
                  ? "#9ca3af"
                  : "linear-gradient(135deg, #16a34a 0%, #059669 50%, #047857 100%)",
                boxShadow: loading ? "none" : "0 4px 20px rgba(16, 185, 129, 0.4)",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Creating Account...
                </span>
              ) : (
                "Create Account 🚀"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-xs">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Login redirect */}
          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-600 font-semibold cursor-pointer hover:text-green-800 hover:underline transition"
            >
              Sign in
            </span>
          </p>

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 mt-8">
            🌿 KrishiAI: An AI-Powered Plant Disease Prediction System
            <br />
            Silver Oak University · Final Year Project 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;