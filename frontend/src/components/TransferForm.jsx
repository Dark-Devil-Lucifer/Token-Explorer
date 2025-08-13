import { useState } from "react";
import { motion } from "framer-motion";

export default function TransferForm({ onTransfer = ()=>{}, apiBase }) {
  const [from, setFrom] = useState("alice");
  const [to, setTo] = useState("bob");
  const [amount, setAmount] = useState(50);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function doTransfer() {
    setMsg(""); setBusy(true);
    try {
      const r = await fetch(apiBase + "/api/transfer", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ from, to, amount: Number(amount) })
      });
      if (!r.ok) throw new Error(await r.text());
      setMsg("Transfer successful ✅");
      await onTransfer();
    } catch (e) {
      setMsg(String(e.message || e));
    } finally { setBusy(false); }
  }

  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="glass p-6 rounded-2xl">
      <h3 className="font-semibold text-white mb-3">Transfer</h3>
      <div className="mb-2"><input value={from} onChange={e=>setFrom(e.target.value)} className="w-full p-3 rounded bg-transparent border border-white/10" placeholder="from" /></div>
      <div className="mb-2"><input value={to} onChange={e=>setTo(e.target.value)} className="w-full p-3 rounded bg-transparent border border-white/10" placeholder="to" /></div>
      <div className="mb-3"><input type="number" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-3 rounded bg-transparent border border-white/10" placeholder="amount" /></div>
      <div className="flex gap-3">
        <button disabled={busy} onClick={doTransfer} className="flex-1 bg-gradient-to-r from-indigo-500 to-pink-500 py-2 rounded font-semibold">{busy ? "Sending..." : "Send"}</button>
        <button onClick={()=>{ setFrom("alice"); setTo("bob"); setAmount(50); }} className="py-2 px-3 rounded border border-white/10">Reset</button>
      </div>
      {msg && <div className="mt-3 text-sm text-slate-200">{msg}</div>}
    </motion.div>
  );
}

