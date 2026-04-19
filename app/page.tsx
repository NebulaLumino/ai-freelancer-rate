"use client";
import { useState } from "react";

export default function Home() {
  const [skills, setSkills] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [annualExpenses, setAnnualExpenses] = useState("");
  const [desiredIncome, setDesiredIncome] = useState("");
  const [billableHours, setBillableHours] = useState("20");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!skills || !desiredIncome) { setError("Please enter your skills and desired income."); return; }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: { skills, yearsExperience, annualExpenses, desiredIncome, billableHours } }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result || "");
    } catch { setError("Failed to connect to the calculator."); }
    finally { setLoading(false); }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <header className="border-b border-orange-500/20 bg-gray-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">💼</span>
          <div>
            <h1 className="text-xl font-bold text-orange-400">AI Freelancer Rate Calculator</h1>
            <p className="text-xs text-gray-400">Contract scope powered by DeepSeek AI</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white">Know your worth and charge it 💼</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mt-2">
            Enter your details — get recommended rates, project scopes, and a 3-tier pricing model.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-orange-500/20 rounded-2xl p-6 space-y-5">
            <h3 className="font-bold text-orange-400 text-sm uppercase tracking-wide">Your Freelance Profile</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🛠️ Skills & Expertise *</label>
              <textarea value={skills} onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Full-stack React/Node.js development, UI/UX design, data science with Python..."
                rows={3}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">📅 Years of Experience</label>
                <input type="number" min="0" max="50" value={yearsExperience} onChange={(e) => setYearsExperience(e.target.value)}
                  placeholder="5"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">⏰ Billable Hours/Week</label>
                <select value={billableHours} onChange={(e) => setBillableHours(e.target.value)}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {["10","15","20","25","30","35","40"].map(h => <option key={h} value={h} className="bg-gray-900">{h} hrs</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">📊 Desired Annual Income ($) *</label>
              <input type="number" min="0" value={desiredIncome} onChange={(e) => setDesiredIncome(e.target.value)}
                placeholder="120000"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🏢 Annual Business Expenses ($)</label>
              <input type="number" min="0" value={annualExpenses} onChange={(e) => setAnnualExpenses(e.target.value)}
                placeholder="15000"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span> Calculating rates...</> : <>💼 Calculate My Rates</>}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {result ? (
              <div className="bg-gray-800/60 border border-orange-500/20 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">💼 Your Rate Report</h3>
                  <button onClick={copyResult}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans leading-relaxed">{result}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">💼</span>
                <p className="text-base font-medium text-gray-400">No calculation yet</p>
                <p className="text-xs text-gray-500 mt-1">Enter your details and click Calculate</p>
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-10 pb-4">AI Freelancer Rate Calculator · {new Date().getFullYear()} · For educational purposes only</p>
      </div>
    </main>
  );
}
