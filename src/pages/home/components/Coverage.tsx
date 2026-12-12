const areas = [
  "Edinburgh City Centre",
  "Edinburgh East End",
  "Edinburgh West End",
  "Edinburgh South Side",
  "North Edinburgh",
  "Paisley",
  "East Kilbride",
  "Cumbernauld",
  "Hamilton",
  "Motherwell",
  "Coatbridge",
  "Airdrie",
  "Renfrew",
  "Bishopbriggs",
  "Rutherglen",
  "Cambuslang",
  "Bearsden",
  "Milngavie",
  "Uddingston",
  "Bellshill",
];

export default function Coverage() {
  return (
    <section id="coverage" className="w-full relative py-28 overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1527824404775-dce343118ebc?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gray-950/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left text */}
          <div className="lg:w-1/2">
            <span className="inline-block bg-white/10 text-white/70 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
              Service Coverage
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              We Cover
              <br />
              <span className="text-red-400">Edinburgh &amp; Central Scotland.</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10 max-w-md">
              With our Edinburgh depot and mobile units across the Central Belt, we serve Greater Edinburgh
              and surrounding towns. Call us to confirm availability and get an instant quote.
            </p>
            <a
              href="tel:0131 381 4940"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 transition-colors text-white font-semibold px-8 py-4 rounded-full cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call 0131 381 4940
            </a>
          </div>

          {/* Right: area tags */}
          <div className="lg:w-1/2">
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">
              Areas We Serve
            </p>
            <div className="flex flex-wrap gap-3">
              {areas.map((area) => (
                <span
                  key={area}
                  className="bg-white/10 hover:bg-red-600/80 transition-colors text-white/80 text-sm font-medium px-4 py-2 rounded-full cursor-default"
                >
                  {area}
                </span>
              ))}
              <span className="bg-red-600/30 border border-red-500/40 text-red-300 text-sm font-semibold px-4 py-2 rounded-full">
                + many more
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}