import { useState } from "react";
import { motion } from "framer-motion";

export default function MintForm({ onMint = ()=>{}, apiBase }) {
  const [to, setTo] = useState("alice");
  const [amount, setAmount] = useState(100);
  const [adminKey, setAdminKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function doMint() {
    setMsg(""); setBusy(true);
    try {
      const res = await fetch(apiBase + "/api/mint", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ to, amount: Number(amount), admin_key: adminKey || undefined })
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg("Minted ✅");
      setTo("alice"); setAmount(100);
      await onMint();
    } catch (e) {
      setMsg(String(e.message || e));
    } finally { setBusy(false); }
  }

  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="glass p-6 rounded-2xl">
      <h3 className="font-semibold text-white mb-3">Mint Tokens</h3>
      <div className="mb-2">
        <input value={to} onChange={e=>setTo(e.target.value)} className="w-full p-3 rounded bg-transparent border border-white/10" placeholder="recipient (username)" />
      </div>
      <div className="mb-2">
        <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-3 rounded bg-transparent border border-white/10" placeholder="amount" />
      </div>
      <div className="mb-3">
        <input value={adminKey} onChange={e=>setAdminKey(e.target.value)} className="w-full p-2 rounded bg-transparent border border-white/10" placeholder="admin key (if server requires)" />
      </div>
      <div className="flex gap-3">
        <button disabled={busy} onClick={doMint} className="flex-1 bg-gradient-to-r from-purple-500 to-teal-400 py-2 rounded font-semibold">
          {busy ? "Minting..." : "Mint"}
        </button>
        <button onClick={()=>{ setTo("alice"); setAmount(100); setAdminKey(""); }} className="py-2 px-3 rounded border border-white/10">Reset</button>
      </div>
      {msg && <div className="mt-3 text-sm text-slate-200">{msg}</div>}
    </motion.div>
  );
}

