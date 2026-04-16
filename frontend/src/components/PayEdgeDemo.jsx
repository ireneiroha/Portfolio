import { useMemo, useState } from 'react';

function formatAmount(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(num);
}

export default function PayEdgeDemo() {
  const [amount, setAmount] = useState('400000');
  const [vendor, setVendor] = useState('Tripod Legacy Limited');
  const [result, setResult] = useState(null);

  const fee = useMemo(() => Math.max(250, Math.round((Number(amount || 0) || 0) * 0.015)), [amount]);

  const handleProcess = () => {
    const tx = `PAYV${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
    setResult({
      status: 'SUCCESS',
      transactionId: tx,
      amount: formatAmount(amount),
      fee: formatAmount(fee),
      settlement: 'Instant settlement eligible',
      vendor,
    });
  };

  return (
    <section className="section-shell pt-4">
      <div className="glass-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:p-10">
        <div>
          <p className="eyebrow">PayEdge Showcase</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-zinc-100 sm:text-5xl lg:text-6xl">Fintech payment processing demo</h2>
          <p className="mt-6 max-w-xl text-lg leading-9 text-zinc-400">
            Simulates PayEdge’s payment workflow with transaction processing, orchestration fees,
            and a backend-style outcome designed for enterprise payment operations.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/8 bg-[#0b1118] p-5 sm:p-6">
          <div className="space-y-5">
            <input className="field" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" />
            <input className="field" value={vendor} onChange={(e) => setVendor(e.target.value)} placeholder="Vendor name" />
            <button type="button" className="primary-button w-full py-4" onClick={handleProcess}>
              Process Payment
            </button>
          </div>

          {result && (
            <div className="mt-6 subcard border border-white/8 bg-black/35 p-6">
              <div className="flex items-center gap-3 text-base text-zinc-300">
                <span>Status:</span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 font-semibold text-emerald-300">{result.status}</span>
              </div>
              <p className="mt-5 text-4xl font-semibold text-amber-300">TXN: {result.transactionId}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Amount</p>
                  <p className="mt-2 text-xl font-semibold text-zinc-100">{result.amount}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Processing fee</p>
                  <p className="mt-2 text-xl font-semibold text-zinc-100">{result.fee}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Settlement</p>
                  <p className="mt-2 text-xl font-semibold text-zinc-100">{result.settlement}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
