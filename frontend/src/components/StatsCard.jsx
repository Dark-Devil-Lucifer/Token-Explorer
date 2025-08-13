import { motion } from "framer-motion";

export default function StatsCard({ label, value, accent = "purple" }) {
  const colors = {
    purple: ["from-purple-500", "to-indigo-500"],
    teal: ["from-teal-400", "to-cyan-400"],
    pink: ["from-pink-500", "to-rose-500"]
  }[accent] || ["from-slate-500","to-slate-700"];

  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className={`p-4 rounded-xl text-white bg-gradient-to-r ${colors[0]} ${colors[1]} shadow-xl`}>
      <div className="text-sm opacity-90">{label}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </motion.div>
  );
}

