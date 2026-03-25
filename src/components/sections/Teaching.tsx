"use client";
import { motion } from "framer-motion";

const courses = [
  "Measurement Knowledge I",
  "Measurement Knowledge II",
  "Road Knowledge & Applications",
  "Satellite Geodesy & GNSS Techniques",
  "Field Work",
  "Height Measurements",
  "Position Measurements",
  "Artificial Earth Satellite Positioning Systems",
  "Active Systems in Remote Sensing",
];

export default function Teaching() {
  return (
    <section id="teaching" className="py-24 bg-[#06080f]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4">
            Academic Duties
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Courses Taught</h2>
          <p className="mt-3 text-white/40 text-sm">
            Current courses at Harran University · Department of Geomatics Engineering · 2024–2025
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {courses.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-sm text-white/55 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/[0.05] transition-all cursor-default"
            >
              {c}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 max-w-2xl mx-auto bg-white/[0.02] border border-white/[0.07] rounded-2xl p-6"
        >
          <div className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3">Supervised Thesis</div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 mt-1.5 animate-pulse" />
            <div>
              <div className="text-[10px] font-semibold text-emerald-400 mb-1">M.Sc. · In Progress · 2025</div>
              <p className="text-sm text-white/70 font-medium leading-snug">
                &ldquo;Determination and evaluation of temporal occupation and encroachment in rangeland areas: Malatya province example&rdquo;
              </p>
              <p className="text-xs text-white/35 mt-1">
                Student: Halil İbrahim Ulubaba · Harran University, Institute of Science, Geomatics Engineering
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
