"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Globe2, BookOpen } from "lucide-react";

const papers = [
  { year: 2025, title: "Tarım ve Sanayi Alanlarında Yer Yüzey Sıcaklığı Değişimlerinin Google Earth Engine ile Analizi", authors: "Fırat M.N., Kaya Y., Balik Şanli F.", conf: "ASES International Academic Research Congress", type: "international" },
  { year: 2025, title: "Türkiye Yedigöller Bölgesi Buzul Göllerin ATL06 Verileryle Uydu Tabanlı Yükseklik Analizi", authors: "Abdioğlu G., Kaya Y., Balik Şanli F.", conf: "ASES International Academic Research Congress", type: "international" },
  { year: 2025, title: "Atatürk Barajı Sonrası Harran Ovası'nda Arazi Kullanim ve Arazi Örtüsü Değişimlerinin Google Earth Engine ile Analizi", authors: "Kaya Y., Yigit A.Y.", conf: "ASES IX. International Scientific Research Congress", type: "international" },
  { year: 2025, title: "Mobil Telefon Kamerasiyla Turistik Gezi Verisinden Elde Edilen 3B Model'in Güvenilirliği", authors: "Yigit A.Y., Kaya Y.", conf: "ASES IX. International Scientific Research Congress", type: "international" },
  { year: 2025, title: "Fotogrametri Tabanlı Heykel Modellerinde Yüzey Morfolojisi ve Geometrik Özniteliklerin Analizi", authors: "Yigit A.Y., Kaya Y.", conf: "ASES X. International Health, Engineering and Sciences Congress", type: "international" },
  { year: 2025, title: "Cinayet Mahallinin Yersel Lazer Tarayıcı ile 3B Belgelenmesi ve Kriminal Analizde Konumsal Doğruluğun Değerlendirilmesi", authors: "Yigit A.Y., Kaya Y.", conf: "ASES X. International Health, Engineering and Sciences Congress", type: "international" },
  { year: 2023, title: "Monitoring gully erosion from UAV data", authors: "Kaya Y., Polat N.", conf: "7th Intercontinental Geoinformation Days (IGD)", type: "international" },
  { year: 2023, title: "Monitoring shoreline and areal change with UAV data", authors: "Kabadayi A., Kaya Y.", conf: "7th Intercontinental Geoinformation Days (IGD)", type: "international" },
  { year: 2023, title: "Evaluating the ground point classification performance of Agisoft Metashape Software", authors: "Polat N., Memduhoğlu A., Kaya Y.", conf: "7th Intercontinental Geoinformation Days (IGD)", type: "international" },
  { year: 2023, title: "Determination of long-term water surface level change in lakes by integration of UAV and satellite data", authors: "Kaya Y., Balik Şanli F., Abdikan S.", conf: "8th Advanced Engineering Days (AED)", type: "international" },
  { year: 2023, title: "UAV-based rockfall hazard detection via roughness analysis in Karaköprü", authors: "Polat N., Kaya Y.", conf: "8th Advanced Engineering Days (AED)", type: "international" },
  { year: 2023, title: "Generating a thermal index map with unmanned aerial vehicles with thermal sensors", authors: "Kaya Y., Memduhoğlu A., Polat N.", conf: "6th Intercontinental Geoinformation Days (IGD)", type: "international" },
  { year: 2023, title: "Termal Kameralı İHA'nın Haritacılık Faaliyetlerinde Kullanım Potansiyelini Araştırılması", authors: "Polat N., Memduhoğlu A., Kaya Y.", conf: "XII. TUFUAB Teknik Sempozyumu", type: "national" },
  { year: 2022, title: "Calculation of glacial area change at Cilo mountain with Google Earth Engine", authors: "Abdioğlu G., Kaya Y., Polat N.", conf: "5th Intercontinental Geoinformation Days", type: "international" },
  { year: 2022, title: "Calculation of daily land surface temperature values using Google Earth Engine", authors: "Fırat M.N., Kaya Y., Polat N.", conf: "5th Intercontinental Geoinformation Days", type: "international" },
  { year: 2022, title: "Kargali Kaya Kilisesinin Fotogrametrik Olarak Modellenmesi", authors: "Polat N., Kaya Y.", conf: "VIII. Uzaktan Algılama-CBS Sempozyumu", type: "national" },
  { year: 2022, title: "Investigation of the effect of UAV flight altitude in map production", authors: "Demirel M., Kaya Y., Polat N.", conf: "4th Intercontinental Geoinformation Days", type: "international" },
  { year: 2022, title: "Durgun Su Yüzeylerinin Tespitinde İHA Verilerine Dayali Spektral İndekslerin Karşılaştırılması", authors: "Kaya Y., Balik Şanli F., Polat N.", conf: "XI. TUFUAB Teknik Sempozyumu", type: "national" },
  { year: 2020, title: "An investigation of supervised LCLU classification performance over UAV based orthophoto", authors: "Polat N., Kaya Y.", conf: "1st Intercontinental Geoinformation Days", type: "international" },
  { year: 2020, title: "UAV Based 3D Modeling of Ancient Quarry Nearby the Göbeklitepe", authors: "Polat N., Ulukavak M., Memduhoğlu A., Şenol H.İ., Kaya Y.", conf: "1st Intercontinental Geoinformation Days", type: "international" },
  { year: 2019, title: "Uydu Görüntüleriyle Buğday Bitkisinin İncelenmesi", authors: "Kaya Y., Polat N.", conf: "6. Uluslararası Bilimsel Araştırmalar Kongresi", type: "national" },
  { year: 2019, title: "Bitki indeksi kullanarak Buğday bitkisinin fenolojik evrelerinin incelenmesi", authors: "Kaya Y., Polat N.", conf: "X. TUFUAB Teknik Sempozyumu", type: "national" },
  { year: 2019, title: "Building Modeling by UAV Images", authors: "Kaya Y., Polat N.", conf: "1st International Conference on Virtual Reality", type: "international" },
  { year: 2019, title: "Lazer Tarayıcı ve İnsansız Hava Aracı Kullanılarak Kızılkoyun Kral Kaya Mezarlarının 3B Belgelenmesi", authors: "Şenol H.İ., Memduhoğlu A., Ulukavak M., Çetin B., Polat N., Kaya Y.", conf: "17. Türkiye Harita Bilimsel ve Teknik Kurultayı", type: "national" },
  { year: 2017, title: "Erzurum Tarihi Konağın Yersel Fotogrametri Tekniği Kullanılarak 3B Modellenmesi", authors: "Catin S.S., Yakar M., Çikikci K., Kaya Y., Yigit A.Y., Kabadayi A.", conf: "Uluslararası Kültürel Miras ve Turizm Kongresi", type: "international" },
];

export default function ConferencePapers() {
  const [filter, setFilter] = useState<"all" | "international" | "national">("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = filter === "all" ? papers : papers.filter((p) => p.type === filter);
  const shown = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section id="conferences" className="py-24 bg-[#030303]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4">
            Symposiums & Conferences
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Conference Papers</h2>
          <p className="mt-3 text-white/40 text-sm max-w-xl mx-auto">
            25 papers presented at national and international scientific conferences.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-8">
          {[
            { label: `All (${papers.length})`, value: "all" },
            { label: `International (${papers.filter((p) => p.type === "international").length})`, value: "international" },
            { label: `National (${papers.filter((p) => p.type === "national").length})`, value: "national" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => { setFilter(f.value as "all" | "international" | "national"); setShowAll(false); }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                filter === f.value
                  ? "bg-amber-500/20 border-amber-500/30 text-amber-300"
                  : "bg-white/[0.03] border-white/[0.08] text-white/40 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {shown.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group flex gap-4 items-start px-4 py-4 rounded-xl hover:bg-white/[0.03] border border-transparent hover:border-white/[0.07] transition-all"
            >
              <span className="text-xs font-bold text-amber-400/60 mt-0.5 w-10 flex-shrink-0">{p.year}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/80 leading-snug mb-1">{p.title}</p>
                <p className="text-xs text-white/35">{p.authors}</p>
                <p className="text-xs text-white/25 mt-0.5 flex items-center gap-1">
                  <BookOpen size={10} />
                  {p.conf}
                </p>
              </div>
              <div className="flex-shrink-0">
                <span className={`inline-flex items-center gap-1 text-[10px] font-semibold border px-2 py-0.5 rounded-full ${
                  p.type === "international"
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    : "bg-white/[0.05] text-white/30 border-white/[0.08]"
                }`}>
                  <Globe2 size={8} />
                  {p.type === "international" ? "International" : "National"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length > 8 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 text-sm font-semibold rounded-full bg-white/[0.04] border border-white/[0.1] text-white/60 hover:text-white hover:border-white/20 transition-all"
            >
              {showAll ? "Show Less" : `Show All ${filtered.length} Papers`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
