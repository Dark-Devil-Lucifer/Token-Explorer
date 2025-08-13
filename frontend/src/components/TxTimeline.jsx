import React from "react";
import { motion } from "framer-motion";

function TxRow({ t }) {
  return (
    <motion.tr initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.15}}>
      <td className="py-2">{t.from}</td>
      <td className="py-2">{t.to}</td>
      <td className="py-2 font-mono">{t.amount}</td>
      <td className="py-2 text-sm text-slate-300">{new Date(t.ts * 1000).toLocaleString()}</td>
    </motion.tr>
  );
}

export default function TxTimeline({ txs = [] }) {
  return (
    <div className="overflow-x-auto">
      <table style={{minWidth:700}}>
        <thead>
          <tr className="text-slate-400 text-sm">
            <th className="text-left pb-2">From</th>
            <th className="text-left pb-2">To</th>
            <th className="text-left pb-2">Amount</th>
            <th className="text-left pb-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {txs.length === 0 ? (
            <tr><td colSpan={4} className="py-4 text-slate-400">No transactions yet</td></tr>
          ) : (
            txs.slice(0, 50).map((t, i) => <TxRow key={i} t={t} />)
          )}
        </tbody>
      </table>
    </div>
  );
}

