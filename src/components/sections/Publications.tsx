"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

type Pub = {
  year: number;
  title: string;
  authors: string;
  journal: string;
  volume?: string;
  index: string;
  indexType: "q1" | "q2" | "scopus" | "tr" | "other";
  doi?: string;
};

const publications: Pub[] = [
  // 2026
  { year: 2026, title: "Global evolution of inland water levels: drying-speed analysis using ICESat-2 ATL13", authors: "Küçükoğlu M., Kaya Y.", journal: "Journal of Hydrology", volume: "Vol. 664", index: "SCI-Expanded Q1", indexType: "q1" },
  { year: 2026, title: "CNN-based wheat yield prediction using multi-source and multi-stage data integration from UAV imagery and sensors", authors: "Rufaioğlu S.B., Bilgili A.V., İpekesen S., Ismael A.M., Kaya Y., Matos-Carvalho J.P.", journal: "Ecological Informatics", volume: "Vol. 93", index: "SCI-Expanded Q1", indexType: "q1" },
  { year: 2026, title: "Slope-aware and self-adaptive forecasting of water levels: a transparent model for the Great Lakes under climate variability", authors: "Kaya Y.", journal: "Journal of Hydrology", volume: "Vol. 662", index: "SCI-Expanded Q1", indexType: "q1" },
  { year: 2026, title: "Evaluation of ICESat-2 Laser Altimetry for Inland Water Level Monitoring: A Case Study of Canadian Lakes", authors: "Kaya Y.", journal: "Water", volume: "Vol. 17", index: "SCI-Expanded Q3", indexType: "q2" },
  { year: 2026, title: "Sensor-Based Yield Prediction in Durum Wheat Under Semi-Arid Conditions Using Machine Learning", authors: "Rufaioğlu S.B., Bilgili A.V., Savaşlı E., Özberk İ., Aydemir S., Ismael A.M., Kaya Y., Matos-Carvalho J.P.", journal: "Remote Sensing", volume: "Vol. 17", index: "SCI-Expanded Q2", indexType: "q2" },
  { year: 2026, title: "Augmented Reality and Photogrammetry Based Anatomical Models in Medical Education", authors: "Yigit A.Y., Kaya Y.", journal: "SN Computer Science", volume: "Vol. 6", index: "Scopus", indexType: "scopus" },
  // 2025
  { year: 2025, title: "Accurate Terrain Modeling After Dark: Evaluating Nighttime Thermal UAV-Derived DSMs", authors: "Polat N., Memduhoğlu A., Kaya Y.", journal: "Drones", volume: "Vol. 9", index: "SCI-Expanded Q1", indexType: "q1" },
  { year: 2025, title: "Refinement of ICESat-2 derived inland water surface levels with the TG20 local geoid model: In the case of Türkiye lakes", authors: "Kaya Y., Balik Şanli F., Abdikan S.", journal: "Physics and Chemistry of the Earth", volume: "Vol. 139", index: "SCI-Expanded Q2", indexType: "q2" },
  { year: 2025, title: "Comparative validation of the radar interferometry-based SYM12 Using ICESat-2 ATL03 and ground-based GPS measurements", authors: "Kaya Y.", journal: "Turkish Journal of Remote Sensing", volume: "Vol. 7", index: "TR Dizin", indexType: "tr" },
  { year: 2025, title: "SWOT Piksel Bulutu Verisiyle Eğirdir Gölü Su Seviyesi Değişimlerinin İzlenmesi", authors: "Kaya Y.", journal: "Erciyes Üniversitesi Fen Bilimleri Enstitüsü Fen Bilimleri Dergisi", volume: "Vol. 41", index: "TR Dizin", indexType: "tr" },
  { year: 2025, title: "Tarihi Çeşmelerin Modellenmesinde Yersel Lazer Tarayıcıların Kullanımı", authors: "Kaya Y.", journal: "Turkey Lidar Journal", volume: "Vol. 7", index: "DRJI", indexType: "other" },
  // 2024
  { year: 2024, title: "Automated Estimation of Building Heights with ICESat-2 and GEDI LiDAR Altimeter", authors: "Kaya Y.", journal: "Buildings", volume: "Vol. 14", index: "SCI-Expanded Q2", indexType: "q2" },
  { year: 2024, title: "Car Detection from Very High-Resolution UAV Images Using Deep Learning Algorithms", authors: "Kaya Y., Şenol H.İ., Yigit A.Y., Yakar M.", journal: "Photogrammetric Engineering & Remote Sensing", volume: "Vol. 89", index: "Scopus", indexType: "scopus" },
  { year: 2024, title: "Extraction and geospatial analysis of the Hersek Lagoon shoreline with Sentinel-2 satellite data", authors: "Şenol H.İ., Kaya Y., Yigit A.Y., Yakar M.", journal: "Survey Review", volume: "Vol. 56", index: "Scopus", indexType: "scopus" },
  { year: 2024, title: "Triangular Greenness Index Analysis for Monitoring Fungal Disease in Pine Trees: A UAV-based Approach", authors: "Polat N., Memduhoğlu A., Kaya Y.", journal: "Bartın Orman Fakültesi Dergisi", volume: "Vol. 26", index: "TR Dizin", indexType: "tr" },
  { year: 2024, title: "Tarihi Sütunların Yersel Fotogrametri Yöntemiyle 3 Boyutlu Modellenmesi", authors: "Kabadayi A., Kaya Y.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 6", index: "ASOS Index", indexType: "other" },
  { year: 2024, title: "Mera işgal alanlarının Google Earth Pro arşiv görüntüleriyle belirlenmesi", authors: "Ulubaba H.İ., Kaya Y., Polat N.", journal: "Türkiye Coğrafi Bilgi Sistemleri Dergisi", volume: "Vol. 6", index: "EBSCO", indexType: "other" },
  { year: 2024, title: "Açık Maden Ocağındaki Stok/Pasa Yığınının Hacim Hesaplamasında GNSS/CORS ve İHA Ölçümlerinin Karşılaştırılması", authors: "Yigit A.Y., Kaya Y.", journal: "Türkiye İnsansız Hava Araçları Dergisi", volume: "Vol. 6", index: "EBSCO", indexType: "other" },
  // 2023
  { year: 2023, title: "A linear approach for wheat yield prediction by using different spectral vegetation indices", authors: "Kaya Y., Polat N.", journal: "International Journal of Engineering and Geoscience", volume: "Vol. 8", index: "Scopus", indexType: "scopus" },
  { year: 2023, title: "Determination of long-term volume change in lakes by integration of UAV and satellite data: the case of Lake Burdur in Türkiye", authors: "Kaya Y., Balik Şanli F., Abdikan S.", journal: "Environmental Science and Pollution Research", volume: "Vol. 30", index: "Scopus", indexType: "scopus" },
  { year: 2023, title: "Nokta Bulutu Verisinden Bina Cephelerine Ait Düzlemlerin RANSAC ile Segmentasyonu", authors: "Kaya Y., Polat N.", journal: "Türkiye Lidar Dergisi", volume: "Vol. 5", index: "DRJI", indexType: "other" },
  { year: 2023, title: "Açık Maden Ocaklarında İnsansız Hava Aracı (İHA) Kullanımı", authors: "Yigit A.Y., Kaya Y., Şenol H.İ.", journal: "Muhendislik Bilimleri ve Tasarim Dergisi", volume: "Vol. 11", index: "TR Dizin", indexType: "tr" },
  // 2022
  { year: 2022, title: "Monitoring the change of Turkey's tourism city Antalya's Konyaaltı shoreline with multi-source satellite and meteorological data", authors: "Yigit A.Y., Kaya Y., Şenol H.İ.", journal: "Applied Geomatics", volume: "Vol. 14", index: "Scopus", indexType: "scopus" },
  { year: 2022, title: "Çok zamanlı multispektral uydu verilerinin Marmara Gölü kıyı değişimi analizinde kullanılması", authors: "Yigit A.Y., Şenol H.İ., Kaya Y.", journal: "Geomatik", volume: "Vol. 7", index: "TR Dizin", indexType: "tr" },
  { year: 2022, title: "Cep Telefonu Kameralarından Elde Edilen Görüntüler ile Kültürel Miras Eserlerinin Modellenmesi", authors: "Kaya Y., Temel D.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 4", index: "BASE", indexType: "other" },
  // 2021
  { year: 2021, title: "Digital documentation of ancient stone carving in Şuayip City", authors: "Şenol H.İ., Polat N., Kaya Y., Memduhoğlu A., Ulukavak M.", journal: "Mersin Photogrammetry Journal", volume: "Vol. 3", index: "Scopus", indexType: "scopus" },
  { year: 2021, title: "Three-Dimensional Modeling and Drawings of Stone Column Motifs in Harran Ruins", authors: "Kaya Y., Şenol H.İ., Polat N.", journal: "Mersin Photogrammetry Journal", volume: "Vol. 3", index: "Scopus", indexType: "scopus" },
  { year: 2021, title: "Investigation of the Performance of Different Pixel-Based Classification Methods in LULC Determination", authors: "Polat N., Kaya Y.", journal: "Türkiye İnsansız Hava Araçları Dergisi", volume: "Vol. 3", index: "EBSCO", indexType: "other" },
  { year: 2021, title: "Bitki İndeksleri Kullanarak Buğday Bitkisinin Rekolte Tahmini", authors: "Kaya Y., Polat N.", journal: "DÜMF Mühendislik Dergisi", volume: "Vol. 12", index: "TR Dizin", indexType: "tr" },
  { year: 2021, title: "Sulu ve Kuru Tarım Alanlarında Buğday Verim Tahmininde Bitki Örtüsü İndekslerinin Kullanımı", authors: "Kaya Y., Polat N.", journal: "Türk Tarım ve Doğa Bilimleri Dergisi", volume: "Vol. 8", index: "TR Dizin", indexType: "tr" },
  { year: 2021, title: "Harran Ören Yeri Kazısında Bulunan Kabartma Yazıların Üç Boyutlu Olarak Modellenmesi", authors: "Polat N., Önal M., Kaya Y. et al.", journal: "Bitlis Eren Üniversitesi Fen Bilimleri Dergisi", volume: "Vol. 10", index: "TR Dizin", indexType: "tr" },
  { year: 2021, title: "Çok Bantlı Uydu Görüntüleriyle Orman Yangınlarının Belirlenmesi ve Hasar Tespiti", authors: "Polat N., Kaya Y.", journal: "Bartın Orman Fakültesi Dergisi", volume: "Vol. 23", index: "TR Dizin", indexType: "tr" },
  { year: 2021, title: "Arkeolojik Alanların Dokümantasyonunda Fotogrametrik Tekniklerinin Doğruluklarının Karşılaştırmalı Analizi", authors: "Kaya Y., Yigit A.Y., Ulvi A., Yakar M.", journal: "Harita Dergisi", volume: "Vol. 87", index: "TR Dizin", indexType: "tr" },
  { year: 2021, title: "İHA ve Yersel Fotogrametrik Veri Füzyonu ile Kültürel Mirasın 3D Modelleme Uygulaması", authors: "Şenol H.İ., Yigit A.Y., Kaya Y., Ulvi A.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 3", index: "BASE", indexType: "other" },
  { year: 2021, title: "Arkeolojik Kalıntıların Belgelenmesinde Yersel ve İHA Fotogrametrisinin Birlikte Kullanımı", authors: "Kaya Y., Polat N., Şenol H.İ., Memduhoğlu A., Ulukavak M.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 3", index: "BASE", indexType: "other" },
  // 2020
  { year: 2020, title: "Comparison of documentation cultural artifacts using 3D model in different software", authors: "Kabadayi A., Kaya Y., Yigit A.Y.", journal: "Mersin Photogrammetry Journal", volume: "Vol. 2", index: "Scopus", indexType: "scopus" },
  { year: 2020, title: "Investigation of phenological stages of wheat plant using vegetation index", authors: "Kaya Y., Polat N.", journal: "Mersin Photogrammetry Journal", volume: "Vol. 2", index: "Scopus", indexType: "scopus" },
  { year: 2020, title: "Sentinel-2A uydu verileri kullanılarak sel alanlarının incelenmesi", authors: "Yigit A.Y., Kaya Y.", journal: "Türkiye Uzaktan Algılama Dergisi", volume: "Vol. 2", index: "Scopus", indexType: "scopus" },
  { year: 2020, title: "İHA ve Yersel Fotogrametrik Teknikler Kullanarak Aksaray Kızıl Kilise'nin 3B Nokta Bulutu ve Modelinin Üretilmesi", authors: "Ulvi A., Yakar M., Yigit A.Y., Kaya Y.", journal: "Geomatik", index: "TR Dizin", indexType: "tr" },
  { year: 2020, title: "Dijital El Kameraları Kullanılarak Kültürel Mirasın Belgelenmesi", authors: "Kaya Y., Yigit A.Y.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 2", index: "BASE", indexType: "other" },
  // 2019
  { year: 2019, title: "The Use of Photogrammetric Techniques in Documenting Cultural Heritage: The Example of Aksaray Selime Sultan Tomb", authors: "Ulvi A., Yakar M., Yigit A.Y., Kaya Y.", journal: "Universal Journal of Engineering Science", volume: "Vol. 7", index: "BASE", indexType: "other" },
  { year: 2019, title: "Hacim Hesaplarında İHA Kullanımı: Osmanbey Kampüsü Örneği", authors: "Kaya Y., Şenol H.İ., Memduhoğlu A. et al.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 1", index: "BASE", indexType: "other" },
  { year: 2019, title: "İnternet Tabanlı Veri Kullanımıyla Yerleşim Alanlarının Modellenmesi", authors: "Şenol H.İ., Kaya Y.", journal: "Türkiye Fotogrametri Dergisi", volume: "Vol. 1", index: "BASE", indexType: "other" },
  // 2016
  { year: 2016, title: "Emir Saltuk Kümbeti Fotogrametrik Rölöve Çalışması ve 3 Boyutlu Modellenmesi", authors: "Yakar M., Kabadayi A., Yigit A.Y., Çikikci K., Kaya Y., Catin S.S.", journal: "Geomatik", volume: "Vol. 1", index: "BASE", indexType: "other" },
];

const filterOptions = [
  { label: "All", value: "all" },
  { label: "SCI / Q1", value: "q1" },
  { label: "SCI / Q2", value: "q2" },
  { label: "Scopus", value: "scopus" },
  { label: "TR Dizin", value: "tr" },
];

const badgeStyle: Record<string, string> = {
  q1: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  q2: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  scopus: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  tr: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  other: "bg-white/[0.05] text-white/30 border-white/[0.08]",
};

export default function Publications() {
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = filter === "all" ? publications : publications.filter((p) => p.indexType === filter);
  const shown = showAll ? filtered : filtered.slice(0, 10);

  return (
    <section id="publications" className="py-24 bg-[#06080f]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">
            Academic Output
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Journal Articles</h2>
          <p className="mt-3 text-white/40 text-sm max-w-xl mx-auto">
            44 peer-reviewed articles indexed in SCI, Scopus, and TR Dizin.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex justify-center gap-2 flex-wrap mb-8">
          {filterOptions.map((f) => (
            <button
              key={f.value}
              onClick={() => { setFilter(f.value); setShowAll(false); }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                filter === f.value
                  ? "bg-indigo-500 border-indigo-500 text-white"
                  : "bg-white/[0.03] border-white/[0.08] text-white/40 hover:text-white hover:border-white/20"
              }`}
            >
              {f.label} {f.value !== "all" && `(${publications.filter((p) => p.indexType === f.value).length})`}
            </button>
          ))}
        </div>

        {/* List */}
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
              <span className="text-xs font-bold text-indigo-400/60 mt-0.5 w-10 flex-shrink-0">{p.year}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/80 leading-snug mb-1">{p.title}</p>
                <p className="text-xs text-white/35">{p.authors}</p>
                <p className="text-xs text-white/25 mt-0.5">{p.journal}{p.volume ? ` · ${p.volume}` : ""}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${badgeStyle[p.indexType]}`}>
                  {p.index}
                </span>
                {p.doi && (
                  <a href={p.doi} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white/60 transition-colors">
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length > 10 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 text-sm font-semibold rounded-full bg-white/[0.04] border border-white/[0.1] text-white/60 hover:text-white hover:border-white/20 transition-all"
            >
              {showAll ? "Show Less" : `Show All ${filtered.length} Articles`}
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href="https://scholar.google.com/citations?user=FrnLSMAAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            View full list on Google Scholar <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
