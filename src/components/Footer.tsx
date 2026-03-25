export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6 text-center space-y-3">
        <div className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Dr. Yunus KAYA
        </div>
        <p className="text-xs text-white/30">
          Assistant Professor · Department of Geomatics Engineering · Harran University · Şanlıurfa, Türkiye
        </p>
        <div className="flex justify-center flex-wrap gap-4 pt-2">
          {[
            { label: "Google Scholar", href: "https://scholar.google.com/citations?user=FrnLSMAAAAAJ&hl=en" },
            { label: "Web of Science", href: "https://www.webofscience.com/wos/author/record/3237555" },
            { label: "HAVİS", href: "https://havis.harran.edu.tr/yunuskaya" },
            { label: "ORCID", href: "https://orcid.org/0000-0003-2319-4998" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/yunus-kaya-391ba6155/" },
            { label: "DergiPark", href: "https://dergipark.org.tr/en/pub/@kayayunus" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/60 transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-white/20 pt-4">© {new Date().getFullYear()} Dr. Yunus KAYA · All rights reserved</p>
      </div>
    </footer>
  );
}
