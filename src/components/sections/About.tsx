"use client";
import { motion } from "framer-motion";
import { Counter } from "@/components/ui/stats-counter";
import { GraduationCap, MapPin, Mail, Globe, BookOpen, Microscope } from "lucide-react";

const stats = [
  { label: "Google Scholar Citations", value: 938 },
  { label: "H-Index (Google Scholar)", value: 18 },
  { label: "i10-Index", value: 25 },
  { label: "WOS Citations", value: 151 },
  { label: "Published Articles", value: 44 },
  { label: "Conference Papers", value: 25 },
];

const education = [
  {
    degree: "Ph.D.",
    field: "Remote Sensing & GIS",
    institution: "Yıldız Technical University",
    year: "2020 – 2024",
    thesis: "Determination of long-term volume changes in lakes through UAV photogrammetry and optical satellite data integration: Lake Burdur case",
  },
  {
    degree: "M.Sc.",
    field: "Cartographic Engineering",
    institution: "Harran University",
    year: "2017 – 2020",
    thesis: "Investigation of wheat plant using multispectral satellite images – Ceylanpınar TIGEM example",
  },
  {
    degree: "B.Sc.",
    field: "Cartographic Engineering",
    institution: "Selçuk University",
    year: "2014 – 2017",
    thesis: null,
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#06080f]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            About
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              <span className="text-white">Mapping the World </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-rose-300">
                from Above & Beyond
              </span>
            </h2>
            <div className="space-y-4 text-white/55 text-sm leading-relaxed">
              <p>
                Dr. Yunus KAYA is an <strong className="text-white/80">Assistant Professor</strong> and
                Vice Head of the Surveying Techniques Division at{" "}
                <strong className="text-white/80">Harran University&apos;s Engineering Faculty</strong>,
                Department of Geomatics Engineering, located in Şanlıurfa, Türkiye.
              </p>
              <p>
                His research bridges the gap between cutting-edge satellite technologies and real-world
                environmental monitoring — from tracking the global drying of inland lakes with ICESat-2 ATL13
                to predicting wheat yields using deep learning and UAV imagery.
              </p>
              <p>
                He also serves as <strong className="text-white/80">Editor of Türkiye Fotogrametri Dergisi</strong>{" "}
                since 2023 and has received the prestigious{" "}
                <strong className="text-white/80">John I. Davidson President&apos;s Award (ASPRS, 2023)</strong>.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {[
                { icon: MapPin, text: "Harran University, Şanlıurfa, Türkiye" },
                { icon: Mail, text: "yunuskaya@harran.edu.tr" },
                { icon: Globe, text: "ORCID: 0000-0003-2319-4998" },
                { icon: BookOpen, text: "Editor · Türkiye Fotogrametri Dergisi (2023–)" },
                { icon: Microscope, text: "WOS Researcher ID: ADQ-5593-2022" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/40 text-sm">
                  <Icon size={14} className="text-indigo-400 flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-3 gap-3"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-center"
                >
                  <div className="text-2xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                    <Counter target={s.value} />
                  </div>
                  <div className="text-[10px] text-white/30 mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 text-xs text-white/30 uppercase tracking-widest font-semibold">
                <GraduationCap size={13} className="text-indigo-400" />
                Education
              </div>
              {education.map((e) => (
                <div
                  key={e.degree}
                  className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-indigo-400">{e.degree} · {e.field}</span>
                    <span className="text-[10px] text-white/30">{e.year}</span>
                  </div>
                  <div className="text-sm font-medium text-white/70">{e.institution}</div>
                  {e.thesis && (
                    <div className="text-xs text-white/35 mt-1 italic leading-relaxed">&ldquo;{e.thesis}&rdquo;</div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
