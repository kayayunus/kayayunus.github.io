"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const profiles = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=FrnLSMAAAAAJ&hl=en", color: "hover:border-blue-500/40 hover:text-blue-400" },
  { label: "Web of Science", href: "https://www.webofscience.com/wos/author/record/3237555", color: "hover:border-rose-500/40 hover:text-rose-400" },
  { label: "ORCID", href: "https://orcid.org/0000-0003-2319-4998", color: "hover:border-emerald-500/40 hover:text-emerald-400" },
  { label: "HAVİS", href: "https://havis.harran.edu.tr/yunuskaya", color: "hover:border-purple-500/40 hover:text-purple-400" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yunus-kaya-391ba6155/", color: "hover:border-sky-500/40 hover:text-sky-400" },
  { label: "DergiPark", href: "https://dergipark.org.tr/en/pub/@kayayunus", color: "hover:border-amber-500/40 hover:text-amber-400" },
  { label: "YÖK Akademik", href: "https://akademik.yok.gov.tr/AkademikArama/AkademisyenGorevOgrenimBilgileri?islem=direct&authorId=682E983444F312C0", color: "hover:border-indigo-500/40 hover:text-indigo-400" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#030303]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Contact</h2>
          <p className="mt-3 text-white/40 text-sm max-w-md mx-auto">
            Open for academic collaboration, joint research projects, and student inquiries.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: "Email", value: "yunuskaya@harran.edu.tr", href: "mailto:yunuskaya@harran.edu.tr" },
              { icon: Phone, label: "Phone", value: "+90 (414) 318 30 00 · Ext. 1855", href: "tel:+904143183000" },
              { icon: MapPin, label: "Address", value: "Department of Geomatics Engineering\nFaculty of Engineering\nHarran University, Şanlıurfa, Türkiye", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 items-start p-4 rounded-xl bg-white/[0.02] border border-white/[0.07]">
                <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/15 flex-shrink-0">
                  <Icon size={16} className="text-indigo-400" />
                </div>
                <div>
                  <div className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm text-white/60 hover:text-white transition-colors leading-relaxed">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-white/60 leading-relaxed whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Academic Profiles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <div className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Academic Profiles</div>
            {profiles.map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.07] text-white/40 text-sm font-medium transition-all duration-200 group ${p.color}`}
              >
                <span>{p.label}</span>
                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
