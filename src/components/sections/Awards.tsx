"use client";
import { motion } from "framer-motion";
import { Trophy, BookMarked, Pencil } from "lucide-react";

const awards = [
  {
    icon: Trophy,
    color: "from-amber-500/20 border-amber-500/20 text-amber-400",
    year: "2023 / 2024",
    title: "John I. Davidson President's Award for Practical Papers",
    desc: "Awarded by the American Society for Photogrammetry and Remote Sensing (ASPRS) for outstanding practical contribution to the field of photogrammetry and remote sensing.",
    org: "ASPRS — American Society for Photogrammetry and Remote Sensing · USA",
    featured: true,
  },
  {
    icon: BookMarked,
    color: "from-indigo-500/20 border-indigo-500/20 text-indigo-400",
    year: "2024",
    title: "Doctor of Philosophy — Remote Sensing & GIS",
    desc: "Completed Ph.D. at Yıldız Technical University with thesis on determining long-term volumetric changes in lakes through UAV photogrammetry and optical satellite data integration.",
    org: "Yıldız Technical University · Istanbul, Türkiye",
    featured: false,
  },
  {
    icon: Pencil,
    color: "from-cyan-500/20 border-cyan-500/20 text-cyan-400",
    year: "2023 – present",
    title: "Editor — Türkiye Fotogrametri Dergisi",
    desc: "Appointed as Editor of the leading Turkish photogrammetry journal, contributing to peer review and knowledge dissemination in the geomatics community.",
    org: "Türkiye Fotogrametri Dergisi (Turkey Photogrammetry Journal)",
    featured: false,
  },
];

export default function Awards() {
  return (
    <section id="awards" className="py-24 bg-[#030303]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4">
            Recognition
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Awards & Milestones</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {awards.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex gap-5 p-6 rounded-2xl border transition-all hover:-translate-y-0.5 ${
                  a.featured
                    ? "bg-amber-500/[0.04] border-amber-500/[0.2] hover:border-amber-500/40"
                    : "bg-white/[0.02] border-white/[0.07] hover:border-white/[0.12]"
                }`}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br border flex-shrink-0 h-fit ${a.color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-white/25 uppercase tracking-widest mb-1">{a.year}</div>
                  <h3 className="text-base font-semibold text-white mb-2 leading-snug">{a.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed mb-2">{a.desc}</p>
                  <div className="text-xs font-medium text-indigo-400/70">{a.org}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
