"use client";
import { motion } from "framer-motion";
import { Satellite, Plane, Waves, Layers, Brain, Map } from "lucide-react";

const areas = [
  {
    icon: Satellite,
    title: "Remote Sensing",
    color: "from-indigo-500/20 border-indigo-500/20 text-indigo-400",
    desc: "Optical and radar satellite imagery analysis for land cover classification, vegetation indices, and multi-temporal change detection.",
    tags: ["Multispectral", "SAR", "Change Detection", "Google Earth Engine"],
  },
  {
    icon: Plane,
    title: "UAV Photogrammetry",
    color: "from-rose-500/20 border-rose-500/20 text-rose-400",
    desc: "High-resolution 3D mapping, volumetric change analysis of water bodies, and archaeological site documentation using drone imagery.",
    tags: ["3D Reconstruction", "SfM", "Point Cloud", "Thermal UAV"],
  },
  {
    icon: Waves,
    title: "Satellite Altimetry",
    color: "from-cyan-500/20 border-cyan-500/20 text-cyan-400",
    desc: "Long-term monitoring of inland water levels using ICESat-2 ATL13, SWOT, and GEDI data. Global drying-speed analysis.",
    tags: ["ICESat-2", "SWOT", "Hydrology", "Great Lakes"],
  },
  {
    icon: Layers,
    title: "LiDAR & Point Cloud",
    color: "from-emerald-500/20 border-emerald-500/20 text-emerald-400",
    desc: "Airborne and UAV-LiDAR for road deformation detection, building height estimation, and high-precision terrain modeling.",
    tags: ["LiDAR", "Terrain Modeling", "RANSAC", "Infrastructure"],
  },
  {
    icon: Brain,
    title: "Deep Learning & AI",
    color: "from-amber-500/20 border-amber-500/20 text-amber-400",
    desc: "CNN-based crop yield prediction, car detection from high-resolution UAV imagery, and U-Net for road crack segmentation.",
    tags: ["CNN", "U-Net", "Object Detection", "Precision Agriculture"],
  },
  {
    icon: Map,
    title: "GIS & Cultural Heritage",
    color: "from-purple-500/20 border-purple-500/20 text-purple-400",
    desc: "Spatial analysis, 3D Gaussian Splatting for architectural heritage, and photogrammetric documentation of archaeological sites.",
    tags: ["3DGS", "NeRF", "Göbeklitepe", "Archaeological Documentation"],
  },
];

export default function Research() {
  return (
    <section id="research" className="py-24 bg-[#030303]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-400 uppercase tracking-widest mb-4">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Research Areas</h2>
          <p className="mt-3 text-white/40 text-sm max-w-xl mx-auto leading-relaxed">
            Focused on geospatial technologies that address critical environmental, agricultural, and engineering challenges.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.07] hover:border-white/[0.12] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br border mb-4 ${a.color}`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-white mb-2">{a.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-4">{a.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <span key={t} className="text-[10px] font-medium text-white/30 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
