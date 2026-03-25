"use client";
import { useState } from "react";
import { motion } from "framer-motion";

type Project = {
  title: string;
  funder: string;
  status: "active" | "completed";
  role: string;
  period: string;
  tags: string[];
  desc: string;
};

const projects: Project[] = [
  // HÜBAP Active
  {
    title: "Grid-Based Integrated Mapping & UAV-Assisted Decision Support System for Precision Agriculture",
    funder: "HÜBAP",
    status: "active",
    role: "Researcher",
    period: "Feb 2026 – Feb 2027",
    tags: ["Precision Agriculture", "UAV", "GIS", "Grid-Based Mapping"],
    desc: "Developing an integrated spatial mapping methodology and UAV-assisted decision support system for land allocation and crop pattern monitoring.",
  },
  {
    title: "Architectural Visualization: 3D Gaussian Splatting and NeRF Comparison for Cultural Heritage",
    funder: "HÜBAP",
    status: "active",
    role: "Coordinator",
    period: "Jan – Oct 2026",
    tags: ["3DGS", "NeRF", "UAV Photogrammetry", "Cultural Heritage"],
    desc: "Comparative analysis of 3D Gaussian Splatting and Neural Radiance Fields for architectural documentation and visualization.",
  },
  {
    title: "Road Deformation Detection Using UAV and LiDAR Technology with Deep Learning",
    funder: "HÜBAP",
    status: "active",
    role: "Coordinator",
    period: "Jan – Oct 2026",
    tags: ["UAV", "LiDAR", "Deep Learning", "U-Net", "Infrastructure"],
    desc: "Automated pipeline for detecting and quantifying road surface deformations using UAV-mounted LiDAR and U-Net-based segmentation.",
  },
  {
    title: "Water Storage Changes via Optical Satellite and Altimeter Data Integration: Atatürk Dam Case",
    funder: "HÜBAP",
    status: "active",
    role: "Coordinator",
    period: "Jul 2025 – Mar 2026",
    tags: ["ICESat-2", "SWOT", "Satellite Altimetry", "Hydrology"],
    desc: "Monitoring water storage changes in Atatürk Dam using integrated optical satellite imagery and satellite altimetry data.",
  },
  // Completed
  {
    title: "Göbeklitepe and Contemporary Neolithic Sites: Photogrammetric Mapping and GIS Visibility Analysis",
    funder: "YOKSIS / HÜBAP",
    status: "completed",
    role: "Researcher",
    period: "Sep 2021 – Oct 2022",
    tags: ["Göbeklitepe", "UAV", "GIS", "Archaeological Documentation"],
    desc: "Photogrammetric mapping and GIS-based visibility analysis of Göbeklitepe and neighboring Neolithic sites in Şanlıurfa.",
  },
  {
    title: "Şuayp Şehri, Gürcütepe, Çakmaktepe & Sayburç Archaeological Excavation Mapping",
    funder: "YOKSIS",
    status: "completed",
    role: "Researcher",
    period: "2022 – 2024",
    tags: ["Archaeology", "Photogrammetry", "3D Modeling", "Excavation"],
    desc: "Multi-year photogrammetric documentation and 3D modeling of multiple Neolithic archaeological excavation sites in southeastern Türkiye.",
  },
  {
    title: "Investigation of Taştepeler Neolithic Underground Structures via UAV Thermography",
    funder: "YOKSIS / HÜBAP",
    status: "completed",
    role: "Researcher",
    period: "Dec 2022 – Dec 2023",
    tags: ["Thermal UAV", "Neolithic", "Subsurface Detection", "Thermography"],
    desc: "Using thermal UAV imaging to detect and investigate potential Neolithic underground structures at the Taştepeler site.",
  },
  {
    title: "Lake Burdur Volume Change Analysis (Ph.D. Research)",
    funder: "Ph.D. Dissertation",
    status: "completed",
    role: "Lead Researcher",
    period: "2020 – 2024",
    tags: ["UAV Photogrammetry", "ICESat-2", "Lake Volume", "Long-term Monitoring"],
    desc: "Determination of long-term volumetric changes in Lake Burdur using integrated UAV photogrammetry and optical satellite data.",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-24 bg-[#06080f]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400 uppercase tracking-widest mb-4">
            Research & Field Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Projects</h2>
          <p className="mt-3 text-white/40 text-sm max-w-xl mx-auto">
            19 YOKSIS and 8 HÜBAP projects spanning archaeology, hydrology, precision agriculture, and infrastructure.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-10">
          {[
            { label: `All (${projects.length})`, value: "all" },
            { label: `Active (${projects.filter((p) => p.status === "active").length})`, value: "active" },
            { label: `Completed (${projects.filter((p) => p.status === "completed").length})`, value: "completed" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value as "all" | "active" | "completed")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                filter === f.value
                  ? "bg-purple-500/20 border-purple-500/30 text-purple-300"
                  : "bg-white/[0.03] border-white/[0.08] text-white/40 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`relative bg-white/[0.02] hover:bg-white/[0.04] border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 ${
                p.status === "active"
                  ? "border-emerald-500/[0.15] hover:border-emerald-500/30"
                  : "border-white/[0.07] hover:border-white/[0.12]"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  {p.status === "active" ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider bg-white/[0.05] text-white/30 border border-white/[0.08] px-2 py-0.5 rounded-full">
                      Completed
                    </span>
                  )}
                  <span className="text-[10px] font-semibold text-indigo-400/70 bg-indigo-500/10 border border-indigo-500/15 px-2 py-0.5 rounded-full">
                    {p.funder}
                  </span>
                </div>
                <span className="text-[10px] text-white/25 flex-shrink-0">{p.period}</span>
              </div>

              <h3 className="text-sm font-semibold text-white/85 leading-snug mb-2">{p.title}</h3>
              <p className="text-xs text-white/35 leading-relaxed mb-3">{p.desc}</p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] text-white/25 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] text-white/25 ml-2">Role: {p.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
