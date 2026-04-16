import { useState } from 'react';
import api from '../api/client';

export default function SafeScanDemo() {
  const [rawText, setRawText] = useState('');
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState('');

  const handleAnalyze = async () => {
    if (!rawText.trim()) {
      setStatus('Please paste ingredient text first.');
      return;
    }

    setStatus('Analyzing...');
    try {
      const response = await api.post('/scan', { rawText });
      setResult(response.data);
      setStatus('Analysis complete.');
    } catch (error) {
      console.error(error);
      setResult({ overallRisk: 'Unknown', results: [] });
      setStatus('Unable to analyze right now.');
    }
  };

  return (
    <section className="section-shell pt-4">
      <div className="glass-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:p-10">
        <div>
          <p className="eyebrow">SafeScan Showcase</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-zinc-100 sm:text-5xl lg:text-6xl">AI ingredient risk analyzer</h2>
          <p className="mt-6 max-w-xl text-lg leading-9 text-zinc-400">
            Paste extracted ingredient text to simulate SafeScan’s OCR and AI classification flow. The demo returns
            a quick risk summary and itemized analysis.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/8 bg-[#0b1118] p-5 sm:p-6">
          <textarea
            rows={8}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="field min-h-[230px] resize-none"
            placeholder="Paste extracted ingredients here (e.g. Sodium Nitrite, MSG, etc.)..."
          />
          <button type="button" className="mt-6 primary-button w-full py-4" onClick={handleAnalyze}>
            Analyze Ingredients
          </button>
          {status && <p className="mt-4 text-base text-zinc-400">{status}</p>}
          {result && (
            <div className="mt-6 subcard border border-white/8 bg-black/35 p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-lg text-zinc-300">Overall Risk</p>
                <span className="rounded-full border border-amber-300/10 bg-lime-400/10 px-4 py-1.5 font-semibold text-lime-300">
                  {result.overallRisk || 'Unknown'}
                </span>
              </div>
              <div className="mt-5 space-y-3">
                {(result.results || []).slice(0, 5).map((item, index) => (
                  <div key={`${item.ingredient}-${index}`} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm text-zinc-200">
                    <span>{item.ingredient}</span>
                    <span className="text-zinc-400">{item.risk}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
